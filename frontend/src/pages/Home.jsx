
import Navbar from "../components/Navbar";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import Innovation from "../components/landing/Innovation";
import WhyChooseUs from "../components/landing/WhyChooseUs";
import CallToAction from "../components/landing/CallToAction";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-brand-dark text-brand-text">

      {/* Navigation */}
      <Navbar />

      <main>

        {/* Hero Section */}
        <Hero />

        {/* Features Section */}
        <Features />

        {/* Agricultural Innovation */}
        <Innovation />

        {/* Why Choose Us */}
        <WhyChooseUs />

        {/* Call to Action */}
        <CallToAction />

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Home;
