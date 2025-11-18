import Navbar from "./components/navbar.jsx";
import {
  IPhoneHero,
  IPhoneDetails,
  Store,
  Mac,
  IPad,
  Watch,
  AirPods,
  TVHome,
  Entertainment,
  Accessories,
  Support,
} from "./components/Sections";

export default function App() {
  return (
    <>
      <Navbar />
      <IPhoneHero />
      <IPhoneDetails />
      <Store />
      <Mac />
      <IPad />
      <Watch />
      <AirPods />
      <TVHome />
      <Entertainment />
      <Accessories />
      <Support />

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 text-center">
        © 2025 Apple Clone. All rights reserved.
      </footer>
    </>
  );
}
