import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/data/siteData";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { useScrollReveal } from "@/hooks/useAnimations";

const Blog = () => {
  const [selectedPost, setSelectedPost] = useState<string | null>(null);
  const grid = useScrollReveal();

  const post = blogPosts.find((p) => p.id === selectedPost);

  if (post) {
    return (
      <>
        <section className="gradient-bg py-20">
          <div className="container mx-auto px-4">
            <button onClick={() => setSelectedPost(null)} className="inline-flex items-center gap-1 text-sm text-primary-foreground/80 hover:text-primary-foreground mb-6">
              <ArrowLeft className="h-4 w-4" /> Back to Blog
            </button>
            <h1 className="text-3xl font-extrabold text-primary-foreground md:text-4xl">{post.title}</h1>
            <div className="mt-4 flex gap-4 text-sm text-primary-foreground/70">
              <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{post.date}</span>
              <span className="flex items-center gap-1"><User className="h-3 w-3" />{post.author}</span>
            </div>
          </div>
        </section>
        <section className="py-20">
          <div className="container mx-auto max-w-3xl px-4">
            <img src={post.image} alt={post.title} className="w-full rounded-xl mb-8 object-cover h-64" />
            <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{post.content}</p>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="gradient-bg py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold text-primary-foreground md:text-5xl">Blog</h1>
          <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
            Insights, tutorials, and career tips from the CodeMaster team.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div
          ref={grid.ref}
          className={`container mx-auto grid gap-8 px-4 sm:grid-cols-2 lg:grid-cols-2 transition-all duration-700 ${grid.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {blogPosts.map((p) => (
            <Card key={p.id} className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <img src={p.image} alt={p.title} className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
              <CardContent className="p-6 space-y-3">
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{p.date}</span>
                  <span className="flex items-center gap-1"><User className="h-3 w-3" />{p.author}</span>
                </div>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{p.excerpt}</p>
                <Button variant="outline" size="sm" onClick={() => setSelectedPost(p.id)}>
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
};

export default Blog;
