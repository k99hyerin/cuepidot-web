import React from "react";
import HTMLFlipBook from "react-pageflip";
import "./about.css";
import cover from "../../assets/images/book-front.png";
import page1 from "../../assets/images/book-1.png";
import page2 from "../../assets/images/book-2.png";
import page3 from "../../assets/images/book-3.png";
import page4 from "../../assets/images/book-4.png";
import page5 from "../../assets/images/book-5.png";
import page6 from "../../assets/images/book-6.png";
import backCover from "../../assets/images/book-back.png";

const pages = [cover, page1, page2, page3, page4, page5, page6, backCover];

const About = () => {
  return (
    <div className="about-container">
      <HTMLFlipBook
        width={365}
        height={497}
        showCover={true}
        mobileScrollSupport={true}
        drawShadow={true}
        flippingTime={1000}
        maxShadowOpacity={0.5}
      >
        {pages.map((page, index) => (
          <div key={index} className="page">
            <img src={page} alt={`page-${index}`} />
          </div>
        ))}
      </HTMLFlipBook>
    </div>
  );
};

export default About;
