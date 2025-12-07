import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { Calendar, Users, Heart, BookOpen } from "lucide-react";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import EventCard from "../components/EventCard";
import SermonCard from "../components/SermonCard";
import MinistryCard from "../components/MinistryCard";
import { Link } from "react-router-dom";
import type { Variants, Transition } from "framer-motion";

// small dove icon (public CDN). Replace with local asset if you prefer.
const doveUrl = "../assets/dove.png";

// const vibrationVariant = {
//   hover: {
//     rotate: [0, -1.5, 1.5, -1, 1, 0],
//     scale: [1, 1.01, 0.995, 1],
//     transition: {
//       duration: 0.45,
//       repeat: Infinity,
//       repeatType: "mirror",
//       ease: "easeInOut",
//     },
//   },
// };

const vibrationVariant: Variants = {
  hover: {
    rotate: [0, -1.5, 1.5, -1, 1, 0],
    scale: [1, 1.01, 0.995, 1],
    transition: {
      duration: 0.45,
      repeat: Infinity,
      repeatType: "mirror" as const,
      ease: "easeInOut" as const,
    } satisfies Transition,
  },
};



const Home: React.FC = () => {
  // sample events (you already had these)
  const upcomingEvents = [
    {
      id: "1",
      title: "Sunday Worship Service",
      description:
        "Join us for our weekly worship service filled with praise, prayer, and powerful preaching.",
      date: new Date("2025-01-26"),
      time: "10:00 AM",
      location: "Main Sanctuary",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=300&fit=crop",
      category: "Worship",
    },
    {
      id: "2",
      title: "Prophetic Services",
      description:
        "A special service characterised by the operation of the gifts of the Holy Spirit with miracles, healings, and prophetic declarations.",
      date: new Date("2025-12-07"),
      time: "9:00 AM",
      location: "Youth Center",
      image:
        "https://images.unsplash.com/photo-1529390079861-591de354faf5?w=500&h=300&fit=crop",
      category: "Worship",
    },
    {
      id: "3",
      title: "Community Outreach",
      description:
        "Join us as we serve our local community with love and compassion.",
      date: new Date("2025-01-30"),
      time: "9:00 AM",
      location: "Community Center",
      image:
        "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=500&h=300&fit=crop",
      category: "Outreach",
    },
  ];

  const features = [
    {
      icon: Calendar,
      title: "Weekly Services",
      description: "Join us every Sunday and Wednesday  for inspiring worship and fellowship",
    },
    {
      icon: Users,
      title: "Community",
      description: "Be part of a loving and spiritual church family",
    },
    {
      icon: Heart,
      title: "Outreach",
      description: "Making a difference in our local and global communities",
    },
    {
      icon: BookOpen,
      title: "Bible Study",
      description: "Grow in faith through regular Bible study and prayer",
    },
  ];

  //
  // ----------------- Light-beam (cursor-follow) -----------------
  //
  // useMotionValue + useSpring for smooth cursor follow
  const cursorX = useMotionValue(window.innerWidth / 2);
  const cursorY = useMotionValue(window.innerHeight / 2);
  const springX = useSpring(cursorX, { stiffness: 120, damping: 20 });
  const springY = useSpring(cursorY, { stiffness: 120, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [cursorX, cursorY]);


  const particlesRef = useRef<HTMLImageElement[]>([]);
  const particlesDataRef = useRef<
    { x: number; y: number; vx: number; vy: number; size: number }[]
  >([]);
  const rafRef = useRef<number | null>(null);
  const particleCount = 10; // keep small for performance

  // initialize particle positions and data
  useEffect(() => {
    particlesDataRef.current = Array.from({ length: particleCount }).map(() => {
      const size = 18 + Math.random() * 36;
      return {
        x: Math.random() * window.innerWidth,
        y: Math.random() * (window.innerHeight * 0.8),
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size,
      };
    });

    // ensure refs array length
    particlesRef.current = particlesRef.current.slice(0, particleCount);

    // animation loop
    const step = () => {
      const pdata = particlesDataRef.current;
      for (let i = 0; i < pdata.length; i++) {
        const p = pdata[i];
        // basic physics: velocity + friction
        p.vx *= 0.995;
        p.vy *= 0.995;
        p.x += p.vx;
        p.y += p.vy;

        // wrap-around horizontally
        if (p.x < -50) p.x = window.innerWidth + 50;
        if (p.x > window.innerWidth + 50) p.x = -50;
        if (p.y < -50) p.y = window.innerHeight + 50;
        if (p.y > window.innerHeight + 50) p.y = -50;

        const el = particlesRef.current[i];
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${(p.x + p.y) %
            360}deg)`;
          el.style.width = `${p.size}px`;
          el.style.height = `${p.size}px`;
          el.style.opacity = `${0.6}`;
        }
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // repulsion on mousemove (push particles away a bit)
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const mx = e.clientX;
      const my = e.clientY;
      const pdata = particlesDataRef.current;
      for (let i = 0; i < pdata.length; i++) {
        const p = pdata[i];
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const min = 80; // radius to start fleeing
        if (dist < min && dist > 0) {
          // push away stronger the closer the particle
          const force = (min - dist) / min;
          const angle = Math.atan2(dy, dx);
          p.vx += Math.cos(angle) * (2.2 * force + Math.random() * 0.6);
          p.vy += Math.sin(angle) * (2.2 * force + Math.random() * 0.6);
        }
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);


  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) setShowBackToTop(true);
      else setShowBackToTop(false);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">

      <HeroSection />

      {/* Light-beam element (cursor reactive) */}
      <motion.div
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] rounded-full blur-3xl"
        style={{
          left: springX,
          top: springY,
          background:
            "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.12), rgba(255,255,255,0.02) 40%)",
          zIndex: 40,
        }}
      />

      {/* DOVE PARTICLES (DOM nodes appended above so they appear over hero) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
        {Array.from({ length: particleCount }).map((_, i) => (
          <img
            key={i}
            ref={(el) => {
              // store ref for animation
              if (el) particlesRef.current[i] = el;
            }}
            src={doveUrl}
            alt=""
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              transform: "translate3d(-100px,-100px,0)",
              willChange: "transform, opacity",
              zIndex: 50,
              pointerEvents: "none",
            }}
          />
        ))}
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose WaterGate Church?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're more than just a church - we're a community dedicated to
              growing in faith, serving others, and making a positive impact in
              the world.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover="hover"
                variants={vibrationVariant}
                className="text-center p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                <div className="w-16 h-16 bg-[#050E3C] rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join us for these upcoming events and be part of our growing
              community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                viewport={{ once: true }}
                whileHover="hover"
                variants={vibrationVariant}
              >
                <EventCard {...event} />
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/events"
              className="inline-flex items-center bg-[#050E3C] text-white px-8 py-4 rounded-full font-semibold hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105"
            >
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Sermon Section (Blue Background) */}
      <section className="py-20 bg-[#050E3C] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-8">Latest Sermons</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                viewport={{ once: true }}
                whileHover="hover"
                variants={vibrationVariant}
                className="bg-white text-[#050E3C] p-6 rounded-xl shadow-lg cursor-pointer"
              >
                <h3 className="text-2xl font-semibold mb-2">The Power of the Endless Life</h3>
                <p className="text-sm mb-4">Apostle Adebowale Adesina — January 2025</p>
                <Link to="/sermons" className="text-[#050E3C] font-semibold underline">
                  Watch Sermon →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimony Section (White) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#050E3C]">
            Testimonies
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              "I experienced supernatural open doors after attending a prophetic service.",
              "I got a job after praying during the weekly service.",
              "My family was restored and blessed beyond measure.",
            ].map((text, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                viewport={{ once: true }}
                whileHover="hover"
                variants={vibrationVariant}
                className="p-6 bg-gray-50 rounded-xl shadow-lg cursor-pointer"
              >
                <p className="text-gray-700 text-lg italic">“{text}”</p>
                <p className="text-right mt-4 font-semibold text-[#050E3C]">— Member</p>
              
              </motion.div>
              
            ))}
          </div>
          <div className="py-5 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/testimonies"
                className="border-2 border-[#050E3C] text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#050E3C] transition-all duration-300 transform hover:scale-105"
              >
                Share Your Testimony →
              </Link>
              
            </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-[#050E3C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4">Ready to Join Our Community?</h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Whether you're new to faith or looking for a church home, we'd love to welcome you into our family.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-[#050E3C] px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
              >
                Get in Touch
              </Link>
              <Link
                to="/about"
                className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#050E3C] transition-all duration-300 transform hover:scale-105"
              >
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {showBackToTop && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileHover={{ scale: 1.15 }}
          className="fixed bottom-8 right-8 bg-[#050E3C] text-white p-4 rounded-full shadow-xl z-[200] cursor-pointer"
        >
          ↑
        </motion.button> 
      )}

      <Footer />
    </div>
  );
};

export default Home;
