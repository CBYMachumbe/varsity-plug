import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { hash } from "bcrypt";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "@/server/api/trpc";
import { learner, user } from "@/server/db/schema";
import { extractIp, logEvent } from "@/lib/analytics/log-event";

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
    }),
});
