import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Fullscreennav from "../common/Fullscreennav";
import { ScrollToPlugin } from "gsap/all";
import TransitionLink from "../PageTransition/TransitionLink";

const Fixed = () => {
  gsap.registerPlugin(ScrollToPlugin);

  const home = () => {
    gsap.to(window, {
      duration: 1,
      scrollTo: "#hero",
    });
  };

  return (
    <div>
      <div className="nav relative w-full font-[text-font] text-sm flex px-5 lg:py-5 lg:px-10 text-white">
        <div
          onClick={home}
          className="cursor-pointer fixed mix-blend-difference z-40 pt-5 lg:pt-0 "
        >
          <TransitionLink className=" transition-all" to="/">
            NEW HUE STUDIO
          </TransitionLink>
        </div>
        <div className="gap-2 lg:flex fixed lg:right-10 md:right-40 z-40 mix-blend-difference cursor-pointer hidden lg:visible">
          <TransitionLink to="/">Home</TransitionLink>
          <TransitionLink className="border-animate" to="/work">
            Work
          </TransitionLink>
          <TransitionLink className="border-animate" to="/services">
            Services
          </TransitionLink>
          <TransitionLink className="border-animate" to="/contact">
            Contact
          </TransitionLink>
        </div>

        <div className="fixed right-5 top-1 z-40 lg:hidden">
          <Fullscreennav />
        </div>
      </div>
    </div>
  );
};

export default Fixed;
