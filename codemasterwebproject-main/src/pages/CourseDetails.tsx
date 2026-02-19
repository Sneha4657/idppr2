import { useParams, Link, Navigate } from "react-router-dom";
import { courses } from "@/data/siteData";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Clock, BarChart3, Tag, ArrowLeft } from "lucide-react";

const CourseDetails = () => {
  const { id } = useParams();
  const course = courses.find((c) => c.id === id);

  if (!course) return <Navigate to="/courses" replace />;

  return (
    <>
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4">
          <Link to="/courses" className="inline-flex items-center gap-1 text-sm text-primary-foreground/80 hover:text-primary-foreground mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Courses
          </Link>
          <h1 className="text-4xl font-extrabold text-primary-foreground md:text-5xl">{course.title}</h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">{course.description}</p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm text-primary-foreground/80">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{course.duration}</span>
            <span className="flex items-center gap-1"><BarChart3 className="h-4 w-4" />{course.level}</span>
            <span className="flex items-center gap-1 font-bold text-primary-foreground"><Tag className="h-4 w-4" />{course.price}</span>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto grid gap-12 px-4 lg:grid-cols-3">
          {/* Curriculum */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold">Curriculum</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {course.curriculum.map((item, i) => (
                <div key={i} className="flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:bg-accent">
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Instructor */}
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-semibold">Instructor</h3>
                <div className="flex items-center gap-3">
                  <img src={course.instructor.avatar} alt={course.instructor.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <p className="font-medium">{course.instructor.name}</p>
                    <p className="text-xs text-muted-foreground">{course.instructor.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button asChild size="lg" className="w-full gradient-bg border-0">
              <Link to="/contact">Enroll Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default CourseDetails;
