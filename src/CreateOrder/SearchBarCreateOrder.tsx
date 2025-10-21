import React, { useState } from "react";
import {
  TextField,
  InputAdornment,
  Box,
  List,
  Paper,
  ClickAwayListener
} from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles(
  theme => ({
    root: {
      width: "100%",
      margin: "0 auto",
      border: "2px solid black",
      borderRadius: "15px",
      display: "flex",
      flexDirection: "column",
      backgroundColor: "#fff",
      marginTop: "10px"
    },
    searchBar: {
      flexGrow: 1,
      color: "#636363",
      fontSize: "16px",
      [theme.breakpoints.down("sm")]: {
        fontSize: "12px !important"
      },
      "& .MuiInputBase-input": {
        padding: "12px 7px 12px 12px !important",
        [theme.breakpoints.down("sm")]: {
          fontSize: "12px !important"
        }
      },
      "& .MuiInputBase-input::placeholder": {
        color: "#636363",
        fontSize: "16px",
        opacity: 1,
        [theme.breakpoints.down("sm")]: {
          fontSize: "12px !important"
        }
      }
    },
    listPaper: {
      position: "absolute",
      top: "100%",
      left: 0,
      right: 0,
      marginTop: theme.spacing(0.5),
      borderRadius: "8px",
      boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
      zIndex: 1300 // Increased from 10 to 1300
    },
    list: {
      maxHeight: "200px",
      overflowY: "auto",
      "& ul": { padding: 0 }
    }
  }),
  { name: "SearchBarCreateOrder" }
);

interface SearchBarCreateOrderProps {
  handleOnChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  ListItem?: React.ReactNode;
  className?: string;
  [key: string]: any; // To allow additional props
}

const SearchBarCreateOrder: React.FC<SearchBarCreateOrderProps> = ({
  handleOnChange,
  ListItem,
  ...props
}) => {
  const [showList, setShowList] = useState<boolean>(false);
  const classes = useStyles();
  return (
    <ClickAwayListener onClickAway={() => setShowList(false)}>
      <Box sx={{ position: "relative", zIndex: 'auto' }}>
        <Box
          className={`${classes.root} ${props.className}`}
          onClick={() => setShowList(true)}
        >
          <TextField
            fullWidth
            variant="outlined"
            className={classes.searchBar}
            onChange={handleOnChange}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <MagnifyingGlass size={20} color="black" />
                </InputAdornment>
              ),
              sx: {
                borderRadius: "20px",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none"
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
        {ListItem && showList && (
         <Paper
  elevation={3}
  sx={{
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    zIndex: 1000, // lower than AppBar (1100)
    marginTop: 0.5,
    borderRadius: "8px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.1)"
  }}
>
  <List
    sx={{
      width: "100%",
      bgcolor: "background.paper",
      overflow: "auto",
      borderRadius: "8px",
      maxHeight: "200px",
      "& ul": { padding: 0 }
    }}
  >
    {ListItem}
  </List>
</Paper>

        )}
      </Box>
    </ClickAwayListener>
  );
};

export default SearchBarCreateOrder;