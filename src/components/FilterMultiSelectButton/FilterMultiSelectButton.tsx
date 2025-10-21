import React from "react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { makeStyles } from "@material-ui/core";
import { MinusCircle, PlusCircle } from "@phosphor-icons/react";
import {
  Box,
  ClickAwayListener,
  FormControl,
  MenuItem,
  Popper,
  Select,
  Typography
} from "@mui/material";

const useStyles = makeStyles(
  theme => ({
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "1px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important"
    },
    selectedText: {
      color: theme.palette.primary.main,
      fontWeight: "bold"
    }
  }),
  { name: "FilterSelectButton" }
);

const FilterMultiSelectButton = ({
  label,
  filterKey,
  menuItems,
  setFilterObject,
  handleApply,
  ...props
}) => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [isSelectOpen, setIsSelectOpen] = React.useState(false);

  const [source, setSource] = React.useState<string[]>([menuItems[0]]);
  const [filterApplied, setFilterApplied] = React.useState<string[]>([
    menuItems[0]
  ]);

  const handleChange = (event: any) => {
    const {
      target: { value }
    } = event;
    setSource(typeof value === "string" ? value.split(",") : value);
  };

  function shortenString(str, maxLength) {
    if (str.length <= maxLength) {
      return str;
    }
    return str.slice(0, maxLength) + "...";
  }

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (anchorEl === event.currentTarget) {
      setAnchorEl(null);
      return;
    }
    setAnchorEl(event.currentTarget);
  };
  const open = Boolean(anchorEl);

  const handleApplyFilter = () => {
    setAnchorEl(null);
    // if (source === "All") {
    //   setFilterApplied("");
    //   setFilterObject(prevValue => ({
    //     ...prevValue,
    //     [filterKey]: null
    //   }));
    // } else {
    setFilterApplied(source);
    setFilterObject(prevValue => ({
      ...prevValue,
      [filterKey]: source
    }));
    // }
    handleApply();
  };

  const id = open ? filterKey : undefined;
  return (
    <ClickAwayListener
      onClickAway={event => {
        if (!isSelectOpen) {
          setAnchorEl(null);
        }
      }}
    >
      <Box>
        <ButtonMui
          aria-describedby={id}
          buttonType="secondary"
          className={classes.filterButton}
          onClick={handleClick}
          sx={{
            fontSize: "15.5px",
            height: "40px",
            minWidth: "100px"
          }}
          {...props}
        >
          {filterApplied ? (
            <>
              <MinusCircle size={22} style={{ marginRight: "8px" }} /> {label}:
              <Typography
                sx={{
                  fontSize: "15.56px",
                  color: "rgba(168, 200, 32, 1)",
                  marginLeft: "4px",
                  maxWidth: "18rem",
                  overflowX: "auto"
                }}
                variant="body1"
              >
                {shortenString(filterApplied.join(","), 20)}
              </Typography>
            </>
          ) : (
            <>
              <PlusCircle size={22} style={{ marginRight: "8px" }} /> {label}
            </>
          )}
        </ButtonMui>
        <Popper id={id} open={open} anchorEl={anchorEl} sx={{ zIndex: 10 }}>
          <Box
            sx={{
              maxWidth: "22rem",
              background: "#fff",
              padding: "0.8rem 1rem",
              border: "1px solid rgba(220, 223, 228, 1)",
              borderRadius: "9px",
              marginTop: "8px"
            }}
          >
            <FormControl fullWidth>
              <Typography
                variant="body2"
                sx={{
                  fontSize: 14,
                  fontWeight: 500,
                  marginBottom: 1,
                  textAlign: "start"
                }}
              >
                {label}
              </Typography>
              <Select
                labelId="source-select-label"
                value={source}
                multiple
                onOpen={() => setIsSelectOpen(true)}
                onClose={() => setIsSelectOpen(false)}
                onChange={handleChange}
                displayEmpty
                sx={{
                  borderRadius: "8px",
                  zIndex: 20,
                  overflowX: "hidden",
                  paddingRight: "1.5rem",
                  width: "20rem",
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "rgba(220, 223, 228, 1)",
                    color: "rgba(220, 223, 228, 1)"
                  },
                  "& .MuiSelect-select": {
                    color: "#000",
                    display: "flex",
                    gap: "0.2rem",
                    maxWidth: "100%",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    padding: "10px"
                  },
                  "& .MuiPaper-root": {
                    border: "1px solid rgba(220, 223, 228, 1) !important",
                    borderRadius: "12px !important",
                    overflow: "hidden"
                  },
                  "& .MuiMenu-paper": {
                    border: "1px solid rgba(220, 223, 228, 1)",
                    borderRadius: "12px"
                  }
                }}
              >
                {menuItems.map((item: string) => (
                  <MenuItem value={item} key={item}>
                    <Typography
                      className={
                        source.includes(item) ? classes.selectedText : ""
                      }
                    >
                      {item}
                    </Typography>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <ButtonMui
              fullWidth
              buttonType="primary"
              sx={{ color: "#FFF", marginTop: 2, maxWidth: "20rem" }}
              onClick={handleApplyFilter}
            >
              Apply
            </ButtonMui>
          </Box>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
};

export default FilterMultiSelectButton;
