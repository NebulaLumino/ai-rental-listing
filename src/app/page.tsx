"use client";

import { useState } from "react";

const ACCENT = "cyan";

export default function RentalListingPage() {
  const [form, setForm] = useState({
    address: "",
    rentAmount: "",
    leaseTerm: "",
    availableDate: "",
    amenities: "",
    petPolicy: "",
  });
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-4">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="text-cyan-300 text-sm font-medium">AI-Powered</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Rental Property Listing & Lease Description</h1>
          <p className="text-gray-400 text-sm">Generate Craigslist/Zillow rental listings and lease descriptions</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-700/50 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Property Address</label>
            <input type="text" name="address" value={form.address} onChange={handleChange} required
              placeholder="123 Oak St, Apt 2B, City, State ZIP"
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Monthly Rent</label>
              <input type="text" name="rentAmount" value={form.rentAmount} onChange={handleChange} required
                placeholder="e.g. $2,400"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Lease Term</label>
              <select name="leaseTerm" value={form.leaseTerm} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500">
                <option value="">Select term...</option>
                <option value="Month-to-Month">Month-to-Month</option>
                <option value="6 Months">6 Months</option>
                <option value="12 Months">12 Months</option>
                <option value="18 Months">18 Months</option>
                <option value="24 Months">24 Months</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Available Date</label>
              <input type="date" name="availableDate" value={form.availableDate} onChange={handleChange} required
                className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Amenities</label>
            <textarea name="amenities" value={form.amenities} onChange={handleChange} rows={3}
              placeholder="e.g. In-unit laundry, Parking included, Pool, Gym, Dishwasher, Balcony, Pet-friendly..."
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500 resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Pet Policy</label>
            <select name="petPolicy" value={form.petPolicy} onChange={handleChange} required
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500">
              <option value="">Select policy...</option>
              <option value="No Pets">No Pets Allowed</option>
              <option value="Cats Only">Cats Only</option>
              <option value="Small Dogs Only">Small Dogs Only</option>
              <option value="Dogs Allowed">Dogs Allowed (all sizes)</option>
              <option value="Cats & Dogs Allowed">Cats & Dogs Allowed</option>
              <option value="Negotiable">Negotiable / Case by Case</option>
            </select>
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-3 rounded-lg font-semibold text-white bg-cyan-600 hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
            {loading ? (
              <><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>Generating Listing…</>
            ) : "Generate Rental Listing & Lease Description"}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-4 bg-red-900/30 border border-red-700/50 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {result && (
          <div className="mt-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
              <h2 className="text-lg font-semibold text-white">Generated Rental Listing</h2>
            </div>
            <div className="bg-gray-900/80 border border-cyan-500/30 rounded-2xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">
                {result.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) return <h3 key={i} className="text-cyan-300 font-bold text-base mt-4 mb-2">{line.replace("## ", "")}</h3>;
                  if (line.startsWith("**")) return <p key={i} className="font-semibold text-white mt-2">{line}</p>;
                  return <p key={i} className="mb-1 leading-relaxed">{line || "\u00A0"}</p>;
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
