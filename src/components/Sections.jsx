
import iPhone16 from "../assets/iphone-16.png";
import MacBookPro from "../assets/macbook-pro.png";
import iPadPro from "../assets/ipad-pro.png";
import MacaBookPro from "../assets/macbook-pro1.png";
import MacBookAir from "../assets/macbook-air.png";
import iMac from "../assets/imac.png";
import IPadPro from "../assets/ipad-pro1.png";
import IPadAir from "../assets/ipad-air1.png";
import IPadMini from "../assets/ipad-mini.png";
import WatchSeries9 from "../assets/watch-series9.png";
import WatchSE from "../assets/watch-se.png";
import WatchUltra from "../assets/watch-ultra.png";
import AirPodsPro from "../assets/airpods-pro.png";
import AirPods3 from "../assets/airpods-3.png";
import AirPodsMax from "../assets/airpods-max.png";
import AppleTV4K from "../assets/apple-tv-4k.png";
import HomePodMini from "../assets/homepod-mini.png";
import HomeKit from "../assets/homekit.png";
import AppleMusic from "../assets/apple-music.png";
import AppleTVPlus from "../assets/apple-tv-plus.png";
import AppleArcade from "../assets/apple-arcade.png";
import Cable from "../assets/cable.png";
import Case from "../assets/case.png";
import Charger from "../assets/charger.png";

export function IPhoneHero() {
  // Scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="iphone" className="w-full mt-20">
      <div className="text-center py-10">
        <h1 className="text-5xl md:text-7xl font-bold">iPhone</h1>
        <p className="text-xl mt-3">Meet the iPhone 16 family.</p>

        <div className="mt-6 flex justify-center gap-4">
          {/* Scroll to details section */}
          <button
            className="bg-blue-600 text-white px-6 py-2 rounded-full"
            onClick={() => scrollToSection("support")}
          >
            Learn more
          </button>

          {/* Scroll to store section */}
          <button
            className="border border-blue-600 text-blue-600 px-6 py-2 rounded-full"
            onClick={() => scrollToSection("store")}
          >
            Buy
          </button>
        </div>

        <p className="text-xl mt-3 text from-purple-100 via-purple-900 to-orange-600 bg-clip-text text-transparent bg-linear-to-r mx-4">
          Built for Apple Intelligence.
        </p>
      </div>

      <video
        autoPlay
        muted
        loop
        playsInline
        className="w-full rounded-b-xl shadow-lg"
      >
        <source src="/videos/iphone-hero.mp4" type="video/mp4" />
      </video>
    </section>
  );
}

export function IPhoneDetails() {
  return (
    <section id="iphonedetails" className="w-full py-20 bg-gray-50">
      <h2 className="text-3xl md:text-5xl text-center font-bold">iPhone 16 Features</h2>
      <p className="text-center mt-3 text-lg">All new innovations packed in the iPhone 16 family.</p>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-20">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="font-semibold text-xl">Camera</h3>
          <p className="mt-2 text-gray-600">Capture stunning photos & videos.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="font-semibold text-xl">Battery</h3>
          <p className="mt-2 text-gray-600">All-day battery life.</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <h3 className="font-semibold text-xl">Performance</h3>
          <p className="mt-2 text-gray-600">Powered by A18 Bionic chip.</p>
        </div>
      </div>
    </section>
  );
}



export function Store() {
  return (
    <section
      id="store"
      className="min-h-screen flex flex-col items-center bg-gray-50 border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">Store</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Explore the latest Apple products. iPhone, Mac, iPad, Apple Watch, AirPods, and more — all in one place.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* iPhone */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={iPhone16} alt="iPhone 16" className="w-38 mb-4" />
          <h2 className="text-xl font-semibold mb-2">iPhone 16</h2>
          <p className="text-gray-600 mb-4">The future of iPhone is here.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* Mac */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={MacBookPro} alt="MacBook Pro" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">MacBook Pro</h2>
          <p className="text-gray-600 mb-4">Power. Performance. Perfected.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* iPad */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={iPadPro} alt="iPad Pro" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">iPad Pro</h2>
          <p className="text-gray-600 mb-4">Your next computer is not a computer.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}


export function Mac() {
  return (
    <section
      id="mac"
      className="min-h-screen flex flex-col items-center bg-gray-50 border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">Mac</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Explore the Mac lineup: MacBook Pro, MacBook Air, and iMac — designed for performance and style.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* MacBook Pro */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={MacaBookPro} alt="MacBook Pro" className="w-78 mb-5" />
          <h2 className="text-xl font-semibold mb-2">MacBook Pro</h2>
          <p className="text-gray-600 mb-4">Power. Performance. Perfected.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* MacBook Air */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={MacBookAir} alt="MacBook Air" className="w-78 mb-4" />
          <h2 className="text-xl font-semibold mb-2">MacBook Air</h2>
          <p className="text-gray-600 mb-4">Light, powerful, and portable.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* iMac */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={iMac} alt="iMac" className="w-40 mb-4" />
          <h2 className="text-xl font-semibold mb-2">iMac</h2>
          <p className="text-gray-600 mb-4">All-in-one desktop with stunning display.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}


export function IPad() {
  return (
    <section
      id="ipad"
      className="min-h-screen flex flex-col items-center bg-white border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">iPad</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Discover the iPad lineup: iPad Pro, iPad Air, and iPad Mini — powerful, portable, and perfect for creativity.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* iPad Pro */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={IPadPro} alt="iPad Pro" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">iPad Pro</h2>
          <p className="text-gray-600 mb-4">Ultimate power for work and creativity.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* iPad Air */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={IPadAir} alt="iPad Air" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">iPad Air</h2>
          <p className="text-gray-600 mb-4">Powerful. Lightweight. Portable.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* iPad Mini */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={IPadMini} alt="iPad Mini" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">iPad Mini</h2>
          <p className="text-gray-600 mb-4">Small size, big performance.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}

export function Watch() {
  return (
    <section
      id="watch"
      className="min-h-screen flex flex-col items-center bg-gray-50 border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">Apple Watch</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Explore the Apple Watch lineup for fitness, health, and connectivity — Series 9, SE, and Ultra.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Series 9 */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={WatchSeries9} alt="Apple Watch Series 9" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Series 9</h2>
          <p className="text-gray-600 mb-4">Advanced health and fitness features.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* Watch SE */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={WatchSE} alt="Apple Watch SE" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Watch SE</h2>
          <p className="text-gray-600 mb-4">Essential features at a great value.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* Watch Ultra */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={WatchUltra} alt="Apple Watch Ultra" className="w-78 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Watch Ultra</h2>
          <p className="text-gray-600 mb-4">Rugged design for extreme adventures.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}

export function AirPods() {
  return (
    <section
      id="airpods"
      className="min-h-screen flex flex-col items-center bg-white border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">AirPods</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Experience immersive sound with AirPods Pro, AirPods 3, and AirPods Max.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* AirPods Pro */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AirPodsPro} alt="AirPods Pro" className="w-78 mb-4" />
          <h2 className="text-xl font-semibold mb-2">AirPods Pro</h2>
          <p className="text-gray-600 mb-4">Active noise cancellation and superior sound.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* AirPods 3 */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AirPods3} alt="AirPods 3" className="w-78 mb-4" />
          <h2 className="text-xl font-semibold mb-2">AirPods 3</h2>
          <p className="text-gray-600 mb-4">Spatial audio for immersive listening.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* AirPods Max */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AirPodsMax} alt="AirPods Max" className="w-78 mb-4" />
          <h2 className="text-xl font-semibold mb-2">AirPods Max</h2>
          <p className="text-gray-600 mb-4">High-fidelity audio with dynamic drivers.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}

export function TVHome() {
  return (
    <section
      id="tv-home"
      className="min-h-screen flex flex-col items-center bg-gray-50 border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">TV & Home</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Discover Apple TV 4K, HomePod mini, and smart home accessories for your connected lifestyle.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Apple TV 4K */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AppleTV4K} alt="Apple TV 4K" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Apple TV 4K</h2>
          <p className="text-gray-600 mb-4">Stream in stunning 4K HDR with Dolby Vision.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* HomePod mini */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={HomePodMini} alt="HomePod mini" className="w-68 mb-4" />
          <h2 className="text-xl font-semibold mb-2">HomePod mini</h2>
          <p className="text-gray-600 mb-4">Small speaker. Big sound. Siri built-in.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* HomeKit Accessories */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={HomeKit} alt="HomeKit" className="w-58 mb-4" />
          <h2 className="text-xl font-semibold mb-2">HomeKit</h2>
          <p className="text-gray-600 mb-4">Smart home accessories for a connected lifestyle.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}

export function Entertainment() {
  return (
    <section
      id="entertainment"
      className="min-h-screen flex flex-col items-center bg-white border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">Entertainment</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Enjoy Apple Music, Apple TV+, Arcade, and more for your entertainment needs.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Apple Music */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AppleMusic} alt="Apple Music" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Apple Music</h2>
          <p className="text-gray-600 mb-4">Stream millions of songs ad-free.</p>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
            Subscribe
          </button>
        </div>

        {/* Apple TV+ */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AppleTVPlus} alt="Apple TV+" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Apple TV+</h2>
          <p className="text-gray-600 mb-4">Original shows and movies for you.</p>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
            Subscribe
          </button>
        </div>

        {/* Apple Arcade */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={AppleArcade} alt="Apple Arcade" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Apple Arcade</h2>
          <p className="text-gray-600 mb-4">Play premium games on all your devices.</p>
          <button className="px-6 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

export function Accessories() {
  return (
    <section
      id="accessories"
      className="min-h-screen flex flex-col items-center bg-gray-50 border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">Accessories</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Find cables, cases, chargers, and Apple-branded accessories for your devices.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Cable */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={Cable} alt="Cable" className="w-55 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Cable</h2>
          <p className="text-gray-600 mb-4">High-quality Apple-certified cables.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* Case */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={Case} alt="Case" className="w-55 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Case</h2>
          <p className="text-gray-600 mb-4">Protect your device with Apple-branded cases.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>

        {/* Charger */}
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition">
          <img src={Charger} alt="Charger" className="w-48 mb-4" />
          <h2 className="text-xl font-semibold mb-2">Charger</h2>
          <p className="text-gray-600 mb-4">Fast and reliable charging solutions.</p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Buy
          </button>
        </div>
      </div>
    </section>
  );
}

export function Support() {
  return (
    <section
      id="support"
      className="min-h-screen flex flex-col items-center bg-white border-b border-gray-200 px-6 py-20"
    >
      <h1 className="text-5xl font-bold mb-6">Support</h1>
      <p className="text-lg max-w-2xl text-gray-700 text-center mb-12">
        Get help, warranty information, and repair options for your Apple products.
      </p>

      {/* Support Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Get Help */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">Get Help</h2>
          <p className="text-gray-600 mb-4">
            Find answers to common questions and support articles.
          </p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>

        {/* Warranty */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">Warranty</h2>
          <p className="text-gray-600 mb-4">
            Check your coverage and AppleCare options.
          </p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>

        {/* Repair */}
        <div className="bg-gray-50 rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:scale-105 transition">
          <h2 className="text-xl font-semibold mb-2">Repair</h2>
          <p className="text-gray-600 mb-4">
            Find repair options and service locations near you.
          </p>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}

