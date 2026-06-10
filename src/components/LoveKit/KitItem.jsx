import React from "react";
import "../LoveKit/lovekit.css";

import kitBg from "../../assets/images/kit-bg.png";
import kitTitle from "../../assets/images/kit-title-frame.png";

const KitItem = ({ item }) => {
  return (
    <div className="kit-modal">
      <img className="kit-bg" src={kitBg} alt="" />
      <div className="kit-title-wrap">
        <img className="kit-title-frame" src={kitTitle} alt="" />
        <span>{item.method}</span>
      </div>
      <div className="kit-content">
        <img className="item-img" src={item.image} alt={item.title} />
        <div className="item-info">
          <h2>{item.title}</h2>
          <div className="item-desc">
            {item.description.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KitItem;
