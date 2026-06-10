import React, { useState } from "react";
import loveMapBg from "../../assets/images/lovemap-bg.png";
import backHeart from "../../assets/images/back-heart.svg";
import sticker from "../../assets/images/heart-sticker.svg";

import "./lovemap.css";

import useUIStore from "../../store/uiStore";
import loveStories from "../../data/loveStories";

const LoveMap = () => {
  const setView = useUIStore((state) => state.setView);

  const [hoveredStory, setHoveredStory] = useState(null);
  const [mousePos, setMousePos] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    setMousePos({
      x: e.clientX,
      y: e.clientY,
    });
  };
  const tooltipWidth = 320;
  const tooltipHeight = 180;

  const isNearRight = mousePos.x > window.innerWidth - tooltipWidth - 40;

  const isNearBottom = mousePos.y > window.innerHeight - tooltipHeight - 40;

  const tooltipStyle = {
    left: isNearRight ? mousePos.x - tooltipWidth - 20 : mousePos.x + 20,

    top: isNearBottom ? mousePos.y - tooltipHeight - 20 : mousePos.y + 20,
  };

  return (
    <div className="lovemap-container" onMouseMove={handleMouseMove}>
      <img className="lovemapbg" src={loveMapBg} alt="love map" />

      <div className="lovemap-content">
        <button className="back-btn" onClick={() => setView("main")}>
          <img src={backHeart} alt="back" />
        </button>

        {loveStories.map((story) => (
          <div
            key={story.id}
            className="sticker-wrapper"
            style={{
              left: story.x,
              top: story.y,
              transform: `translate(-50%, -50%) rotate(${story.rotation}deg)`,
            }}
            onMouseEnter={() => setHoveredStory(story)}
            onMouseLeave={() => setHoveredStory(null)}
          >
            <img className="heart-sticker" src={sticker} alt="" />
          </div>
        ))}
      </div>

      {hoveredStory && (
        <div className="story-tooltip" style={tooltipStyle}>
          <p>{hoveredStory.story}</p>

          <span>{hoveredStory.date}</span>
        </div>
      )}
    </div>
  );
};

export default LoveMap;
