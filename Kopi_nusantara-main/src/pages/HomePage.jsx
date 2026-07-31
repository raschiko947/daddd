import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import MenuCard from "../components/MenuCard";
import { menuData } from "../data/menuData";

const HomePage = ({ searchFilters }) => {
  const [filteredMenu, setFilteredMenu] = useState(menuData);
  const [activeCategory, setActiveCategory] = useState("all");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (!searchFilters) {
      setFilteredMenu(menuData);
      return;
    }

    let result = menuData;

    if (searchFilters.query) {
      result = result.filter(
        (item) =>
          item.name
            .toLowerCase()
            .includes(searchFilters.query.toLowerCase()) ||
          item.description
            .toLowerCase()
            .includes(searchFilters.query.toLowerCase())
      );
    }

    if (
      searchFilters.category &&
      searchFilters.category !== "all"
    ) {
      result = result.filter(
        (item) => item.category === searchFilters.category
      );
    }

    if (
      searchFilters.priceRange &&
      searchFilters.priceRange !== "all"
    ) {
      result = result.filter((item) => {
        if (searchFilters.priceRange === "cheap")
          return item.price < 25000;

        if (searchFilters.priceRange === "mid")
          return (
            item.price >= 25000 &&
            item.price <= 40000
          );

        if (searchFilters.priceRange === "premium")
          return item.price > 40000;

        return true;
      });
    }

    setFilteredMenu(result);
  }, [searchFilters]);

  const categories = [
    { id: "all", label: "Semua" },
    { id: "espresso", label: "☕ Espresso" },
    { id: "manual-brew", label: "🫖 Manual Brew" },
    { id: "frappe", label: "🥤 Frappe" },
    { id: "non-coffee", label: "🍵 Non Coffee" },
  ];

  const displayedMenu =
    activeCategory === "all"
      ? filteredMenu
      : filteredMenu.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main>

      {/* HERO */}
      <section
        className={`bg-stone-50 py-20 px-4 transition-all duration-700 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-4"
        }`}
      >
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left */}
            <div>

              <p className="text-amber-600 uppercase tracking-[4px] text-sm font-semibold mb-4">
                Welcome to
              </p>

              <h1 className="text-5xl md:text-6xl font-bold font-serif leading-tight text-[#5A2E0C]">
                Kopi Terbaik dari
                <br />
                Bumi Nusantara
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mt-6 max-w-lg">
                Kami menghadirkan pengalaman minum kopi yang
                otentik menggunakan biji kopi pilihan dari
                petani terbaik Indonesia dengan cita rasa yang
                khas di setiap cangkir.
              </p>

              <div className="flex flex-wrap gap-4 mt-10">

                <Link
                  to="/menu"
                  className="
                  px-8
                  py-3
                  rounded-xl
                  bg-gradient-to-r
                  from-amber-500
                  to-orange-500
                  hover:from-orange-500
                  hover:to-amber-600
                  text-white
                  font-semibold
                  shadow-lg
                  hover:shadow-xl
                  transition-all
                  duration-300
                  hover:scale-105"
                >
                  ☕ Lihat Menu
                </Link>

                <Link
                  to="/about"
                  className="
                  px-8
                  py-3
                  rounded-xl
                  border-2
                  border-amber-500
                  text-amber-700
                  font-semibold
                  hover:bg-amber-500
                  hover:text-white
                  transition-all
                  duration-300"
                >
                  Tentang Kami
                </Link>

              </div>

              {/* Stats */}

              <div className="flex gap-10 mt-12">

                <div>
                  <h3 className="text-4xl font-bold text-amber-500">
                    50+
                  </h3>
                  <p className="text-gray-500">
                    Varian Kopi
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-amber-500">
                    4.9★
                  </h3>
                  <p className="text-gray-500">
                    Rating
                  </p>
                </div>

                <div>
                  <h3 className="text-4xl font-bold text-amber-500">
                    10K+
                  </h3>
                  <p className="text-gray-500">
                    Pelanggan
                  </p>
                </div>

              </div>

            </div>

            {/* Right */}

            <div className="hidden lg:flex justify-center">

              <div className="relative">

                <div className="w-72 h-72 rounded-full bg-amber-200 flex items-center justify-center">

                  <div className="w-56 h-56 rounded-full bg-amber-400 flex items-center justify-center shadow-xl">

                    <span className="text-9xl">
                      ☕
                    </span>

                  </div>

                </div>

                <div className="absolute -top-3 -right-3 bg-amber-500 text-white rounded-xl px-4 py-2 shadow-lg font-semibold">
                  Single Origin 🌱
                </div>

                <div className="absolute -bottom-3 -left-3 bg-white rounded-xl px-4 py-2 shadow-lg text-amber-800 font-semibold">
                  Fresh Roasted ✓
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>
            {/* ================= MENU SECTION ================= */}

      <section className="bg-white py-20">

        <div className="max-w-7xl mx-auto px-4">

          {/* Heading */}

          <div className="text-center mb-12">

            <h2 className="text-5xl font-bold font-serif text-[#5A2E0C] mb-4">
              Menu Kami
            </h2>

            <p className="text-gray-500 text-lg">
              Temukan cita rasa yang sempurna untuk hari-harimu
            </p>

          </div>

          {/* CATEGORY */}

          <div className="flex flex-wrap justify-center gap-4 mb-12">

            {categories.map((cat) => (

              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`
                  px-6
                  py-3
                  rounded-full
                  font-semibold
                  transition-all
                  duration-300
                  shadow-sm

                  ${
                    activeCategory === cat.id
                      ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg scale-105"
                      : "bg-white border border-amber-300 text-amber-700 hover:bg-amber-100 hover:shadow-md"
                  }
                `}
              >
                {cat.label}
              </button>

            ))}

          </div>

          {/* MENU */}

          {displayedMenu.length > 0 ? (

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

              {displayedMenu.map((item) => (

                <MenuCard
                  key={item.id}
                  item={item}
                />

              ))}

            </div>

          ) : (

            <div className="bg-stone-50 rounded-3xl py-20 text-center">

              <div className="text-7xl mb-6">
                ☕
              </div>

              <h3 className="text-2xl font-bold text-gray-700">
                Menu tidak ditemukan
              </h3>

              <p className="text-gray-500 mt-3">
                Coba gunakan kata kunci atau filter yang lain.
              </p>

            </div>

          )}

        </div>

      </section>

            {/* ================= WHY CHOOSE US ================= */}

      <section className="bg-stone-50 py-20">

        <div className="max-w-7xl mx-auto px-4">

          <div className="text-center mb-14">

            <span className="text-amber-500 font-semibold tracking-widest uppercase">
              Kenapa Memilih Kami
            </span>

            <h2 className="text-5xl font-bold font-serif text-[#5A2E0C] mt-3">
              Pengalaman Kopi Terbaik
            </h2>

            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Kami percaya secangkir kopi bukan hanya minuman,
              tetapi pengalaman yang mampu menghadirkan
              kehangatan dan inspirasi dalam setiap momen.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {[
              {
                icon: "🌱",
                title: "Single Origin",
                desc: "Biji kopi pilihan langsung dari petani terbaik Indonesia."
              },
              {
                icon: "🔥",
                title: "Fresh Roasted",
                desc: "Dipanggang setiap hari agar aroma dan rasa tetap maksimal."
              },
              {
                icon: "👨‍🍳",
                title: "Expert Barista",
                desc: "Diracik oleh barista profesional dengan standar tinggi."
              },
              {
                icon: "🚚",
                title: "Fast Delivery",
                desc: "Pesanan diproses cepat dan dikirim dengan aman."
              },
            ].map((item) => (

              <div
                key={item.title}
                className="
                bg-white
                rounded-3xl
                p-8
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
                border
                border-amber-100
                text-center"
              >

                <div
                  className="
                  w-20
                  h-20
                  rounded-full
                  bg-amber-100
                  flex
                  items-center
                  justify-center
                  mx-auto
                  mb-6
                  text-5xl"
                >
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-[#5A2E0C] mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-relaxed">
                  {item.desc}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

    </main>
  );
};

export default HomePage;