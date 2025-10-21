import { makeStyles } from "@material-ui/core/styles";
import { Typography, Box, InputAdornment, TextField } from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import React from "react";

const useStyles = makeStyles(
  theme => ({
    root: {
      width: "100%",
      margin: "0 auto",
      border: "2px solid black",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      backgroundColor: "#fff",
      // marginTop: "10px",
      padding: "2px 12px"
    },
    searchBar: {
      marginLeft: "2px",
      color: "#000",
      fontSize: "14px",
      fontFamily: "poppins",
      color: "#636363",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px !important"
      },
      "& input": {
        padding: "7px !important",
        fontSize: "14px",
        color: "#636363",
        fontFamily: "poppins",
        [theme.breakpoints.down("sm")]: {
          fontSize: "12px !important"
        }
      },
      "& ::placeholder": {
        color: "#000",
        fontSize: "14px",
        fontFamily: "poppins",
        color: "#636363",
        opacity: 1, // Ensures the placeholder is visible,
        [theme.breakpoints.down("sm")]: {
          fontSize: "12px !important"
        }
      }
    }
  }),
  { name: "SearchBarCreateOrder" }
);

const SearchBarMui = ({ handleOnChange, endText, ...props }) => {
  const classes = useStyles();
  return (
    <Box className={`${classes.root} ${props.className}`}>
      <TextField
        fullWidth
        variant="outlined"
        className={classes.searchBar}
        onChange={handleOnChange}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              {endText && (
                <Typography
                  variant="body2"
                  sx={{ color: "text.secondary", mr: 1 }}
                >
                  {endText}
                </Typography>
              )}
              <MagnifyingGlass size={20} color="black" />
            </InputAdornment>
          ),
          sx: {
            borderRadius: "12px",
            "& .MuiOutlinedInput-notchedOutline": {
              border: "none" // Remove extra outline from MUI
            }
          }
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              border: "none"
            }
          }
        }}
        {...props}
      />
    </Box>
  );
};

export default SearchBarMui;
