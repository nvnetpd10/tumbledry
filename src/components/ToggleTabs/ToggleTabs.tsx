import React from "react";
import { Stack, Box, SxProps, Theme } from "@mui/material";

interface ToggleTabsProps {
  options: string[];
  value: string;
  onChange: (val: string) => void;
  fullWidth?: boolean;
  selectedTextColor?: "black" | "orange"; // option for selected text color
  unselectedBorder?: "default" | "black"; // option for unselected border color
  optionSx?: SxProps<Theme>; // per option overrides
  containerSx?: SxProps<Theme>; // container overrides
}

const ToggleTabs: React.FC<ToggleTabsProps> = ({
  options,
  value,
  onChange,
  fullWidth = true,
  selectedTextColor = "black",
  unselectedBorder = "default",
  optionSx,
  containerSx,
  ...props
}) => {
  return (
    <Stack
      direction={{ xs: "row", sm: "row" }}
      spacing={1}
      sx={{ flexWrap: "wrap", ...containerSx }}
    >
      {options.map(option => {
        const isSelected = value === option;
        return (
          <Box
            key={option}
            onClick={() => onChange(option)}
            sx={{
              flex: fullWidth ? 1 : "0 0 auto",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "poppins",
              borderRadius: "12px",
              fontWeight: 400,
              cursor: "pointer",
              textAlign: "center",
              py: 1.5, // same as your manual code
              px: 2, // extra horizontal padding for bigger width
              height: "44px", // fix height same as your buttons
              transition: "all 0.2s ease",
              fontSize: { xs: "12px", sm: "14px" },
              ...(isSelected
                ? {
                    backgroundColor: "rgba(231, 122, 80, 0.1)",
                    border: "1px solid rgba(231, 122, 80, 1)",
                    color: selectedTextColor === "orange" ? "#E77A50" : "black"
                  }
                : {
                    backgroundColor: "#FFFFFF",
                    border:
                      unselectedBorder === "black"
                        ? "1px solid #000"
                        : "1px solid #D1D1D1",
                    color: "black"
                  }),
              ...optionSx // ✅ merge user overrides
            }}
          >
            {option}
          </Box>
        );
      })}
    </Stack>
  );
};

export default ToggleTabs;

// import React from "react";
// import { Stack, Box } from "@mui/material";

// interface ToggleTabsProps {
//   options: string[];
//   value: string;
//   onChange: (val: string) => void;
//   fullWidth?: boolean;
//   selectedTextColor?: "black" | "orange";
//   unselectedBorder?: "default" | "black";
//   icon?: React.ReactNode; // optional icon
//   iconPosition?: "left" | "right"; // icon placement
//   onOptionClick?: (option: string) => void; // optional custom click
// }

// const ToggleTabs: React.FC<ToggleTabsProps> = ({
//   options,
//   value,
//   onChange,
//   fullWidth = true,
//   selectedTextColor = "black",
//   unselectedBorder = "default",
//   icon,
//   iconPosition = "left",
//   onOptionClick,
//   ...props
// }) => {
//   return (
//     <Stack
//       direction={{ xs: "row", sm: "row" }}
//       spacing={1}
//       sx={{ flexWrap: "wrap" }}
//     >
//       {options.map(option => {
//         const isSelected = value === option;
//         return (
//           <Box
//             key={option}
//             onClick={() => {
//               onChange(option);
//               if (onOptionClick) onOptionClick(option);
//             }}
//             sx={{
//               flex: fullWidth ? 1 : "0 0 auto",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               gap: icon ? 1 : 0, // spacing if icon is present
//               borderRadius: "12px",
//               fontWeight: 400,
//               cursor: "pointer",
//               textAlign: "center",
//               py: 1.5,
//               px: 2,
//               height: "44px",
//               transition: "all 0.2s ease",
//               fontSize: { xs: "12px", sm: "14px" },
//               ...(isSelected
//                 ? {
//                     backgroundColor: "rgba(231, 122, 80, 0.1)",
//                     border: "1px solid rgba(231, 122, 80, 1)",
//                     color: selectedTextColor === "orange" ? "#E77A50" : "black"
//                   }
//                 : {
//                     backgroundColor: "#FFFFFF",
//                     border:
//                       unselectedBorder === "black"
//                         ? "1px solid #000"
//                         : "1px solid #D1D1D1",
//                     color: "black"
//                   }),
//               ...props
//             }}
//           >
//             {icon && iconPosition === "left" && icon}
//             {option}
//             {icon && iconPosition === "right" && icon}
//           </Box>
//         );
//       })}
//     </Stack>
//   );
// };

// export default ToggleTabs;
