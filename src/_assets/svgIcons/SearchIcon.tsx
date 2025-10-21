import React from "react";

const SearchIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {/* Paste your exact SVG path/code here */}
      <circle cx="11" cy="11" r="8" stroke="black" strokeWidth="2" />
      <line
        x1="21"
        y1="21"
        x2="16.65"
        y2="16.65"
        stroke="black"
        strokeWidth="2"
      />
    </svg>
  );
};

export default SearchIcon;
