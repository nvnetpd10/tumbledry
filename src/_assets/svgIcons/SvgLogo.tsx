import React from "react";
import Box from "@mui/material/Box";

const SvgLogo = () => {
  return (
    <Box display="flex" alignItems="center" justifyContent="center">
      <svg
        width="50"
        height="50"
        viewBox="0 0 20 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g filter="url(#filter0_ii_3007_43461)">
          <path
            d="M0 3.26887C0 1.60159 1.35159 0.25 3.01887 0.25H16.9811C18.6484 0.25 20 1.60159 20 3.26887V17.2311C20 18.8984 18.6484 20.25 16.9811 20.25H3.01887C1.35159 20.25 0 18.8984 0 17.2311V3.26887Z"
            fill="url(#paint0_linear_3007_43461)"
          />
          <circle cx="5.75636" cy="15.2173" r="1.60597" fill="white" />
          <path
            d="M8.70038 10.1315L6.72054 11.8286C6.02604 12.4238 4.95312 11.9304 4.95312 11.0157V5.84897C4.95312 5.25767 5.43247 4.77832 6.02377 4.77832H12.3203C13.2251 4.77832 13.7219 5.83112 13.1467 6.52958L11.2967 8.77607C11.0213 9.11048 10.9739 9.57559 11.1908 9.95059C11.9281 11.2253 13.7351 14.1487 15.6596 15.7524"
            stroke="white"
            strokeWidth="2.14129"
          />
        </g>
        <defs>
          <filter
            id="filter0_ii_3007_43461"
            x="0"
            y="0.25"
            width="20"
            height="23.0189"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend
              mode="normal"
              in="SourceGraphic"
              in2="BackgroundImageFix"
              result="shape"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="0.754717" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.16 0"
            />
            <feBlend
              mode="normal"
              in2="shape"
              result="effect1_innerShadow_3007_43461"
            />
            <feColorMatrix
              in="SourceAlpha"
              type="matrix"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy="3.01887" />
            <feGaussianBlur stdDeviation="3.01887" />
            <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.2 0"
            />
            <feBlend
              mode="normal"
              in2="effect1_innerShadow_3007_43461"
              result="effect2_innerShadow_3007_43461"
            />
          </filter>
          <linearGradient
            id="paint0_linear_3007_43461"
            x1="17.0588"
            y1="20.25"
            x2="0.882353"
            y2="3.19118"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3348FF" />
            <stop offset="1" stopColor="#00A3FF" />
          </linearGradient>
        </defs>
      </svg>
      <h1 style={{ fontSize: "2rem", letterSpacing: "1.3px" }}>Retainley</h1>
    </Box>
  );
};

export default SvgLogo;
