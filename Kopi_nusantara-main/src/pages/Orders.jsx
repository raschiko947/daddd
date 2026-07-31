import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const response = await api.get("/orders");
      setOrders(response.data);
    } catch (error) {
      console.error(error);
      alert("Gagal mengambil data order");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">
        Riwayat Pesanan
      </h1>

      {orders.length === 0 ? (

        <div className="bg-white rounded-xl shadow p-6">
          Belum ada pesanan.
        </div>

      ) : (

        orders.map((order) => (

          <div
            key={order.id}
            className="bg-white rounded-xl shadow p-6 mb-6"
          >

            <div className="flex justify-between">

              <h2 className="font-bold text-xl">
                Order #{order.id}
              </h2>

              <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full">
                {order.status}
              </span>

            </div>

            <div className="mt-5 space-y-2">

              <p>
                <strong>Nama :</strong> {order.customerName}
              </p>

              <p>
                <strong>No HP :</strong> {order.phone}
              </p>

              <p>
                <strong>Alamat :</strong> {order.address}
              </p>

              <p>
                <strong>Total :</strong>{" "}
                Rp {Number(order.totalPrice).toLocaleString("id-ID")}
              </p>

              <p>
                <strong>Tanggal :</strong>{" "}
                {new Date(order.createdAt).toLocaleString("id-ID")}
              </p>

            </div>

            <Link
              to={`/orders/${order.id}`}
              className="inline-block mt-5 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2 rounded-lg"
            >
              Detail
            </Link>

            

          </div>

        ))

      )}
    </div>
  );
}

export default Orders;