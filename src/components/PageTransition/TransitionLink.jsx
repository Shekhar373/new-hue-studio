import React from "react";

const TransitionLink = ({ to, children, className, onClick }) => {
  const handleClick = (e) => {
    e.preventDefault();

    // Close fullscreen navbar
    onClick?.();

    // Trigger page transition
    window.dispatchEvent(
      new CustomEvent("page-transition", {
        detail: { to },
      })
    );
  };

  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

export default TransitionLink;