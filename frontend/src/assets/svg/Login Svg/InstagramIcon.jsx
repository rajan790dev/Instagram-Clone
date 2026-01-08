import React from "react";

const InstagramIcon = () => {
  return (
    <svg
      width="95"
      height="95"
      viewBox="0 0 48 48"
      fill="none"
    >
      <defs>
        <linearGradient
          id="igGradient"
          x1="69.27%"
          x2="128.20%"
          y1="129.46%"
          y2="29.46%"
        >
          <stop offset="0" stopColor="#FDD074" />
          <stop offset="2%" stopColor="#F77F34" />
          <stop offset="50%" stopColor="#DD326E" />
          <stop offset="95%" stopColor="#D82B7E" />
          <stop offset="125%" stopColor="#A432B1" />
        </linearGradient>

      </defs>

      {/* Rounded square */}
      <rect
        x="6"
        y="6"
        width="34"
        height="34"
        rx="9"
        stroke="url(#igGradient)"
        strokeWidth="3.5"
      />

      {/* Camera lens */}
      <circle
        cx="23"
        cy="23"
        r="8"
        stroke="url(#igGradient)"
        strokeWidth="3.4"
      />

      {/* Dot */}
      <circle cx="33" cy="13" r="2" fill="url(#igGradient)" />
    </svg>
  );
};

export default InstagramIcon;
