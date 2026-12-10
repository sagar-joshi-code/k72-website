import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2 pt-50 ">
      <Link
        className="text-[7vw] uppercase border-4 hover:text-yellow-400 border-white rounded-full px-8 leading-[5.5vw] text-white"
        to={"projects"}
      >
        Projects
      </Link>
      <Link
        className="text-[7vw] uppercase border-4 hover:text-yellow-400 border-white rounded-full px-8 leading-[5.5vw] text-white"
        to={"agency"}
      >
        Agency
      </Link>
    </div>
  );
};

export default HomeBottomText;
