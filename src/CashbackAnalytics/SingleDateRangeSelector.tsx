import axios from "axios";
import React, { useEffect, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import { FormattedMessage, useIntl } from "react-intl";
import Container from "@saleor/components/Container";

import SVG from "react-inlinesvg";
import moment, { Moment } from "moment-timezone";
import calendar from "@assets/images/analytics-calendar.svg";
import { Button, Card } from "@material-ui/core";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import { DateRange } from "materialui-daterange-picker";

// export interface DateRange {
//   startDate?: Date | Moment;
//   endDate?: Date | Moment;
// }

export interface DefinedRange {
  label: string;
  startDate: Date;
  endDate: Date;
}

interface SingleDateRangeSelectorProps {
  setSelectedDate: (val: DateRange) => any;
  selectDate: any;
  selectedOpen: boolean;
  selectedToggle(): any;
}

const useStyles = makeStyles(
  theme => ({
    analyticsCardContainer: {
      display: "flex",
      gap: 9,
      flex: "1 1 33.33%"
      // display: "flex",
      // flexDirection: "row",
      // flexWrap: "wrap",
      // justifyContent: "space-between"
    },
    analyticsCardColumn: {
      // width: "390px",
      // flexDirection: "column"
    },
    datePickerOverlay: {
      position: "absolute",
      display: "flex",
      alignItems: "center",
      marginBottom: "10px",
      flexDirection: "column"
    },
    btnContainer: {
      display: "flex",
      width: "100%",
      zIndex: 1,
      justifyContent: "flex-end",
      padding: "0 10px 10px 0",
      gap: "0.5rem",
      borderRadius: "0 0 5px 5px",
      boxShadow: "rgba(0, 0, 0, 0.2) 0px 10px 15px 5px"
    },
    apply: {
      marginTop: "10px",
      alignSelf: "flex-end",
      zIndex: 1
    },
    buttonContainer: {},
    selectorButton: {
      fontSize: 16,
      padding: 6,
      borderRadius: 4,
      outline: "none",
      backgroundColor: "white",
      margin: "1rem",
      // boxShadow: "0 0.0625rem 0 #0000000d",
      border: "1px solid #EAEAEA",
      marginLeft: 0,
      boxShadow: "rgba(0, 0, 0, 0.16) 0px 1px 4px",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: "#f6f6f7"
      }
    },
    dateRangeContainer: {
      paddingLeft: "0px !important"
    },
    svgImage: {
      marginRight: 5,
      "& svg": {
        width: 16,
        height: 16
      }
    }
  }),
  { name: "AnalyticsDataTracker" }
);

export const SingleDateRangeSelector: React.FC<SingleDateRangeSelectorProps> = props => {
  const intl = useIntl();
  const classes = useStyles(props);

  const [showDate, setShowDate] = useState(props?.selectDate);
  const [dateRange, setDateRange] = useState<DateRange>({});

  const selectedDateObj = {
    startDate: moment(props?.selectDate?.startDate)?.format("DD MMM YY"),
    endDate: moment(props?.selectDate?.endDate)?.format("DD MMM YY")
  };
  const applyClickhandler = () => {
    props.setSelectedDate(showDate);
  };

  const closeDatePickerHandler = () => {
    props.selectedToggle();
  };

  const changeSelectedDate = date => {
    setShowDate(date);
  };

  const handleDateChange = range => {
    setDateRange(range);
  };

  return (
    <>
      <Container className={classes.dateRangeContainer}>
        <div className={classes.buttonContainer}>
          <button
            className={classes.selectorButton}
            onClick={props?.selectedToggle}
          >
            <span className="">
              <SVG className={classes.svgImage} src={calendar} />
            </span>
            {selectedDateObj?.startDate} - {selectedDateObj?.endDate}
          </button>
        </div>
        <div className={classes.datePickerOverlay}>
          {/* <DateRangePicker
            open={props?.selectedOpen}
            toggle={props?.selectedToggle}
            onChange={changeSelectedDate}
            //  wrapperClassName={classes.datePickerOverlay}

            initialDateRange={props?.selectDate}
          /> */}
          <DateRangeSelector
            dateRange={dateRange}
            handleDateChange={handleDateChange}
          />

          {props?.selectedOpen && (
            <Card className={classes.btnContainer}>
              <Button
                className={classes.apply}
                onClick={closeDatePickerHandler}
                variant="outlined"
                color="primary"
              >
                <FormattedMessage
                  defaultMessage="Cancel"
                  description="button"
                  id="cancel_button"
                />
              </Button>
              <Button
                className={classes.apply}
                onClick={applyClickhandler}
                variant="contained"
                color="primary"
              >
                <FormattedMessage
                  defaultMessage="Apply"
                  description="button"
                  id="apply_button"
                />
              </Button>
            </Card>
          )}
        </div>
      </Container>
    </>
  );
};

SingleDateRangeSelector.displayName = "SingleDateRangeSelector";
export default SingleDateRangeSelector;
