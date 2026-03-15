import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

const Services = dynamic(() => import("@/components/Services"), { ssr: true });
const Process = dynamic(() => import("@/components/Process"), { ssr: true });
const TechStack = dynamic(() => import("@/components/TechStack"), { ssr: true });
const About = dynamic(() => import("@/components/About"), { ssr: true });
const Testimonials = dynamic(() => import("@/components/Testimonials"), {
  ssr: true,
});
const Contact = dynamic(() => import("@/components/Contact"), { ssr: true });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: true });

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <TechStack />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}
