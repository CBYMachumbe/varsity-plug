"use client";

import { useState } from "react";

export default function AddCoursePage() {
  const [form, setForm] = useState({
    name: "",
    minimumAPS: "",
    programType: "",
    nqfLevel: "",
    qualificationType: "",
    yearsOfStudy: "",
    varsityId: "",
    facultyId: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Replace with your API endpoint
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to add course");
      setSuccess(true);
      setForm({
        name: "",
        minimumAPS: "",
        programType: "",
        nqfLevel: "",
        qualificationType: "",
        yearsOfStudy: "",
        varsityId: "",
        facultyId: "",
      });
    } catch (err: any) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl py-8">
      <h1 className="mb-6 text-2xl font-bold">Add New Course</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          placeholder="Course Name"
          value={form.name}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />
        <input
          name="minimumAPS"
          placeholder="Minimum APS"
          value={form.minimumAPS}
          onChange={handleChange}
          required
          type="number"
          className="input input-bordered w-full"
        />
        <input
          name="programType"
          placeholder="Program Type"
          value={form.programType}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />
        <input
          name="nqfLevel"
          placeholder="NQF Level"
          value={form.nqfLevel}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />
        <input
          name="qualificationType"
          placeholder="Qualification Type"
          value={form.qualificationType}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />
        <input
          name="yearsOfStudy"
          placeholder="Years of Study"
          value={form.yearsOfStudy}
          onChange={handleChange}
          required
          type="number"
          className="input input-bordered w-full"
        />
        <input
          name="varsityId"
          placeholder="Varsity ID"
          value={form.varsityId}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />
        <input
          name="facultyId"
          placeholder="Faculty ID"
          value={form.facultyId}
          onChange={handleChange}
          required
          className="input input-bordered w-full"
        />
        <button
          type="submit"
          className="btn btn-primary w-full"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Course"}
        </button>
        {error && <div className="text-red-500">{error}</div>}
        {success && (
          <div className="text-green-600">Course added successfully!</div>
        )}
      </form>
    </div>
  );
}
