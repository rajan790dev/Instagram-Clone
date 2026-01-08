import React from "react";

const InstagramLogo = ({ width = 175, height = 51 }) => {
  return (
    <i
      aria-label="Instagram"
      role="img"
      style={{
        backgroundImage:
          'url("https://static.cdninstagram.com/rsrc.php/v4/yr/r/CkDux-YRK31.png")',
        backgroundPosition: "0px -2961px",
        backgroundSize: "339px 3110px",
        width: `${width}px`,
        height: `${height}px`,
        backgroundRepeat: "no-repeat",
        display: "inline-block",
      }}
    />
  );
};

export default InstagramLogo;
