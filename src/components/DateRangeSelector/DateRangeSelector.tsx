import { makeStyles } from "@material-ui/core";
import { Box, ClickAwayListener, Typography } from "@mui/material";
import Popover from "@mui/material/Popover";
import { CalendarCheck, MinusCircle, PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import { DateRangePicker } from "materialui-daterange-picker";
import moment from "moment-timezone";
import * as React from "react";

const useStyles = makeStyles(
  theme => ({
    filterButton: {
      backgroundColor: "#FFF !important",
      border: "2px solid rgba(67, 74, 96, 0.5) !important",
      color: "rgba(67, 74, 96, 1) !important",
      borderRadius: "0.7rem !important"
    },
    dateRangePicker: {},
    datePickerOverlay: {
      display: "flex",
      alignItems: "center",
      width: "fit-content",
      flexDirection: "column",
      zIndex: 1300,

      [theme.breakpoints.down("sm")]: {
        boxShadow: "5px 5px 2px rgba(67, 74, 96, 0.5)",
        maxHeight: "500px",
        overflowY: "scroll",
        "& [class*='materialui-daterange-picker-makeStyles-header']": {
          padding: "20px 15px"
        },
        "& [class*='materialui-daterange-picker-makeStyles-headerItem']": {
          padding: "0"
        }
      },
      "& [class*='MuiPaper-elevation5']": {
        boxShadow: "none !important",
        borderRadius: "8px !important"
      },
      "& [class*='MuiPaper-root']": {
        boxShadow: "none !important"
      },

      "& [class*='materialui-daterange-picker-MuiMenu-paper']": {
        maxHeight: "calc(100% - 200px)",
        top: "140px !important"
      },

      "& [class*='MuiGrid-wrap-xs-nowrap']": {
        [theme.breakpoints.down("sm")]: {
          flexDirection: "column"
        }
      },

      "& [class*='makeStyles-filled']": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='makeStyles-highlighted']": {
        backgroundColor: "rgba(255, 222, 166, 1)"
      },
      "& [class*='MuiListItem-button']:focus": {
        backgroundColor: theme.palette.primary.main
      },
      "& [class*='MuiListItem-root'][class*='MuiListItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='materialui-daterange-picker-MuiMenuItem-selected']": {
        backgroundColor: `${theme.palette.primary.main} !important`,
        color: "#FFF !important"
      },
      "& [class*='MuiListItem-button']:hover": {
        backgroundColor: `${theme.palette.primary.main} !important`
      }
    }
  }),
  { name: "DateRangeSelector" }
);
export default function DateRangePickerPopover({
  dateRange,
  handleDateChange,
  label = "Date",
  labelAfterSelection = "Date:",
  customProps,
  ...props
}) {
  const [anchorEl, setAnchorEl] = React.useState<HTMLElement | null>(null);
  const classes = useStyles({});
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleClear = () => {
    handleDateChange({});
    handleClose();
  };
  const dateSelected = dateRange?.startDate && dateRange?.endDate;
  const open = Boolean(anchorEl);
  const id = open ? "date-range-popover" : undefined;

  return (
    <Box>
      <ButtonMui
        buttonType="secondary"
        className={classes.filterButton}
        onClick={handleClick}
        sx={{
          fontSize: "12px",
          height: "44px",
          minWidth: "100px",
          gap: 1,
          ...props.sx
        }}
      >
        {dateSelected ? (
          <>
            <Typography sx={{ ...customProps?.labelAfterSelectionTextStyle }}>
              {labelAfterSelection}
            </Typography>
            <Typography
              sx={{
                fontSize: "15.56px",

                color: "#E77A50",
                marginLeft: "4px",
                ...customProps?.sx
              }}
              variant="body1"
            >
              {moment(dateRange?.startDate).format(customProps?.startDateFormat || "DD MMM YYYY")} -{" "}
              {moment(dateRange?.endDate).format(customProps?.endDateFormat || "DD MMM YYYY")}
            </Typography>
          </>
        ) : (
          <>
            <Typography sx={{ ...customProps?.labelTextStyle }}>
              {label}
            </Typography>
          </>
        )}
        <CalendarCheck size={customProps?.calendarSize || 24} />
      </ButtonMui>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left"
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left"
        }}
        PaperProps={{
          sx: {
            overflow: "hidden"
          }
        }}
      >
        <Box className={classes.datePickerOverlay}>
          <DateRangePicker
            open={true}
            {...props}
            initialDateRange={dateRange}
            toggle={handleClose}
            onChange={range => {
              handleDateChange(range);
              handleClose();
            }}
          />
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              width: "100%",
              p: 1
            }}
          >
            <ButtonMui
              buttonType="primary"
              size="small"
              onClick={handleClear}
              sx={{ minWidth: "80px" }}
            >
              Clear
            </ButtonMui>
          </Box>
        </Box>
      </Popover>
    </Box>
  );
}
