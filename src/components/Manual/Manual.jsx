import React, { useRef } from "react";
import "./manual.css";
import manualbook from "../../assets/images/manualbook.png";

const Manual = () => {
  const scrollRef = useRef(null);

  const handleWheel = (e) => {
    e.preventDefault();

    scrollRef.current.scrollLeft += e.deltaY;
  };

  return (
    <div className="manual-content" ref={scrollRef} onWheel={handleWheel}>
      <img className="manual-book" src={manualbook} alt="manualbook" />
    </div>
  );
};

export default Manual;
