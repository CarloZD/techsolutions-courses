import { courses } from "@/lib/courses";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  const total = courses.length;
  const activos = courses.filter((course) => course.estado === "Activo").length;
  const finalizados = courses.filter((course) => course.estado === "Finalizado").length;
  const enProgreso = courses.filter((course) => course.estado === "En Progreso").length;

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <section className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard de Cursos</h1>
          <p className="mt-2 text-gray-600">
            Resumen general del sistema de gestión de cursos tecnológicos.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>Total de cursos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{total}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cursos activos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{activos}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Finalizados</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{finalizados}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>En progreso</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{enProgreso}</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="todos">
          <TabsList>
            <TabsTrigger value="todos">Todos</TabsTrigger>
            <TabsTrigger value="activos">Activos</TabsTrigger>
            <TabsTrigger value="progreso">En progreso</TabsTrigger>
            <TabsTrigger value="finalizados">Finalizados</TabsTrigger>
          </TabsList>

          <TabsContent value="todos" className="mt-6">
            <CourseList estado="Todos" />
          </TabsContent>

          <TabsContent value="activos" className="mt-6">
            <CourseList estado="Activo" />
          </TabsContent>

          <TabsContent value="progreso" className="mt-6">
            <CourseList estado="En Progreso" />
          </TabsContent>

          <TabsContent value="finalizados" className="mt-6">
            <CourseList estado="Finalizado" />
          </TabsContent>
        </Tabs>

        <Button>Generar reporte</Button>
      </section>
    </main>
  );
}

function CourseList({ estado }: { estado: string }) {
  const filteredCourses =
    estado === "Todos"
      ? courses
      : courses.filter((course) => course.estado === estado);

  return (
    <div className="grid gap-4">
      {filteredCourses.map((course) => (
        <Card key={course.id}>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <h2 className="font-semibold">{course.nombre}</h2>
              <p className="text-sm text-gray-500">{course.categoria}</p>
            </div>

            <Badge>{course.estado}</Badge>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}