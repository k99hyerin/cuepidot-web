import React, { useState } from "react";
import "./intro.css";

import useUIStore from "../../store/uiStore";
import logo from "../../assets/images/logo-symbol.svg";

const Intro = () => {
  const setView = useUIStore((state) => state.setView);
  const [isLeaving, setIsLeaving] = useState(false);

  const enterSite = () => {
    setIsLeaving(true);

    setTimeout(() => {
      setView("main");
    }, 900);
  };

  return (
    <div
      className={`intro-container ${isLeaving ? "leave" : ""}`}
      onClick={enterSite}
    >
      <div className="intro-content">
        <img className="intro-logo" src={logo} alt="logo" />
        <p className="intro-enter">Click to enter...</p>
      </div>
    </div>
  );
};

export default Intro;
