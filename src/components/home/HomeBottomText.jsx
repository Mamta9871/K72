import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2">
      <div className="border-3 hover:border-[#d2fc51] hover:text-[#d2fc51] lg:h-26 flex items-center px-8 border-white rounded-full uppercase">
        <Link className="text-[5.5vw] lg:mt-3 mt-1" to="/projects">
          Projects
        </Link>
      </div>
      <div className="border-3 hover:border-[#d2fc51] hover:text-[#d2fc51] lg:h-26 flex items-center px-8 border-white rounded-full uppercase">
        <Link className="text-[5.5vw] lg:mt-3 mt-1" to="/agence">
          Agence
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
