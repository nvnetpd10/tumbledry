import {
    Box,
    Typography,
    Checkbox,
    Popper,
    FormControl,
    Select,
    MenuItem,
    useTheme,
  } from "@mui/material";
  import { MapPin } from "@phosphor-icons/react"
  import   attendenceIcon  from "@assets/images/attendence.svg"
  import   attendenceTableIcon  from "@assets/images/runner-attendence.svg"
  import  { MapTableIcon}  from "@assets/images/runner-map.svg"
  import runnerIcon from "@assets/images/runner-icon.svg"
  import SVG from "react-inlinesvg";
  import React, { ReactNode } from "react";
  import { Stack } from "@mui/material";
  import { makeStyles } from "@material-ui/core";
  import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
  // import SearchBarCreateOrder from "../CreateOrder/SearchBarCreateOrder";
  import MyRunnerTable from "./components/RunnerTable";
import { dropoffsTableRows } from "./dropoffsActionedJSON";
  // import { StoreAction } from "./StoreActions";
  
  export interface dropoffsListType {
    runner_name: string;
    target: string;  //"Present" | "Absent" | "Half Day";
    achievement: number;
    daily_achievement: number;
    achievement_percentage: number;
    rank: number;
    incentive_earned: string;
  }
  

  
  const useStyles = makeStyles(
    theme => ({}),
  );
  
  
  
  const columns = [
    {
      formatter: (row: dropoffsListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="0px !important"
          >
            {row?.runner_name}
          </Typography>
        </Stack>
      ),
      name: "Runner Name",
      width: "90px",
      align: "center",
      paddingLeft: "5px",
      stylesHead: {
        
        fontSize: "14px !important",
        fontWeight: "700 !important",
        paddingTop: "16px !important",
        paddingBottom: "16px !important",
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
        formatter: (row: dropoffsListType): React.JSX.Element => (
          <Stack
            direction="row"
            spacing={2}
            sx={{ alignItems: "center", justifyContent: "center" }}
          >
            <Typography
              variant="body2"
              sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
              marginLeft="0px !important"
            >
              {row?.target}
            </Typography>
          </Stack>
        ),
        name: "Target",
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
      formatter: (row: dropoffsListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.achievement}
          </Typography>
        </Stack>
      ),
      name: "Achievement (Drop Offs Sold MTD)",
      width: "90px",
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
      formatter: (row: dropoffsListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.daily_achievement}
          </Typography>
        </Stack>
      ),
      name: "Daily Achievements (Drop Offs Sold)",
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
      formatter: (row: dropoffsListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.achievement_percentage}
          </Typography>
        </Stack>
      ),
      name: "Achievements %",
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
      formatter: (row: dropoffsListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
            {row?.rank}
          </Typography>
        </Stack>
      ),
      name: "Rank",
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
      formatter: (row: dropoffsListType): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "12px", fontWeight: 600 ,fontFamily: "'Inter', sans-serif"}}
            marginLeft="5px"
          >
          {row?.incentive_earned}
          </Typography>
        </Stack>
      ),
      name: "Incentive Earned (MTD)", 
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
    
  ];
  
  const DropoffsActioned = () => {
    const classes = useStyles();
    const theme = useTheme();
    return (
      <Box>
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          sx={{ [theme.breakpoints.down("sm")]: { flexDirection: "column" } }}
        >
          <Typography
            sx={{
              fontSize: 14,
              fontWeight: 700,
              textAlign: "start",
              marginBottom: "2rem",
              fontFamily: "inter"
            }}
            variant="h2"
          >
          Incentive Schemes Type: Drop offs actioned
          </Typography>
         
        </Stack>
        
        <MyRunnerTable rows={dropoffsTableRows} columns={columns} />
      </Box>
    );
  };
  
  export default DropoffsActioned;
  