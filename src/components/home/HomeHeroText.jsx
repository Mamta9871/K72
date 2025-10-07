import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] lg:pt-4 pt-24 text-center">
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]">L'étincelle</div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]">qui<div className="h-[7vw] w-[16vw] rounded-full -mt-5 overflow-hidden"><Video/></div>génère</div>
      <div className="lg:text-[9.5vw] text-[12vw] justify-center flex items-center uppercase lg:leading-[8vw] leading-[11vw]">la créativité</div>
    </div>
  );
};

export default HomeHeroText;
