import React, { useState } from "react";
import useUIStore from "../../store/uiStore";
import mapImg from "../../assets/images/full.png";
import lovekit from "../../assets/models/package.png";
import manual from "../../assets/models/manual.png";
import book from "../../assets/models/book.png";
import map from "../../assets/models/love-map.png";
import frame from "../../assets/images/hover-frame.png";
import Modal from "../Common/Modal/Modal";
import Manual from "../Manual/Manual";
import About from "../About/About";

const MainDesk = () => {
  const setView = useUIStore((state) => state.setView);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(<></>);

  return (
    <div className="desk">
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        children={selectedItem}
      />
      <div
        className="manual-hitbox"
        onClick={() => {
          setSelectedItem(<Manual />);
          setIsModalOpen(true);
        }}
      />
      <img className="item manual" alt="deskitem" src={manual} />
      <div className="manual-label">
        <p>Manual</p>
        <img className="label" alt="deskitem" src={frame} />
      </div>

      <div className="lovekit-hitbox" onClick={() => setView("lovekit")} />
      <img className="item lovekit" alt="deskitem" src={lovekit} />
      <div className="lovekit-label">
        <p>Love Kit</p>
        <img className="label" alt="deskitem" src={frame} />
      </div>

      <div
        className="book-hitbox"
        onClick={() => {
          setSelectedItem(<About />);
          setIsModalOpen(true);
        }}
      />
      <img className="item book" alt="deskitem" src={book} />
      <div className="book-label">
        <p>About Us</p>
        <img className="label" alt="deskitem" src={frame} />
      </div>

      <div className="map-hitbox" onClick={() => setView("lovemap")} />
      <img className="item map" alt="deskitem" src={map} />
      <div className="map-label">
        <p>Love Map</p>
        <img className="label" alt="deskitem" src={frame} />
      </div>

      <img className="desk" alt="deskitem" src={mapImg} />
    </div>
  );
};

export default MainDesk;
