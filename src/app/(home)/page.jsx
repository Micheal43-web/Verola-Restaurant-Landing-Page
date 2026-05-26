import About from "../Components/About";
import FeaturedDishes from "../Components/FeaturedDishes";
import Footer from "../Components/Footer";
import Hero from "../Components/Hero";
import Testimonials from "../Components/Testimonials";
import WhyUs from "../Components/WhyUs";
import Header from "./../Components/Header"

export default function Home() {
  return (
    <>
      <div className="flex flex-col min-h-screen bg-[#711928] ">
        <Header />
        <Hero />
        <FeaturedDishes />
        <About />
        <WhyUs />
        <Testimonials />
      </div>
      <Footer />
    </>
  );
}
