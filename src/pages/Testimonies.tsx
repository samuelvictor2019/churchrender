import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface Testimony {
  id: string;
  name: string;
  testimony: string;
  photo?: string; // base64 string or image URL
}

export default function TestimonyPage() {
  // Form state with proper typing
  const [form, setForm] = useState<{
    name: string;
    testimony: string;
    photo: File | null;
  }>({
    name: "",
    testimony: "",
    photo: null,
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Testimonies with correct type
  const [testimonies, setTestimonies] = useState<Testimony[]>([]);
  const [page, setPage] = useState(1);
  const [loadMoreVisible, setLoadMoreVisible] = useState(true);

  // Load testimonies from backend
  async function loadTestimonies(initial = false) {
    const res = await fetch(`/api/testimonies?page=${initial ? 1 : page}`);
    const data = await res.json();

    if (initial) {
      setTestimonies(data.items);
      setPage(2);
    } else {
      setTestimonies((prev) => [...prev, ...data.items]);
      setPage((p) => p + 1);
    }

    setLoadMoreVisible(data.hasMore);
  }

  useEffect(() => {
    loadTestimonies(true);
  }, []);

  // Submit testimony
  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("testimony", form.testimony);
    if (form.photo) formData.append("photo", form.photo);

    try {
      const res = await fetch("/api/testimonies", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Submission failed");

      setSuccess(true);
      setForm({ name: "", testimony: "", photo: null });

      loadTestimonies(true); // Refresh list
    } catch (err) {
      alert("Something went wrong. Try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <main className="flex-1 max-w-5xl mx-auto px-6 py-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center mb-4"
        >
          Share Your Testimony
        </motion.h1>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          Your testimony can inspire others and reveal God's goodness.
          We encourage you to share what God has done in your life.
        </p>

        {/* FORM */}
        <div className="bg-white p-8 rounded-2xl shadow max-w-3xl mx-auto mb-16">
          {success && (
            <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-lg">
              Thank you! Your testimony has been submitted for review.
            </div>
          )}

          <form onSubmit={submitForm} className="grid gap-6">
            {/* Name */}
            <div>
              <label className="block mb-2 font-medium">Your Name</label>
              <input
                type="text"
                className="w-full border px-4 py-2 rounded-lg"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            </div>

            {/* Testimony */}
            <div>
              <label className="block mb-2 font-medium">Your Testimony</label>
              <textarea
                className="w-full border px-4 py-2 rounded-lg h-40 resize-none"
                value={form.testimony}
                onChange={(e) =>
                  setForm({ ...form, testimony: e.target.value })
                }
                required
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block mb-2 font-medium">
                Upload a Photo (Optional)
              </label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setForm({
                    ...form,
                    photo: e.target.files?.[0] ?? null,
                  })
                }
                className="w-full"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-[#050E3C] text-white py-3 rounded-xl hover:opacity-90 transition"
            >
              {loading ? "Submitting..." : "Submit Testimony"}
            </button>
          </form>
        </div>

        {/* DISPLAY TESTIMONIES */}
        <h2 className="text-3xl font-bold mb-6">Recent Testimonies</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonies.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-2xl shadow"
            >
              {item.photo && (
                <img
                  src={item.photo}
                  className="w-full h-48 object-cover rounded-xl mb-4"
                />
              )}

              <h3 className="font-semibold text-xl">{item.name}</h3>

              <p className="text-gray-600 mt-2 whitespace-pre-line">
                {item.testimony.length > 250
                  ? item.testimony.slice(0, 250) + "..."
                  : item.testimony}
              </p>

              {item.testimony.length > 250 && (
                <button className="mt-3 text-blue-600 hover:underline">
                  Read More
                </button>
              )}
            </motion.div>
          ))}
        </div>

        {loadMoreVisible && (
          <button
            onClick={() => loadTestimonies()}
            className="block mx-auto mt-10 bg-gray-800 text-white px-6 py-3 rounded-xl hover:opacity-90"
          >
            Load More
          </button>
        )}
      </main>

      <Footer />
    </div>
  );
}
