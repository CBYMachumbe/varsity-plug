import Link from "next/link";
import UniversityForm from "../_components/university-form";

export default function NewUniversityPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <Link
          href="/admin/universities"
          className="text-muted-foreground hover:text-foreground mb-2 inline-block text-sm"
        >
          ← Universities
        </Link>
        <h1 className="text-2xl font-bold">Add university</h1>
      </div>
      <UniversityForm />
    </div>
  );
}
