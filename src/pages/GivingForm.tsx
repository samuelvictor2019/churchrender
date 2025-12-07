// src/pages/GivingForm.tsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

type DonationRecord = {
  id?: number;
  type: string;
  amount: number;
  currency: string;
  recurring: boolean;
  frequency?: string;
  name: string;
  email: string;
  phone?: string;
  message?: string;
  status?: "pending" | "confirmed";
  receipt_url?: string | null;
  created_at?: string;
};

const mockBankDetails = [
  { bank: "GTBank", account_name: "WaterGate Church", account_number: "0123456789" },
  { bank: "Zenith Bank", account_name: "WaterGate Church", account_number: "9876543210" },
];

const GivingForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [savedResponse, setSavedResponse] = useState<any>(null);
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  const donationTypeFromPage = searchParams.get("type") || "Tithes";

  const [donation, setDonation] = useState<DonationRecord>({
    type: donationTypeFromPage,
    amount: 5000,
    currency: "NGN",
    recurring: false,
    frequency: "monthly",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    setDonation((d) => ({ ...d, type: donationTypeFromPage }));
  }, [donationTypeFromPage]);

  const next = () => {
    setError(null);
    setStep((s) => s + 1);
  };
  const prev = () => {
    setError(null);
    setStep((s) => s - 1);
  };

  const createDonation = async (confirmImmediately = false) => {
    setSaving(true);
    setError(null);

    try {
      const form = new FormData();
      Object.entries(donation).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          form.append(key, String(value));
        }
      });

      form.append("status", confirmImmediately ? "confirmed" : "pending");
      if (receiptFile) form.append("receipt", receiptFile);

      const res = await fetch("/api/donations", { method: "POST", body: form });
      if (!res.ok) {
        throw new Error((await res.text()) || "Failed to submit donation");
      }

      const json = await res.json();
      setSavedResponse(json);
      setStep(6);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // ------------------------ STEP COMPONENTS ------------------------

  const Container = ({ children }: { children: React.ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white p-8 rounded-xl shadow-sm"
    >
      {children}
    </motion.div>
  );

  const StepOne = () => (
    <Container>
      <h2 className="text-2xl font-bold mb-6">Select Donation Type</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {["Tithes", "Offering", "Missions", "Welfare", "Building", "Other"].map((t) => (
          <button
            key={t}
            onClick={() => setDonation({ ...donation, type: t })}
            className={`py-3 px-4 rounded-lg border text-center transition ${
              donation.type === t ? "bg-[#050E3C] text-white" : "bg-gray-50"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button onClick={next} className="btn-primary">Next</button>
      </div>
    </Container>
  );

  const StepTwo = () => (
    <Container>
      <h2 className="text-2xl font-bold mb-6">Enter Donation Amount</h2>

      <div className="flex gap-3 flex-wrap">
        {[1000, 5000, 10000, 20000, 50000].map((p) => (
          <button
            key={p}
            onClick={() => setDonation({ ...donation, amount: p })}
            className={`py-2 px-4 rounded-lg border ${
              donation.amount === p ? "bg-[#050E3C] text-white" : "bg-gray-50"
            }`}
          >
            ₦{p.toLocaleString()}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label className="block mb-2 font-medium">Custom Amount</label>
        <input
          type="number"
          value={donation.amount}
          onChange={(e) => setDonation({ ...donation, amount: Number(e.target.value) })}
          className="input"
        />
      </div>

      <div className="mt-6 flex justify-between">
        <button onClick={prev} className="btn-secondary">Back</button>
        <button onClick={next} className="btn-primary">Next</button>
      </div>
    </Container>
  );

  const StepThree = () => (
    <Container>
      <h2 className="text-2xl font-bold mb-6">Your Details</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          placeholder="Full Name"
          value={donation.name}
          onChange={(e) => setDonation({ ...donation, name: e.target.value })}
          className="input"
        />
        <input
          placeholder="Email Address"
          value={donation.email}
          onChange={(e) => setDonation({ ...donation, email: e.target.value })}
          className="input"
        />
        <input
          placeholder="Phone (optional)"
          value={donation.phone}
          onChange={(e) => setDonation({ ...donation, phone: e.target.value })}
          className="input"
        />
        <input
          placeholder="Short Note (optional)"
          value={donation.message}
          onChange={(e) => setDonation({ ...donation, message: e.target.value })}
          className="input"
        />
      </div>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      <div className="mt-6 flex justify-between">
        <button onClick={prev} className="btn-secondary">Back</button>
        <button
          onClick={() => {
            if (!donation.name || !donation.email) {
              setError("Please fill in your name and email.");
              return;
            }
            next();
          }}
          className="btn-primary"
        >
          Next
        </button>
      </div>
    </Container>
  );

  const StepFour = () => (
    <Container>
      <h2 className="text-2xl font-bold mb-6">Review Your Donation</h2>

      <div className="space-y-2">
        <p><strong>Type:</strong> {donation.type}</p>
        <p><strong>Amount:</strong> ₦{donation.amount.toLocaleString()}</p>
        <p><strong>Recurring:</strong> {donation.recurring ? donation.frequency : "One-time"}</p>
        <p><strong>Name:</strong> {donation.name}</p>
        <p><strong>Email:</strong> {donation.email}</p>
        {donation.phone && <p><strong>Phone:</strong> {donation.phone}</p>}
        {donation.message && <p><strong>Message:</strong> {donation.message}</p>}
      </div>

      <div className="mt-6 flex justify-between">
        <button onClick={prev} className="btn-secondary">Back</button>
        <button onClick={next} className="btn-primary">Continue</button>
      </div>
    </Container>
  );

  const StepFive = () => (
    <Container>
      <h2 className="text-2xl font-bold mb-6">Bank Transfer Details</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {mockBankDetails.map((b, idx) => (
          <div key={idx} className="p-5 border rounded-lg shadow-sm">
            <h3 className="text-xl font-semibold">{b.bank}</h3>
            <p className="mt-2 text-sm"><strong>Account Name:</strong> {b.account_name}</p>
            <p className="text-sm"><strong>Account Number:</strong> {b.account_number}</p>

            <button
              onClick={() => {
                navigator.clipboard.writeText(b.account_number);
                alert("Account number copied");
              }}
              className="btn-primary mt-3"
            >
              Copy Number
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <label className="block mb-2 text-sm">Upload Payment Proof (optional)</label>
        <input type="file" accept="image/*,application/pdf"
          onChange={(e) => setReceiptFile(e.target.files?.[0] || null)}
        />
      </div>

      {error && <p className="text-red-500 mt-3">{error}</p>}

      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <button onClick={prev} className="btn-secondary">Back</button>

        <button
          onClick={() => createDonation(false)}
          disabled={saving}
          className="btn-success"
        >
          {saving ? "Submitting..." : "I Have Made the Transfer"}
        </button>

        <button
          onClick={() => createDonation(true)}
          disabled={saving}
          className="btn-primary"
        >
          {saving ? "Submitting..." : "Confirm Payment (Admin)"}
        </button>
      </div>
    </Container>
  );

  const StepSix = () => (
    <Container>
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-3">Thank You!</h2>
        <p>Your donation has been recorded.</p>

        {savedResponse && (
          <div className="bg-gray-50 p-4 rounded mt-4 text-left inline-block">
            <p><strong>ID:</strong> {savedResponse.id}</p>
            <p><strong>Status:</strong> {savedResponse.status}</p>
            {savedResponse.receipt_url && (
              <p>
                <a href={savedResponse.receipt_url} target="_blank" className="text-blue-600 underline">
                  View Receipt
                </a>
              </p>
            )}
          </div>
        )}

        <button
          onClick={() => {
            setStep(1);
            setSavedResponse(null);
          }}
          className="btn-primary mt-6"
        >
          Make Another Donation
        </button>
      </div>
    </Container>
  );

  // ------------------------ RENDER ------------------------

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-4xl mx-auto pt-32 pb-20 px-4">
        {step === 1 && <StepOne />}
        {step === 2 && <StepTwo />}
        {step === 3 && <StepThree />}
        {step === 4 && <StepFour />}
        {step === 5 && <StepFive />}
        {step === 6 && <StepSix />}
      </main>

      <Footer />
    </div>
  );
};

export default GivingForm;
