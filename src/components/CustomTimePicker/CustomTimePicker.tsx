import { useTheme } from "@material-ui/core";
import { InputLabel, TextField, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {
  TimePicker,
  TimeValidationError
} from "@mui/x-date-pickers/TimePicker";
import { isEqual } from "lodash";
import React from "react";

// Styled Input for TimePicker
const StyledTextField = styled(TextField)<{
  isValueBackendValueSame?: boolean;
}>(({ isValueBackendValueSame }) => {
  const theme = useTheme();
  return {
    "& .MuiOutlinedInput-root": {
      lineHeight: 1.5,
      fontWeight: 400,
      borderRadius: "8px",
      fontFamily: "Poppins",
      color: "#000",
      boxShadow: "none",
      "& fieldset": {
        border: `1px solid ${
          isValueBackendValueSame ? theme.palette.primary.main : "#D1D1D1"
        } !important`
      },
      "&:hover fieldset": {
        borderColor: `${theme.palette.primary.main} !important` // Hover border color
      },
      "&.Mui-focused fieldset": {
        border: `2px solid ${theme.palette.primary.main} !important` // Focused border color
      }
      // "&:hover": {
      //   boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)"
      // }
      // "&.Mui-focused": {
      //   boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)"
      // }
    },
    "& .MuiInputBase-input::placeholder": {
      fontFamily: "Poppins",
      fontSize: "14px"
    },
    "& .MuiInputLabel-root": {
      color: "#949494",
      "&.Mui-focused": {
        color: "#949494"
      }
    },
    "& .MuiInputBase-input.Mui-disabled": {
      WebkitTextFillColor: "black" // or your color
      // backgroundColor: "#F5F5F5"
    },
    "& .MuiInputBase-root.Mui-disabled": {
      backgroundColor: "#F5F5F5" // gray background
    }
  };
});

interface CustomTimePickerProps {
  [key: string]: any;
  value: any;
  onChange: (val: any) => void;
  label?: string;
  labelProps?: object;
}

const CustomTimePicker: React.FC<CustomTimePickerProps> = ({
  value,
  onChange,
  label,
  ...props
}) => {
  const [error, setError] = React.useState<string | null>(null);
  let isBackendValuePresent =
    (props.backendValue === "" ? false : props.backendValue) ?? false;
  let isValueBackendValueSame = React.useMemo(() => {
    if (!isBackendValuePresent) {
      return false;
    }

    if (value == null && props.backendValue == null) {
      return true;
    }
    if (value == null || props.backendValue == null) {
      return false;
    }

    return isEqual(value, props.backendValue);
  }, [props.backendValue, value, props.isBackendValuePresent]);

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      {label ? (
        <InputLabel>
          <Typography
            sx={{
              color: "black",
              mb: "0.3rem",
              fontSize: "16px",
              ...props.labelProps
            }}
          >
            {label}
          </Typography>
        </InputLabel>
      ) : null}

      <TimePicker
        value={value}
        inputFormat="hh:mm A" // ✅ v5 API
        onChange={onChange}
        onAccept={newVal => {
          if (props.onAccept) props.onAccept(newVal);
        }}
        onError={(reason: TimeValidationError) => {
          if (reason) {
            setError("Invalid time format");
          } else {
            setError(null);
          }
        }}
        renderInput={params => (
          <StyledTextField
            {...params}
            fullWidth
            helperText={error}
            error={Boolean(error)}
            isValueBackendValueSame={isValueBackendValueSame}
            onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
              // ✅ block invalid characters
              e.target.value = e.target.value.replace(/[^0-9: apmAPM]/g, "");
            }}
          />
        )}
        {...props}
      />
    </LocalizationProvider>
  );
};

export default CustomTimePicker;
