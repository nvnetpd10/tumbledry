import React from "react";
import moment from "moment";
import { colors, useTheme } from "@material-ui/core";
import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { CaretDown } from "@phosphor-icons/react";

const StyledTextField = styled(TextField)(() => {
  const theme = useTheme();
  return {
    "& .MuiInputAdornment-root": {
      marginLeft: 0,
      cursor: "pointer"
    },
    "& .MuiInputBase-input.Mui-disabled": {
      opacity: 1,
      WebkitTextFillColor: theme.palette.primary.main // or a custom color
    },
    "& .MuiOutlinedInput-root": {
      fontSize: "12px",
      width: "min-content",
      fontWeight: 700,
      borderRadius: "12px",
      padding: "10px 12px",
      cursor: "pointer !important",
      "& .Mui-disabled": {
        color: "rgba(0, 0, 0, 0.87)"
      },
      "& fieldset": {
        border: "1.6px solid rgba(209, 209, 209, 1)"
      },
      "&:hover fieldset": {
        borderColor: theme.palette.primary.main
      },
      "&.Mui-focused fieldset": {
        borderColor: theme.palette.primary.main
      }
    },
    "& .MuiInputBase-input": {
      padding: "0px",
      paddingLeft: "8px",
      fontSize: "12px",
      color: `${theme.palette.primary.main} !important`,
      fontWeight: 700,
      width: "100px",
      pointerEvents: "none"
    },

    "& .MuiIconButton-root": {
      paddingLeft: "0px"
    },
    "& .MuiSvgIcon-root": {
      color: "#888"
    }
  };
});

const CustomMonthPicker = ({ value, onChange, ...props }) => {
  const theme = useTheme();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);

  React.useEffect(() => {
    if (wrapperRef.current) {
      const button = wrapperRef.current.querySelector('button[tabindex="0"]');
      if (button) buttonRef.current = button;
      setAnchorEl(wrapperRef.current);
    }
  }, [value]);

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <div
        ref={wrapperRef}
        style={{ display: "inline-block", cursor: "pointer" }}
        onClick={e => {
          e.preventDefault();
          if (inputRef.current) {
            inputRef.current.focus();
          }
          if (buttonRef.current) {
            buttonRef.current.click();
          }
        }}
      >
        <DatePicker
          {...props}
          value={value}
          onChange={onChange}
          clearable
          closeOnSelect
          components={{
            OpenPickerIcon: iconProps => <CaretDown {...iconProps} size={18} />
          }}
          PopperProps={{
            anchorEl: anchorEl,
            modifiers: [
              {
                name: "offset",
                options: {
                  offset: [0, 8]
                }
              },
              {
                name: "preventOverflow",
                options: {
                  boundary: "viewport"
                }
              }
            ],
            placement: "bottom-start"
          }}
          renderInput={params => (
            <StyledTextField
              {...params}
              sx={{
                width: "fit-content",
                minWidth: 180,
                position: "relative"
              }}
              InputProps={{
                ...params.InputProps,
                disabled: true,
                readOnly: true,
                startAdornment: value ? (
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      lineHeight: 1.4,
                      whiteSpace: "nowrap",
                      color: "black"
                    }}
                  >
                    Date Range:{" "}
                  </span>
                ) : (
                  ""
                ),
                inputRef: inputRef
              }}
              inputProps={{
                ...params.inputProps,
                value: value ? moment(value).format("MMMM YYYY") : "",
                disabled: true
              }}
            />
          )}
        />
      </div>
    </LocalizationProvider>
  );
};

export default CustomMonthPicker;
