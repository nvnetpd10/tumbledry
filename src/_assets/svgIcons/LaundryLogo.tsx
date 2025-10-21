import React, { FC } from "react";

interface LaundryLogoProps {
    height?: number;
    width?: number;
};

const LaundryLogo: FC<LaundryLogoProps> = ({ height, width }, ...props) => (
  <svg
    width={height || 168}
    height={width || 41}
    viewBox="0 0 168 41"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    xmlnsXlink="http://www.w3.org/1999/xlink"
    {...props}
  >
    <rect width={168} height={41} fill="url(#pattern0_645_68445)" />
    <defs>
      <pattern
        id="pattern0_645_68445"
        patternContentUnits="objectBoundingBox"
        width={1}
        height={1}
      >
        <use
          xlinkHref="#image0_645_68445"
          transform="matrix(0.00304878 0 0 0.0124926 0 -0.00178465)"
        />
      </pattern>
      <image
        id="image0_645_68445"
        width={328}
        height={94}
        xlinkHref="data:image/png;base64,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"
      />
    </defs>
  </svg>
);
export default LaundryLogo;