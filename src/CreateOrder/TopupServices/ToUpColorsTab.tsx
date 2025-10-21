import React, { useCallback, useEffect, useState, useRef } from "react";
import { Box, Typography, Stack, IconButton, Popover } from "@mui/material";
import { HexColorInput, HexColorPicker } from "react-colorful";
import ButtonMui from "@saleor/components/ButtonMui";
import useCheckout from "@saleor/hooks/useCheckout";
import { X } from "@phosphor-icons/react";
import { parseJson } from "@saleor/misc";
import { makeStyles } from "@material-ui/core/styles";
import { globalFonts } from "@saleor/theme";
import { DEFAULT_COLORS } from "../orderData.js";
// import "react-colorful/dist/index.css";

const useStyles = makeStyles(theme => ({
  colorBox: {
    border: "1px solid rgb(228, 225, 225)",
    width: "100%",
    padding: "0.3rem 0.5rem",
    borderRadius: "4px"
  },
  mainContainer: {
    maxWidth: "100%",
    minHeight: "100%",
    border: "2px solid rgba(220, 223, 228, 1)",
    borderRadius: 12,
    padding: "0.8rem 0.8rem 0.8rem 0.8rem",
    backgroundColor: "#F1F1F1",
    marginTop: "1.5rem"
  },
  colorHue: {
    "& .react-colorful__hue": {
      height: "8px !important", // apply override
      borderRadius: "4px",
      marginTop: "0.5rem"
    },
    "& .react-colorful__pointer": {
      height: "1.2rem",
      width: "1.2rem"
    }
  }
}));

const ToUpColorsTab = ({
  productId,
  serviceSlug
}: {
  productId: string;
  serviceSlug: string;
}) => {
  const { checkoutLines, addExtraData, addExtraDataLoading } = useCheckout();
  const selectedLine = checkoutLines?.[serviceSlug]?.find(
    item => item?.id === productId
  );

  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  const [colors, setColors] = useState<string[]>([]);
  const [hexColorCode, setHexColorCode] = useState("#E89623");
  const [showPicker, setShowPicker] = useState(false);
  const [error, setError] = useState<string>("");
  const classes = useStyles();
  const prevColor = selectedLine?.extraData[1]?.value;

  const parsedPrevColor = parseJson(prevColor);
  const finalColors =
    prevColor && Array.isArray(parsedPrevColor)
      ? [
          ...DEFAULT_COLORS,
          ...parsedPrevColor.filter(
            (color: string) => !DEFAULT_COLORS.includes(color)
          )
        ]
      : DEFAULT_COLORS;

  const [displayedColors, setDisplayedColors] = useState<string[]>(finalColors);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "color-popover" : undefined;

  const sublinesSubQuantity =
    selectedLine?.sublines?.reduce(
      (acc: number, curr: { childLine?: { quantity?: number } }) => {
        const quantity = curr?.childLine?.quantity || 0;
        return acc + quantity;
      },
      0
    ) || 0;

  useEffect(() => {
    const extraData = selectedLine?.extraData;
    if (extraData?.some(obj => obj?.key === "color")) {
      const value = extraData.find(item => item?.key === "color")?.value;
      try {
        setColors(parseJson(value || "[]"));
      } catch {
        setColors([]);
      }
    }
  }, [selectedLine]);

  const toggleColor = useCallback(
    (color: string) => {
      setError("");
      const maxCount = sublinesSubQuantity || selectedLine?.quantity;

      setColors(prev => {
        const alreadySelected = prev.includes(color);
        if (alreadySelected) {
          return prev.filter(c => c !== color);
        } else if (prev.length < maxCount) {
          if (!displayedColors.includes(color)) {
            setDisplayedColors(prev => [...prev, color]);
          }
          return [...prev, color];
        } else {
          setError(
            "You can only add colors up to the quantity of the selected line."
          );
          return prev;
        }
      });
    },
    [selectedLine?.quantity, sublinesSubQuantity, displayedColors]
  );

  const removeColor = (index: number) => {
    setError("");
    setColors(prev => [...prev.slice(0, index), ...prev.slice(index + 1)]);
  };

  const handleSaveColors = useCallback(() => {
    setError("");
    addExtraData({
      variables: {
        checkoutLineId: selectedLine?.id,
        input: [{ key: "color", value: JSON.stringify(colors) }]
      }
    });
  }, [addExtraData, colors, selectedLine?.id]);

  return (
    <Box>
      <Box className={classes.mainContainer}>
        <Typography
          sx={{
            fontWeight: 600,
            fontSize: 16,
            // mt: 1,
            mb: 2,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Color
        </Typography>

        <Stack direction="row" flexWrap="wrap" gap={2}>
          {/* Add Color Button (shows picker) */}
          <Box
            onClick={handleClick}
            sx={{
              width: 70,
              height: 70,
              borderRadius: 4,
              backgroundColor: hexColorCode,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              color: "white",
              position: "relative",
              border: "8px solid white",
              boxShadow: "0 0 4px rgba(0,0,0,0.4)"
            }}
          >
            Add
          </Box>

          <Popover
            id={id}
            open={open}
            anchorEl={anchorEl}
            onClose={handleClose}
            anchorOrigin={{
              vertical: "top",
              horizontal: "center"
            }}
            transformOrigin={{
              vertical: "bottom",
              horizontal: "center"
            }}
            PaperProps={{
              sx: {
                overflow: "hidden",
                borderRadius: 2
              }
            }}
          >
            <Box sx={{ padding: 1, display: "flex", flexDirection: "column" }}>
              <HexColorPicker
                color={hexColorCode}
                onChange={setHexColorCode}
                onClick={() => {
                  toggleColor(hexColorCode);
                  setShowPicker(false);
                }}
                style={{
                  width: "180px",
                  height: "150px",
                  marginBottom: "0.5rem"
                }}
                className={classes.colorHue}
              />
              <Typography color={"#000"} fontSize={14}>
                Hex
              </Typography>
              <HexColorInput
                color={hexColorCode}
                className={classes.colorBox}
                // onChange={() => {
                //   handleAddColor(hexColorCode);
                //   setShowPicker(false);
                // }}
                onChange={setHexColorCode}
              />
            </Box>
          </Popover>

          {/* Default Colors */}
          {displayedColors.map((color, idx) => {
            const isSelected = colors.includes(color);
            if (color === "PATTERN") {
              return (
                <Box
                  key={idx}
                  onClick={() => toggleColor(color)}
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 4,
                    cursor: "pointer",
                    boxShadow: "0 0 4px rgba(0,0,0,0.4)",
                    border: isSelected ? "8px solid orange" : "8px solid white"
                  }}
                >
                  <img
                    src="https://farzistore-media.farziengineer.co/hosted/pattern-f3649b906a86.png"
                    alt="Pattern"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "4px"
                    }}
                  />
                </Box>
              );
            } else if (color === "CHECKED") {
              return (
                <Box
                  key={idx}
                  onClick={() => toggleColor(color)}
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 4,
                    cursor: "pointer",
                    boxShadow: "0 0 4px rgba(0,0,0,0.4)",
                    border: isSelected ? "8px solid orange" : "8px solid white"
                  }}
                >
                  <img
                    src="https://farzistore-media.farziengineer.co/hosted/checked-4bab17fd71af.png"
                    alt="Pattern"
                    style={{
                      width: "100%",
                      height: "100%",
                      borderRadius: "4px"
                    }}
                  />
                </Box>
              );
            } else {
              return (
                <Box
                  key={idx}
                  onClick={() => toggleColor(color)}
                  sx={{
                    width: 70,
                    height: 70,
                    borderRadius: 4,
                    backgroundColor: color,
                    cursor: "pointer",
                    border: isSelected ? "8px solid orange" : "8px solid white",
                    boxShadow: "0 0 4px rgba(0,0,0,0.4)"
                  }}
                />
              );
            }
          })}
        </Stack>

        {/* Selected Colors */}
        {/* <Box sx={{ mt: 4 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 24, mt: 2, mb: 2 }}>
            Selected Colors
          </Typography>
          <Stack direction="row" flexWrap="wrap" gap={2}>
            {colors.map((color, index) => (
              <Box
                key={index}
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: 2,
                  backgroundColor: color,
                  position: "relative"
                }}
              >
                <IconButton
                  size="small"
                  onClick={() => removeColor(index)}
                  sx={{
                    position: "absolute",
                    top: -8,
                    right: -8,
                    backgroundColor: "white",
                    padding: "2px",
                    borderRadius: "50%",
                    boxShadow: "0px 2px 4px rgba(0,0,0,0.3)"
                  }}
                >
                  <X size={16} />
                </IconButton>
              </Box>
            ))}
          </Stack>
        </Box> */}

        {/* Error Message */}
        {error && (
          <Typography variant="subtitle2" sx={{ color: "#C70039", mt: 2 }}>
            {error}
          </Typography>
        )}

        {/* Save Button */}
      </Box>
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
        <ButtonMui
          buttonType="primary"
          onClick={handleSaveColors}
          // disabled={!colors.length || addExtraDataLoading}
          sx={{
            borderRadius: "0.7rem",
            fontWeight: 500,
            fontSize: 14,
            fontFamily: `${globalFonts.poppins} !important`
          }}
        >
          Save Details
        </ButtonMui>
      </Box>
    </Box>
  );
};

export default ToUpColorsTab;
