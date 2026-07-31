import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, []);

  const loadOrder = async () => {
    try {
      const response = await api.get(`/orders/${id}`);
      setOrder(response.data);
    } catch (error) {
      console.error(error);
      alert("Gagal mengambil detail order");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (status) => {
  try {
    const response = await api.patch(`/orders/${id}`, {
      status,
    });

    console.log(response.data);

    alert("Status berhasil diperbarui");

    loadOrder();
  } catch (error) {
    console.error(error);

    console.log("Status Code:", error.response?.status);
    console.log("Response:", error.response?.data);

    alert(
      JSON.stringify(error.response?.data ?? "Terjadi kesalahan")
    );
  }
};

  const deleteOrder = async () => {
    const confirmDelete = window.confirm(
      "Apakah yakin ingin menghapus order ini?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/orders/${id}`);

      alert("Order berhasil dihapus");

      navigate("/orders");
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus order");
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-xl">
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="text-center py-10 text-xl">
        Order tidak ditemukan.
      </div>
    );
  }

  return (
        <div className="max-w-5xl mx-auto py-10">

      <Link
        to="/orders"
        className="text-amber-700 hover:underline"
      >
        ← Kembali ke Riwayat Pesanan
      </Link>

      <div className="bg-white rounded-xl shadow p-6 mt-4">

        <h1 className="text-3xl font-bold mb-5">
          Detail Order #{order.id}
        </h1>

        <p className="mb-2">
          <strong>Nama :</strong> {order.customerName}
        </p>

        <p className="mb-2">
          <strong>No HP :</strong> {order.phone}
        </p>

        <p className="mb-2">
          <strong>Alamat :</strong> {order.address}
        </p>

        <p className="mb-4">
          <strong>Status :</strong>{" "}
          <span className="font-semibold text-blue-600">
            {order.status}
          </span>
        </p>

        {/* Tombol Update Status */}
        <div className="flex flex-wrap gap-3 mb-6">

          <button
            onClick={() => updateStatus("Pending")}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
          >
            Pending
          </button>

          <button
            onClick={() => updateStatus("Processing")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Processing
          </button>

          <button
            onClick={() => updateStatus("Completed")}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
          >
            Completed
          </button>

          <button
            onClick={() => updateStatus("Cancelled")}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg"
          >
            Cancelled
          </button>

        </div>

        <p className="text-xl font-bold mb-5">
          Total : Rp{" "}
          {Number(order.totalPrice).toLocaleString("id-ID")}
        </p>

        <hr className="my-5" />

        <h2 className="text-xl font-bold mb-3">
          Daftar Menu
        </h2>

        <table className="w-full border border-gray-300">

          <thead className="bg-gray-100">

            <tr>
              <th className="border p-2">Menu</th>
              <th className="border p-2">Qty</th>
              <th className="border p-2">Harga</th>
              <th className="border p-2">Subtotal</th>
            </tr>

          </thead>

          <tbody>

            {order.items?.map((item) => (

              <tr key={item.id}>

                <td className="border p-2">
                  {item.product?.name}
                </td>

                <td className="border p-2 text-center">
                  {item.quantity}
                </td>

                <td className="border p-2">
                  Rp{" "}
                  {Number(item.price).toLocaleString("id-ID")}
                </td>

                <td className="border p-2">
                  Rp{" "}
                  {Number(item.subtotal).toLocaleString("id-ID")}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

        <div className="mt-8">

          <button
            onClick={deleteOrder}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg"
          >
            🗑 Hapus Order
          </button>

        </div>

      </div>

    </div>
  );
}

export default OrderDetail;