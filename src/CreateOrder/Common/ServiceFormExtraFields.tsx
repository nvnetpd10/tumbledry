import React from "react";
import { Box, Typography, Stack } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import InputTextMui from "../../components/InputTextMui/InputTextMui";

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
const ServiceFormExtraFields = ({ setExtraFormData }) => {
  const classes = useStyles();
  return (
    <Stack direction="row" sx={{justifyContent: "space-between"}} spacing={1}>
      <Box>
        <Typography
          variant="body1"
          sx={{
            fontSize: "14px",
            fontWeight: 500,
            textAlign: "start",
            marginBottom: "2px"
          }}
        >
          Field Name
        </Typography>
        <div className={classes.inputContainer}>
          <InputTextMui placeholder="Field Name" fullWidth onChange={e => {
            setExtraFormData(prevState => ({...prevState, key: e.target.value}));
          }} />
        </div>
      </Box>
      <Box>
        <Typography
          variant="body1"
          sx={{
            fontSize: "14px",
            fontWeight: 500,
            textAlign: "start",
            marginBottom: "2px"
          }}
        >
          Field Value
        </Typography>
        <div className={classes.inputContainer}>
          <InputTextMui placeholder="Field Value" fullWidth onChange={e => {
            setExtraFormData(prevState => ({...prevState, value: e.target.value}));
          }} />
        </div>
      </Box>
    </Stack>
  );
};

export default ServiceFormExtraFields;
