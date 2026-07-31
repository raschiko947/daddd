import { useState } from "react";
import { useCart } from "../CartContext";

const MenuCard = ({ item }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const { addToCart } = useCart();

  const categoryLabel = {
    espresso: "Espresso",
    "manual-brew": "Manual Brew",
    frappe: "Frappe",
    "non-coffee": "Non Coffee",
  };

  const handleAddToCart = () => {
    addToCart(item);

    setAddedToCart(true);

    setTimeout(() => {
      setAddedToCart(false);
    }, 1500);
  };

  return (
    <div
      className="
      group
      bg-white
      rounded-3xl
      overflow-hidden
      border
      border-amber-100
      shadow-md
      hover:shadow-2xl
      hover:-translate-y-3
      transition-all
      duration-500
      flex
      flex-col
      "
    >
      {/* ================= IMAGE ================= */}

      <div className="relative h-72 overflow-hidden">

        <img
          src={item.image}
          alt={item.name}
          className="
          w-full
          h-full
          object-cover
          transition-all
          duration-700
          group-hover:scale-110
          "
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/600x400/d9993a/ffffff?text=Coffee";
          }}
        />

        {/* Dark Overlay */}

        <div
          className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black/70
          via-black/20
          to-transparent
          "
        />

        {/* Best Seller */}

        {item.popular && (
          <div
            className="
            absolute
            top-4
            left-4
            bg-gradient-to-r
            from-orange-500
            to-amber-500
            text-white
            px-4
            py-2
            rounded-full
            text-xs
            font-bold
            shadow-lg
            "
          >
            🔥 Best Seller
          </div>
        )}

        {/* Wishlist */}

        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="
          absolute
          top-4
          right-4
          w-12
          h-12
          rounded-full
          bg-white/90
          backdrop-blur-md
          shadow-lg
          flex
          items-center
          justify-center
          hover:scale-110
          transition-all
          duration-300
          "
        >
          <span
            className={`text-2xl transition-all ${
              isWishlisted
                ? "text-red-500"
                : "text-gray-400"
            }`}
          >
            ♥
          </span>
        </button>

        {/* Product Name */}

        <div className="absolute bottom-6 left-6">

          <h2 className="text-3xl font-bold text-white drop-shadow-lg">
            {item.name}
          </h2>

          <p className="text-white/90 mt-1">
            Freshly Brewed Coffee
          </p>

        </div>

      </div>

      {/* ================= CONTENT ================= */}

      <div className="p-6 flex-1 flex flex-col">

                {/* ================= CATEGORY & RATING ================= */}

        <div className="flex items-center justify-between mb-5">

          <span
            className="
            inline-flex
            items-center
            gap-2
            px-4
            py-2
            rounded-full
            bg-amber-50
            text-amber-700
            text-sm
            font-semibold
            border
            border-amber-200
            "
          >
            ☕ {categoryLabel[item.category] || item.category}
          </span>

          <div
            className="
            flex
            items-center
            gap-2
            bg-yellow-50
            border
            border-yellow-200
            px-3
            py-2
            rounded-full
            "
          >
            <span className="text-yellow-500 text-lg">
              ⭐
            </span>

            <span className="font-bold text-amber-700">
              {item.rating}
            </span>
          </div>

        </div>

        {/* ================= DESCRIPTION ================= */}

        <p
          className="
          text-gray-600
          leading-7
          text-sm
          line-clamp-3
          flex-1
          "
        >
          {item.description}
        </p>

        {/* Divider */}

        <hr className="my-6 border-amber-100" />

        {/* ================= PRICE ================= */}

        <div className="flex items-end justify-between">

          <div>

            <p className="text-xs uppercase tracking-[3px] text-gray-400">
              Harga
            </p>

            <h2 className="text-3xl font-extrabold text-[#7B3F00] mt-2">
              Rp {Number(item.price).toLocaleString("id-ID")}
            </h2>

          </div>

          <div
            className="
            bg-green-100
            text-green-700
            text-sm
            font-semibold
            px-3
            py-2
            rounded-full
            "
          >
            ✓ Ready
          </div>

        </div>

                {/* ================= BUTTON ================= */}

        <button
          onClick={handleAddToCart}
          className={`
            mt-8
            w-full
            py-4
            rounded-2xl
            font-bold
            text-lg
            shadow-lg
            transition-all
            duration-300
            active:scale-95
            ${
              addedToCart
                ? "bg-green-500 text-white"
                : "bg-gradient-to-r from-amber-600 to-orange-500 hover:from-orange-500 hover:to-amber-600 text-white hover:scale-105"
            }
          `}
        >
          {addedToCart ? (
            <span className="flex items-center justify-center gap-2">
              ✅ Berhasil Ditambahkan
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              🛒 Tambah ke Keranjang
            </span>
          )}
        </button>

      </div>

    </div>
  );
};

export default MenuCard;