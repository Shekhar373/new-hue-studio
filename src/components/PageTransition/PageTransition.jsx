import React, { useRef, useLayoutEffect, useState, useCallback } from "react";

import gsap from "gsap";
import { useLocation, useNavigate } from "react-router-dom";

const NUM_PANELS = 20;

const PageTransition = ({ children }) => {
  const panelsRef = useRef([]);
  const pageRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  const [displayLocation, setDisplayLocation] = useState(location);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const isAnimating = useRef(false);
  const pendingLocation = useRef(null);

  // Handle navigation requests
  const handleNavigate = useCallback((to) => {
    // Prevent transition if already on the same route
    if (
      isAnimating.current ||
      to === location.pathname
    ) {
      return;
    }
  
    isAnimating.current = true;
  
    const tl = gsap.timeline({
      onComplete: () => {
        navigate(to);
      },
    });
  
    tl.to(panelsRef.current, {
      clipPath: "inset(0% 0% 0% 0%)",
      stagger: {
        amount: 0.4,
        from: "start",
      },
      duration: 0.8,
      ease: "power3.inOut",
    });
  
  }, [navigate, location.pathname]);

  // Detect when React Router has changed the route
  useLayoutEffect(() => {
    if (
      location.pathname !== displayLocation.pathname &&
      isAnimating.current
    ) {
      // Scroll to top before revealing the new page
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
  
      setDisplayLocation(location);
      setIsTransitioning(true);
    }
  }, [location, displayLocation]);

  useLayoutEffect(() => {
    const handleEvent = (e) => {
      handleNavigate(e.detail.to);
    };

    window.addEventListener("page-transition", handleEvent);

    return () => {
      window.removeEventListener("page-transition", handleEvent);
    };
  }, [handleNavigate]);

  // Reveal the new page after it has rendered
  useLayoutEffect(() => {
    if (!isTransitioning) return;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
        setIsTransitioning(false);
      },
    });

    tl.fromTo(
      pageRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      },
    );

    tl.to(
      panelsRef.current,
      {
        clipPath: "inset(0% 0% 0% 100%)",
        stagger: {
          amount: 0.4,
          from: "start",
        },
        duration: 0.8,
        ease: "power3.inOut",
      },
      0.2,
    );
  }, [isTransitioning]);

  return (
    <div>
      {/* Transition panels */}
      <div className="fixed inset-0 z-[9999] pointer-events-none flex">
        {Array.from({ length: NUM_PANELS }).map((_, i) => (
          <div
            key={i}
            ref={(el) => (panelsRef.current[i] = el)}
            className="h-full"
            style={{
              width: `calc(${100 / NUM_PANELS}% + 1px)`,
              marginLeft: "-1px",
              background: "#090909",
              clipPath: "inset(0% 100% 0% 0%)",
            }}
          />
        ))}
      </div>

      {/* Current page */}
      <div ref={pageRef}>{children}</div>
    </div>
  );
};

export default PageTransition;
