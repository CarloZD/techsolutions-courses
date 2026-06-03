import { CourseStatus } from "@/lib/courses";

type StatusBadgeProps = {
  status: CourseStatus;
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    Activo: "bg-green-100 text-green-700",
    "En Progreso": "bg-yellow-100 text-yellow-700",
    Finalizado: "bg-blue-100 text-blue-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}