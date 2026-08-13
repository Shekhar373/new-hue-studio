import React from "react";

const Footer = () => {
  return (
    <div className="relative flex h-screen w-full">
      <div className="h-full w-1/2 bg-white" />
      <div className="h-full w-1/2 bg-black" />

      <div className="absolute top-0 h-full w-full p-10">
        <div className="text-[8.3vw]">
          <h1 className="text-white mix-blend-difference">
            Let's get in touch
          </h1>
        </div>
      </div>
    </div>
  );
};

export default Footer;