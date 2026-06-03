import { NextResponse } from "next/server";
import { courses, Course } from "@/lib/courses";

export async function GET() {
  return NextResponse.json(courses);
}

export async function POST(request: Request) {
  const body = await request.json();

  const newCourse: Course = {
    id: body.id,
    nombre: body.nombre,
    descripcion: body.descripcion ?? "Curso registrado mediante API.",
    categoria: body.categoria,
    duracion: body.duracion,
    estado: body.estado ?? "Activo",
    imagen: body.imagen ?? "https://placehold.co/600x400?text=Nuevo+Curso",
  };

  courses.push(newCourse);

  return NextResponse.json(
    {
      message: "Curso registrado correctamente",
      course: newCourse,
    },
    { status: 201 }
  );
}