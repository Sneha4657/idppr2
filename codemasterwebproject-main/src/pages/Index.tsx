import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useAnimatedCounter, useScrollReveal } from "@/hooks/useAnimations";
import { courses, faqs } from "@/data/siteData";
import {
  MonitorPlay, FolderKanban, Users, Briefcase, Award, Globe,
  ArrowRight, GraduationCap, Clock, Code,
} from "lucide-react";

const features = [
  { icon: MonitorPlay, title: "Live Classes", desc: "Interactive sessions with industry experts in real-time." },
  { icon: FolderKanban, title: "Real Projects", desc: "Build production-ready apps that impress employers." },
  { icon: Users, title: "Mentorship", desc: "1-on-1 guidance from senior developers at top companies." },
  { icon: Briefcase, title: "Internship Support", desc: "Get placed at our partner companies with dedicated support." },
  { icon: Award, title: "Certificate", desc: "Earn recognized certificates to boost your resume." },
  { icon: Globe, title: "Developer Community", desc: "Join 5000+ developers learning and growing together." },
];

const StatCounter = ({ end, suffix, label }: { end: number; suffix: string; label: string }) => {
  const { count, ref } = useAnimatedCounter(end);
  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl font-bold text-primary-foreground md:text-5xl">
        {count}{suffix}
      </p>
      <p className="mt-1 text-sm text-primary-foreground/80">{label}</p>
    </div>
  );
};

const Index = () => {
  const hero = useScrollReveal();
  const featuresReveal = useScrollReveal();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-background py-20 md:py-32">
        <div
          ref={hero.ref}
          className={`container mx-auto flex flex-col items-center gap-12 px-4 md:flex-row transition-all duration-700 ${hero.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="flex-1 space-y-6 text-center md:text-left">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary">
              #1 EdTech Platform for Developers
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Start Your <span className="gradient-text">Coding Journey</span> Today
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              Project-based learning, live mentorship, and guaranteed placement support — everything you need to become a professional developer.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Input placeholder="Enter your email" className="max-w-xs" />
              <Button asChild size="lg" className="gradient-bg border-0">
                <Link to="/courses">
                  Get Started <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative h-72 w-72 md:h-96 md:w-96">
              <div className="absolute inset-0 rounded-3xl gradient-bg opacity-20 blur-3xl" />
              <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-border bg-card shadow-xl">
                <GraduationCap className="h-32 w-32 text-primary opacity-30" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <Code className="h-16 w-16 text-primary" />
                  <span className="text-lg font-bold text-foreground">Learn. Build. Grow.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gradient-bg py-16">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 sm:grid-cols-3">
          <StatCounter end={5000} suffix="+" label="Students Enrolled" />
          <StatCounter end={120} suffix="+" label="Real Projects" />
          <StatCounter end={95} suffix="%" label="Placement Rate" />
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Why Choose <span className="gradient-text">CodeMaster</span>?
            </h2>
            <p className="mt-3 text-muted-foreground">Everything you need to become a job-ready developer</p>
          </div>
          <div
            ref={featuresReveal.ref}
            className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-700 ${featuresReveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            {features.map((f) => (
              <Card key={f.title} className="group transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="rounded-xl gradient-bg p-3 text-primary-foreground transition-transform group-hover:scale-110">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Course Preview */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Popular Courses</h2>
            <p className="mt-3 text-muted-foreground">Hands-on, project-based courses designed by industry experts</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((c) => (
              <Card key={c.id} className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                <img src={c.image} alt={c.title} className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
                <CardContent className="p-5 space-y-3">
                  <h3 className="font-semibold">{c.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{c.duration}</span>
                    <span className="rounded-full bg-accent px-2 py-0.5 text-accent-foreground">{c.level}</span>
                  </div>
                  <Button asChild variant="outline" size="sm" className="w-full">
                    <Link to={`/courses/${c.id}`}>View Course</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto max-w-3xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Frequently Asked Questions</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground md:text-4xl">
            Start Your Developer Career Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
            Join thousands of students who have transformed their careers with CodeMaster's project-based learning approach.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link to="/contact">
              Get In Touch <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Index;
