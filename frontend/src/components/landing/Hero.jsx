
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sprout,
  Pause,
  Play,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

// Import carousel images
import farmingImage from "../../assets/images/hero-farming.jpg";
import smartFarmingImage from "../../assets/images/hero-smart-farming.jpg";
import marketplaceImage from "../../assets/images/hero-marketplace.jpg";

// Carousel data
const slides = [
  {
    id: 1,
    image: farmingImage,
    badge: "The Future of Agriculture",
    title: "Connecting Farmers.",
    highlight: "Cultivating the Future.",
    description:
      "Empowering farmers and buyers through technology, sustainable agriculture and direct market access.",
  },
  {
    id: 2,
    image: smartFarmingImage,
    badge: "Technology Meets Agriculture",
    title: "Farm Smarter.",
    highlight: "Harvest Better.",
    description:
      "Discover intelligent farming solutions, crop management tools and weather insights for better agricultural decisions.",
  },
  {
    id: 3,
    image: marketplaceImage,
    badge: "Direct Farmer-Buyer Connection",
    title: "Grow More.",
    highlight: "Trade Better.",
    description:
      "Connect directly with buyers, discover agricultural markets and unlock better opportunities for your produce.",
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [isPaused, setIsPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const { user, isAuthenticated, loading } = useAuth();

  // Automatic slide transition
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlide(
        (prev) => (prev + 1) % slides.length
      );
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, currentSlide]);

  // Next slide
  const nextSlide = () => {
    setCurrentSlide(
      (prev) => (prev + 1) % slides.length
    );
  };

  // Previous slide
  const previousSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  // Navigate to a particular slide
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Authentication-based destination
  const destination = isAuthenticated
    ? user?.role === "farmer"
      ? "/farmer/dashboard"
      : "/buyer/dashboard"
    : "/register";

  const activeSlide = slides[currentSlide];

  return (
    <section
      id="home"
      aria-label="Agri-Connect highlights"
      aria-roledescription="carousel"
      className="relative min-h-[calc(100svh-80px)] scroll-mt-20 flex items-center overflow-hidden bg-brand-dark text-white"
    >

      {/* Background Images */}
      <div className="absolute inset-0">

        {slides.map((slide, index) => (
          <img
            key={slide.id}
            src={slide.image}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
              currentSlide === index
                ? "opacity-100"
                : "opacity-0"
            }`}
          />
        ))}

      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-950/95 via-slate-950/75 to-slate-950/30" />

      <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 py-24 pb-32">

        <div
          key={activeSlide.id}
          className="max-w-3xl animate-hero-content motion-reduce:animate-none"
        >

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-full px-4 py-2 mb-6">

            <Sprout
              size={18}
              className="text-green-400"
            />

            <span className="text-green-400 text-xs sm:text-sm font-medium">
              {activeSlide.badge}
            </span>

          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">

            {activeSlide.title}

            <span className="block text-brand-accent mt-2">
              {activeSlide.highlight}
            </span>

          </h1>

          {/* Description */}
          <p className="text-slate-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mt-6">
            {activeSlide.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">

            {!loading && (
              <Link
                to={destination}
                className="inline-flex items-center justify-center gap-3 bg-brand-primary hover:bg-green-700 px-7 py-4 rounded-xl font-semibold transition-colors"
              >
                {isAuthenticated
                  ? "Go to Dashboard"
                  : "Get Started"}

                <ArrowRight size={20} />
              </Link>
            )}

            <a
              href="#features"
              className="inline-flex items-center justify-center border border-white/30 bg-white/5 hover:bg-white/10 backdrop-blur-sm px-7 py-4 rounded-xl font-semibold transition-colors"
            >
              Explore Features
            </a>

          </div>

        </div>

      </div>

      {/* Previous Button */}
      <button
        type="button"
        onClick={previousSlide}
        aria-label="Previous slide"
        className="hidden lg:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-black/20 hover:bg-green-600 backdrop-blur-md transition-colors"
      >
        <ChevronLeft size={26} />
      </button>

      {/* Next Button */}
      <button
        type="button"
        onClick={nextSlide}
        aria-label="Next slide"
        className="hidden lg:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full border border-white/20 bg-black/20 hover:bg-green-600 backdrop-blur-md transition-colors"
      >
        <ChevronRight size={26} />
      </button>

      {/* Bottom Carousel Controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20 flex items-center justify-center gap-4">

        {/* Mobile Previous Button */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous slide"
          className="lg:hidden p-2 rounded-full bg-white/10 hover:bg-green-600"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Slide Indicators */}
        <div className="flex items-center gap-3">

          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={
                currentSlide === index ? "true" : undefined
              }
              className="flex items-center justify-center min-h-8"
            >
              <span
                className={`block h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-8 bg-brand-accent"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            </button>
          ))}

        </div>

        {/* Mobile Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="lg:hidden p-2 rounded-full bg-white/10 hover:bg-green-600"
        >
          <ChevronRight size={20} />
        </button>

        {/* Pause / Resume */}
        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={
            isPaused ? "Resume slideshow" : "Pause slideshow"
          }
          className="p-2 rounded-full bg-white/10 hover:bg-green-600 transition-colors"
        >
          {isPaused ? (
            <Play size={16} />
          ) : (
            <Pause size={16} />
          )}
        </button>

      </div>

    </section>
  );
}

export default Hero;
