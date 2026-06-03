import { Course } from "@/lib/courses";
import { ActionButton } from "./action-button";
import { StatusBadge } from "./status-badge";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md">
      <img
        src={course.imagen}
        alt={course.nombre}
        className="h-44 w-full object-cover"
      />

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-gray-500">{course.categoria}</p>
          <StatusBadge status={course.estado} />
        </div>

        <h2 className="text-xl font-bold text-gray-900">{course.nombre}</h2>

        <p className="text-sm text-gray-600">{course.descripcion}</p>

        <p className="text-sm text-gray-500">Duración: {course.duracion} horas</p>

        <ActionButton>Ver Detalles</ActionButton>
      </div>
    </article>
  );
}