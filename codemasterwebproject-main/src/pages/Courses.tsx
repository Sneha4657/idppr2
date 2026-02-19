import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { courses } from "@/data/siteData";
import { Clock, BarChart3, Tag } from "lucide-react";
import { useScrollReveal } from "@/hooks/useAnimations";

const Courses = () => {
  const grid = useScrollReveal();

  return (
    <>
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-primary-foreground md:text-5xl">Our Courses</h1>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            Industry-ready courses designed to take you from beginner to professional developer.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div
          ref={grid.ref}
          className={`container mx-auto px-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 transition-all duration-700 ${grid.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {courses.map((c) => (
            <Card key={c.id} className="group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <img src={c.image} alt={c.title} className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
              <CardContent className="p-5 space-y-4">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{c.description}</p>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{c.duration}</span>
                  <span className="flex items-center gap-1"><BarChart3 className="h-3 w-3" />{c.level}</span>
                  <span className="flex items-center gap-1 font-semibold text-primary"><Tag className="h-3 w-3" />{c.price}</span>
                </div>
                <Button asChild className="w-full gradient-bg border-0">
                  <Link to={`/courses/${c.id}`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
};

export default Courses;
