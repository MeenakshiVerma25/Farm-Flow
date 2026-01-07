import React, { useState } from "react";
import axios from "axios";

interface PredictRequest {
  state_name: string;
  district_name: string;
  market_name: string;
  commodity_name: string;
  variety: string;
  date: string;
}

interface PredictResponse {
  min_price: number;
  max_price: number;
  modal_price: number;
}

const GetProductPriceAIModal: React.FC = () => {
  const [form, setForm] = useState<PredictRequest>({
    state_name: "",
    district_name: "",
    market_name: "",
    commodity_name: "",
    variety: "",
    date: "",
  });

  const [result, setResult] = useState<PredictResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await axios.post<PredictResponse>(
        "http://127.0.0.1:8000/predict",
        form
      );
      setResult(res.data);
    } catch (err) {
      console.error("❌ Error fetching AI price:", err);
      alert("Failed to fetch price. Check API server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Trigger Button */}
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
      >
        Get Product Price from AI
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg p-6 rounded-xl shadow-lg relative">
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-4">AI Price Prediction</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                name="state_name"
                placeholder="State Name"
                value={form.state_name}
                onChange={handleChange}
                className="border p-2 w-full rounded"
                required
              />
              <input
                name="district_name"
                placeholder="District Name"
                value={form.district_name}
                onChange={handleChange}
                className="border p-2 w-full rounded"
                required
              />
              <input
                name="market_name"
                placeholder="Market Name"
                value={form.market_name}
                onChange={handleChange}
                className="border p-2 w-full rounded"
                required
              />
              <input
                name="commodity_name"
                placeholder="Commodity Name"
                value={form.commodity_name}
                onChange={handleChange}
                className="border p-2 w-full rounded"
                required
              />
              <input
                name="variety"
                placeholder="Variety"
                value={form.variety}
                onChange={handleChange}
                className="border p-2 w-full rounded"
                required
              />
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className="border p-2 w-full rounded"
                required
              />

              <button
                type="submit"
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
                disabled={loading}
              >
                {loading ? "Predicting..." : "Get Price"}
              </button>
            </form>

            {/* Result */}
            {result && (
              <div className="mt-5 p-4 border rounded bg-gray-50">
                <h3 className="font-semibold text-lg mb-2">Predicted Prices</h3>
                <p>🟡 Modal Price (per Quintal): ₹{result.modal_price.toFixed(2)}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default GetProductPriceAIModal;
