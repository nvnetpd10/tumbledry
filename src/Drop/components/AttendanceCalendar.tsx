import React, { useState, useEffect } from "react";
import {
  Grid,
  Typography,
  Box,
  useMediaQuery,
  useTheme,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  styled
} from "@mui/material";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import moment from "moment";
import {
  useRunnerAttendances,
  useHolidayDeclaredList,
  useRunnerAttendance,
  useStoreRunnerMetrics
} from "../queries";
import useUser from "@saleor/hooks/useUser";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
    paddingTop: 0,
    marginTop: "10px"
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    width: "auto",
    maxHeight: "90vh",
    [theme.breakpoints.up("md")]: {
      minWidth: "52rem",
      maxHeight: "550px"
    }
  }
}));

const Calendar = ({
  isCalendarOpen,
  handleCalendarClose,
  calendarType,
  name,
  Id
}) => {
  const [currentDate, setCurrentDate] = useState(moment());
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const { user, store } = useUser();
  const daysInMonth = currentDate.daysInMonth();
  const firstDayOfMonth = currentDate.startOf("month").day();
  const adjustedFirstDay = (firstDayOfMonth + 6) % 7;

  const firstDayOfMonthFormatted = currentDate
    .clone()
    .startOf("month")
    .format("YYYY-MM-DD");
  const lastDayOfMonthFormatted = currentDate
    .clone()
    .endOf("month")
    .format("YYYY-MM-DD");
  const currentYear = currentDate.format("YYYY");

  const {
    data: absentRunners,
    loading: absentLoading,
    error: absentError,
    refetch: absentRefetch
  } = useRunnerAttendances({
    displayLoader: true,
    skip: !isCalendarOpen || calendarType !== "store",
    variables: {
      first: 50,
      filter: {
        attendance: "ABSENT",
        date: {
          gte: firstDayOfMonthFormatted,
          lte: lastDayOfMonthFormatted
        }
      }
    }
  });

  const {
    data: storeMetrics,
    loading: storeMetricsLoading,
    error: storeMetricsError,
    refetch: storeMetricsRefetch
  } = useStoreRunnerMetrics({
    displayLoader: true,
    skip: !isCalendarOpen || calendarType !== "store",
    variables: {
      storeId: store?.id,
      dateRange: {
        gte: firstDayOfMonthFormatted,
        lte: lastDayOfMonthFormatted
      }
    }
  });

  const {
    data: runnerAttendance,
    loading: runnerLoading,
    error: runnerError,
    refetch: runnerRefetch
  } = useRunnerAttendance({
    displayLoader: true,
    skip: !isCalendarOpen || calendarType !== "runner",
    variables: {
      storeId: store?.id,
      runnerId: Id,
      first: 35,
      attendanceFilter: {
        date: {
          gte: firstDayOfMonthFormatted,
          lte: lastDayOfMonthFormatted
        }
      }
    }
  });

  const {
    data: holidays,
    loading: holidayLoading,
    error: holidayError,
    refetch: holidayRefetch
  } = useHolidayDeclaredList({
    displayLoader: true,
    skip: !isCalendarOpen,
    variables: {
      first: 100,
      filter: { searchYear: currentYear }
    }
  });

  const handlePrevMonth = () => {
    setCurrentDate(prev => prev.clone().subtract(1, "month"));
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => prev.clone().add(1, "month"));
  };

  useEffect(() => {
    if (isCalendarOpen) {
      if (calendarType === "store") absentRefetch();
      if (calendarType === "runner") runnerRefetch();
      holidayRefetch();
    }
  }, [currentDate, calendarType]);

  const renderCalendarDays = () => {
    const totalSlots = Math.ceil((adjustedFirstDay + daysInMonth) / 7) * 7;
    const calendarDays = [];

    // Build a map for attendance data from your query
    const dateAttendanceMap =
      storeMetrics?.storeRunnerMetrics?.dateWiseAttendance.reduce(
        (acc, attendance) => {
          const formattedDate = moment(attendance.date).format("YYYY-MM-DD");
          acc[formattedDate] = {
            presentCount: attendance.presentCount,
            halfDayCount: attendance.halfDayCount / 2,
            totalRunnerCount: attendance.totalRunnerCount
          };
          return acc;
        },
        {}
      ) || {};

    // Build absent runners map (existing logic)
    const attendanceMap =
      calendarType === "store"
        ? (absentRunners?.runnerAttendances?.edges || []).reduce(
            (acc, { node }) => {
              const dateKey = moment(node.date).format("YYYY-MM-DD");
              if (!acc[dateKey]) acc[dateKey] = [];
              acc[dateKey].push(node.runner?.firstName || "Unknown");
              return acc;
            },
            {}
          )
        : {};

    const runnerAttendanceMap =
      calendarType === "runner"
        ? (runnerAttendance?.runner?.attendance?.edges || []).reduce(
            (acc, { node }) => {
              const dateKey = moment(node.date).format("YYYY-MM-DD");
              acc[dateKey] = node.attendance;
              return acc;
            },
            {}
          )
        : {};

    const holidayMap = (holidays?.holidayDeclaredList?.edges || []).reduce(
      (acc, { node }) => {
        const fromDate = moment(node.fromDate);
        const toDate = moment(node.toDate);
        let currentDate = fromDate.clone();
        while (currentDate.isSameOrBefore(toDate)) {
          acc[currentDate.format("YYYY-MM-DD")] = node.reason;
          currentDate.add(1, "day");
        }
        return acc;
      },
      {}
    );

    for (let i = 0; i < totalSlots; i++) {
      const day = i - adjustedFirstDay + 1;
      const isDate = day > 0 && day <= daysInMonth;
      const dateKey = currentDate
        .clone()
        .date(day)
        .format("YYYY-MM-DD");
      const absentRunnersList = attendanceMap[dateKey] || [];
      const holidayReason = holidayMap[dateKey] || null;
      const runnerAttendanceStatus = runnerAttendanceMap[dateKey] || null;
      const attendanceData = dateAttendanceMap[dateKey];

      calendarDays.push(
        <Box
          key={i}
          sx={{
            aspectRatio: "1/0.8",
            display: "flex",
            marginRight: "-1px",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #000",
            padding: "0.5rem",
            backgroundColor:
              i % 7 === 5 || i % 7 === 6 ? "rgba(168, 200, 32, 0.4)" : "white",
            overflow: "hidden",
            textAlign: "center",
            [theme.breakpoints.down("md")]: {
              padding: "0.25rem",
              fontSize: "0.8rem"
            }
          }}
        >
          {isDate && (
            <>
              {/* Day Number */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "1.3rem",
                  fontWeight: "bold",
                  [theme.breakpoints.down("md")]: {
                    fontSize: "1rem"
                  }
                }}
              >
                {day}
              </Typography>

              {/* Holiday */}
              {holidayReason && (
                <Typography
                  sx={{
                    fontSize: "0.7rem",
                    color: "#FCBC0C",
                    fontWeight: 900,
                    [theme.breakpoints.down("md")]: {
                      fontSize: "0.6rem"
                    }
                  }}
                >
                  {holidayReason}
                </Typography>
              )}

              {/* Store Calendar: Show both count and absent names */}
              {calendarType === "store" && (
                <>
                  {attendanceData && (
                    <>
                      {/* Attendance count on top */}
                      <Typography
                        sx={{
                          fontSize: "0.6rem",
                          color: "#447809",
                          fontWeight: 700,
                          lineHeight: "1.1rem",
                          [theme.breakpoints.down("md")]: {
                            fontSize: "0.5rem",
                            lineHeight: "0.9rem"
                          }
                        }}
                      >
                        {attendanceData.presentCount +
                          attendanceData.halfDayCount}
                        /{attendanceData.totalRunnerCount}
                      </Typography>
                      {/* Absent names below */}
                      {absentRunnersList.length > 0 && (
                        <Typography
                          sx={{
                            fontSize: "0.6rem",
                            color: "#447809",
                            fontWeight: 700,
                            wordWrap: "break-word",
                            overflowWrap: "break-word",
                            textAlign: "center",
                            maxWidth: "100%",
                            lineHeight: "1.1rem",
                            [theme.breakpoints.down("md")]: {
                              fontSize: "0.5rem",
                              lineHeight: "0.9rem"
                            }
                          }}
                        >
                          Absent: {absentRunnersList.join(", ")}
                        </Typography>
                      )}
                    </>
                  )}
                  {!attendanceData && absentRunnersList.length > 0 && (
                    <Typography
                      sx={{
                        fontSize: "0.6rem",
                        color: "#447809",
                        fontWeight: 700,
                        wordWrap: "break-word",
                        overflowWrap: "break-word",
                        textAlign: "center",
                        maxWidth: "100%",
                        lineHeight: "1.1rem",
                        [theme.breakpoints.down("md")]: {
                          fontSize: "0.5rem",
                          lineHeight: "0.9rem"
                        }
                      }}
                    >
                      Absent: {absentRunnersList.join(", ")}
                    </Typography>
                  )}
                </>
              )}

              {/* Runner Calendar */}
              {calendarType === "runner" && runnerAttendanceStatus && (
                <Typography
                  sx={{
                    fontSize: "0.7rem",
                    color:
                      runnerAttendanceStatus === "ABSENT"
                        ? "#FF0000"
                        : runnerAttendanceStatus === "PRESENT"
                        ? "#447809"
                        : "#447809",
                    fontWeight: 700
                  }}
                >
                  {runnerAttendanceStatus === "ABSENT"
                    ? "Absent"
                    : runnerAttendanceStatus === "PRESENT"
                    ? "Present"
                    : runnerAttendanceStatus === "HALF_DAY"
                    ? "Half Day"
                    : runnerAttendanceStatus}
                </Typography>
              )}
            </>
          )}
        </Box>
      );
    }

    return calendarDays;
  };

  const calculateTotalAttendance = () => {
    if (!runnerAttendance?.runner?.attendance?.edges)
      return { total: 0, percentage: 0 };

    const totalAttendance = runnerAttendance.runner.attendance.edges.reduce(
      (acc, { node }) => {
        if (node.attendance === "PRESENT") return acc + 1;
        if (node.attendance === "HALF_DAY") return acc + 0.5;
        return acc;
      },
      0
    );

    const attendancePercentage = (totalAttendance / daysInMonth) * 100;

    return {
      total: totalAttendance,
      percentage: parseFloat(attendancePercentage.toFixed(2))
    };
  };

  const { total, percentage } = calculateTotalAttendance();
  return (
    <BootstrapDialog
      open={isCalendarOpen}
      onKeyDown={handleCalendarClose}
      aria-labelledby="map-dialog-container"
      sx={{ marginTop: "-2rem" }}
    >
      <DialogTitle
        sx={{
          m: 0,
          pb: 0,
          color: "orange",
          fontWeight: "bold",
          fontSize: isSmallScreen ? "0.9rem" : "1.3rem"
        }}
        id="map-dialog-title"
      >
        {calendarType === "store"
          ? `Attendance % in ${currentDate.format("MMMM YYYY")}: ${(
              storeMetrics?.storeRunnerMetrics?.storeMtd || 0
            ).toFixed(2)}%`
          : `Runner Name: ${name}`}
      </DialogTitle>

      <IconButton
        aria-label="close"
        sx={theme => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500]
        })}
        onClick={handleCalendarClose}
      >
        <X size={20} />
      </IconButton>
      <DialogContent
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "auto",
          marginTop: "-17px"
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: isSmallScreen ? "column" : "row",
            alignItems: "center",
            justifyContent: "space-between"
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "start",
              alignItems: "center",
              paddingY: "0px",
              marginBottom: 0.5
            }}
          >
            <IconButton onClick={handlePrevMonth}>
              <ArrowLeft size={20} weight="bold" />
              <Typography
                sx={{
                  color: "#A8C820",
                  fontSize: isSmallScreen ? "0.5rem" : "0.8rem",
                  fontWeight: "800"
                }}
              >
                Previous Month
              </Typography>
            </IconButton>
            <Typography
              sx={{
                fontSize: isSmallScreen ? "0.7rem" : "1.2rem",
                color: "orange",
                fontWeight: 400
              }}
            >
              {currentDate.format("MMMM YYYY")}
            </Typography>
            <IconButton onClick={handleNextMonth}>
              <Typography
                sx={{
                  color: "#A8C820",
                  fontSize: isSmallScreen ? "0.5rem" : "0.8rem",
                  fontWeight: "800"
                }}
              >
                Next Month
              </Typography>
              <ArrowRight size={20} weight="bold" />
            </IconButton>
          </Box>
          {calendarType === "runner" ? (
            <Typography
              sx={{
                fontSize: "0.7rem",
                color: "#447809",
                fontWeight: 700,
                wordSpacing: "0.5px"
              }}
            >
              Total Attendance: {total}/{daysInMonth} Attendance % :{percentage}
              %
            </Typography>
          ) : (
            ""
          )}
        </Box>
        <Box
          sx={{
            overflowY: "auto",
            minHeight: isMediumScreen ? "500px" : "none",
            [theme.breakpoints.down("md")]: {
              minHeight: "400px"
            }
          }}
        >
          <Grid container>
            <Grid item xs={12}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: `repeat(7, 1fr)`,
                  border: "1px solid #000",
                  backgroundColor: "#A8C820",
                  justifyContent: "center",
                  minWidth: "48rem"
                }}
              >
                {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(day => (
                  <Typography
                    key={day}
                    variant="body2"
                    sx={{
                      width: "100%",
                      textAlign: "center",
                      fontWeight: "bold",
                      [theme.breakpoints.down("md")]: {
                        fontSize: "0.8rem"
                      }
                    }}
                  >
                    {day}
                  </Typography>
                ))}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: `repeat(7, 1fr)`,
                  border: "1px solid #000",
                  justifyContent: "center",
                  minWidth: "48rem"
                }}
              >
                {renderCalendarDays()}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
    </BootstrapDialog>
  );
};

export default Calendar;
