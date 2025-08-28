import Features from "@/components/Features/Features";
import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import MissingPets from "@/components/MissingPets/MissingPets";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />
      <MissingPets />
      <Footer />
    </main>
  );
}
