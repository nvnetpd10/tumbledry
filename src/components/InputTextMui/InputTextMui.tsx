import { useTheme } from "@material-ui/core";
import {
  TextField,
  InputAdornment,
  IconButton,
  OutlinedInput,
  styled,
  Typography,
  Tooltip,
  InputLabel
} from "@mui/material";
import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import { Info } from "@phosphor-icons/react";
import { isEqual } from "lodash";

const useCustomTextFieldStyles = makeStyles(
  () => ({
    root: {
      height: "100%",
      "& .MuiInputBase-input.Mui-disabled": {
        WebkitTextFillColor: "black" // or your color
      },
      "& .MuiInputLabel-root.Mui-disabled": {
        color: "black" // label color when disabled
      },
      "& .MuiInputBase-input::placeholder": {
        fontFamily: "Poppins", // your font family
        fontSize: "16px",
        color: "black"
      },
      "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button": {
        display: "none"
      },
      "& input[type=number]": {
        MozAppearance: "textfield"
      },
      "& .MuiOutlinedInput-root": {
        height: "100%",
        borderRadius: "12px",
        "& fieldset": {
          border: "1px solid black"
        },
        "&:hover fieldset": {
          border: "1px solid black"
        },
        "&.Mui-focused fieldset": {
          border: "1px solid black"
        },
        "&.Mui-disabled fieldset": {
          border: "1px solid black"
        },
        "&.Mui-error fieldset": {
          border: "1px solid black"
        }
      },
      "& .MuiInputBase-input": {
        height: "100%",
        overflow: "auto"
      }
    }
  }),
  { name: "CustomStandardTextField" }
);
const InputTextOutlined = styled(OutlinedInput)<{
  isValueBackendValueSame?: boolean;
}>(({ isValueBackendValueSame }) => {
  const theme = useTheme();
  return {
    "& input": {
      boxShadow: "none !important",
      textTransform: "none",
      fontSize: "16px",
      lineHeight: 1.5,
      fontWeight: 400,
      borderRadius: "8px",
      padding: "14px 12px",
      color: "#000",
      "&:active": {
        boxShadow: "none",
        borderColor: "#000"
      },
      "&:focus": {
        boxShadow: "unset"
      }
    },
    "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button": {
      display: "none"
    },
    "& input[type=number]": {
      MozAppearance: "textfield"
    },
    "& .MuiInputBase-input::placeholder": {
      fontFamily: "Poppins", // your font family
      fontSize: "16px",
      color: "black !important",
      fontWeight: 400
    },
    "& .MuiOutlinedInput-input::placeholder": {
      color: "black", // no need for !important if selector is correct
      opacity: 1 // <- important, otherwise MUI applies a lower opacity
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${
        isValueBackendValueSame ? theme.palette.primary.main : "#D1D1D1"
      }`
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.main
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.main
    },
    "&.MuiOutlinedInput-root": {
      boxShadow: "none !important",
      borderRadius: "8px"
    },
    "&:hover": {
      boxShadow: "none !important"
    },
    "&.Mui-focused": {
      boxShadow: "none !important"
    },
    "& .MuiInputBase-input.Mui-disabled": {
      WebkitTextFillColor: "black", // or your color
      backgroundColor: "#E9E9E9"
    },
    "& .MuiInputLabel-root.Mui-disabled": { color: "black" }, // label color when disabled
    "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${
        isValueBackendValueSame ? theme.palette.primary.main : "#D1D1D1"
      }`
    }
  };
});
interface InputTextMuiProps {
  [key: string]: any;
  label?: string;
  data?: string;
  isRequired?: boolean;
  error?: string | null;
  tooltip?: {
    title: string;
    placement?: "left" | "right" | "top" | "bottom";
  };
  valueType?:
    | "string"
    | "number-positive"
    | "number-negative"
    | "number-positive-no-decimal"
    | "number-negative-no-decimal";
}

const InputTextMui: React.FC<InputTextMuiProps> = ({
  label,
  inputProps,
  icon: IconComponent,
  inputType = "primary",
  InputProps,
  error,
  tooltip,
  isRequired,
  backendValue,
  valueType = "string",
  value = "",
  ...props
}) => {
  let isBackendValuePresent =
    (backendValue === "" ? false : backendValue) ?? false;
  let isValueBackendValueSame = React.useMemo(() => {
    if (!isBackendValuePresent) {
      return false;
    }

    if (props.value == null && backendValue == null) {
      return true;
    }
    if (props.value == null || backendValue == null) {
      return false;
    }

    return isEqual(props.value, backendValue);
  }, [backendValue, props.value, isBackendValuePresent]);

  if (inputType === "secondary") {
    const customClasses = useCustomTextFieldStyles();
    return (
      <div style={{ display: "flex", flexDirection: "column" }}>
        {label ? (
          <InputLabel>
            <Typography
              sx={{
                color: "#000000",
                mb: "0.3rem",
                fontSize: "16px",
                fontFamily: "Poppins",
                ...props.labelProps
              }}
            >
              {label}
            </Typography>
          </InputLabel>
        ) : null}
        <TextField
          fullWidth
          variant="outlined"
          InputProps={{
            startAdornment: IconComponent ? (
              <InputAdornment position="start">
                <IconComponent size={30} color="#000" />
              </InputAdornment>
            ) : (
              undefined
            ),
            ...InputProps
          }}
          className={customClasses.root}
          {...props}
        />
        {error && <Typography color="error">{error}</Typography>}
      </div>
    );
  }
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedControlKeys = [
      "Backspace",
      "Tab",
      "ArrowLeft",
      "ArrowRight",
      "Delete",
      "Home",
      "End"
    ];

    if (allowedControlKeys.includes(e.key)) {
      return;
    } // always allow navigation keys

    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
    }

    if (valueType === "number-positive") {
      if (["e", "E", "-", "+"].includes(e.key)) {
        e.preventDefault();
      }
    }

    if (valueType === "number-negative") {
      if (["e", "E", "+"].includes(e.key)) {
        e.preventDefault();
      }
    }

    if (valueType === "number-positive-no-decimal") {
      if (["e", "E", "-", "+", "."].includes(e.key)) {
        e.preventDefault();
      }
    }

    if (valueType === "number-negative-no-decimal") {
      if (["e", "E", "+", "."].includes(e.key)) {
        e.preventDefault();
      }
    }
  };

  if (inputType === "secondary") {
    const customClasses = useCustomTextFieldStyles();
    return (
      <div style={{ display: "flex", flexDirection: "column" }}>
        {label ? (
          <InputLabel>
            <Typography
              sx={{
                color: "#000000",
                mb: "0.3rem",
                fontSize: "16px",
                ...props.labelProps
              }}
            >
              {label}
            </Typography>
          </InputLabel>
        ) : null}
        <TextField
          fullWidth
          variant="outlined"
          InputProps={{
            startAdornment: IconComponent ? (
              <InputAdornment position="start">
                <IconComponent size={30} color="#000" />
              </InputAdornment>
            ) : (
              undefined
            ),
            ...InputProps
          }}
          onWheel={() => {
            return;
          }}
          className={customClasses.root}
          onKeyDown={handleKeyDown}
          {...props}
        />
        {error && <Typography color="error">{error}</Typography>}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      {label ? (
        <InputLabel>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <Typography
              sx={{
                color: "#000000",
                mb: "0.3rem",
                // fontFamily: "Poppins",
                fontSize: "16px",
                fontFamily: "Poppins",
                ...props.labelProps
              }}
            >
              {label}
              {isRequired && <span style={{ color: "#ED3939" }}> *</span>}
            </Typography>
            {tooltip && (
              <Tooltip
                title={tooltip.title}
                arrow
                placement={tooltip.placement || "right"}
                componentsProps={{
                  tooltip: {
                    sx: {
                      backgroundColor: "#FFBFA6",
                      color: "black",
                      fontSize: "12px",
                      width: "auto",
                      maxWidth: "none",
                      height: "30px",
                      display: "flex",
                      alignItems: "center",
                      whiteSpace: "nowrap",
                      "& .MuiTooltip-arrow": {
                        color: "#FFBFA6"
                      },
                      ...props.tooltipProps
                    }
                  }
                }}
              >
                <IconButton size="small" sx={{ mb: "0.3rem" }}>
                  <Info size={18} color="#343330" />
                </IconButton>
              </Tooltip>
            )}
          </div>
        </InputLabel>
      ) : null}
      <InputTextOutlined
        value={value}
        type={valueType === "string" ? "text" : "number"}
        isValueBackendValueSame={isValueBackendValueSame}
        inputProps={{
          autoComplete: "new-password",
          form: { autoComplete: "off" },
          ...inputProps
        }}
        onWheel={() => {
          return;
        }}
        onKeyDown={handleKeyDown}
        {...props}
      />
      {error && (
        <Typography color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}
    </div>
  );
};

export default InputTextMui;
