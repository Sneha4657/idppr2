import { Card, CardContent } from "@/components/ui/card";
import { testimonials } from "@/data/siteData";
import { Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useAnimations";

const Testimonials = () => {
  const grid = useScrollReveal();

  return (
    <>
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-primary-foreground md:text-5xl">What Our Students Say</h1>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            Real stories from real students who transformed their careers with CodeMaster.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div
          ref={grid.ref}
          className={`container mx-auto grid gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700 ${grid.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {testimonials.map((t, i) => (
            <Card key={i} className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star
                      key={j}
                      className={`h-4 w-4 ${j < t.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}`}
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic">"{t.quote}"</p>
                <div className="flex items-center gap-3 pt-2 border-t">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
};

export default Testimonials;
