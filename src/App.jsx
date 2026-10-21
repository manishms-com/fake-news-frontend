import { useEffect, useState, useCallback } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ResultsPage from "./pages/ResultsPage";
import About from "./pages/About";
import LandingPage from "./pages/LandingPage";

// Light mode backgrounds
import light1 from "./assests/light1.jpg";
import light2 from "./assests/light2.jpg";
import light3 from "./assests/light3.jpg";


// Dark mode backgrounds
import dark1 from "./assests/dark1.jpg";
import dark2 from "./assests/dark2.jpg";
import dark3 from "./assests/dark1.jpg";

const lightBackgrounds = [light1, light2, light3];
const darkBackgrounds = [dark1, dark2, dark3];

function App() {

  const [showLanding, setShowLanding] = useState(true);

  const handleLandingComplete = useCallback(() => {
    setShowLanding(false);
  }, []);

  const [darkMode, setDarkMode] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const [lightIndex, setLightIndex] = useState(0);
  const [darkIndex, setDarkIndex] = useState(0);

  // Two layers allow the next image to fade in over the current one.
  const [lightLayers, setLightLayers] = useState([light1, light2]);
  const [darkLayers, setDarkLayers] = useState([dark1, dark2]);

  const [lightActive, setLightActive] = useState(0);
  const [darkActive, setDarkActive] = useState(0);

  // Automatically change the light-mode background.
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (lightIndex + 1) % lightBackgrounds.length;
      const nextLayer = 1 - lightActive;

      setLightLayers((prev) =>
        prev.map((image, i) =>
          i === nextLayer ? lightBackgrounds[nextIndex] : image
        )
      );

      setLightIndex(nextIndex);
      setLightActive(nextLayer);
    }, 6000);

    return () => clearInterval(timer);
  }, [lightIndex, lightActive]);

  // Automatically change the dark-mode background.
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (darkIndex + 1) % darkBackgrounds.length;
      const nextLayer = 1 - darkActive;

      setDarkLayers((prev) =>
        prev.map((image, i) =>
          i === nextLayer ? darkBackgrounds[nextIndex] : image
        )
      );

      setDarkIndex(nextIndex);
      setDarkActive(nextLayer);
    }, 6000);

    return () => clearInterval(timer);
  }, [darkIndex, darkActive]);

  // Keep React state synchronized with the navbar theme toggle.
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setDarkMode(
        document.documentElement.classList.contains("dark")
      );
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  if (showLanding) {
    return <LandingPage onComplete={handleLandingComplete} />;
  }




  return (
    <div className="relative isolate min-h-screen scroll-smooth">

      {/* Light-mode backgrounds */}
      {lightLayers.map((image, i) => (
        <div
          key={`light-${i}`}
          className={`fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat transition-opacity duration-1500 ease-in-out ${!darkMode && lightActive === i
            ? "opacity-100"
            : "opacity-0"
            }`}
          style={{ backgroundImage: `url("${image}")` }}
        />
      ))}

      {/* Dark-mode backgrounds */}
      {darkLayers.map((image, i) => (
        <div
          key={`dark-${i}`}
          className={`fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat transition-opacity duration-1500 ease-in-out ${darkMode && darkActive === i
            ? "opacity-100"
            : "opacity-0"
            }`}
          style={{ backgroundImage: `url("${image}")` }}
        />
      ))}
      <div
        className="
          pointer-events-none fixed inset-0 z-0
          bg-white/20
          transition-colors duration-1000
          dark:bg-[#05080e]/80
        "
      />

      {/* Website content */}
      <div className="relative z-10 animate-[pageLoad_0.8s_ease-out] p-2">
        <div className="sticky top-4 z-40 animate-[navbarDrop_0.8s_cubic-bezier(0.16,1,0.3,1)_both]">
          <Navbar />
        </div>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
