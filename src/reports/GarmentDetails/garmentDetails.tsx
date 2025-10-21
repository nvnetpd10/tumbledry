import React, { useState, FC } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import DataTable from "@saleor/components/DataTable/DataTable";
import definedRanges from "../utils";
import { useTheme } from "@material-ui/core/styles";
import { PlusCircle } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import TablePagination from "@mui/material/TablePagination";
import theme from "@mui/material"

interface DateRange {
  startDate?: Date;
  endDate?: Date;
}

interface Row {
  orderDate: string;
  orderTime: string;
  orderNumber: string;
  garment: string;
  subGarment: string;
  barcode: string;
  primaryServices: string;
  topupOne: string;
  topupTwo: string;
  topupThree: string;
  topupFour: string;
  defects: string;
  color: string;
  brand: string;
  dueDate: string;
  grossAmount: number;
  discount: number;
  netAmount: number;
  package: string;
  garmentStatus: string;
  sendToWorkshop: string;
  workshopName: string;
  sendOn: string;
  receivedFromWorkshop: string;
  deliveredOn: string;

}

const rows: Row[] = Array.from({ length: 50 }, (_, i) => ({
  orderDate: "26 May 2024",
  orderTime: "11:19:13 AM",
  orderNumber: "T13959",
  garment: "Men-SHIRT",
  subGarment: "*T13959-1-23",
  barcode: "*T13959-1-23",
  primaryServices: "CL",
  topupOne: "None",
  topupTwo: "None",
  topupThree: "None",
  topupFour: "None",
  defects: "",
  color: "",
  brand: "",
  dueDate: "29 May 2024",
  grossAmount: 110,
  discount: 22,
  netAmount: 88,
  package: "",
  garmentStatus: "Delivered",
  sendToWorkshop: "No",
  workshopName: "",
  sendOn: "",
  receivedFromWorkshop: "26 May 2024",
  deliveredOn: "26 May 2024"
}));

const useStyles = makeStyles(
  theme => ({
    container: {
      marginTop: "1rem",
      border: `1.11px solid ${theme.palette.divider}`,
      borderRadius: "0.4rem"
    },
    filterBox: {
      padding: "0.5rem 5px",
      borderTop: `1.11px solid ${theme.palette.divider}`,
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      [theme.breakpoints.down("sm")]:{
        flexDirection: "column"
      },
      gap: "0.5rem"
    },
    filterButtonContainer: {
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      marginBottom: "0.5rem"
    }
  }),
  { name: "GarmentDetails" }
);
const createColumns = (theme: any) => [
  {
    formatter: (row: Row) => (
      <Box>
        <Typography variant="body2">{row.orderNumber}</Typography>
        
      </Box>
    ),
    name: "Order#",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderDate}</Typography>
    ),
    name: "Date",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.orderTime}</Typography>
    ),
    name: "Time",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.garment}</Typography>
    ),
    name: "Garment",
    width: "120px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.subGarment}</Typography>
    ),
    name: "Sub Garment",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.barcode}</Typography>
    ),
    name: "Barcode",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.primaryServices}</Typography>
    ),
    name: "Primary Service",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.topupOne}</Typography>
    ),
    name: "Top Up 1",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => <Typography variant="body2">{row.topupTwo}</Typography>,
    name: "Top Up 2",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.topupThree}</Typography>
    ),
    name: "Top Up 3",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.topupFour}</Typography>
    ),
    name: "Top Up 4",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.defects}</Typography>
    ),
    name: "Defects",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.color}</Typography>
    ),
    name: "Colour",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => <Typography variant="body2">{row.brand}</Typography>,
    name: "Tax",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.dueDate}</Typography>
    ),
    name: "Due On",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.grossAmount}</Typography>
    ),
    name: "Gross Amount",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.discount}</Typography>
    ),
    name: "Discount",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.netAmount}</Typography>
    ),
    name: "Net Amount",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.package}</Typography>
    ),
    name: "Package",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.garmentStatus}</Typography>
    ),
    name: "Garment Status",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.sendToWorkshop}</Typography>
    ),
    name: "Send to Workshop",
    width: "200px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.workshopName}</Typography>
    ),
    name: "Workshop (Name)",
    width: "170px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.sendOn}</Typography>
    ),
    name: "Send On",
    width: "100px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.receivedFromWorkshop}</Typography>
    ),
    name: "Received from Workshop",
    width: "250px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  {
    formatter: (row: Row) => (
      <Typography variant="body2">{row.deliveredOn}</Typography>
    ),
    name: "Delivered On",
    width: "150px",
    stylesHead: {
      backgroundColor: theme.palette.divider
    }
  },
  
  
];

const GarmentDetails: FC = () => {
  const classes = useStyles();
  const [dateRange, setDateRange] = useState<DateRange>({});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const theme = useTheme();

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedRows = rows.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );
  const columns = createColumns(theme);
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: "bold" }}>
        Garment Details
      </Typography>
      <Box className={classes.container}>
        <Box
          className={classes.filterBox}
        >
         
          <DateRangeSelector
            dateRange={dateRange}
            handleDateChange={handleDateChange}
            definedRanges={definedRanges}
          />
          
          
            <ButtonMui
              buttonType="primary"
              sx={{
                fontWeight: 500,
                maxWidth: "7rem",
                height: "fit-content"
                // marginTop: { xs: "0.5rem", sm: 0 }
              }}
            >
              <PlusCircle size={22} />
              <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                Export
              </Typography>
            </ButtonMui>
          
        </Box>

        <DataTable rows={paginatedRows} columns={columns} />

        {/* Pagination */}
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Box>
  );
};

export default GarmentDetails;
