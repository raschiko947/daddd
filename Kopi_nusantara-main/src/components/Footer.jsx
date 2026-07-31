const Footer = () => {
  return (
    <footer
      className="
      mt-20
      bg-gradient-to-br
      from-[#3E1F0D]
      via-[#5A2E0C]
      to-[#2D1608]
      text-white
      relative
      overflow-hidden
      "
    >

      {/* Background Blur */}

      <div className="absolute -top-24 -left-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-12">

          {/* BRAND */}

          <div>

            <div className="flex items-center gap-4">

              <div
                className="
                w-16
                h-16
                rounded-full
                bg-gradient-to-r
                from-amber-300
                to-yellow-500
                flex
                items-center
                justify-center
                shadow-xl
                "
              >

                <span className="text-3xl">
                  ☕
                </span>

              </div>

              <div>

                <h2 className="text-3xl font-bold font-serif">
                  Kopi Nusantara
                </h2>

                <p className="text-amber-300 text-sm">
                  Premium Coffee Shop
                </p>

              </div>

            </div>

            <p
              className="
              mt-6
              text-amber-100
              leading-8
              "
            >
              Menyajikan kopi terbaik dari berbagai daerah di Indonesia.
              Kami percaya setiap biji kopi memiliki cerita, aroma,
              dan karakter yang berbeda.
            </p>

            {/* SOCIAL */}

            <div className="flex gap-4 mt-8">

              {["📘", "📷", "🎵", "▶️"].map((icon, index) => (

                <button
                  key={index}
                  className="
                  w-12
                  h-12
                  rounded-full
                  bg-white/10
                  backdrop-blur-lg
                  hover:bg-amber-500
                  hover:scale-110
                  transition-all
                  duration-300
                  shadow-lg
                  "
                >
                  {icon}
                </button>

              ))}

            </div>

          </div>
                    {/* EXPLORE */}

          <div>

            <h3 className="text-xl font-bold mb-6 text-amber-300">
              Explore
            </h3>

            <ul className="space-y-4">

              {[
                "Home",
                "Menu",
                "About",
                "Blog",
                "Orders",
                "Gallery",
              ].map((item) => (

                <li key={item}>

                  <a
                    href="#"
                    className="
                    text-amber-100
                    hover:text-amber-400
                    hover:translate-x-2
                    transition-all
                    duration-300
                    inline-block
                    "
                  >
                    {item}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* CUSTOMER SERVICE */}

          <div>

            <h3 className="text-xl font-bold mb-6 text-amber-300">
              Customer Service
            </h3>

            <ul className="space-y-4">

              {[
                "FAQ",
                "Privacy Policy",
                "Terms & Conditions",
                "Refund Policy",
                "Shipping",
                "Support",
              ].map((item) => (

                <li key={item}>

                  <a
                    href="#"
                    className="
                    text-amber-100
                    hover:text-amber-400
                    hover:translate-x-2
                    transition-all
                    duration-300
                    inline-block
                    "
                  >
                    {item}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* CONTACT */}

          <div>

            <h3 className="text-xl font-bold mb-6 text-amber-300">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">

                <div className="text-2xl">
                  📍
                </div>

                <div>

                  <p className="font-semibold">
                    Address
                  </p>

                  <p className="text-amber-100 text-sm leading-6">
                    Jl. Kopi Arabika No.17
                    <br />
                    Yogyakarta, Indonesia
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <div className="text-2xl">
                  ☎
                </div>

                <div>

                  <p className="font-semibold">
                    Phone
                  </p>

                  <p className="text-amber-100">
                    +62 812-3456-7890
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <div className="text-2xl">
                  ✉
                </div>

                <div>

                  <p className="font-semibold">
                    Email
                  </p>

                  <p className="text-amber-100">
                    halo@kopinusantara.id
                  </p>

                </div>

              </div>

            </div>

            {/* NEWSLETTER */}

            <div className="mt-8">

              <h4 className="font-bold mb-3">
                Subscribe Newsletter
              </h4>

              <div className="flex">

                <input
                  type="email"
                  placeholder="Email kamu..."
                  className="
                  flex-1
                  px-4
                  py-3
                  rounded-l-xl
                  text-gray-700
                  outline-none
                  "
                />

                <button
                  className="
                  px-5
                  bg-gradient-to-r
                  from-amber-500
                  to-orange-500
                  rounded-r-xl
                  hover:scale-105
                  transition-all
                  "
                >
                  →
                </button>

              </div>

            </div>

          </div>

        </div>

                {/* Divider */}

        <div className="mt-16 mb-8 border-t border-white/10"></div>

        {/* Bottom Footer */}

        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

          <div>

            <h4 className="text-2xl font-serif text-amber-300">
              "Every Cup Tells a Story."
            </h4>

            <p className="text-amber-100 mt-2">
              Brewed with ❤️ for Coffee Lovers in Indonesia.
            </p>

          </div>

          <div className="text-center lg:text-right">

            <p className="text-amber-200 text-sm">
              © 2026 Kopi Nusantara.
            </p>

            <p className="text-amber-400 text-sm mt-1">
              All Rights Reserved.
            </p>

            <p className="text-amber-500 text-xs mt-3">
              Final Project — Pemrograman Web ST084
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;