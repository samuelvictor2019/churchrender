// src/pages/GivingForm.tsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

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
  const [donation, setDonation] = useState<DonationRecord>({
    type: "Tithes",
    amount: 5000,
    currency: "NGN",
    recurring: false,
    frequency: "monthly",
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [receiptFile, setReceiptFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedResponse, setSavedResponse] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  function next() {
    setError(null);
    setStep((s) => Math.min(6, s + 1));
  }
  function prev() {
    setError(null);
    setStep((s) => Math.max(1, s - 1));
  }

  const createDonation = async (confirmImmediately = false) => {
    setSaving(true);
    setError(null);

    try {
      const form = new FormData();
      form.append("type", donation.type);
      form.append("amount", String(donation.amount));
      form.append("currency", donation.currency);
      form.append("recurring", String(Boolean(donation.recurring)));
      form.append("frequency", donation.frequency || "");
      form.append("name", donation.name);
      form.append("email", donation.email);
      if (donation.phone) form.append("phone", donation.phone);
      if (donation.message) form.append("message", donation.message);
      form.append("status", confirmImmediately ? "confirmed" : "pending");
      if (receiptFile) form.append("receipt", receiptFile);

      const res = await fetch("/api/donations", {
        method: "POST",
        body: form,
      });

      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Failed to submit donation");
      }
      const json = await res.json();
      setSavedResponse(json);
      setStep(6); // show thank you / confirmation
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setSaving(false);
    }
  };

  // small UI pieces
  const StepOne = () => (
    <div>
      <h2 className="text-3xl font-bold mb-4">Select Donation Type</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {["Tithes", "Offering", "Missions", "Welfare", "Building", "Other"].map((t) => (
          <motion.button
            key={t}
            whileTap={{ scale: 0.98 }}
            onClick={() => setDonation({ ...donation, type: t })}
            className={`py-3 px-4 rounded-lg border ${
              donation.type === t ? "bg-[#050E3C] text-white" : "bg-white"
            }`}
          >
            {t}
          </motion.button>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <button onClick={next} className="px-6 py-3 rounded bg-[#050E3C] text-white">
          Next
        </button>
      </div>
    </div>
  );

  const StepTwo = () => (
    <div>
      <h2 className="text-3xl font-bold mb-4">Enter Amount</h2>
      <div className="flex gap-3 flex-wrap">
        {[1000, 5000, 10000, 20000, 50000].map((p) => (
          <button
            key={p}
            onClick={() => setDonation({ ...donation, amount: p })}
            className={`py-2 px-4 rounded-lg border ${donation.amount === p ? "bg-[#050E3C] text-white" : "bg-white"}`}
          >
            ₦{p.toLocaleString()}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <label className="block mb-2">Custom amount</label>
        <input
          type="number"
          value={donation.amount}
          onChange={(e) => setDonation({ ...donation, amount: Number(e.target.value) })}
          className="border rounded px-3 py-2 w-48"
        />
      </div>

      <div className="mt-4">
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            checked={donation.recurring}
            onChange={(e) => setDonation({ ...donation, recurring: e.target.checked })}
          />
          <span>Make this a recurring donation</span>
        </label>
      </div>

      {donation.recurring && (
        <div className="mt-3">
          <label>Frequency</label>
          <select
            value={donation.frequency}
            onChange={(e) => setDonation({ ...donation, frequency: e.target.value })}
            className="border rounded px-3 py-2 ml-3"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="annually">Annually</option>
          </select>
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <button onClick={prev} className="px-6 py-3 rounded border">Back</button>
        <button onClick={next} className="px-6 py-3 rounded bg-[#050E3C] text-white">Next</button>
      </div>
    </div>
  );

  const StepThree = () => (
    <div>
      <h2 className="text-3xl font-bold mb-4">Your Details</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          placeholder="Full name"
          value={donation.name}
          onChange={(e) => setDonation({ ...donation, name: e.target.value })}
          className="border rounded px-3 py-2"
        />
        <input
          placeholder="Email address"
          value={donation.email}
          onChange={(e) => setDonation({ ...donation, email: e.target.value })}
          className="border rounded px-3 py-2"
        />
        <input
          placeholder="Phone (optional)"
          value={donation.phone}
          onChange={(e) => setDonation({ ...donation, phone: e.target.value })}
          className="border rounded px-3 py-2"
        />
        <input
          placeholder="Short note (optional)"
          value={donation.message}
          onChange={(e) => setDonation({ ...donation, message: e.target.value })}
          className="border rounded px-3 py-2"
        />
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={prev} className="px-6 py-3 rounded border">Back</button>
        <button
          onClick={() => {
            if (!donation.name || !donation.email || !donation.amount) {
              setError("Please provide name, email and amount.");
              return;
            }
            next();
          }}
          className="px-6 py-3 rounded bg-[#050E3C] text-white"
        >
          Next
        </button>
      </div>
      {error && <div className="text-red-500 mt-3">{error}</div>}
    </div>
  );

  const StepFour = () => (
    <div>
      <h2 className="text-3xl font-bold mb-4">Review Donation</h2>

      <div className="bg-white p-6 rounded shadow mb-4">
        <p><strong>Type:</strong> {donation.type}</p>
        <p><strong>Amount:</strong> ₦{donation.amount?.toLocaleString()}</p>
        <p><strong>Recurring:</strong> {donation.recurring ? `${donation.frequency}` : "One time"}</p>
        <p><strong>Name:</strong> {donation.name}</p>
        <p><strong>Email:</strong> {donation.email}</p>
        {donation.phone && <p><strong>Phone:</strong> {donation.phone}</p>}
        {donation.message && <p><strong>Note:</strong> {donation.message}</p>}
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={prev} className="px-6 py-3 rounded border">Back</button>
        <button onClick={next} className="px-6 py-3 rounded bg-[#050E3C] text-white">Show Bank Details</button>
      </div>
    </div>
  );

  const StepFive = () => (
    <div>
      <h2 className="text-3xl font-bold mb-4">Bank Transfer Details</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {mockBankDetails.map((b, idx) => (
          <div key={idx} className="p-6 bg-white rounded shadow">
            <h3 className="text-xl font-semibold mb-2">{b.bank}</h3>
            <p><strong>Account Name:</strong> {b.account_name}</p>
            <p><strong>Account Number:</strong> {b.account_number}</p>
            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(b.account_number);
                  alert("Account number copied");
                }}
                className="px-4 py-2 rounded bg-[#050E3C] text-white"
              >
                Copy Account Number
              </button>
              {/* QR/receipt upload could be added here */}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <p className="text-sm text-gray-600">After you complete the bank transfer, you may optionally upload a proof of payment (receipt/image). Then click "I Have Made The Transfer".</p>

        <div className="mt-3">
          <label className="block mb-2">Upload payment proof (optional)</label>
          <input type="file" accept="image/*,application/pdf" onChange={(e) => {
            const f = e.target.files?.[0] ?? null;
            setReceiptFile(f);
          }} />
        </div>

        <div className="mt-6 flex gap-3">
          <button onClick={prev} className="px-6 py-3 rounded border">Back</button>
          <button
            onClick={() => createDonation(false)}
            className="px-6 py-3 rounded bg-green-600 text-white"
            disabled={saving}
          >
            {saving ? "Saving..." : "I Have Made The Transfer"}
          </button>
          {/* <button
            onClick={() => createDonation(true)}
            className="px-6 py-3 rounded bg-[#050E3C] text-white"
            disabled={saving}
          >
            {saving ? "Saving..." : "I Confirm I've Paid & Mark Confirmed (Admin use only)"}
          </button> */}
        </div>

        {error && <div className="text-red-500 mt-3">{error}</div>}
      </div>
    </div>
  );

  const StepSix = () => (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Thank you!</h2>
      <p className="mb-4">Your donation intent has been recorded. A church staff will verify your payment and confirm shortly.</p>

      {savedResponse && savedResponse.id && (
        <div className="bg-white p-4 rounded shadow inline-block text-left">
          <p><strong>Donation ID:</strong> {savedResponse.id}</p>
          <p><strong>Status:</strong> {savedResponse.status}</p>
          {savedResponse.receipt_url && <p><strong>Receipt:</strong> <a className="text-blue-600" href={savedResponse.receipt_url} target="_blank" rel="noreferrer">View</a></p>}
        </div>
      )}

      <div className="mt-6">
        <button onClick={() => { setStep(1); setSavedResponse(null); }} className="px-6 py-3 rounded bg-[#050E3C] text-white">Make Another Donation</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">

      <main className="max-w-4xl mx-auto py-16 px-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="bg-white rounded-xl shadow p-8">
            {step === 1 && <StepOne />}
            {step === 2 && <StepTwo />}
            {step === 3 && <StepThree />}
            {step === 4 && <StepFour />}
            {step === 5 && <StepFive />}
            {step === 6 && <StepSix />}
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default GivingForm;
