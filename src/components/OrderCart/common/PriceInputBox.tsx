import { Box } from "@mui/material";
import React from "react";

interface PriceInputBoxProps {
  productPrice: string | number;
  setProductPrice: (value: string | number) => void;
  handleUpdatePrice: () => void;
  disabled?: boolean;
}

const PriceInputBox: React.FC<PriceInputBoxProps> = ({
  productPrice,
  setProductPrice,
  handleUpdatePrice,
  disabled = false
}) => (
  <Box
    sx={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "12px",
      border: "rgba(0, 0, 0, 0.2)",
      backgroundColor: "#fff",
      width: "4.5rem",
      height: "32px",
      "& input": {
        textAlign: "center",
        padding: "5px 0px",
        fontSize: "14px",
        border: "none",
        background: "transparent",
        outline: "none",
        width: "50%",
        fontWeight: 700,
        color: "#323232"
      }
    }}
  >
    <span
      style={{
        color: "#323232",
        fontWeight: 700
      }}
    >
      Rs.
    </span>
    <input
      type="text"
      disabled={disabled}
      value={productPrice}
      onChange={e => {
        const newValue = e.target.value.replace(/\D|(?<=\d{6})./g, "");
        setProductPrice(newValue);
      }}
      onKeyDown={e => {
        if (e.key === "Enter") {
          handleUpdatePrice();
        }
      }}
      onBlur={handleUpdatePrice}
    />
  </Box>
);

export default PriceInputBox;
