import { Box, Stack, Typography } from "@mui/material";
import React, { useMemo, useState } from "react";
import { makeStyles } from "@material-ui/core";
import { globalFonts } from "@saleor/theme";
import { WalletSvg } from "../_assets/svgIcons/WalletSvg";
import { PaperdocSvg } from "../_assets/svgIcons/Paperdoc";
import { TimerClock } from "../_assets/svgIcons/TimerClock";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import { DateRange } from "materialui-daterange-picker";
import definedRanges from "./utils";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import DataTable from "@saleor/components/DataTable/DataTable";
import CustomPagination from "./components/CustomPagination";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Label,
  Tooltip
} from "recharts";
import { SelectStore } from "./components/SelectStore";
import useUser from "./../hooks/useUser";
import { isUserAdmin, parseJson } from "./../misc";
import { COLORS, dummyPackages, dummyStaffs } from "./constants";
const data = [
  { name: "Not Enrolled", value: 2345 },
  { name: "Enrolled", value: 558 }
];


const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          position: "relative",
          background: "#fff",
          padding: "6px 12px",
          borderRadius: "12px",
          boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
          fontSize: "14px",
          fontWeight: "600",
          color: "#000"
        }}
      >
        {payload[0].value}

        {/* Little Arrow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "-5px", 
            transform: "translateY(-50%)",
            width: 0,
            height: 0,
            borderTop: "6px solid transparent",
            borderBottom: "6px solid transparent",
            borderRight: "6px solid #fff", 
            boxShadow: "-2px 2px 5px rgba(0,0,0,0.05)"
          }}
        />
      </div>
    );
  }
  return null;
};


const columns = [
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.package || " "}
        </Typography>
      </Stack>
    ),
    name: "Package",
    width: "350px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px",

      height: "100px",
      borderTopLeftRadius: "20px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.count ?? " "}
        </Typography>
      </Stack>
    ),
    name: "New Sale Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.sales ?? " "}
        </Typography>
      </Stack>
    ),
    name: "New Sales",
    width: "77px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.noOfStoresSales ?? " "}
        </Typography>
      </Stack>
    ),
    name: "Recharge Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeCount ?? " "}
        </Typography>
      </Stack>
    ),
    name: "Recharge",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.recharge ?? " "}
        </Typography>
      </Stack>
    ),
    name: "Count",
    width: "72px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.noOfStoresRecharge ?? " "}
        </Typography>
      </Stack>
    ),
    name: "Total",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.storeCode ?? " "}
        </Typography>
      </Stack>
    ),
    name: "Store Code",
    width: "69px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.storeName ?? " "}
        </Typography>
      </Stack>
    ),
    name: "Store name",
    width: "138px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
];



//Sales Column for Store manager
const storeManagerColumns = [
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.package || "--"}
        </Typography>
      </Stack>
    ),
    name: "Package",
    width: "550px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px",

      height: "100px",
      borderTopLeftRadius: "20px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.newSaleCount ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "New Sale Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.newSales ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "New Sales",
    width: "77px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeCountStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Recharge Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Recharge",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeCountStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Count",
    width: "72px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.totalStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Total",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  }
];



// Column for Staff Table
const staffColumns = [
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.staff || "--"}
        </Typography>
      </Stack>
    ),
    name: "Staff",
    width: "350px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px",

      height: "100px",
      borderTopLeftRadius: "20px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.count ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "New Sale Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.sales ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "New Sales",
    width: "77px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.noOfStoresSales ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Recharge Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeCount ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Recharge",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.recharge ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Count",
    width: "72px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.noOfStoresRecharge ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Total",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.storeCode ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Store Code",
    width: "69px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.storeName ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Store name",
    width: "138px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
];


//columns for store manager - Top Staffs
const staffColumnsStoreManager = [
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.staff || "--"}
        </Typography>
      </Stack>
    ),
    name: "Staff",
    width: "550px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px",

      height: "100px",
      borderTopLeftRadius: "20px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.newSaleCount ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "New Sale Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.newSales ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "New Sales",
    width: "77px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeCountStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Recharge Count",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Recharge",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.rechargeCount ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Count",
    width: "72px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  },
  {
    formatter: (row: any): React.ReactElement => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "14px",
            fontFamily: `${globalFonts.poppins} !important`
          }}
          marginLeft="5px"
        >
          {row?.totalStoreManager ?? "--"}
        </Typography>
      </Stack>
    ),
    name: "Total",
    width: "96px",
    stylesHead: {
      textAlign: "left",
      backgroundColor: "#F6F6F6",
      paddingLeft: 2,
      fontFamily: `${globalFonts.poppins} !important`,
      fontSize: "14px"
    },
    stylesBody: {
      fontSize: "14px"
    }
  }
];



const useStyles = makeStyles(
  theme => ({
    button: {
      fontSize: "14px !important",
      display: "flex !important",
      gap: "0.5rem !important",
      fontFamily: `${globalFonts.poppins} !important`,
      fontWeight: 600,
      color: "#E77A50 !important",
      backgroundColor: "#E77A501F !important",
      borderRadius: "0.8rem !important"
    },
    buttonBlack: {
      fontSize: "14px !important",
      display: "flex !important",
      gap: "0.5rem !important",
      fontFamily: `${globalFonts.poppins} !important`,
      fontWeight: 200,
      color: "#000 !important",
      borderColor: "#000 !important",
      backgroundColor: "#fff !important",
      borderRadius: "0.8rem !important"
    },
    lastRow: {
      "&:last-child td": {
        borderBottomLeftRadius: "20px !important",
        borderBottomRightRadius: "20px !important"
      }
    }
  }),
  { name: "Main" }
);

export function PackagesHome() {
  const { user: currentUser} = useUser();
  const isAdmin = isUserAdmin(currentUser) || false;
  const classes = useStyles();
  const [dateRanges, setDateRanges] = useState<Record<number, DateRange>>({
    1: {},
    2: {},
    3: {},
    4: {},
    5: {},
    6: {}
  });

  const handleDateRangeChange = (index: number, range: DateRange) => {
    setDateRanges(prev => ({
      ...prev,
      [index]: range
    }));
  };
  const totalCount = dummyPackages.length;
  const totalStaffCount = dummyStaffs.length;

  const [packagesPage, setPackagesPage] = useState(0);
  const [packagesRowsPerPage, setPackagesRowsPerPage] = useState(10);

  const [staffPage, setStaffPage] = useState(0);
  const [staffRowsPerPage, setStaffRowsPerPage] = useState(10);

  const visibleRows = useMemo(
    () =>
      dummyPackages.slice(
        packagesPage * packagesRowsPerPage,
        packagesPage * packagesRowsPerPage + packagesRowsPerPage
      ),
    [packagesPage, packagesRowsPerPage]
  );

  const visibleRowsStaff = useMemo(
    () =>
      dummyStaffs.slice(
        staffPage * staffRowsPerPage,
        staffPage * staffRowsPerPage + staffRowsPerPage
      ),
    [staffPage, staffRowsPerPage]
  );

  // handlers for packages table
  const handlePackagesPageChange = (_: unknown, newPage: number) => {
    setPackagesPage(newPage);
  };

  const handlePackagesRowsPerPageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setPackagesRowsPerPage(parseInt(event.target.value, 10));
    setPackagesPage(0);
  };

  // handlers for staff table
  const handleStaffPageChange = (_: unknown, newPage: number) => {
    setStaffPage(newPage);
  };

  const handleStaffRowsPerPageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setStaffRowsPerPage(parseInt(event.target.value, 10));
    setStaffPage(0);
  };



  return (
    <>
    <Box sx={{ p: 2 }}>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          // height: "20rem",
          marginBottom: "2rem",
          borderRadius: "20px",
          backgroundColor: "#fff"
        }}
      >
        {/* First Box */}
        <Box
          sx={{
            flex: 1,
            height: "13rem",
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            backgroundColor: "#fff"
          }}
        >
          <Box display="flex" justifyContent="flex-end" gap={2} padding={2}>
            {isAdmin ? (
              <SelectStore
                buttonSx={{
                  fontSize: "14px !important",
                  display: "flex !important",
                  gap: "0.5rem !important",
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontWeight: 200,
                  color: "#444444 !important",
                  borderColor: "#000 !important",
                  backgroundColor: "#fff !important",
                  borderRadius: "8px !important",
                  minWidth:"81px !important",
                  height: "32px !important"
                }}
                typographySx={{
                  fontSize: "10px !important",
                  fontWeight: 600
                  
                }}
              />
            ) : null}

            <DateRangeSelector
              dateRange={dateRanges[1]}
              handleDateChange={range => handleDateRangeChange(1, range)}
              definedRanges={definedRanges}
              sx={{
                borderColor: "#000 !important",
                color: "#000 !important",
                borderWidth: "1px !important",
                height: "32px !important",
                 padding: "8px 3px !important", 
                 minWidth:"66px !important",
                 gap:"0.2rem !important" ,
                 borderRadius: "8px !important",
              }}
              customProps={{
                  sx: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelAfterSelectionTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  calendarSize:"19",
                  startDateFormat: "DD MMM YY",
                  endDateFormat: "DD MMM YY"
                }}

            />
            <ExportButton
              exportId={""}
              buttonLabel="Export to Excel"
              isIcon={false}
              className={classes.button}
              sx={{
                width: { xs: "100%", sm: "auto" },
                fontFamily: `${globalFonts.poppins} !important`,
                fontSize: "10px !important",
                fontWeight: 600,
                height: "32px !important"
              }}
            />
          </Box>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <Stack justifyContent="center" alignItems="center" height="100%">
              <Box sx={{ width: 70, height: 70 }}> 
                <WalletSvg  />
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "20px",
                  color: "#000",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                INR 28065758099
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#454545",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                balance to be served in packages
              </Typography>
            </Stack>
          </Box>
        </Box>

        {/* Second Box */}
        <Box
          sx={{
            flex: 1,
            height: "13rem",
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            backgroundColor: "#fff"
          }}
        >
          <Box display="flex" justifyContent="flex-end" gap={2} padding={2}>
            {isAdmin ? (
              <SelectStore
                buttonSx={{
                  fontSize: "14px !important",
                  display: "flex !important",
                  gap: "0.5rem !important",
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontWeight: 200,
                  color: "#444444 !important",
                  borderColor: "#000 !important",
                  backgroundColor: "#fff !important",
                  borderRadius: "8px !important",  
                  height: "32px !important",
                  minWidth:"81px !important"
                }}
                typographySx={{
                  fontSize: "10px !important",
                  fontWeight: 600
                }}
              />
            ) : null}

            <DateRangeSelector
              dateRange={dateRanges[2]}
              handleDateChange={range => handleDateRangeChange(2, range)}
              definedRanges={definedRanges}
              sx={{
                borderColor: "#000 !important",
                color: "#000 !important",
                borderWidth: "1px !important",
                height: "32px !important",
                 padding: "8px 3px !important", 
                 minWidth:"66px !important",
                 gap:"0.2rem !important" ,
                 borderRadius: "8px !important",  
              }}
               customProps={{
                  sx: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelAfterSelectionTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  calendarSize:"19",
                  startDateFormat: "DD MMM YY",
                  endDateFormat: "DD MMM YY"
                }}
            />
            <ExportButton
              exportId={""}
              buttonLabel="Export to Excel"
              isIcon={false}
              className={classes.button}
              sx={{
                width: { xs: "100%", sm: "auto" },
                fontFamily: `${globalFonts.poppins} !important`,
                fontSize: "10px !important",
                fontWeight: 600,
                height: "32px !important"
              }}
            />
          </Box>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <Stack justifyContent="center" alignItems="center" height="100%">
              <Box sx={{ width: 70, height: 70 }}>
              <TimerClock />
              </Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "20px",
                  color: "#000",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                0 Packages
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#454545",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                Balance greater than <Typography component={"span"} fontSize={"14px"} fontWeight={600} fontFamily={`${globalFonts.poppins} !important`}>500</Typography>, order not given in last <Typography component={"span"} fontSize={"14px"} fontWeight={600} fontFamily={`${globalFonts.poppins} !important`}>15 days</Typography>
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Stack>

      <Box sx={{ p: 3, border: "1px solid #E7E7E7", borderRadius: "20px" }}>
        <Box
          display="flex"
          justifyContent="space-between"
          gap={2}
          paddingHorizontal={2}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                color: "#212636",
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Sales
            </Typography>
          </Box>
          <Box
            display="flex"
            justifyContent="flex-end"
            gap={2}
            alignItems="center"
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Showing <Typography component={"span"} fontFamily={`${globalFonts.poppins} !important`} fontWeight={600} fontSize={"12px"}>169 results</Typography>
            </Typography>
            <DateRangeSelector
              dateRange={dateRanges[3]}
              handleDateChange={range => handleDateRangeChange(3, range)}
              definedRanges={definedRanges}
              labelAfterSelection="Selected Date:"
              sx={{
                borderColor: "#000 !important",
                color: "#000 !important",
                borderWidth: "1px !important",
                height: "40px !important",
              }}
              customProps={{
                  sx: {
                    fontSize: "12px !important",
                    color: "#000 !important",
                    fontWeight: 700,
                    marginLeft: "-10px",
                    padding: "6px",
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelAfterSelectionTextStyle: {
                    fontSize: "12px !important",
                    color: "#000000 !important",
                    fontWeight: 700,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelTextStyle: {
                    fontSize: "12px !important",
                    color: "#000000 !important",
                    fontWeight: 700,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  startDateFormat: "DD MMM YY",
                  endDateFormat: "DD MMM YY"
                }}
            />
            {isAdmin ? (
              <SelectStore
                buttonSx={{
                  fontSize: "14px !important",
                  display: "flex !important",
                  gap: "0.5rem !important",
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontWeight: 200,
                  color: "#000 !important",
                  borderColor: "#000 !important",
                  backgroundColor: "#fff !important",
                  borderRadius: "12px !important",
                  minWidth:"81px !important",
                  height: "40px !important"
                }}
                typographySx={{
                  fontSize: "12px !important",
                  fontWeight: 700
                }}
              />
            ) : null}

            <ExportButton
              exportId={""}
              buttonLabel="Export to Excel"
              isIcon={false}
              className={classes.button}
              sx={{
                width: { xs: "100%", sm: "auto" },
                fontFamily: `${globalFonts.poppins} !important`,
                fontSize: "14px",
                fontWeight: 600
              }}
            />
          </Box>
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          paddingHorizontal={2}
          sx={{ mt: 1, mb: 2 }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#454545",
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
             Sales / Recharge : <Typography component={"span"} fontSize={"14px"} fontFamily={`${globalFonts.poppins} !important`} fontWeight={600}>12</Typography>
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#454545",
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
           Value : INR <Typography component={"span"} fontSize={"14px"} fontFamily={`${globalFonts.poppins} !important`} fontWeight={600}>212002</Typography>
          </Typography>
        </Box>
        <Box
          sx={{
            border: "1.5px solid #E7E7E7 !important",
            overflow: "hidden",
            borderRadius: "20px",
            marginBottom: 2
          }}
        >
          <DataTable
            rows={visibleRows}
            columns={isAdmin ? columns : storeManagerColumns}
            loading={false}
            newTable={true}
            sx={{
                  "& .MuiTableHead-root": {
      "& .MuiTableCell-root": {
        color: "#000 !important", 
      }
    },
              "& .MuiTableBody-root tr:last-child:not(:only-child)": {
                "& td:first-of-type": {
                  borderBottomLeftRadius: "20px"
                },
                "& td:last-of-type": {
                  borderBottomRightRadius: "20px"
                }
              }
            }}
          />
        </Box>

        <CustomPagination
          count={totalCount}
          page={packagesPage}
          rowsPerPage={packagesRowsPerPage}
          onPageChange={handlePackagesPageChange}
          onRowsPerPageChange={handlePackagesRowsPerPageChange}
        />
      </Box>

      {/* Table two - Top Staff*/}

      <Box
        sx={{ p: 3, border: "1px solid #E7E7E7", borderRadius: "20px", mt: 4 }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          gap={2}
          paddingHorizontal={2}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                color: "#212636",
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Top Staff
            </Typography>
          </Box>
          <Box
            display="flex"
            justifyContent="flex-end"
            gap={2}
            alignItems="center"
          >
            <Typography
              sx={{
                fontSize: "12px",
                fontWeight: 400,
                fontFamily: `${globalFonts.poppins} !important`
              }}
            >
              Showing <Typography component={"span"} fontWeight={600} fontFamily={`${globalFonts.poppins} !important`} fontSize={"12px"}>169 results</Typography>
            </Typography>
            <DateRangeSelector
              dateRange={dateRanges[4]}
              handleDateChange={range => handleDateRangeChange(4, range)}
              definedRanges={definedRanges}
              labelAfterSelection="Selected Date:"
              sx={{
                borderColor: "#000 !important",
                color: "#000 !important",
                borderWidth: "1px !important",
                height: "40px !important",
              }}
              customProps={{
                  sx: {
                    fontSize: "12px !important",
                    color: "#000 !important",
                    fontWeight: 700,
                    marginLeft: "-10px",
                    padding: "6px",
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelAfterSelectionTextStyle: {
                    fontSize: "12px !important",
                    color: "#000000 !important",
                    fontWeight: 700,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelTextStyle: {
                    fontSize: "12px !important",
                    color: "#000000 !important",
                    fontWeight: 700,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  startDateFormat: "DD MMM YY",
                  endDateFormat: "DD MMM YY"
                }}
            />
            {isAdmin ? (
              <SelectStore
                buttonSx={{
                  fontSize: "14px !important",
                  display: "flex !important",
                  gap: "0.5rem !important",
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontWeight: 200,
                  color: "#000 !important",
                  borderColor: "#000 !important",
                  backgroundColor: "#fff !important",
                  borderRadius: "12px !important",
                  minWidth:"81px !important",
                  height: "40px !important"
                }}
                typographySx={{
                  fontSize: "12px !important",
                  fontWeight: 700
                }}
              />
            ) : null}

            <ExportButton
              exportId={""}
              buttonLabel="Export to Excel"
              isIcon={false}
              className={classes.button}
              sx={{
                width: { xs: "100%", sm: "auto" },
                fontFamily: `${globalFonts.poppins} !important`,
                fontSize: "14px",
                fontWeight: 600
              }}
            />
          </Box>
        </Box>
        <Box
          display="flex"
          justifyContent="space-between"
          paddingHorizontal={2}
          sx={{ mt: 1, mb: 2 }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#454545",
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
            Sales / Recharge : <Typography component={"span"} fontFamily={`${globalFonts.poppins} !important`} fontSize={"14px"} fontWeight={600}>12</Typography>
          </Typography>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "#454545",
              fontFamily: `${globalFonts.poppins} !important`
            }}
          >
            Value : INR <Typography component={"span"} fontFamily={`${globalFonts.poppins} !important`} fontSize={"14px"} fontWeight={600}>212002</Typography>
          </Typography>
        </Box>
        <Box
          sx={{
            border: "1.5px solid #E7E7E7 !important",
            overflow: "hidden",
            borderRadius: "20px",
            marginBottom: 2
          }}
        >
          <DataTable
            rows={visibleRowsStaff}
            columns={isAdmin ? staffColumns : staffColumnsStoreManager}
            loading={false}
            newTable={true}
            sx={{
               "& .MuiTableHead-root": {
      "& .MuiTableCell-root": {
        color: "#000 !important", 
      }
    },
              "& .MuiTableBody-root tr:last-child:not(:only-child)": {
                color:"red",
                "& td:first-of-type": {
                  borderBottomLeftRadius: "20px"
                },
                "& td:last-of-type": {
                  borderBottomRightRadius: "20px"
                }
              },
              stylesHead:{
                color:"red !important"
              }
             
            }}

          />
        </Box>

        <CustomPagination
          count={totalStaffCount}
          page={staffPage}
          rowsPerPage={staffRowsPerPage}
          onPageChange={handleStaffPageChange}
          onRowsPerPageChange={handleStaffRowsPerPageChange}
        />
      </Box>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          borderRadius: "20px",
          backgroundColor: "#fff",
          marginTop: "2rem"
        }}
      >
        {/* First Box */}
        <Box
          sx={{
            flex: 1,
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            paddingBottom: "2rem"
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            padding={1}
            paddingBottom={0}
            alignItems="center"
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`,
                color:"#212636"
              }}
            >
              Customer Enrolment
            </Typography>
            <Box display="flex" justifyContent="flex-end" gap={1} padding={2}>
              {isAdmin ? (
                <SelectStore
                  buttonSx={{
                    fontFamily: `${globalFonts.poppins} !important`,
                    color: "#000 !important",
                    borderColor: "#000 !important",
                    backgroundColor: "#fff !important",
                    borderRadius: "8px !important",
                  minWidth:"81px !important",
                  height:"32px !important",
                  padding:"0px !important"
                  }}
                />
              ) : null}

              <DateRangeSelector
                dateRange={dateRanges[5]}
                handleDateChange={range => handleDateRangeChange(5, range)}
                definedRanges={definedRanges}
                labelAfterSelection=""
                sx={{
                  height: "32px !important",
                  // padding: "6px",
                  color:"#000 !important",
                  borderWidth: "1px !important",
                  borderColor: "#000 !important",
                  borderRadius: "8px !important",
                   padding: "8px 3px !important", 
                 minWidth:"66px !important",
                 gap:"0.2rem !important" 
                }}
                customProps={{
                  sx: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    marginLeft: "4px",
                    padding: "6px",
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelAfterSelectionTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  calendarSize:"19",
                  startDateFormat: "DD MMM YY",
                  endDateFormat: "DD MMM YY"
                }}
              />
              <ExportButton
                exportId={""}
                buttonLabel="Export to Excel"
                isIcon={false}
                className={classes.button}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "auto",
                    height: "30px",
                    padding: "6px",
                  },
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontSize: "10px !important",
                  fontWeight: 600,
                }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center"
            }}
          >
            <div style={{ width: "100%", height: "250px" }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="70%" 
                    startAngle={225}
                    endAngle={-45}
                    innerRadius={95}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    cornerRadius={20}
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}

                    {/* Center Label (Grand Total) */}
                    <Label
                      value="Grand Total"
                      position="center"
                      style={{
                        fontSize: "12.5px",
                        fontFamily: `${globalFonts.poppins} !important`,
                        fill: "#615E83",
                        color:"#615E83",
                        fontWeight: 400
                      }}
                    />
                    <Label
                      value={data.reduce((a, b) => a + b.value, 0)}
                      position="center"
                      dy={20}
                      style={{ fontSize: "17px", fill: "#1E1B39 !important",color:"#1E1B39 !important", fontWeight: 700 }}
                    />
                  </Pie>

                  <Tooltip
                    content={
                      <CustomTooltip active={undefined} payload={undefined} />
                    }
                    cursor={false} // remove default hover highlight
                  />
                  <Legend
                    verticalAlign="bottom"
                    align="center"
                    iconType="circle"
                    iconSize={9}
                    wrapperStyle={{ paddingTop: 50 }}
                    formatter={value => (
                      <span style={{ fontSize: "12.5px", fontWeight:"400", color:"#000" }}>{value}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Box>
        </Box>

        {/* Second Box */}
        <Box
          sx={{
            flex: 1,
            border: "1px solid #E7E7E7",
            borderRadius: "20px",
            backgroundColor: "#fff"
          }}
        >
          <Box
            display="flex"
            justifyContent="space-between"
            padding={1}
            paddingBottom={0}
            alignItems="center"
          >
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 500,
                fontFamily: `${globalFonts.poppins} !important`,
                color:"#212636"
              }}
            >
              Upsell Prospects
            </Typography>
            <Box display="flex" justifyContent="flex-end" gap={1} padding={2}>
              {isAdmin ? (
                <SelectStore
                  buttonSx={{
                    fontFamily: `${globalFonts.poppins} !important`,
                    color: "#000 !important",
                    borderColor: "#000 !important",
                    backgroundColor: "#fff !important",
                    borderRadius: "8px !important",
                  minWidth:"81px !important",
                  height:"32px !important"
                  }}
                />
              ) : null}

              <DateRangeSelector
                dateRange={dateRanges[6]}
                handleDateChange={range => handleDateRangeChange(6, range)}
                definedRanges={definedRanges}
                labelAfterSelection=""
                sx={{
                  height: "32px !important",
                  // padding: "6px",
                  color:"#000 !important",
                  borderWidth: "1px !important",
                  borderColor: "#000 !important",
                  borderRadius: "8px !important",
                   padding: "8px 3px !important", 
                 minWidth:"66px !important",
                 gap:"0.2rem !important" 
                }}
                customProps={{
                  sx: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    marginLeft: "4px",
                    padding: "6px",
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelAfterSelectionTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  labelTextStyle: {
                    fontSize: "10px !important",
                    color: "#000 !important",
                    fontWeight: 600,
                    fontFamily: `${globalFonts.poppins} !important`
                  },
                  calendarSize:"19",
                  startDateFormat: "DD MMM YY",
                  endDateFormat: "DD MMM YY"
                }}
              />
              <ExportButton
                exportId={""}
                buttonLabel="Export to Excel"
                isIcon={false}
                className={classes.button}
                sx={{
                  width: {
                    xs: "100%",
                    sm: "auto",
                    height: "30px",
                    padding: "6px"
                  },
                  fontFamily: `${globalFonts.poppins} !important`,
                  fontSize: "10px !important",
                  fontWeight: 600
                }}
              />
            </Box>
          </Box>
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginTop: "2rem"
            }}
          >
            <Stack justifyContent="center" alignItems="center" height="100%">
              <PaperdocSvg />
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: "20px",
                  color: "#000",
                  marginTop: "12px",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                27 Customers
              </Typography>
              <Typography
                sx={{
                  fontWeight: 400,
                  fontSize: 14,
                  color: "#454545",
                  fontFamily: `${globalFonts.poppins} !important`
                }}
              >
                Undelivered order greater than 800 values and not on package
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Stack>
    </Box>
    </>
  );
}