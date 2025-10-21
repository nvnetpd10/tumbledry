import { Box, Typography, useTheme } from "@mui/material";
import { MapPin, CalendarDots, X } from "@phosphor-icons/react";
import { CalendarCheck } from "@phosphor-icons/react";
import attendenceIcon from "@assets/images/attendence.svg";
import { useCallback, useEffect } from "react";
//import   attendenceTableIcon  from "@assets/images/runner-attendance.svg"
//import  mapTableIcon  from "@assets/images/runner-map.svg"
import runnerIcon from "@assets/images/runner-icon.svg";
import SVG from "react-inlinesvg";
import React, { ReactNode, useState } from "react";
import { Stack } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { runnerListTableRows } from "./runnerDetailsJson";
// import SearchBarCreateOrder from "../CreateOrder/SearchBarCreateOrder";
import MyRunnerTable from "./components/RunnerTable";
// import { StoreAction } from "./StoreActions";
import { ManageAttendance } from "./ManageAttendance";
import PackagesSold from "./PackagesSold";
import PickupActioned from "./PickupActioned";
import DropoffsActioned from "./DropoffsActioned";
import { ProfileDialog } from "./components/RunnerActions";
import MapContainer from "./components/MapDialog.tsx";
import Calendar from "./components/AttendanceCalendar.tsx";
import useUser from "@saleor/hooks/useUser";
import { useAllRunners } from "./queries";
interface FormData {
  fullName: string;
  phone: string;
  email: string;
  password: string;
  storeCode: string;
  joinedAt: string | null;
  address: {
    streetAddress1: string;
    city: string;
    postalCode: string;
    country: string;
    countryArea: string;
  };
}

export interface runnerListType {
  id: number;
  fullName: string;
  todays_attendence: string; //"Present" | "Absent" | "Half Day";
  pickups_actioned: number;
  dropoffs_actioned: number;
  packages_sold: number;
  package_value: number;
  action: ActionType[];
}

export interface ActionType {
  icon: "map" | "attendance"; // Define allowed icon names
}

const useStyles = makeStyles(theme => ({}));

const RunnerList = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [isRunnerDialogOpen, setIsRunnerDialogOpen] = React.useState(false);
  const [isRunnerAddDialogOpen, setIsRunnerAddDialogOpen] = React.useState(
    false
  );
  const [isMapOpen, setIsMapOpen] = React.useState(false);
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);
  const [isCalendarRunnerOpen, setIsCalendarRunnerOpen] = React.useState(false);
  const [runnerName, setRunnerName] = React.useState<string>("");
  const [runnerId, setRunnerId] = React.useState<string>("");
  const { store, user } = useUser();
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    storeCode: store?.clientCode || "",
    joinedAt: null,
    address: {
      streetAddress1: "",
      city: "",
      postalCode: "",
      country: "IN",
      countryArea: ""
    }
  });

  // Update the formData whenever the store's clientCode changes
  useEffect(() => {
    setFormData({
      ...formData,
      storeCode: store?.clientCode
    });
  }, [store?.clientCode]);

  const handleDialogOpen = (runnerData, type) => {
    if (type === "update") {
      const sanitizedRunnerData = {
        ...runnerData,
        phone: runnerData.phone.replace(/^\+91\s*/, ""),
        address: {
          ...runnerData.address,
          city: runnerData.address.city
            .toLowerCase()
            .replace(/^\w/, c => c.toUpperCase())
        }
      };
      setFormData(sanitizedRunnerData);
      setIsRunnerDialogOpen(true);
    } else {
      setIsRunnerAddDialogOpen(true);
    }
  };

  const handleClose = type => {
    if (type === "update") setIsRunnerDialogOpen(false);
    else setIsRunnerAddDialogOpen(false);
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      password: "",
      storeCode: store?.clientCode || "",
      joinedIn: null,
      address: {
        streetAddress1: "",
        city: "",
        postalCode: "",
        country: "IN",
        countryArea: ""
      }
    });
  };

  const handleMapClose = () => {
    setIsMapOpen(false);
  };

  const iconMap: Record<string, ReactNode> = {
    map: <MapPin size={20} weight="fill" color="#616161" />,
    attendance: <CalendarDots size={20} weight="fill" color="#616161" />
  };

  const handleMapOpen = name => {
    setRunnerName(name);
    setIsMapOpen(true);
  };

  const handleCalendarOpen = (calendarType, name, Id) => {
    if (calendarType === "runner") {
      setRunnerName(name);
      setRunnerId(Id);
      setIsCalendarRunnerOpen(true);
    } else setIsCalendarOpen(true);
  };

  const handleCalendarClose = calendarType => {
    if (calendarType === "runner") setIsCalendarRunnerOpen(false);
    else setIsCalendarOpen(false);
  };

  const { data: RunnersData, loading, error, refetch } = useAllRunners({
    displayLoader: true,
    variables: {
      storeId: store?.id || null,
      attendanceCount: 1,
      locationCount: 1
    }
  });

  const runnerList = RunnersData?.runners || [];

  const columns = [
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer"
          }}
          onClick={() => handleDialogOpen(row, "update")}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif",
              textDecoration: "underline"
            }}
            marginLeft="0px !important"
          >
            {row?.fullName}
          </Typography>
        </Stack>
      ),
      name: "Runner Name",
      width: "90px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "16px !important",
        paddingBottom: "16px !important",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.ReactNode => {
        return <ManageAttendance refetch={refetch} row={row} />;
      },
      name: "Today's Attendance",
      width: "90px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        // borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingTop: "16px !important",
        paddingBottom: "16px !important",
        // borderTop: "1.5px solid rgba(220, 223, 228, 1)",
        textAlign: "start !important",
        paddingLeft: "20px !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important",
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif"
            }}
            marginLeft="5px"
          >
            {row?.pickupMtd}
          </Typography>
        </Stack>
      ),
      name: "Pickups Actioned (MTD)",
      width: "102px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: "rgba(220, 223, 228, 0.2) !important",
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif"
            }}
            marginLeft="5px"
          >
            {row?.dropoffMtd}
          </Typography>
        </Stack>
      ),
      name: "Drop Offs Actioned (MTD)",
      width: "120px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif"
            }}
            marginLeft="5px"
          >
            {row?.soldPackage?.monthTillDate}
          </Typography>
        </Stack>
      ),
      name: "Packages Sold (MTD)",
      width: "100px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              fontFamily: "'Inter', sans-serif"
            }}
            marginLeft="5px"
          >
            {Math.floor(row?.soldPackage?.monthTillDateAmount)}
          </Typography>
        </Stack>
      ),
      name: "Package Value (MTD)",
      width: "100px",
      // border: "unset",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        //   borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    },
    {
      formatter: (row: runnerListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Stack
            direction="column"
            spacing={0.5}
            sx={{ alignItems: "center", cursor: "pointer" }}
            onClick={() => handleMapOpen(row.fullName)}
          >
            {iconMap["map"]}
          </Stack>
          <Stack
            direction="column"
            spacing={0.5}
            sx={{ alignItems: "center", cursor: "pointer" }}
            onClick={() =>
              handleCalendarOpen("runner", row.fullName, row?.runnerId)
            }
          >
            {iconMap["attendance"]}
          </Stack>
        </Stack>
      ),
      name: "Action",
      width: "120px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        fontSize: "14px !important",
        fontWeight: "600 !important",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      },
      stylesBody: {
        paddingLeft: "0 !important",
        backgroundColor: "rgba(220, 223, 228, 0.2) !important"
      }
    }
  ];
  return (
    <>
      <Box>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
        >
          <Typography
            sx={{
              fontSize: 32,
              fontWeight: 700,
              textAlign: "start",
              marginBottom: 0.8,
              fontFamily: "inter"
            }}
            variant="h2"
          >
            All Runners
          </Typography>
        </Stack>
        <Stack
          direction={"row"}
          justifyContent={""}
          sx={{
            [theme.breakpoints.down("sm")]: {
              flexDirection: "column",
              gap: "0.5rem"
            },
            marginBottom: "0.8rem"
          }}
        >
          <ButtonMui
            sx={{
              fontSize: "15.5px",
              marginRight: 1,
              fontFamily: "inter",
              [theme.breakpoints.down("sm")]: { maxWidth: "full" }
            }}
            buttonType="primary"
            onClick={() => handleCalendarOpen("store", "", "")}
          >
            <SVG src={attendenceIcon} style={{ marginRight: "0.4rem" }} />
            View Store Attendance
          </ButtonMui>
          <ButtonMui
            sx={{
              fontSize: "15.5px",
              marginRight: 1,
              fontFamily: "inter",
              [theme.breakpoints.down("sm")]: { maxWidth: "full" }
            }}
            buttonType="primary"
            onClick={handleDialogOpen}
          >
            <SVG src={runnerIcon} style={{ marginRight: "0.4rem" }} />
            Add Runner
          </ButtonMui>
        </Stack>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
        >
          <Typography
            sx={{
              fontSize: 20,
              fontWeight: 700,
              textAlign: "start",
              marginBottom: 1,
              fontFamily: "inter"
            }}
            variant="h2"
          >
            My Runners
          </Typography>
        </Stack>
        <MyRunnerTable loading={loading} rows={runnerList} columns={columns} />

        <ProfileDialog
          open={isRunnerAddDialogOpen}
          formData={formData}
          setFormData={setFormData}
          handleClose={() => handleClose("add")}
          type={"add"}
          refetch={refetch}
        />

        <ProfileDialog
          open={isRunnerDialogOpen}
          formData={formData}
          setFormData={setFormData}
          handleClose={() => handleClose("update")}
          type={"update"}
          refetch={refetch}
        />

        <MapContainer
          openMap={isMapOpen}
          handleMapClose={handleMapClose}
          name={runnerName}
        />
        <Calendar
          isCalendarOpen={isCalendarOpen}
          handleCalendarClose={() => handleCalendarClose("store")}
          calendarType={"store"}
          name={runnerName}
          Id={runnerId}
        />
        <Calendar
          isCalendarOpen={isCalendarRunnerOpen}
          handleCalendarClose={() => handleCalendarClose("runner")}
          calendarType={"runner"}
          name={runnerName}
          Id={runnerId}
        />
      </Box>
      <PackagesSold />
      <PickupActioned />
      <DropoffsActioned />
    </>
  );
};

export default RunnerList;
