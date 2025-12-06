import { products } from "../../data/products";
import ProductCard from "./ProductCard";

const PopularProducts = () => {
  const popularProducts = products.filter((p) => p.isPopular).slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Customer Favorites
          </span>

          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Popular <span className="text-gradient">Products</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover what our customers love the most. These dishes have won hearts with their amazing taste!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularProducts.map((product, index) => (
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

export default PopularProducts;
