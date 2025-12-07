import React, { useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

const scriptureQuotes = [
  "The Lord is my shepherd; I shall not want. — Psalm 23:1",
  "I can do all things through Christ who strengthens me. — Philippians 4:13",
  "For with God nothing shall be impossible. — Luke 1:37",
];

// Floating particles generator (doves, leaves, etc)
const Particle = ({ delay, size }) => (
  <motion.img
    src="https://cdn-icons-png.flaticon.com/512/616/616408.png" // dove icon
    className="absolute opacity-30"
    style={{
      width: size,
      filter: "drop-shadow(0 0 6px rgba(255,255,255,0.3))",
    }}
    initial={{ y: "100vh", x: Math.random() * window.innerWidth }}
    animate={{
      y: "-20vh",
      x: Math.random() * window.innerWidth,
      rotate: [0, 20, -20, 0],
    }}
    transition={{
      duration: 12 + Math.random() * 8,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const HeroSection = () => {
  const [currentQuote, setCurrentQuote] = useState(0);

  // Switch scripture every 5 seconds
  React.useEffect(() => {
    const i = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % scriptureQuotes.length);
    }, 5000);
    return () => clearInterval(i);
  }, []);

  // 3D parallax using mouse
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [0, window.innerHeight], [8, -8]);
  const rotateY = useTransform(mouseX, [0, window.innerWidth], [-8, 8]);

  return (
<section
  className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050E3C]"
  onMouseMove={(e) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  }}
>
  {/* Particles */}
  {[...Array(3)].map((_, i) => (
    <Particle key={i} delay={i * 0.8} size={`${30 + Math.random() * 40}px`} />
  ))}

  {/* Background Video */}
  <motion.div
    className="absolute inset-0 z-0"
    style={{ rotateX, rotateY }}
    transition={{ type: "spring", stiffness: 50, damping: 20 }}
  >
    <video
      autoPlay
      muted
      loop
      playsInline
      className="w-full h-full object-cover"
      poster="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&w=1200"
    >
      <source
        src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0fd273d2c6d9a064f3ae35579b2bbdf&profile_id=139"
        type="video/mp4"
      />
    </video>
    <div className="absolute inset-0 bg-[#050E3C] bg-opacity-70"></div>
  </motion.div>

  {/* Content */}
  <div className="relative z-10 text-center text-white max-w-lg md:max-w-4xl mx-auto px-4">
    
    {/* Heading */}
    <motion.h1
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-4 md:mb-6"
    >
      Welcome to The Family
    </motion.h1>

    {/* Subtitle */}
    <motion.p
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="text-base sm:text-lg md:text-2xl text-gray-200 mb-6 md:mb-8 px-2"
    >
      We are Christ-centered community of believers (star-seed) who are naturally supernatural and supernaturally natural with the mandate to see the knowledge of the glory of the LORD take over the earth as the waters cover the sea.
    </motion.p>

    {/* Rotating Scripture */}
    <motion.p
      key={currentQuote}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="text-sm sm:text-base md:text-lg italic text-gray-300 mb-8 md:mb-10 px-3"
    >
      {scriptureQuotes[currentQuote]}
    </motion.p>

    {/* CTA Buttons */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
    >
      <Link
        to="/media"
        className="w-full sm:w-auto bg-red-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-red-700 hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
      >
        <Play className="w-5 h-5" /> Watch Live
      </Link>

      <Link
        to="/events"
        className="w-full sm:w-auto bg-white text-[#050E3C] px-6 py-3 sm:px-8 sm:py-4 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
      >
        Join Us This Sunday <ArrowRight className="w-5 h-5" />
      </Link>

      <Link
        to="/about"
        className="w-full sm:w-auto border-2 border-white px-6 py-3 sm:px-8 sm:py-4 rounded-full hover:bg-white hover:text-[#050E3C] hover:scale-105 transition-all text-sm sm:text-base text-center"
      >
        Learn More
      </Link>
    </motion.div>
  </div>

  {/* Scroll Indicator */}
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1 }}
    className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
  >
    <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-white rounded-full flex justify-center">
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-1 h-2 md:h-3 bg-white rounded-full mt-1 md:mt-2"
      />
    </div>
  </motion.div>
</section>
  );
};

export default HeroSection;
