import { authRouter } from "./routers/auth";
import { adminVarsityRouter } from "./routers/admin-varsity";
import { adminFacultyRouter } from "./routers/admin-faculty";
import { adminCourseRouter } from "./routers/admin-course";
import { gradeRouter } from "./routers/grade";
import { subjectRouter } from "@/server/api/routers/subject";
import { createCallerFactory, createTRPCRouter } from "@/server/api/trpc";
import { learnerRouter } from "./routers/learner";
import { learnerGradeRouter } from "./routers/learnerGrade";
import { varsityRouter } from "./routers/varsity.api";
import { coursesRouter } from "./routers/course";
import { facultyRouter } from "./routers/faculty";
import { computeRouter } from "./routers/compute";
import { cityRouter } from "./routers/city.api";
import { interestRouter } from "./routers/interest";
import { careerRouter } from "./routers/career";
import { userPreferenceRouter } from "./routers/user-preference";
import { subscriptionRouter } from "./routers/subscription";
import { analyticsRouter } from "./routers/analytics";

/**
 * This is the primary router for your server.
 *
 * All routers added in /api/routers should be manually added here.
 */
export const appRouter = createTRPCRouter({
  auth: authRouter,
  subjects: subjectRouter,
  learner: learnerRouter,
  grade: gradeRouter,
  leanerGrade: learnerGradeRouter,
  faculty: varsityRouter,
  courses: coursesRouter,
  faculties: facultyRouter,
  compute: computeRouter,
  cities: cityRouter,
  interests: interestRouter,
  careers: careerRouter,
  userPreferences: userPreferenceRouter,
  subscription: subscriptionRouter,
  analytics: analyticsRouter,
  adminVarsities: adminVarsityRouter,
  adminFaculties: adminFacultyRouter,
  adminCourses: adminCourseRouter,
});

// export type definition of API
export type AppRouter = typeof appRouter;

/**
 * Create a server-side caller for the tRPC API.
 * @example
 * const trpc = createCaller(createContext);
 * const res = await trpc.post.all();
 *       ^? Post[]
 */
export const createCaller = createCallerFactory(appRouter);
