import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { normalizedProducts as products } from "../data/products";
import { Button } from "../components/ui/button";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";
import {
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  RotateCcw,
  Shield,
  ChevronLeft
} from "lucide-react";
import ProductCard from "../components/home/ProductCard";

const ProductDetail = () => {
  const { id } = useParams();

  // Find product from normalized list (which always has images[])
  const product = useMemo(
    () => products.find((p) => String(p.id) === String(id)),
    [id]
  );

  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(
    product?.variants?.[0]?.name || ""
  );
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container-custom py-16 text-center">
          <h1 className="text-2xl font-display font-bold mb-4">Product not found</h1>
          <Link to="/products">
            <Button>Back to Menu</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Real gallery from normalized data with safe fallback
  const galleryImages =
    product.images && product.images.length > 0
      ? product.images
      : ["/images/placeholder.jpg"];

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const currentPrice = selectedVariant
    ? product.variants?.find((v) => v.name === selectedVariant)?.price ||
      product.price
    : product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant || product.variants?.[0]?.name);
    toast.success(`${quantity} x ${product.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-8">
        <div className="container-custom">
          {/* Breadcrumb */}
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Menu
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square rounded-2xl overflow-hidden bg-muted">
                <img
                  src={galleryImages[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  onError={(e) => (e.currentTarget.src = "/images/placeholder.jpg")}
                />
              </div>

              <div className="flex gap-3">
                {galleryImages.map((img, index) => (
                  <button
                    key={img + index}
                    onClick={() => setActiveImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      activeImage === index ? "border-primary" : "border-transparent hover:border-border"
                    }`}
                    aria-label={`Select image ${index + 1}`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => (e.currentTarget.src = "/images/placeholder.jpg")}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                  {product.category}
                </span>
                <span className="text-sm text-muted-foreground">{product.brand}</span>
              </div>

              <h1 className="text-3xl md:text-4xl font-display font-bold mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? "fill-secondary text-secondary"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">
                  ({product.reviews} reviews)
                </span>
              </div>

              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Variants */}
              {product.variants && product.variants.length > 0 && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Size / Portion</h3>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.name}
                        onClick={() => setSelectedVariant(variant.name)}
                        className={`px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                          selectedVariant === variant.name
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        {variant.name} - ${variant.price.toFixed(2)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-display font-bold text-primary">
                  ${currentPrice.toFixed(2)}
                </span>

                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex items-center gap-3 bg-muted rounded-lg p-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </Button>

                  <span className="w-12 text-center font-semibold text-lg">
                    {quantity}
                  </span>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <Button
                  variant="hero"
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleAddToCart}
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </Button>
              </div>

              {/* Policies */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-muted rounded-xl">
                <div className="flex items-center gap-3">
                  <Truck className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Fast Delivery</p>
                    <p className="text-xs text-muted-foreground">30-45 minutes</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <RotateCcw className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Easy Returns</p>
                    <p className="text-xs text-muted-foreground">If not satisfied</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-primary" />
                  <div>
                    <p className="font-medium text-sm">Quality Promise</p>
                    <p className="text-xs text-muted-foreground">Fresh guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Shipping & Cancellation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary" />
                Shipping Policy
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Free delivery on orders above $30</li>
                <li>• Standard delivery: 30-45 minutes</li>
                <li>• Express delivery available for $4.99</li>
                <li>• Delivery hours: 10 AM - 10 PM daily</li>
                <li>• Temperature-controlled packaging for hot items</li>
              </ul>
            </div>

            <div className="bg-card rounded-2xl p-6 shadow-card">
              <h3 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-primary" />
                Cancellation Policy
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Free cancellation within 5 minutes of ordering</li>
                <li>• 50% refund if cancelled before preparation</li>
                <li>• Full refund for quality issues</li>
                <li>• Re-delivery option for wrong orders</li>
                <li>• Contact support for special cases</li>
              </ul>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-8">
                You Might Also <span className="text-gradient">Like</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((rp) => (
                  <ProductCard key={rp.id} product={rp} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;
