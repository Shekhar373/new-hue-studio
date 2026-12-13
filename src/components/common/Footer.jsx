import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const EMAIL = "newhuestudio25@gmail.com";
const PHONE = "+919718698074";

const MENU = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/newhuestudio.in/" },
  { label: "Facebook", href: "#" }, // TODO: add your Facebook page URL
  { label: "X", href: "https://x.com/newhuestudio" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/new-hue-studio-8017b43b6" },
];

const STYLES = `
  @import url("https://fonts.googleapis.com/css2?family=Anton&display=swap");
  @keyframes nh-marquee { to { transform: translateX(-50%); } }
`;

const LABEL = "mb-3 text-xs uppercase tracking-[0.16em] text-[#8f8d86]";
const ROW =
  "flex justify-between border-b border-[#2a2a28] py-3 text-lg lg:text-[22px] transition-all duration-300 hover:pl-3 hover:text-[#FF5A1F]";
const DISPLAY = "font-['Anton',sans-serif]";

const getTime = () =>
  new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  });

function Marquee() {
  return (
    <div className="overflow-hidden border-b border-[#2a2a28] py-4 md:py-5">
      <p className="sr-only">Do it once, do it right</p>
      <div
        aria-hidden="true"
        className={`${DISPLAY} flex w-max whitespace-nowrap text-2xl uppercase leading-tight motion-safe:animate-[nh-marquee_28s_linear_infinite] sm:text-3xl md:text-[44px]`}
      >
        {/* Two identical halves make the loop seamless */}
        {[0, 1].map((half) => (
          <div key={half} className="flex">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="flex">
                <span className="px-5 md:px-7">Do it once, do it right</span>
                <span className="text-[#FF3503]">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// SVG text always fills the exact width, so the title never overflows
function Wordmark({ text, width, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} 232`}
      className={`h-auto w-full overflow-visible ${className}`}
    >
      <text
        x="0"
        y="220"
        textLength={width}
        lengthAdjust="spacingAndGlyphs"
        fill="#EBEAE4"
        fontSize="248"
        className={DISPLAY}
      >
        {[...text].map((char, i) => (
          <tspan key={i} className="transition-[fill] duration-500 hover:fill-[#FF3503] hover:duration-0">
            {char}
          </tspan>
        ))}
      </text>
    </svg>
  );
}

export default function Footer() {
  const [time, setTime] = useState(getTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getTime()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mt-[10vh] w-full md:mt-[20vh]">
      <style>{STYLES}</style>

      <footer className="overflow-hidden bg-[#090909] text-[#EBEAE4]">
        <Marquee />

        {/* Call to action */}
        <div className="flex flex-col items-start gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12 lg:py-16">
          <div>
            <p className={LABEL}>Have a project in mind?</p>
            <a
              href={`mailto:${EMAIL}`}
              className="block text-[clamp(2.5rem,8vw,7rem)] font-medium leading-none tracking-[-0.04em] transition-colors"
            >
              Let’s create
              <br />
              something new.
            </a>
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="flex size-32 shrink-0 flex-col items-center justify-center gap-1 rounded-full bg-[#FF3503] text-sm font-semibold text-[#090909] transition-transform duration-500 hover:rotate-45 hover:scale-105 lg:size-44 lg:text-base"
          >
            <span aria-hidden="true" className="text-3xl leading-none lg:text-4xl">↗</span>
            Start a project
          </a>
        </div>

        {/* Details and links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[#2a2a28] px-5 py-10 sm:px-8 lg:grid-cols-3 lg:gap-12 lg:px-12">
          <div className="col-span-2 lg:col-span-1">
            <p className={LABEL}>New business</p>
            <a href={`mailto:${EMAIL}`} className="block break-all text-lg leading-loose hover:text-[#FF3503]">
              {EMAIL}
            </a>
            <a href={`tel:${PHONE}`} className="block text-lg leading-loose hover:text-[#FF3503]">
              +91 97186 98074
            </a>
            <p className={`${LABEL} mt-8`}>Studio time</p>
            <p className="text-lg">{time} IST</p>
          </div>

          <nav aria-label="Footer">
            <p className={LABEL}>Menu</p>
            {MENU.map(({ label, to }) => (
              <Link key={label} to={to} className={ROW}>
                <span>{label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </nav>

          <div>
            <p className={LABEL}>Follow</p>
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={ROW}
                {...(href !== "#" && { target: "_blank", rel: "noopener noreferrer" })}
              >
                <span>{label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        {/* Big title: stacked on phones, one line from 640px up */}
        <h2 className="px-5 pt-4 sm:px-8 lg:px-12">
          <span className="sr-only">New Hue Studio</span>
          <Wordmark text="NEW HUE" width={720} className="block sm:hidden" />
          <Wordmark text="STUDIO" width={720} className="mt-3 block sm:hidden" />
          <Wordmark text="NEW HUE STUDIO" width={1312} className="hidden sm:block" />
        </h2>

        <div className="flex flex-wrap justify-between gap-4 px-5 py-6 text-xs text-[#8f8d86] sm:px-8 sm:text-[13px] lg:px-12">
          <span>© {new Date().getFullYear()} New Hue Studio</span>
          <span>Do it once, do it right</span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="cursor-pointer hover:text-[#FF5A1F]"
          >
            Back to top ↑
          </button>
        </div>
      </footer>
    </div>
  );
}