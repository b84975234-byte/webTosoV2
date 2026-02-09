import { useState } from "react";
import Loader from "./components/Loader";
import Hero from "./components/Hero";
import Stripes from "./components/Stripes";
import WinnerCannons from "./components/WinnerCannons";
import HorizontalScroll from "./components/HorizontalScroll";
import SwordFight from "./components/SwordFight";
import CircleReveal from "./components/CircleReveal";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="App">
      {loading && <Loader onComplete={handleLoadingComplete} />}

      {!loading && (
        <>
          <Hero />
          <HorizontalScroll />
          <SwordFight />
          <Stripes />
          <Stripes />
          <WinnerCannons />
          <CircleReveal />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
