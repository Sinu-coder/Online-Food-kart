import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import HeroSlider from "../components/home/HeroSlider";
import PopularProducts from "../components/home/PopularProducts";
import TrendingProducts from "../components/home/TrendingProducts";
import OffersSection from "../components/home/OffersSection";
import Testimonials from "../components/home/Testimonials";
import BlogSection from "../components/home/BlogSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSlider />
        <PopularProducts />
        <TrendingProducts />
        <OffersSection />
        <Testimonials />
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
