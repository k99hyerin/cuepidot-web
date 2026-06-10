import "./App.css";
import Intro from "./components/Intro/Intro";
import LoveKit from "./components/LoveKit/LoveKit";
import LoveMap from "./components/LoveMap/LoveMap";
import MainDesk from "./components/MainDesk/MainDesk";
import useUIStore from "./store/uiStore";
import { useEffect } from "react";

import packageImg from "./assets/models/package.png";
import manualImg from "./assets/models/manual.png";
import bookImg from "./assets/models/book.png";
import mapImg from "./assets/models/love-map.png";

import handcream from "./assets/models/k-handcream.png";
import keyring from "./assets/models/k-keyring.png";
import letter from "./assets/models/k-letter.png";
import cardcase from "./assets/models/k-cardcase.png";

function App() {
  const currentView = useUIStore((state) => state.currentView);
  useEffect(() => {
    [
      packageImg,
      manualImg,
      bookImg,
      mapImg,
      handcream,
      keyring,
      letter,
      cardcase,
    ].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <div className="app-container">
      <div className={currentView === "intro" ? "view active" : "view"}>
        <Intro />
      </div>

      <div className={currentView === "main" ? "view active" : "view"}>
        <MainDesk />
      </div>

      <div className={currentView === "lovekit" ? "view active" : "view"}>
        <LoveKit />
      </div>

      <div className={currentView === "lovemap" ? "view active" : "view"}>
        <LoveMap />
      </div>
    </div>
  );
}

export default App;
