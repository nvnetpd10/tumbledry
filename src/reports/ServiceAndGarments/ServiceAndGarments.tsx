import React, { useState, FC } from "react";
import { Typography, Stack, Box, Button } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import { FormSpacer } from "@saleor/components/FormSpacer";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import definedRanges from "../utils";
import { useTheme } from "@material-ui/core/styles";
import { PlusCircle } from "@phosphor-icons/react";

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  garmentName: string;
  quantity: number;
  amount: number;
}

const rows: Row[] = [
  { garmentName: "Shirt", quantity: 200, amount: 1000 },
  { garmentName: "Pant", quantity: 150, amount: 750 },
  { garmentName: "T-Shirt", quantity: 100, amount: 500 },
  { garmentName: "Jeans", quantity: 50, amount: 250 }
];

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: "1rem",
      border: `1.11px solid ${theme.palette.divider}`
    },
    containerBox: {
      padding: "1rem",
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem"
      }
    },
    headerRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: theme.spacing(3)
    },
    filterBox: {
      padding: "0.5rem 25px",
      borderTop: `1.11px solid ${theme.palette.divider}`,
      [theme.breakpoints.down("sm")]: {
        padding: "0.5rem 10px"
      }
    },
    filterButtonContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      alignItems: "center",
      [theme.breakpoints.down("sm")]: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "start"
      }
    }
  }),
  { name: "GarmentReport" }
);

const GarmentReport: FC = () => {
  const classes = useStyles();
  const theme = useTheme();
  const [dateRange, setDateRange] = useState<DateRange>({});

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const columns = [
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.garmentName}
        </Typography>
      ),
      name: "Garment Name",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.quantity}
        </Typography>
      ),
      name: "Quantity",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (row: Row): React.JSX.Element => (
        <Typography variant="body2" sx={{ fontSize: "15.5px" }}>
          {row.amount}
        </Typography>
      ),
      name: "Amount",
      width: "150px",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    }
  ];

  return (
    <Box>
      <Typography
        variant="h4"
        style={{
          fontWeight: "bold"
        }}
      >
        Service And Garments
      </Typography>

      <Box className={classes.container}>
        <Stack
          className={classes.filterBox}
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{
            [theme.breakpoints.down("sm")]: {
              flexDirection: "column",
              alignItems: "start"
            }
          }}
        >
          <Box className={classes.filterButtonContainer}>
            <FilterSelectButton
              filterKey="customer_type"
              label="Filter By Customer"
              menuItems={[
                "All",
                "Existing Customer",
                "New Customer",
                "Packaged Customer"
              ]}
              setFilterObject={() => {}}
              handleApply={() => {}}
              sx={{
                "& .MuiTypography-root": {
                  fontSize: {
                    xs: "0.750rem",
                    sm: "1rem"
                  },
                  marginTop: {
                    xs: "2px"
                  }
                }
              }}
            />

            <FilterSelectButton
              filterKey="process"
              label="Process"
              menuItems={["All", "Process 1", "Process 2"]}
              setFilterObject={() => {}}
              handleApply={() => {}}
              sx={{
                "& .MuiTypography-root": {
                  fontSize: {
                    xs: "0.750rem",
                    sm: "1rem"
                  },
                  marginTop: {
                    xs: "2px"
                  }
                }
              }}
            />
            <DateRangeSelector
              dateRange={dateRange}
              handleDateChange={handleDateChange}
              definedRanges={definedRanges}
            />
          </Box>
        </Stack>
        <DataTable rows={rows} columns={columns} />
      </Box>
    </Box>
  );
};

export default GarmentReport;
