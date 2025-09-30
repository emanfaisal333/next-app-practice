// pages/index.tsx
import Head from "next/head";
import AboutUs from "../components/AboutUs";
import Gifts from "@/components/Gifts";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar"
import CategorySection from "@/components/CategorySection";

export default function Home() {
  return (
    <>
      {/* <Head>
        <title>Landing Page</title>
      </Head> */}

      <main>
     <Navbar />
    <HeroSection />
    <CategorySection />
        <Gifts />
        <AboutUs />

      </main>
    </>
  );
}
