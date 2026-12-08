import About from "@/components/home/About";
import Experts from "@/components/home/Experts";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";

export const metadata = {
  title: "About Us",
  description: "Learn about AK Clear Coating & Construction: 25 years of waterproofing experience, our team and how we work.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (<><About /><Process /><Experts /><Testimonials /></>);
}
