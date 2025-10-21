import React, { useState, FC } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import definedRanges from "../utils";
import { FormSpacer } from "@saleor/components/FormSpacer";
import { useTheme } from "@material-ui/core/styles";
import { PlusCircle } from "@phosphor-icons/react";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  userId: string;
  date: string;
  time: string;
  status: string;
  reason: string;
}

const rows: Row[] = [
  {
    userId: "Anuragmishra",
    date: "27 May 2024",
    time: "8:05:24 AM",
    status: "Success",
    reason: "Login successful"
  },
  {
    userId: "Anuragmishra",
    date: "27 May 2024",
    time: "9:50:54 AM",
    status: "Success",
    reason: "Login successful"
  }
];

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: theme.spacing(2),
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: theme.shape.borderRadius
    },
    filterSection: {
      padding: theme.spacing(2),
      borderTop: `1px solid ${theme.palette.divider}`,
      display: "flex",
      flexWrap: "wrap",
      gap: theme.spacing(2)
    },

    exportButton: {
      marginTop: theme.spacing(2),
      background: theme.palette.primary.main,
      color: theme.palette.common.white,
      "&:hover": {
        background: theme.palette.primary.dark
      }
    }
  }),
  { name: "LoginHistory" }
);

const LoginHistory: FC = () => {
  const classes = useStyles();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const theme = useTheme();

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const columns = [
    {
      name: "User ID",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      },

      formatter: (row: Row) => (
        <Typography variant="body2" sx={{ fontSize: "15px" }}>
          {row.userId}
        </Typography>
      )
    },
    {
      name: "Date",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      },
      formatter: (row: Row) => (
        <Typography variant="body2" sx={{ fontSize: "15px" }}>
          {row.date}
        </Typography>
      )
    },
    {
      name: "Time",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      },
      formatter: (row: Row) => (
        <Typography variant="body2" sx={{ fontSize: "15px" }}>
          {row.time}
        </Typography>
      )
    },
    {
      name: "Status",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      },
      formatter: (row: Row) => (
        <Typography variant="body2" sx={{ fontSize: "15px" }}>
          {row.status}
        </Typography>
      )
    },
    {
      name: "Reason",
      width: "250px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      },
      formatter: (row: Row) => (
        <Typography variant="body2" sx={{ fontSize: "15px" }}>
          {row.reason}
        </Typography>
      )
    }
  ];

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Login History Details
      </Typography>
      <Box className={classes.container}>
        <Box
          className={classes.filterSection}
          sx={{ justifyContent: "space-between" }}
        >
          <Stack
            direction="row"
            spacing={{ xs: 0, sm: 2 }}
            gap={2}
            sx={{ flexWrap: "wrap" }}
          >
            <FilterSelectButton
              filterKey="user_id"
              label="Filter By User ID"
              menuItems={["All", "Anuragmishra"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="reason"
              label="Filter By Reason"
              menuItems={["All", "Login successful"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <FilterSelectButton
              filterKey="status"
              label="Status"
              menuItems={["All", "Success"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
            />
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
              definedRanges={definedRanges}
            />
          </Stack>
          <Box
            sx={{ display: "flex", justifyContent: "flex-end", flexGrow: 1 }}
          >
            <ButtonMui buttonType={"primary"} className={classes.exportButton}>
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export
              </Typography>
            </ButtonMui>
          </Box>
        </Box>

        <Box>
          <DataTable rows={rows} columns={columns} />
        </Box>
      </Box>
    </Box>
  );
};

export default LoginHistory;
