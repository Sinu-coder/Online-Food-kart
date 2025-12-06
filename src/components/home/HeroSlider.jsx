import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Link } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "Delicious Burgers",
    subtitle: "Made Fresh Daily",
    description:
      "Juicy, flavorful burgers with premium ingredients. Order now and taste the difference!",
    image: "/images/hero-burger.jpg",
    cta: "Order Now",
    link: "/products?category=Burgers",
  },
  {
    id: 2,
    title: "Authentic Pizza",
    subtitle: "Straight from Italy",
    description:
      "Hand-tossed pizza with the finest toppings. Perfect crust, perfect taste.",
    image: "/images/hero-pizza.jpg",
    cta: "Explore Menu",
    link: "/products?category=Pizza",
  },
  {
    id: 3,
    title: "Crispy Chicken",
    subtitle: "Golden & Crunchy",
    description:
      "Our secret recipe makes every bite unforgettable. Try our famous fried chicken!",
    image: "/images/hero-chicken.jpg",
    cta: "Try Now",
    link: "/products?category=Chicken",
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent z-10" />

          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container-custom">
              <div className="max-w-xl">
                <span className="inline-block px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium mb-4 animate-fade-in">
                  {slide.subtitle}
                </span>

                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-background mb-4 animate-fade-in"
                  style={{ animationDelay: "0.1s" }}
                >
                  {slide.title}
                </h1>

                <p
                  className="text-lg text-background/80 mb-8 animate-fade-in"
                  style={{ animationDelay: "0.2s" }}
                >
                  {slide.description}
                </p>

                <Link to={slide.link}>
                  <Button
                    variant="hero"
                    size="xl"
                    className="animate-fade-in"
                    style={{ animationDelay: "0.3s" }}
                  >
                    {slide.cta}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center text-background hover:bg-card/40 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-card/20 backdrop-blur-sm flex items-center justify-center text-background hover:bg-card/40 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-primary w-8"
                : "bg-background/50 hover:bg-background/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
