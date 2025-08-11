"use client";
import dynamic from 'next/dynamic';

const Header = dynamic(() => import('./components/Header.jsx'));
const Hero = dynamic(() => import('./components/Hero.jsx'));
const Features = dynamic(() => import('./components/Features.jsx'));
const CTA = dynamic(() => import('./components/CTA.jsx'));
const Footer = dynamic(() => import('./components/Footer.jsx'));
const Tools = dynamic(() => import('./components/Tools.jsx'));
const FAQ = dynamic(() => import('./components/FAQ.jsx'));

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Tools />
      <Features />
      <CTA />
      <FAQ />
      <Footer />
    </main>
  );
}
