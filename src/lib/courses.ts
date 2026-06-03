export type CourseStatus = "Activo" | "En Progreso" | "Finalizado";

export type Course = {
  id: number;
  nombre: string;
  descripcion: string;
  categoria: string;
  duracion: number;
  estado: CourseStatus;
  imagen: string;
};

export const courses: Course[] = [
  {
    id: 1,
    nombre: "React Avanzado",
    descripcion: "Curso para crear interfaces modernas con componentes reutilizables.",
    categoria: "Frontend",
    duracion: 40,
    estado: "Activo",
    imagen: "https://placehold.co/600x400?text=React",
  },
  {
    id: 2,
    nombre: "Next.js Full Stack",
    descripcion: "Aprende rutas, páginas, componentes y API Routes con Next.js.",
    categoria: "Full Stack",
    duracion: 50,
    estado: "En Progreso",
    imagen: "https://placehold.co/600x400?text=Next.js",
  },
  {
    id: 3,
    nombre: "Tailwind CSS",
    descripcion: "Diseña interfaces responsive usando clases utilitarias.",
    categoria: "Diseño Web",
    duracion: 24,
    estado: "Activo",
    imagen: "https://placehold.co/600x400?text=Tailwind",
  },
  {
    id: 4,
    nombre: "Node.js Backend",
    descripcion: "Construye servicios backend y APIs para aplicaciones web.",
    categoria: "Backend",
    duracion: 45,
    estado: "Finalizado",
    imagen: "https://placehold.co/600x400?text=Node.js",
  },
  {
    id: 5,
    nombre: "Bases de Datos SQL",
    descripcion: "Gestiona información usando tablas, consultas y relaciones.",
    categoria: "Base de Datos",
    duracion: 36,
    estado: "Finalizado",
    imagen: "https://placehold.co/600x400?text=SQL",
  },
  {
    id: 6,
    nombre: "TypeScript Básico",
    descripcion: "Mejora tus proyectos JavaScript usando tipado estático.",
    categoria: "Programación",
    duracion: 30,
    estado: "En Progreso",
    imagen: "https://placehold.co/600x400?text=TypeScript",
  },
];