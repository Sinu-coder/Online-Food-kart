import { Link } from "react-router-dom";
import { Star, ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { toast } from "sonner";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, product.variants?.[0]?.name);
    toast.success(`${product.name} added to cart!`);
  };

  // Always fallback safely
  const cover =
    product.images?.[0] ||
    product.image ||
    "/images/placeholder.jpg";

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-hover transition-all duration-300 hover:-translate-y-2">
        
        {/* Image */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          <img
            src={cover}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => (e.currentTarget.src = "/images/placeholder.jpg")}
          />

          {/* SALE Badge */}
          {product.hasOffer && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
              SALE
            </span>
          )}

          {/* TRENDING Badge */}
          {product.isTrending && !product.hasOffer && (
            <span className="absolute top-3 left-3 px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold rounded-full">
              TRENDING
            </span>
          )}

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 shadow-button"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4">
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-sm text-muted-foreground">
              ({product.reviews})
            </span>
          </div>

          {/* Name */}
          <h3 className="font-display font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-display font-bold text-primary">
                ${product.price.toFixed(2)}
              </span>

              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <span className="text-xs text-muted-foreground">
              {product.brand}
            </span>
          </div>

        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
