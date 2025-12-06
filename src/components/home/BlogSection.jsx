import React from "react";
import { Link } from "react-router-dom";
import { blogPosts } from "../../data/products";
import { ArrowRight, Calendar } from "lucide-react";
import { Button } from "../../components/ui/button";

const BlogSection = () => {
  return (
    <section id="blogs" className="py-16 md:py-24 bg-background">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Our Blog
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Latest <span className="text-gradient">Stories</span>
            </h2>
          </div>
          <Button variant="outline" className="gap-2">
            View All Articles <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <article
              key={post.id}
              className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 bg-card/90 backdrop-blur-sm text-xs font-medium rounded-full">
                  {post.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </div>

                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <Link
                  to="#"
                  className="text-primary font-semibold text-sm inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
