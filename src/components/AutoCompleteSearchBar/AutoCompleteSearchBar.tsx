import { useTheme } from "@material-ui/core";
import { Autocomplete, InputAdornment, TextField } from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import * as React from "react";

interface AutoCompleteSearchBarProps {
  options: any[];
  handleOnChange?: (event: any, value: any) => void;
  label?: string;
  width?: string | number;
  onFocus?: (event: React.FocusEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
  iconPosition?: "start" | "end";
  iconSize?: any;
  adornmentStyles?: React.CSSProperties;
  [key: string]: any;
}

const AutoCompleteSearchBar: React.FC<AutoCompleteSearchBarProps> = ({
  options,
  handleOnChange,
  label,
  width,
  onFocus,
  icon,
  iconPosition = "start",
  adornmentStyles,
  iconSize = 26,
  ...props
}) => {
  const theme = useTheme();

  return (
    <Autocomplete
      options={options || []}
      onChange={handleOnChange}
      slotProps={{
        popper: {
          sx: { zIndex: 1250 }
        }
      }}
      renderInput={params => (
        <TextField
          {...params}
          onFocus={onFocus}
          placeholder={label || "Please pass the label"}
          variant="outlined"
          InputProps={{
            ...params.InputProps,
            ...(iconPosition === "end"
              ? {
                  endAdornment: (
                    <InputAdornment position="end" sx={adornmentStyles}>
                      {icon || <MagnifyingGlass size={iconSize} />}
                    </InputAdornment>
                  )
                }
              : {
                  startAdornment: (
                    <InputAdornment position="start" sx={adornmentStyles}>
                      {icon || <MagnifyingGlass size={iconSize} />}
                    </InputAdornment>
                  )
                })
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              width,
              paddingY: 0.5,
              "& input": {
                // padding: "0 14px", // adjust padding so placeholder is centered
                height: "100%", // force input to fill container
                boxSizing: "border-box",
                color: "black"
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: theme.palette.primary.main
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: theme.palette.primary.main
              },
              "& .MuiInputBase-input::placeholder": {
                fontFamily: "Poppins",
                fontSize: "14px"
              }
            }
          }}
        />
      )}
      {...props}
    />
  );
};

export default AutoCompleteSearchBar;
