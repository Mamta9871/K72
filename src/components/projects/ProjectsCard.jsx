import React from "react";

const ProjectsCard = (props) => {
  return (
    
      <>
      <div className="lg:w-1/2 w-full group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full ">
        <img
          className="h-full w-full object-cover"
          src={props.image1}
          alt=""
        />
        <div className="opacity-0 group-hover:opacity-100 absolute transition-all top-0 left-0 flex items-center justify-center bg-black/10 h-full w-full">
          <h2 className="uppercase text-6xl  font-[font2] border-2 py-1  px-4 text-white border-white rounded-full">
            Voir le project
          </h2>
        </div>
      </div>
      <div className="lg:w-1/2 w-full group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full ">
        <img
          className="h-full w-full object-cover"
          src={props.image2}
          alt=""
        />
        <div className="opacity-0 group-hover:opacity-100 absolute transition-all top-0 left-0 flex items-center justify-center bg-black/10 h-full w-full">
          <h2 className="uppercase text-6xl  font-[font2] border-2 py-1  px-4 text-white border-white rounded-full">
            Voir le project
          </h2>
        </div>
      </div>
      </>
    
  );
};

export default ProjectsCard;
