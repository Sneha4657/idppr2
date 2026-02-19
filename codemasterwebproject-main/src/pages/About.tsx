import { useScrollReveal } from "@/hooks/useAnimations";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, Zap, Shield, Lightbulb } from "lucide-react";

const values = [
  { icon: Target, title: "Mission-Driven", desc: "Making quality tech education accessible to everyone, everywhere." },
  { icon: Eye, title: "Industry-Relevant", desc: "Curriculum designed with input from hiring managers at top companies." },
  { icon: Heart, title: "Student-First", desc: "Every decision we make puts our students' success first." },
  { icon: Zap, title: "Hands-On Learning", desc: "Learn by building real projects, not just watching videos." },
  { icon: Shield, title: "Career Support", desc: "Dedicated placement team to help you land your dream job." },
  { icon: Lightbulb, title: "Continuous Innovation", desc: "We constantly update our curriculum to match industry trends." },
];

const About = () => {
  const story = useScrollReveal();
  const vals = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-primary-foreground md:text-5xl">About CodeMaster</h1>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            We're on a mission to democratize tech education and help aspiring developers build real careers.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20">
        <div
          ref={story.ref}
          className={`container mx-auto grid gap-12 px-4 md:grid-cols-2 items-center transition-all duration-700 ${story.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              CodeMaster was founded in 2022 by a group of senior developers who were frustrated with the gap between traditional education and industry requirements. We noticed that most coding bootcamps focused on theory, while employers wanted developers who could build real products.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              That's why we created a project-based learning platform where students work on real-world applications from day one. With live mentorship from industry professionals, our students don't just learn to code — they learn to think like engineers.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative h-72 w-full max-w-md rounded-2xl gradient-bg p-1">
              <div className="flex h-full w-full items-center justify-center rounded-xl bg-card">
                <div className="text-center space-y-2">
                  <p className="text-5xl font-extrabold gradient-text">5000+</p>
                  <p className="text-muted-foreground">Students trained since 2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Our Values</h2>
            <p className="mt-3 text-muted-foreground">The principles that guide everything we do</p>
          </div>
          <div
            ref={vals.ref}
            className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700 ${vals.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {values.map((v) => (
              <Card key={v.title} className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="rounded-xl gradient-bg p-3 text-primary-foreground">
                    <v.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
