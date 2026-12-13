import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import TransitionLink from "../PageTransition/TransitionLink";

gsap.registerPlugin(ScrollTrigger);

// Matches Tailwind's `lg` breakpoint
const DESKTOP_QUERY = "(min-width: 1024px)";

const pinProject = [
  {
    id: 1,
    title: "Project 1",
    slug: "zappi",
    name: "Zippi",
    image: "/projects/zappi/3.jpg",
  },
  {
    id: 2,
    title: "Project 2",
    slug: "Arche-build",
    name: "Arche Build",
    image: "/projects/Arche-Build/Bill-board.webp",
  },
  {
    id: 3,
    title: "Project 3",
    slug: "la-vella",
    name: "La Vella",
    image: "/projects/club/5.jpg",
  },
];

const PinProject = () => {
  const outerRef = useRef(null);
  const containerRef = useRef(null);

  // Store refs for each project image and view-text
  const imgRefs = useRef([]);
  const viewTextRefs = useRef([]);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = containerRef.current;
    if (!outer || !inner) return;

    const mm = gsap.matchMedia();

    // Runs only on desktop, and is reverted automatically below 1024px
    mm.add(DESKTOP_QUERY, () => {
      const getDistance = () => inner.scrollWidth - outer.offsetWidth;

      // Horizontal pin scroll
      gsap.to(inner, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: outer,
          start: "top top",
          end: () => `+=${getDistance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          // markers: true,
          invalidateOnRefresh: true,
        },
      });

      // Animate view-text following cursor on image hover
      const cleanups = [];

      imgRefs.current.forEach((img, idx) => {
        const viewText = viewTextRefs.current[idx];
        if (!img || !viewText) return;

        const handleMouseMove = (e) => {
          const rect = img.getBoundingClientRect();
          gsap.to(viewText, {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            ease: "expo.out",
            duration: 1,
          });
        };

        const handleMouseEnter = () => {
          gsap.set(viewText, { opacity: 1 });
        };

        const handleMouseLeave = () => {
          gsap.to(viewText, { opacity: 0, duration: 0.3, ease: "power1.in" });
        };

        img.addEventListener("mousemove", handleMouseMove);
        img.addEventListener("mouseenter", handleMouseEnter);
        img.addEventListener("mouseleave", handleMouseLeave);

        // Center the label on the cursor and start hidden
        gsap.set(viewText, { xPercent: -50, yPercent: -50, opacity: 0 });

        cleanups.push(() => {
          img.removeEventListener("mousemove", handleMouseMove);
          img.removeEventListener("mouseenter", handleMouseEnter);
          img.removeEventListener("mouseleave", handleMouseLeave);
        });
      });

      return () => cleanups.forEach((cleanup) => cleanup());
    });

    // Reverts only the animations and triggers created by this component
    return () => mm.revert();
  }, []);

  return (
    <div ref={outerRef} className="relative w-full bg-black lg:h-screen lg:overflow-hidden">
      <div ref={containerRef} className="flex flex-col w-full lg:flex-row lg:h-screen lg:w-[400vw]">
        {pinProject.map((project, idx) => (
          <div
            key={project.id}
            className="relative flex flex-col items-center justify-center flex-shrink-0 w-full gap-5 px-5 py-12 bg-black lg:w-screen lg:h-screen lg:p-0"
          >
            <div className="z-20 flex flex-col w-full gap-2 pointer-events-none select-none lg:absolute lg:w-auto lg:gap-10 lg:top-[24vh] lg:left-[18vw] lg:mix-blend-difference">
              <h2 className="text-base text-white lg:text-2xl">{project.title}</h2>
              <h1 className="text-[12vw] leading-none text-white lg:w-[20vw] lg:text-[7.5vw] lg:leading-[7vw]">
                {project.name}
              </h1>
            </div>

            <TransitionLink to={`/work/${project.slug}`} className="relative z-10 block w-full lg:w-auto">
              <img
                ref={(ref) => (imgRefs.current[idx] = ref)}
                src={project.image}
                alt={project.name}
                className="object-cover w-full aspect-[4/3] rounded-lg shadow-lg lg:aspect-auto lg:w-[40vw] lg:h-[50vh]"
                draggable={false}
                style={{ userSelect: "none" }}
              />
              {/* Cursor-follow label, desktop only */}
              <h5
                ref={(ref) => (viewTextRefs.current[idx] = ref)}
                className="view-text hidden lg:block absolute top-0 left-0 z-20 px-2 py-1 text-[0.5vw] text-black bg-white border opacity-0 pointer-events-none rounded-2xl"
              >
                VIEW PROJECT
              </h5>
            </TransitionLink>
          </div>
        ))}

        <div className="flex items-center justify-center flex-shrink-0 w-full py-24 bg-black lg:w-screen lg:h-screen lg:py-0">
          <h1 className="px-4 text-3xl text-center text-white opacity-20 sm:text-4xl md:text-5xl lg:text-6xl">
            More Projects Coming Soon
          </h1>
        </div>
      </div>
    </div>
  );
};

export default PinProject;