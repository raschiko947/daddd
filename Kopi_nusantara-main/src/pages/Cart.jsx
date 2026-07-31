import { useCart } from "../CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    totalPrice,
  } = useCart();
  if (cart.length === 0) {

    return (

      <div className="max-w-6xl mx-auto py-20 text-center">

        <h1 className="text-3xl font-bold text-gray-700">

          Keranjang Kosong

        </h1>

        <p className="text-gray-500 mt-3">

          Yuk pilih kopi favoritmu ☕

        </p>

      </div>

    );

  }

  return (

    <div className="max-w-6xl mx-auto py-10">

      <h1 className="text-4xl font-bold mb-8">

        Keranjang Belanja

      </h1>

      {cart.map(item => (

        <div
          key={item.id}
          className="flex justify-between items-center bg-white rounded-xl shadow p-5 mb-5"
        >

          <div className="flex gap-5">

            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 rounded-lg object-cover"
            />

            <div>

              <h2 className="text-xl font-bold">

                {item.name}

              </h2>

              <p className="text-gray-500">

                Rp {item.price.toLocaleString("id-ID")}

              </p>

            </div>

          </div>

          <div className="flex items-center gap-3">

            <button
              onClick={() => decreaseQty(item.id)}
              className="bg-gray-200 w-8 h-8 rounded"
            >
              -

            </button>

            <span className="font-bold">

              {item.quantity}

            </span>

            <button
              onClick={() => increaseQty(item.id)}
              className="bg-gray-200 w-8 h-8 rounded"
            >
              +

            </button>

          </div>

          <div className="text-right">

            <h2 className="font-bold text-lg">

              Rp {(item.quantity * item.price).toLocaleString("id-ID")}

            </h2>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-red-500 mt-2"
            >

              Hapus

            </button>

          </div>

        </div>

      ))}

      <div className="mt-10 bg-amber-100 rounded-xl p-6 flex justify-between items-center">

        <h2 className="text-2xl font-bold">

          Total

        </h2>

        <h2 className="text-3xl font-bold text-amber-700">

          Rp {totalPrice.toLocaleString("id-ID")}

        </h2>

      </div>

      <div className="mt-8 text-right">

       <button
          onClick={() => navigate("/checkout")}
            className="
            bg-amber-600
            hover:bg-amber-500
            text-white
            px-8
            py-3
            rounded-xl
            font-bold
  "
>
  Checkout
</button>

      </div>

    </div>

  );

}

export default Cart;