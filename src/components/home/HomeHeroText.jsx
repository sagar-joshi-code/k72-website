import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] pt-5 text-center">
      <div className="text-[9.5vw] justify-center text-white flex items-center uppercase leading-[8vw]">
        L'étincelle
      </div>
      <div className="text-[9.5vw] justify-center text-white uppercase leading-[8vw] flex items-center">
        <span>qui</span>
        <div className="h-[8vw] w-[15vw] rounded-full -mt-5 overflow-hidden">
          <Video />
        </div>
        <span>génère</span>
      </div>
      <div className="text-[9.5vw] justify-center flex text-white items-center uppercase leading-[8vw]">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
