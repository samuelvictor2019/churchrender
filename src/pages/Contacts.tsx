import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [recaptchaLoaded, setRecaptchaLoaded] = useState(false);

  // Load Google reCAPTCHA script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://www.google.com/recaptcha/api.js";
    script.async = true;
    script.defer = true;
    script.onload = () => setRecaptchaLoaded(true);
    document.body.appendChild(script);
  }, []);

  const submitForm = async (e) => {
    e.preventDefault();
    setLoading(true);

    const recaptchaValue = (window as any).grecaptcha?.getResponse();

    if (!recaptchaValue) {
      alert("Please verify that you're not a robot.");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptcha: recaptchaValue }),
      });

      if (!res.ok) throw new Error("Failed to send message");
      setSuccess(true);

      // Reset form
      setForm({ name: "", email: "", message: "" });
      (window as any).grecaptcha.reset();
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <main className="flex-1 max-w-5xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-center mb-4">Contact Us</h1>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            We’d love to hear from you! Reach out for prayers, inquiries, suggestions, or partnership —
            our team will respond as soon as possible.
          </p>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <Mail className="mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-1">Email</h3>
              <p className="text-gray-600">watergatechurch@gmail.com</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <Phone className="mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-1">Phone</h3>
              <p className="text-gray-600">+234 810 284 8784</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow text-center">
              <MapPin className="mx-auto mb-3" />
              <h3 className="font-semibold text-lg mb-1">Address</h3>
              <p className="text-gray-600">Jendol/GTB Street, Idiroko Road, Sango-Ota</p>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="rounded-2xl overflow-hidden shadow mb-16">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7939.3894!2d3.2216!3d6.6885!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103bfb97cce1abdd%3A0x88d3b061b85f!2sSango-Ota!5e0!3m2!1sen!2sng!4v0000000000"
              width="100%"
              height="350"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow max-w-3xl mx-auto">
            {success && (
              <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-lg">
                Message sent successfully! We will get back to you.
              </div>
            )}

            <form onSubmit={submitForm} className="grid gap-6">
              <div>
                <label className="block mb-2 font-medium">Full Name</label>
                <input
                  type="text"
                  className="w-full border px-4 py-2 rounded-lg"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Email Address</label>
                <input
                  type="email"
                  className="w-full border px-4 py-2 rounded-lg"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Message</label>
                <textarea
                  className="w-full border px-4 py-2 rounded-lg h-32 resize-none"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              {/* Google reCAPTCHA */}
              <div className="flex justify-center">
                <div
                  className="g-recaptcha"
                  data-sitekey="YOUR_RECAPTCHA_SITE_KEY"
                ></div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-[#050E3C] text-white py-3 rounded-xl hover:opacity-90 transition"
              >
                <Send size={18} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </motion.div>
      </main>

      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/2348102848784"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-green-600 transition"
      >
        <img src="../public/assets/whatsapp.png" className="w-6 h-6" />
        Chat with us
      </a>
    </div>
  );
}
