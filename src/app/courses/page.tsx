import { CourseCard } from "@/components/course-card";
import { courses } from "@/lib/courses";

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Cursos Tecnológicos</h1>
          <p className="mt-2 text-gray-600">
            Explora los cursos disponibles de TechSolutions.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </main>
  );
}