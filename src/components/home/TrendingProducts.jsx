import React from "react";
import { products } from "../../data/products";
import ProductCard from "./ProductCard";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { ArrowRight } from "lucide-react";

const TrendingProducts = () => {
  const trendingProducts = products.filter((p) => p.isTrending).slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-muted">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block px-4 py-1 bg-secondary/20 text-secondary-foreground rounded-full text-sm font-medium mb-4">
              Hot Right Now
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Trending <span className="text-gradient">This Week</span>
            </h2>
          </div>
          <Link to="/products">
            <Button variant="outline" className="gap-2">
              View All <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;
