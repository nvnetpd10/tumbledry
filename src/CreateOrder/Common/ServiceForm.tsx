import React from "react";
import { Box, Typography } from "@mui/material";
import InputTextMui from "../../components/InputTextMui/InputTextMui";
import { makeStyles } from "@material-ui/core/styles";
import { InputAdornment } from "@material-ui/core";
import { LineVertical } from "@phosphor-icons/react";

const useStyles = makeStyles(
  theme => ({
    inputContainer: {
      position: "relative"
    },
    inputSuffix: {
      position: "absolute",
      top: "12px",
      right: "0.8rem",
      fontSize: 16
    }
  }),
  { name: "Service-Form" }
);

const ServiceForm = ({
  formData,
  formState,
  handleFormChange,
  clearFormError,
  formErrors = {}
}) => {
  const classes = useStyles();
  return (
    <>
      {formData.map(item => (
        <Box key={item?.field}>
          <div className={classes.inputContainer}>
            <InputTextMui
              value={formState[`${item?.field}`]}
              name={item?.field}
              type="number"
              required={item?.required}
              onChange={e => {
                const value = e.target.value;
                if (clearFormError) clearFormError(item.field);
                // Use a permissive regex or just allow all numbers
                const isValid = /^[1-9][0-9]{0,5}$/.test(value) || value === "";
                if (isValid) {
                  handleFormChange(e, item);
                }
              }}
              onWheel={e => e.target.blur()}
              fullWidth
              startAdornment={
                <InputAdornment position="start">
                  <Box
                    sx={{
                      bgcolor: "#fff7ed",
                      padding: "13px",
                      borderTopLeftRadius: "8px",
                      borderBottomLeftRadius: "8px",
                      width: "100%",
                      height: "100%"
                    }}
                  >
                    <Typography fontWeight="bold">{item?.field}</Typography>
                  </Box>

                  <LineVertical
                    size={18}
                    color={"#e5e7eb"}
                    style={{ marginLeft: "5px" }}
                  />
                </InputAdornment>
              }
              endAdornment={
                <InputAdornment position="end">
                  <Typography fontWeight="bold">{item?.suffix}</Typography>
                </InputAdornment>
              }
              sx={{
                "& input": {
                  color: "rgba(107, 114, 128, 1)",
                  backgroundColor: "rgba(255, 255, 255, 1)"
                },
                "&.MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  paddingLeft: "0px",
                  backgroundColor: "white"
                },
                "& .MuiInputAdornment-positionStart": {
                  height: "100%",
                  minWidth: "9rem"
                }
              }}
            />
          </div>
          {/* Error Display */}
          {formErrors[item?.field] && (
            <Typography
              sx={{
                color: "red",
                fontSize: "13px",
                marginTop: "4px",
                marginLeft: "4px"
              }}
            >
              {formErrors[item?.field]}
            </Typography>
          )}
        </Box>
      ))}
    </>
  );
};

export default ServiceForm;
