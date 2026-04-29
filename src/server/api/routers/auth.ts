import { TRPCError } from "@trpc/server";
import { and, eq, gt } from "drizzle-orm";
import { hash, compare } from "bcrypt";
import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "@/server/api/trpc";
import {
  account,
  learner,
  learnerComputedCourses,
  sessions,
  user,
  userPreference,
  verificationTokens,
} from "@/server/db/schema";
import { extractIp, logEvent } from "@/lib/analytics/log-event";
import { sendPasswordResetEmail, sendWelcomeEmail } from "@/lib/email";
import { env } from "@/env";

export const authRouter = createTRPCRouter({
  register: publicProcedure
    .input(
      z.object({
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        email: z.string().email(),
        password: z.string().min(6),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.query.user.findFirst({
        where: eq(user.email, input.email),
      });

      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "An account with this email already exists.",
        });
      }

      const hashedPassword = await hash(input.password, 10);

      const newUserId = await ctx.db
        .insert(user)
        .values({
          name: `${input.firstName} ${input.lastName}`,
          email: input.email,
          password: hashedPassword,
        })
        .$returningId();

      const userId = newUserId?.[0]?.id;
      if (!userId) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to create user.",
        });
      }

      const grade = await ctx.db.query.grade.findFirst({
        where: (grade, { eq }) => eq(grade.label, "No Grade"),
      });

      await ctx.db.insert(learner).values({
        userId,
        gradeId: grade!.gradeId,
      });

      await logEvent({
        userId,
        eventType: "user_registered",
        ip: extractIp(ctx.headers),
      });

      // Fire-and-forget — don't block registration if email fails
      const baseUrl = env.NEXTAUTH_URL ?? "http://localhost:3000";
      sendWelcomeEmail(input.email, `${input.firstName} ${input.lastName}`, baseUrl).catch(() => {});
    }),

  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      await ctx.db
        .update(user)
        .set({ name: input.name })
        .where(eq(user.id, userId));
    }),

  updateEmail: protectedProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      const existing = await ctx.db.query.user.findFirst({
        where: eq(user.email, input.email),
      });
      if (existing && existing.id !== userId) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "This email is already in use.",
        });
      }

      await ctx.db
        .update(user)
        .set({ email: input.email })
        .where(eq(user.id, userId));
    }),

  updatePassword: protectedProcedure
    .input(
      z.object({
        currentPassword: z.string().min(1),
        newPassword: z.string().min(6),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

      const dbUser = await ctx.db.query.user.findFirst({
        where: eq(user.id, userId),
      });

      if (!dbUser?.password) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "No password set on this account. Sign in with a provider instead.",
        });
      }

      const valid = await compare(input.currentPassword, dbUser.password);
      if (!valid) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "Current password is incorrect.",
        });
      }

      const hashed = await hash(input.newPassword, 10);
      await ctx.db
        .update(user)
        .set({ password: hashed })
        .where(eq(user.id, userId));
    }),

  requestPasswordReset: publicProcedure
    .input(z.object({ email: z.string().email() }))
    .mutation(async ({ ctx, input }) => {
      const dbUser = await ctx.db.query.user.findFirst({
        where: eq(user.email, input.email),
      });

      // Always return success to avoid leaking whether an email exists
      if (!dbUser || dbUser.deletedAt) return;

      const token = crypto.randomUUID();
      const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

      // Remove any existing reset token for this email
      await ctx.db
        .delete(verificationTokens)
        .where(eq(verificationTokens.identifier, input.email));

      await ctx.db.insert(verificationTokens).values({
        identifier: input.email,
        token,
        expires,
      });

      const baseUrl = env.NEXTAUTH_URL ?? "http://localhost:3000";
      const resetUrl = `${baseUrl}/authentication/reset-password?token=${token}&email=${encodeURIComponent(input.email)}`;

      await sendPasswordResetEmail(input.email, resetUrl);
    }),

  resetPassword: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
        token: z.string().min(1),
        password: z.string().min(6),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const record = await ctx.db.query.verificationTokens.findFirst({
        where: and(
          eq(verificationTokens.identifier, input.email),
          eq(verificationTokens.token, input.token),
          gt(verificationTokens.expires, new Date()),
        ),
      });

      if (!record) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "This reset link is invalid or has expired.",
        });
      }

      const dbUser = await ctx.db.query.user.findFirst({
        where: eq(user.email, input.email),
      });
      if (!dbUser) {
        throw new TRPCError({ code: "NOT_FOUND", message: "User not found." });
      }

      const hashed = await hash(input.password, 10);
      await ctx.db
        .update(user)
        .set({ password: hashed })
        .where(eq(user.id, dbUser.id));

      await ctx.db
        .delete(verificationTokens)
        .where(eq(verificationTokens.identifier, input.email));
    }),

  deleteAccount: protectedProcedure.mutation(async ({ ctx }) => {
    const userId = ctx.session.user.id;

    const learnerRecord = await ctx.db.query.learner.findFirst({
      where: eq(learner.userId, userId),
    });

    if (learnerRecord) {
      await ctx.db
        .delete(learnerComputedCourses)
        .where(eq(learnerComputedCourses.learnerId, learnerRecord.leanerId));
    }

    await ctx.db.delete(account).where(eq(account.userId, userId));
    await ctx.db.delete(sessions).where(eq(sessions.userId, userId));
    await ctx.db.delete(userPreference).where(eq(userPreference.userId, userId));

    const now = new Date();
    await ctx.db
      .update(user)
      .set({
        name: "Deleted User",
        email: `deleted-${userId}@removed.local`,
        password: null,
        image: null,
        deletedAt: now,
        anonymisedAt: now,
      })
      .where(eq(user.id, userId));
  }),
});
