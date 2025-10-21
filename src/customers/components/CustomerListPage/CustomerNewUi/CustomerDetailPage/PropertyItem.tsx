import * as React from "react";
import {Typography,Box} from "@mui/material";

export interface PropertyItemProps {
  name: string;
  value: string | React.ReactNode;
}

export function PropertyItem({
  name,
  value
}: PropertyItemProps): React.JSX.Element {
  return (
    <Box
      sx={{
        alignItems: "center",
        display: "grid",
        gridGap: "var(--PropertyItem-gap, 8px)",
        gridTemplateColumns: "var(--PropertyItem-columns)",
        p: "var(--PropertyItem-padding, 8px)"
      }}
    >
      <div>
        <Typography
          sx={{
            fontFamily: "Inter",
            fontSize: "14px",
            fontWeight: 400,
            lineHeight: "21.98px",
            textAlign: "left",
            color: "#667085"
          }}
        >
          {name}
        </Typography>
      </div>
      <div>
        {typeof value === "string" ? (
          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: "14px",
              fontWeight: 500,
              lineHeight: "21.98px",
              textAlign: "left",
              color: "#212636"
            }}
          >
            {value || "None"}
          </Typography>
        ) : (
          <React.Fragment>{value}</React.Fragment>
        )}
      </div>
    </Box>
  );
}
