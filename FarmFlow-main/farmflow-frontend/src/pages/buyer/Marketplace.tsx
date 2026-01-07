import React, { useEffect, useState } from "react";
import api from "../../utils/api";
import logo from "../../assets/logo.jpg"; // import your logo

interface Product {
  id: number;
  name: string;
  price: number;
  quantity_available: number;
  category: string;
  unit: string;
  seller: string;
  image?: string | null;
}

type PaymentState = {
  open: boolean;
  product?: Product;
  deliveryAddress?: string;
  phone?: string;
  paymentMode?: "SCAN" | "COD";
  orderId?: number;
  orderNumber?: string;
  amount?: number;
  upiUri?: string;
  qrDataUrl?: string;
  showReceipt?: boolean;
};

const Marketplace: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [pay, setPay] = useState<PaymentState>({ open: false });
  const [notes, setNotes] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async (query = "") => {
    try {
      const res = await api.get(`/products?status=ACTIVE&q=${encodeURIComponent(query)}`);
      setProducts(res.data?.data || []);
    } catch (err) {
      console.error("❌ Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(search);
  };

  const handleBuyClick = (product: Product) => {
    setPay({
      open: true,
      product,
    });
  };

  const handlePayment = async (
    deliveryAddress: string,
    phone: string,
    paymentMode: "SCAN" | "COD"
  ) => {
    if (!pay.product) return;

    try {
      const orderRes = await api.post("/orders", {
        product_id: pay.product.id,
        quantity: 1,
        notes: notes || null,
        delivery_address: deliveryAddress,
        phone,
      });

      const { orderId, orderNumber, totalAmount } = orderRes.data?.data || {};

      if (!orderId) {
        alert("Order created, but missing order id.");
        return;
      }

      if (paymentMode === "SCAN") {
        const payRes = await api.post("/payments/initiate", { order_id: orderId });
        const { paymentId, upiUri, qrDataUrl, amount } = payRes.data?.data || {};

        setPay({
          open: true,
          product: pay.product,
          deliveryAddress,
          phone,
          paymentMode,
          orderId,
          orderNumber,
          amount: amount ?? totalAmount,
          upiUri,
          qrDataUrl,
          showReceipt: false,
        });
      } else if (paymentMode === "COD") {
        setPay({
          open: true,
          product: pay.product,
          deliveryAddress,
          phone,
          paymentMode,
          orderId,
          orderNumber,
          amount: totalAmount,
          showReceipt: true,
        });
      }

      setNotes("");
    } catch (err) {
      console.error("❌ Error placing order / initiating payment:", err);
      alert("Failed to place order or initiate payment");
    }
  };

  const confirmPayment = () => {
    setPay((prev) => ({ ...prev, showReceipt: true }));
    fetchProducts();
  };

  if (loading) return <p className="p-6">Loading products...</p>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-green-700">🌾 Marketplace</h1>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="border px-4 py-2 rounded-lg w-full shadow-sm focus:ring-2 focus:ring-green-500"
        />
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700">
          Search
        </button>
      </form>

      {/* Notes */}
      <div className="mt-4">
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add order notes (optional)..."
          className="border px-4 py-2 rounded-lg w-full shadow-sm focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="border rounded-xl bg-white shadow-md hover:shadow-lg transition overflow-hidden flex flex-col"
          >
            {p.image ? (
              <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
            ) : (
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                No Image Available
              </div>
            )}

            <div className="p-4 flex flex-col flex-grow">
              <h2 className="font-semibold text-lg">{p.name}</h2>
              <p className="text-sm text-gray-600 mb-1">
                {p.category} · {p.unit}
              </p>
              <p className="font-bold text-green-700 text-lg mb-1">₹{p.price}</p>
              <p className="text-sm">Available: {p.quantity_available}</p>
              <p className="text-sm text-gray-500 mb-3">Seller: {p.seller}</p>

              <button
                onClick={() => handleBuyClick(p)}
                className="mt-auto bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full transition"
              >
                Buy
              </button>
            </div>
          </div>
        ))}
        {products.length === 0 && (
          <p className="col-span-full text-gray-500 text-center">No products found</p>
        )}
      </div>

      {/* Payment / Delivery / Receipt Modal */}
      {pay.open && pay.product && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 overflow-auto">
            {/* Step 1: Enter delivery and payment */}
            {!pay.paymentMode && (
              <>
                <h2 className="text-xl font-bold mb-4">Enter Complete Address</h2>
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full border px-4 py-2 rounded-lg mb-3"
                  onChange={(e) => setPay((prev) => ({ ...prev, deliveryAddress: e.target.value }))}
                />
                <h2 className="text-xl font-bold mb-4"></h2>
                <input
                  type="text"
                  placeholder="Enter Pincode"
                  className="w-full border px-4 py-2 rounded-lg mb-3"
                  onChange={(e) => setPay((prev) => ({ ...prev, deliveryAddress: e.target.value }))}
                />
                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full border px-4 py-2 rounded-lg mb-3"
                  onChange={(e) => setPay((prev) => ({ ...prev, phone: e.target.value }))}
                />
                <h3 className="text-lg font-semibold mb-2">Select Payment Mode</h3>
                <div className="flex gap-4">
                  <button
                    onClick={() => handlePayment(pay.deliveryAddress || "", pay.phone || "", "SCAN")}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                  >
                    Scan & Pay
                  </button>
                  <button
                    onClick={() => handlePayment(pay.deliveryAddress || "", pay.phone || "", "COD")}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg"
                  >
                    Cash on Delivery
                  </button>
                </div>
              </>
            )}

            {/* Step 2: Scan & Pay */}
            {pay.paymentMode === "SCAN" && !pay.showReceipt && (
              <>
                <h2 className="text-xl font-bold mb-4">Scan QR / Pay via UPI</h2>
                <p className="mb-3">Amount: ₹{pay.amount}</p>
                <img src={pay.qrDataUrl} alt="QR Code" className="w-64 h-64 mx-auto mb-4" />
                <a href={pay.upiUri} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  Open UPI App
                </a>
                <button
                  onClick={confirmPayment}
                  className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full"
                >
                  Confirm Payment
                </button>
              </>
            )}

            {/* Step 3: Show Receipt */}
            {pay.showReceipt && (
              <div className="border p-4 rounded-lg bg-green-50 text-gray-900">
                <div className="flex items-center gap-2 mb-4">
                  <img src={logo} alt="Logo" className="h-10 w-10" />

                  {/* <img src="/logo.jpg" alt="Logo" className="h-10 w-10" /> */}
                  <h2 className="text-2xl font-bold text-green-700">Digital Agriculture Marketplace</h2>
                </div>
                <p className="text-lg font-semibold text-green-700 mb-2">✅ Order Placed Successfully!</p>
                <p><strong>Order Number:</strong> {pay.orderNumber}</p>
                <p><strong>Product:</strong> {pay.product.name}</p>
                <p><strong>Category:</strong> {pay.product.category}</p>
                <p><strong>Price:</strong> ₹{pay.amount}</p>
                <p><strong>Seller:</strong> {pay.product.seller}</p>
                <p><strong>Delivery Address:</strong> {pay.deliveryAddress}</p>
                <p><strong>Phone:</strong> {pay.phone}</p>
                <p><strong>Payment Mode:</strong> {pay.paymentMode}</p>
                <button
                  onClick={() => setPay({ open: false })}
                  className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full"
                >
                  Close Receipt
                </button>
              </div>
            )}

            <button
              onClick={() => setPay({ open: false })}
              className="mt-4 text-gray-500 underline"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
