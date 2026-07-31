import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../context/AuthContext";

function Header({ onSearch }) {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [priceRange, setPriceRange] = useState("all");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (onSearch) {
      onSearch({
        query,
        category,
        priceRange,
      });
    }
  };

  const navClass = ({ isActive }) =>
    `relative px-5 py-2 rounded-full font-semibold transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-lg"
        : "text-amber-100 hover:bg-white/10 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#5A2E0C]/95 border-b border-amber-700 shadow-xl">

      <div className="max-w-7xl mx-auto px-6 py-5">

        {/* ================= TOP ================= */}

        <div className="flex items-center justify-between">

          {/* LOGO */}

          <NavLink
            to="/"
            className="flex items-center gap-4 group"
          >
            <div
              className="
              w-16
              h-16
              rounded-full
              bg-gradient-to-br
              from-amber-300
              to-orange-500
              flex
              items-center
              justify-center
              shadow-xl
              group-hover:rotate-12
              transition-all
              duration-300"
            >
              <span className="text-4xl">
                ☕
              </span>
            </div>

            <div>

              <h1 className="text-3xl font-black text-white tracking-wide font-serif">
                Kopi Nusantara
              </h1>

              <p className="text-sm text-amber-300 tracking-wider">
                Premium Coffee Experience
              </p>

            </div>

          </NavLink>

          {/* NAVIGATION */}

          <div className="flex items-center gap-8">

            <nav className="hidden lg:flex items-center gap-2">

              <NavLink
                to="/"
                className={navClass}
              >
                Home
              </NavLink>

              <NavLink
                to="/menu"
                className={navClass}
              >
                Menu
              </NavLink>

              <NavLink
                to="/about"
                className={navClass}
              >
                About
              </NavLink>

              <NavLink
                to="/blog"
                className={navClass}
              >
                Blog
              </NavLink>

              <NavLink
                to="/orders"
                className={navClass}
              >
                Orders
              </NavLink>

            </nav>
                        {/* ================= USER AUTH ================= */}

            <div className="flex items-center gap-4">

              {user ? (

                <div className="flex items-center gap-3">

                  {/* Avatar */}

                  <div
                    className="
                    w-11
                    h-11
                    rounded-full
                    bg-gradient-to-br
                    from-amber-400
                    to-orange-500
                    flex
                    items-center
                    justify-center
                    text-white
                    font-bold
                    shadow-lg"
                  >
                    {user.email.charAt(0).toUpperCase()}
                  </div>

                  {/* User */}

                  <div className="hidden md:block">

                    <p className="text-xs text-amber-300">
                      Selamat Datang
                    </p>

                    <p className="text-sm font-semibold text-white max-w-[180px] truncate">
                      {user.email}
                    </p>

                  </div>

                  {/* Logout */}

                  <button
                    onClick={logout}
                    className="
                    px-4
                    py-2
                    rounded-xl
                    bg-red-500
                    hover:bg-red-600
                    text-white
                    font-semibold
                    transition-all
                    duration-300
                    hover:scale-105"
                  >
                    Logout
                  </button>

                </div>

              ) : (

                <div className="flex items-center gap-3">

                  <NavLink
                    to="/login"
                    className="
                    px-5
                    py-2
                    rounded-xl
                    border
                    border-amber-300
                    text-amber-100
                    hover:bg-white/10
                    transition-all
                    duration-300"
                  >
                    Login
                  </NavLink>

                  <NavLink
                    to="/register"
                    className="
                    px-5
                    py-2
                    rounded-xl
                    bg-gradient-to-r
                    from-amber-500
                    to-orange-500
                    text-white
                    font-semibold
                    shadow-lg
                    hover:shadow-xl
                    hover:scale-105
                    transition-all
                    duration-300"
                  >
                    Register
                  </NavLink>

                </div>

              )}

              {/* ================= CART ================= */}

              <NavLink
                to="/cart"
                className="relative group"
              >

                <div
                  className="
                  w-12
                  h-12
                  rounded-full
                  bg-white/10
                  backdrop-blur-md
                  flex
                  items-center
                  justify-center
                  text-2xl
                  shadow-lg
                  transition-all
                  duration-300
                  group-hover:bg-amber-500
                  group-hover:scale-110"
                >
                  🛒
                </div>

                {totalItems > 0 && (

                  <span
                    className="
                    absolute
                    -top-2
                    -right-2
                    min-w-[24px]
                    h-6
                    px-1
                    rounded-full
                    bg-red-500
                    text-white
                    text-xs
                    font-bold
                    flex
                    items-center
                    justify-center
                    ring-2
                    ring-white
                    animate-pulse
                    "
                  >
                    {totalItems}
                  </span>

                )}

              </NavLink>

            </div>

            </div>

          </div>

              {/* ================= SEARCH BAR ================= */}

        <form
          onSubmit={handleSubmit}
          className="
          mt-6
          bg-white
          rounded-3xl
          shadow-xl
          border
          border-amber-100
          p-5
          flex
          flex-wrap
          gap-4
          items-center
          "
        >
          {/* SEARCH */}

          <div className="relative flex-1 min-w-[280px]">

            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl text-amber-500">
              🔍
            </span>

            <input
              type="text"
              placeholder="Cari kopi favorit kamu..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="
              w-full
              pl-14
              pr-5
              py-3
              rounded-2xl
              border
              border-gray-200
              outline-none
              transition-all
              duration-300
              focus:border-amber-500
              focus:ring-4
              focus:ring-amber-200
              "
            />

          </div>

          {/* CATEGORY */}

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
            px-5
            py-3
            rounded-2xl
            border
            border-gray-200
            outline-none
            transition-all
            duration-300
            focus:border-amber-500
            focus:ring-4
            focus:ring-amber-200
            "
          >
            <option value="all">☕ Semua Kategori</option>
            <option value="espresso">Espresso</option>
            <option value="manual-brew">Manual Brew</option>
            <option value="frappe">Frappe</option>
            <option value="non-coffee">Non Coffee</option>
          </select>

          {/* PRICE */}

          <select
            value={priceRange}
            onChange={(e) => setPriceRange(e.target.value)}
            className="
            px-5
            py-3
            rounded-2xl
            border
            border-gray-200
            outline-none
            transition-all
            duration-300
            focus:border-amber-500
            focus:ring-4
            focus:ring-amber-200
            "
          >
            <option value="all">💰 Semua Harga</option>
            <option value="cheap">Di bawah Rp25.000</option>
            <option value="mid">Rp25.000 - Rp40.000</option>
            <option value="premium">Di atas Rp40.000</option>
          </select>

          {/* BUTTON */}

          <button
            type="submit"
            className="
            px-8
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-amber-500
            to-orange-500
            text-white
            font-bold
            shadow-lg
            hover:shadow-xl
            hover:scale-105
            transition-all
            duration-300
            "
          >
            Cari
          </button>

        </form>

        {/* ================= INFO BAR ================= */}

        <div className="mt-6">

          <div
            className="
            bg-gradient-to-r
            from-[#5A2E0C]
            to-[#7B3F00]
            rounded-2xl
            px-6
            py-4
            text-amber-100
            flex
            flex-wrap
            justify-between
            items-center
            gap-4
            "
          >

            <div className="flex flex-wrap gap-6">

              <div className="flex items-center gap-2">
                <span>📍</span>
                <span>Magelang, Indonesia</span>
              </div>

              <div className="flex items-center gap-2">
                <span>📞</span>
                <span>+62 812-3456-7890</span>
              </div>

              <div className="flex items-center gap-2">
                <span>✉</span>
                <span>kopinusantara@gmail.com</span>
              </div>

            </div>

            <div className="font-serif italic text-amber-300">
              "Every Cup Tells a Story"
            </div>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Header;