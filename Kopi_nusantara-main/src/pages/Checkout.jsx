import { useState } from "react";
import { useCart } from "../CartContext";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const { cart, totalPrice, clearCart } = useCart();

  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    address: "",
    note: "",
    paymentMethod: "Cash",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleCheckout = async () => {
    if (!form.customerName || !form.phone || !form.address) {
      alert("Nama, Nomor HP, dan Alamat wajib diisi.");
      return;
    }

    if (cart.length === 0) {
      alert("Keranjang masih kosong.");
      return;
    }

    try {
      const payload = {
        customerName: form.customerName,
        phone: form.phone,
        address: form.address,
        note: form.note,
        paymentMethod: form.paymentMethod,
        items: cart.map((item) => ({
          id: item.id,
          quantity: item.quantity,
        })),
      };

      console.log("Payload Checkout:");
      console.log(payload);

      // ✅ SUDAH DIPERBAIKI
      const response = await api.post("/checkout", payload);

      console.log(response.data);

      alert("Checkout berhasil!");

      clearCart();

      navigate("/");

    } catch (error) {
      console.error(error);

      if (error.response) {
        alert(
          typeof error.response.data.message === "string"
            ? error.response.data.message
            : JSON.stringify(error.response.data.message)
        );
      } else {
        alert("Tidak dapat terhubung ke server.");
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <h1 className="text-4xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* FORM */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-bold text-xl mb-5">
            Informasi Customer
          </h2>

          <input
            name="customerName"
            placeholder="Nama Lengkap"
            className="w-full border rounded-lg p-3 mb-4"
            value={form.customerName}
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Nomor HP"
            className="w-full border rounded-lg p-3 mb-4"
            value={form.phone}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Alamat"
            className="w-full border rounded-lg p-3 mb-4"
            rows="4"
            value={form.address}
            onChange={handleChange}
          />

          <textarea
            name="note"
            placeholder="Catatan"
            className="w-full border rounded-lg p-3 mb-4"
            rows="3"
            value={form.note}
            onChange={handleChange}
          />

          <select
            name="paymentMethod"
            className="w-full border rounded-lg p-3"
            value={form.paymentMethod}
            onChange={handleChange}
          >
            <option value="Cash">Cash</option>
            <option value="Transfer">Transfer</option>
            <option value="QRIS">QRIS</option>
          </select>

        </div>

        {/* RINGKASAN */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="font-bold text-xl mb-5">
            Ringkasan Pesanan
          </h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between mb-3"
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                Rp {(Number(item.price) * item.quantity).toLocaleString("id-ID")}
              </span>
            </div>
          ))}

          <hr className="my-5" />

          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>

            <span>
              Rp {totalPrice.toLocaleString("id-ID")}
            </span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl mt-8"
          >
            Bayar Sekarang
          </button>

        </div>

      </div>
    </div>
  );
}

export default Checkout;