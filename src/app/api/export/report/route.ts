import { NextResponse } from "next/server";
import { getServerAuthSession } from "@/server/auth";
import { isPremium } from "@/lib/helpers/subscription/is-premium";
import db from "@/server/db";
import {
  learner,
  learnerGrade,
  learnerComputedCourses,
  courses,
  varsities,
} from "@/server/db/schema";
import { eq, inArray } from "drizzle-orm";

export async function GET() {
  const session = await getServerAuthSession();

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isPremium(session.user)) {
    return NextResponse.json(
      { error: "Premium subscription required" },
      { status: 403 },
    );
  }

  const dbLearner = await db.query.learner.findFirst({
    where: eq(learner.userId, session.user.id),
    with: { score: true, grade: true },
  });

  const grades = dbLearner
    ? await db.query.learnerGrade.findMany({
        where: eq(learnerGrade.leanerId, dbLearner.leanerId),
        with: { subject: true },
      })
    : [];

  const cached = dbLearner
    ? await db.query.learnerComputedCourses.findFirst({
        where: eq(learnerComputedCourses.learnerId, dbLearner.leanerId),
      })
    : null;

  const eligibleCourses =
    cached && cached.eligibleCourseIds.length > 0
      ? await db.query.courses.findMany({
          where: inArray(courses.courseId, cached.eligibleCourseIds),
          with: { varsity: true, faculty: true },
        })
      : [];

  const varsityIds = [...new Set(eligibleCourses.map((c) => c.varsityId))];
  const unis =
    varsityIds.length > 0
      ? await db.query.varsities.findMany({
          where: inArray(varsities.varsityId, varsityIds),
          columns: {
            varsityId: true,
            name: true,
            alias: true,
            applicationEndDate: true,
            applicationUrl: true,
          },
        })
      : [];

  const now = new Date();
  const deadlines = unis
    .map((u) => ({
      ...u,
      daysRemaining: Math.ceil(
        (new Date(u.applicationEndDate).getTime() - now.getTime()) /
          (1000 * 60 * 60 * 24),
      ),
    }))
    .sort((a, b) => a.daysRemaining - b.daysRemaining);

  const apsScore = dbLearner?.score?.score ?? 0;
  const gradeName = dbLearner?.grade?.label ?? "";
  const userName = session.user.name ?? "Student";
  const generatedDate = now.toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const gradesRows = grades
    .map(
      (g) => `
      <tr>
        <td>${g.subject?.label ?? "—"}</td>
        <td class="center">${Number(g.mark ?? 0).toFixed(0)}%</td>
      </tr>`,
    )
    .join("");

  const coursesRows = eligibleCourses
    .map(
      (c) => `
      <tr>
        <td>${c.name}</td>
        <td>${c.varsity.name}</td>
        <td>${c.faculty.name}</td>
        <td class="center">NQF ${c.nqfLevel}</td>
        <td class="center">APS ${c.minimumAPS}+</td>
      </tr>`,
    )
    .join("");

  const deadlineRows = deadlines
    .map((d) => {
      const status =
        d.daysRemaining <= 0
          ? "Closed"
          : d.daysRemaining === 0
            ? "Today"
            : `${d.daysRemaining} days`;
      return `
      <tr>
        <td>${d.name}</td>
        <td class="center">${new Date(d.applicationEndDate).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" })}</td>
        <td class="center">${status}</td>
        <td class="center"><a href="${d.applicationUrl}">${d.alias} Apply</a></td>
      </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Varsity Plug Report — ${userName}</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 13px;
      color: #111;
      background: #fff;
      padding: 40px;
      max-width: 900px;
      margin: 0 auto;
    }
    header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 32px; border-bottom: 2px solid #111; padding-bottom: 16px; }
    header h1 { font-size: 22px; font-weight: 700; }
    header p { font-size: 11px; color: #555; margin-top: 4px; }
    .aps-block { display: flex; gap: 24px; margin-bottom: 28px; }
    .aps-score { background: #f4f4f4; border-radius: 10px; padding: 16px 24px; text-align: center; }
    .aps-score .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #555; }
    .aps-score .value { font-size: 48px; font-weight: 800; line-height: 1; }
    .aps-score .sub { font-size: 11px; color: #555; }
    section { margin-bottom: 28px; }
    section h2 { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #555; margin-bottom: 10px; border-bottom: 1px solid #e5e5e5; padding-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { text-align: left; font-weight: 600; padding: 6px 8px; border-bottom: 1px solid #ddd; background: #f9f9f9; }
    td { padding: 6px 8px; border-bottom: 1px solid #f0f0f0; }
    td.center, th.center { text-align: center; }
    a { color: #2563eb; text-decoration: none; }
    footer { margin-top: 32px; padding-top: 12px; border-top: 1px solid #e5e5e5; font-size: 10px; color: #888; text-align: center; }
    @media print {
      body { padding: 0; }
      @page { margin: 20mm; }
    }
    @media screen { .print-btn { position: fixed; top: 16px; right: 16px; background: #111; color: #fff; border: none; border-radius: 6px; padding: 8px 16px; cursor: pointer; font-size: 13px; font-weight: 600; } }
    @media print { .print-btn { display: none; } }
  </style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Save as PDF</button>

  <header>
    <div>
      <h1>Varsity Plug — Student Report</h1>
      <p>${userName} &nbsp;·&nbsp; Generated ${generatedDate}</p>
    </div>
    <div style="text-align:right">
      <p style="font-size:11px;color:#555">APS Score</p>
      <p style="font-size:32px;font-weight:800;line-height:1">${apsScore}<span style="font-size:16px;font-weight:400;color:#888">/42</span></p>
      ${gradeName ? `<p style="font-size:11px;color:#555">${gradeName}</p>` : ""}
    </div>
  </header>

  <section>
    <h2>Subject Marks</h2>
    ${
      gradesRows
        ? `<table>
      <thead><tr><th>Subject</th><th class="center">Mark</th></tr></thead>
      <tbody>${gradesRows}</tbody>
    </table>`
        : `<p style="color:#888;font-size:12px">No grades recorded yet.</p>`
    }
  </section>

  <section>
    <h2>Eligible Courses (${eligibleCourses.length})</h2>
    ${
      coursesRows
        ? `<table>
      <thead><tr><th>Course</th><th>University</th><th>Faculty</th><th class="center">Level</th><th class="center">Min APS</th></tr></thead>
      <tbody>${coursesRows}</tbody>
    </table>`
        : `<p style="color:#888;font-size:12px">No eligible courses found. Update your preferences and run the match.</p>`
    }
  </section>

  <section>
    <h2>Application Deadlines</h2>
    ${
      deadlineRows
        ? `<table>
      <thead><tr><th>University</th><th class="center">Closes</th><th class="center">Remaining</th><th class="center">Link</th></tr></thead>
      <tbody>${deadlineRows}</tbody>
    </table>`
        : `<p style="color:#888;font-size:12px">No deadline data available.</p>`
    }
  </section>

  <footer>
    This report was generated by Varsity Plug (varsityplug.co.za) and is intended for personal use.
    Share it with your parents or school counselor to plan your application.
  </footer>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
