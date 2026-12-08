import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Products from "@/components/home/Products";
import Consultation from "@/components/home/Consultation";
import Testimonials from "@/components/home/Testimonials";
import Experts from "@/components/home/Experts";
import Projects from "@/components/home/Projects";
import Process from "@/components/home/Process";
import FAQ from "@/components/home/FAQ";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Products />
      <Projects limit={3} />
      <Process />
      <Consultation />
      <Testimonials />
      <Experts />
      <FAQ />
      <Newsletter />
    </>
  );
}
