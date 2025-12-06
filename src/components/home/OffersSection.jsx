import { Link } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Percent, Clock, Truck } from "lucide-react";

const offers = [
  {
    id: 1,
    title: "20% Off First Order",
    description: "New to Foodie? Get 20% off your first order with code WELCOME20",
    icon: Percent,
    color: "bg-primary",
    link: "/products",
  },
  {
    id: 2,
    title: "Happy Hour Deals",
    description: "Order between 2-5 PM and get extra discounts on selected items",
    icon: Clock,
    color: "bg-secondary",
    link: "/products",
  },
  {
    id: 3,
    title: "Free Delivery",
    description: "Free delivery on orders above $30. No code needed!",
    icon: Truck,
    color: "bg-accent",
    link: "/products",
  },
];

const OffersSection = () => {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            Limited Time
          </span>

          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Special <span className="text-gradient">Offers</span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't miss out on these amazing deals. Save big on your favorite meals!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <div
              key={offer.id}
              className="relative overflow-hidden rounded-2xl p-6 bg-card shadow-card hover:shadow-hover transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 rounded-xl ${offer.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <offer.icon className="w-7 h-7 text-primary-foreground" />
              </div>

              <h3 className="font-display font-bold text-xl mb-2">
                {offer.title}
              </h3>

              <p className="text-muted-foreground mb-4">
                {offer.description}
              </p>

              <Link to={offer.link}>
                <Button variant="link" className="p-0 h-auto font-semibold">
                  Claim Offer →
                </Button>
              </Link>

              <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:scale-150 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
