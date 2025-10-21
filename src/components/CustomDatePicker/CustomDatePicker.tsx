import { useTheme } from "@material-ui/core";
import { InputAdornment, InputLabel, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import { AdapterMoment } from "@mui/x-date-pickers/AdapterMoment";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { Cake } from "@phosphor-icons/react";
import React from "react";
import CakeIcon from "@assets/images/cake.svg";
import { isEqual } from "lodash";

const StyledTextField = styled(TextField)<{
  isValueBackendValueSame?: boolean;
}>(({ isValueBackendValueSame }) => {
  const theme = useTheme();
  return {
    "& .MuiInputBase-input": {
      padding: "15.5px 10px", // adjust text input padding
      // fontSize: "1rem"
      fontFamily: "Poppins"
    },
    "& .MuiInputAdornment-root .MuiIconButton-root": {
      marginRight: 0 // e.g. 8px
    },
    "& .MuiInputBase-input::placeholder": {
      fontFamily: "Poppins",
      fontSize: "14px"
    },
    "& .MuiOutlinedInput-input::placeholder": {
      color: "black", // no need for !important if selector is correct
      opacity: 1 // <- important, otherwise MUI applies a lower opacity
    },
    "& .MuiOutlinedInput-root": {
      lineHeight: 1.5,
      // fontWeight: 500,
      borderRadius: "12px",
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
      //   boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)" // Slightly stronger shadow on hover
      // },
      // "&.Mui-focused": {
      //   boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)" // Stronger shadow when focused
      // }
    },
    "& .MuiInputLabel-root": {
      color: "#949494", // Default label color
      "&.Mui-focused": {
        color: "#949494" // Focused label color
      }
    },
    "& .MuiInputBase-input.Mui-disabled": {
      WebkitTextFillColor: "black" // or your color
      // backgroundColor: "#F5F5F5"
    },
    "& .MuiInputBase-root.Mui-disabled": {
      backgroundColor: "#F5F5F5" // gray background
    } // label color when disabled
    // "&.Mui-disabled .MuiOutlinedInput-notchedOutline": {
    //   border: `1px solid ${
    //     isValueBackendValueSame ? theme.palette.primary.main : "#D1D1D1"
    //   }`
    // }
  };
});
const CustomDatePicker = props => {
  let isBackendValuePresent =
    (props.backendValue === "" ? false : props.backendValue) ?? false;
  let isValueBackendValueSame = React.useMemo(() => {
    if (!isBackendValuePresent) {
      return false;
    }

    if (props.value == null && props.backendValue == null) {
      return true;
    }
    if (props.value == null || props.backendValue == null) {
      return false;
    }

    return isEqual(props.value, props.backendValue);
  }, [props.backendValue, props.value, props.isBackendValuePresent]);

  const pickerProps = {
    ...props,
    ...(props.iconProps?.icon
      ? { components: { OpenPickerIcon: () => props.iconProps.icon } }
      : {})
  };

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      {props.customLabel ? (
        <InputLabel>
          <Typography
            sx={{
              color: "black",
              mb: "0.3rem",
              fontSize: "16px",
              ...props.customLabelProps
            }}
          >
            {props.customLabel}
          </Typography>
        </InputLabel>
      ) : null}

      <DatePicker
        clearable
        closeOnSelect
        renderInput={params => (
          <StyledTextField
            {...params}
            fullWidth
            sx={props.sx}
            isValueBackendValueSame={isValueBackendValueSame}
            InputProps={{
              ...params.InputProps,
              ...(props.startAdornment
                ? {
                    startAdornment: (
                      <InputAdornment position="start" sx={{ ml: 1 }}>
                        {props.startAdornment}
                      </InputAdornment>
                    )
                  }
                : {}),
              ...(props.endAdornment
                ? {
                    endAdornment: (
                      <>
                        {params.InputProps?.endAdornment}
                        <InputAdornment position="end">
                          {props.endAdornment}
                        </InputAdornment>
                      </>
                    )
                  }
                : {})
            }}
            inputProps={{
              ...params.inputProps,
              readOnly: props.onlyRead || false
            }}
          />
        )}
        {...pickerProps}
        disableMaskedInput
      />
    </LocalizationProvider>
  );
};

export default CustomDatePicker;
