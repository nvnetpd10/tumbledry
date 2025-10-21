import { makeStyles, useTheme } from "@material-ui/core";
import {
  Box,
  FormControl,
  MenuItem,
  Popper,
  Select,
  Typography
} from "@mui/material";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import {
  CaretDown,
  CaretUp,
  MinusCircle,
  PlusCircle
} from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import isArrayOfObjects from "@saleor/utils/isArrayOfObjects";
import React, { useEffect } from "react";

const useStyles = makeStyles(
  theme => ({
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "2px solid rgba(12, 13, 14, 0.5) !important",
      color: "rgba(16, 16, 19, 1) !important",
      borderRadius: "0.8rem !important"
    },
    selectedText: {
      color: theme.palette.primary.main,
      fontWeight: "bold"
    }
  }),
  { name: "FilterSelectButton" }
);

const FilterSelectButton = ({
  label,
  filterKey,
  menuItems,
  setFilterObject,
  handleApply,
  defaultValue = isArrayOfObjects(menuItems)
    ? menuItems[0]?.value
    : menuItems[0],
  ...props
}) => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [isSelectOpen, setIsSelectOpen] = React.useState(false);
  const theme = useTheme();

  // 'source' stores the selected value (for Select control)
  const [source, setSource] = React.useState(defaultValue);
  // 'filterApplied' stores what is displayed on the button.
  // For objects we want to show the key.
  const [filterApplied, setFilterApplied] = React.useState(
    isArrayOfObjects(menuItems)
      ? menuItems.find(item => item.value === defaultValue)?.key
      : defaultValue
  );

  // Reset the source to the last applied value when the modal opens
  useEffect(() => {
    if (anchorEl) {
      if (isArrayOfObjects(menuItems)) {
        const appliedItem = menuItems.find(item => item?.key === filterApplied);
        if (appliedItem) {
          setSource(appliedItem?.value);
        }
      } else {
        setSource(filterApplied);
      }
    }
  }, [anchorEl, filterApplied, menuItems]);

  const handleChange = (event: any) => {
    setSource(event.target.value);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    if (anchorEl === event.currentTarget) {
      setAnchorEl(null);
      return;
    }
    setAnchorEl(event.currentTarget);
  };

  const onBackDropClick = () => {
    if (!isSelectOpen) {
      setAnchorEl(null);
    }
  };

  const open = Boolean(anchorEl);

  const handleApplyFilter = () => {
    setAnchorEl(null);
    if (source === "All") {
      setFilterApplied("All");
      setFilterObject(prevValue => ({
        ...prevValue,
        [filterKey]: null
      }));
    } else {
      const selectedItem = isArrayOfObjects(menuItems)
        ? menuItems.find(item => item.value === source)
        : null;
      const displayKey = selectedItem ? selectedItem.key : source;
      setFilterApplied(displayKey);
      setFilterObject(prevValue => ({
        ...prevValue,
        [filterKey]: source
      }));
    }
    handleApply(source);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setAnchorEl(null);
    }
  };

  const id = open ? "simple-popper" : undefined;
  return (
    <>
      <ClickAwayListener onClickAway={onBackDropClick}>
        <Box onKeyDown={handleKeyDown} width={"100%"}>
          <ButtonMui
            aria-describedby={id}
            buttonType="secondary"
            className={classes.filterButton}
            onClick={handleClick}
            sx={{
              fontSize: "15.5px",
              height: "40px",
              minWidth: "100px",
              whiteSpace: "wrap"
            }}
            {...props}
          >
            {filterApplied ? (
              <>
                {/* <MinusCircle size={22} style={{ marginRight: "8px" }} />  */}
                {label}:
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  <Typography
                    sx={{
                      fontSize: "15.56px",
                      color: theme.palette.primary.main,
                      marginLeft: "4px"
                    }}
                    variant="body1"
                  >
                    {filterApplied}
                  </Typography>
                  {open ? (
                    <CaretUp size={18} weight="bold" />
                  ) : (
                    <CaretDown size={18} weight="bold" />
                  )}
                </Box>
              </>
            ) : (
              <>
                <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
                  {label}{" "}
                  {open ? (
                    <CaretUp size={18} weight="bold" />
                  ) : (
                    <CaretDown size={18} weight="bold" />
                  )}
                </Box>
              </>
            )}
          </ButtonMui>
          <Popper sx={{ zIndex: 10 }} id={id} open={open} anchorEl={anchorEl}>
            <Box
              sx={{
                minWidth: 355,
                background: "#fff",
                padding: "0.8rem 1rem",
                border: "1px solid rgba(220, 223, 228, 1)",
                borderRadius: "9px",
                marginTop: "8px",
                [theme.breakpoints.up("md")]: {
                  marginLeft: "6rem"
                }
              }}
            >
              <FormControl fullWidth>
                <Typography
                  variant="body2"
                  sx={{
                    fontSize: 14,
                    fontWeight: 500,
                    textAlign: "start",
                    marginBottom: 1
                  }}
                >
                  {label}
                </Typography>
                <Select
                  labelId="source-select-label"
                  value={source}
                  onChange={handleChange}
                  onOpen={() => setIsSelectOpen(true)}
                  onClose={() => setIsSelectOpen(false)}
                  displayEmpty
                  // MenuProps={{
                  //   anchorOrigin: {
                  //     vertical: "bottom",
                  //     horizontal: "left"
                  //   },
                  //   transformOrigin: {
                  //     vertical: "top",
                  //     horizontal: "left"
                  //   },
                  //   getContentAnchorEl: null // Ensures proper positioning
                  // }}
                  sx={{
                    zIndex: 20,
                    borderRadius: "8px",
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                      borderColor: "rgba(220, 223, 228, 1)"
                    },
                    "& .MuiSelect-select": {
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
                  {isArrayOfObjects(menuItems)
                    ? menuItems.map((item: { key: any; value: any }) => (
                        <MenuItem key={item.value} value={item.value}>
                          <Typography
                            className={
                              source === item.value ? classes.selectedText : ""
                            }
                          >
                            {item.key}
                          </Typography>
                        </MenuItem>
                      ))
                    : menuItems.map((item: any) => (
                        <MenuItem key={item} value={item}>
                          <Typography
                            className={
                              source === item ? classes.selectedText : ""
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
                sx={{ marginTop: 2, color: "#FFF" }}
                onClick={handleApplyFilter}
              >
                Apply
              </ButtonMui>
            </Box>
          </Popper>
        </Box>
      </ClickAwayListener>
    </>
  );
};

export default FilterSelectButton;
