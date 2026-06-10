import React, { useState } from "react";
import "../../styles/kit.css";
import deskItem from "../../assets/images/kit-items.png";
import keyring from "../../assets/models/k-keyring.png";
import handcream from "../../assets/models/k-handcream.png";
import letter from "../../assets/models/k-letter.png";
import cardcase from "../../assets/models/k-cardcase.png";
import { kitItems } from "../../data/kitData";
import Modal from "../Common/Modal/Modal";
import KitItem from "./KitItem";
import useUIStore from "../../store/uiStore";

const DeskItem = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const setView = useUIStore((state) => state.setView);

  return (
    <>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        children={<KitItem item={selectedItem} />}
      />
      <div
        className="handcream-hitbox"
        onClick={() => {
          setSelectedItem(kitItems.handcream);
          setIsModalOpen(true);
        }}
      />
      <img className="item handcream" alt="deskitem" src={handcream} />

      <div
        className="keyring-hitbox"
        onClick={() => {
          setSelectedItem(kitItems.keyring);
          setIsModalOpen(true);
        }}
      />
      <img className="item keyring" alt="deskitem" src={keyring} />

      <div
        className="letter-hitbox"
        onClick={() => {
          setSelectedItem(kitItems.letter);
          setIsModalOpen(true);
        }}
      />
      <img className="item letter" alt="deskitem" src={letter} />

      <div
        className="cardcase-hitbox"
        onClick={() => {
          setSelectedItem(kitItems.cardcase);
          setIsModalOpen(true);
        }}
      />
      <img className="item cardcase" alt="deskitem" src={cardcase} />

      <div className="openkit-hitbox" onClick={() => setView("main")} />
      <img className="desk" alt="deskitem" src={deskItem} />
    </>
  );
};

export default DeskItem;
