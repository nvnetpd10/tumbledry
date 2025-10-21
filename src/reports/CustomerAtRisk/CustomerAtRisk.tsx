import React, { FC, useState } from "react";
import {
  Box,
  Typography,
  Stack,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  Checkbox,
  TableBody,
  useTheme
} from "@mui/material";
import TablePagination from "@mui/material/TablePagination";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { PlusCircle } from "@phosphor-icons/react";
import { makeStyles } from "@material-ui/core";

interface customerAtRiskColumnsTypes {
  id: any;
  customer: string;
  address: string;
  mobile: number;
  email: string;
  lastOrder: string;
  pendingGarment: number;
  orderTrend: string;
  overDueOrDay: string;
  liftimeRating: string;
  currentRating: string;
  remarks: string;
}

const rows = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  customer: "John Doe",
  address: "A-51, Arihant enclave, Noida",
  mobile: 9887655432,
  email: "JohnDoe@gmail.com",
  lastOrder: "24-May-2024",
  pendingGarment: 2,
  orderTrend: "Every 5 Days",
  overDueOrDay: "Over due by 327 days",
  liftimeRating: "5 star",
  currentRating: "3 star",
  remarks: "Good"
}));

const useStyles = makeStyles(
  theme => ({
    selectedRow: {
      backgroundColor: "#fee8c3ff !important"
    }
  }),
  {
    name: "OrderManagementTable"
  }
);

const CustomerAtRisk: FC = () => {
  const [selected, setSelected] = useState<customerAtRiskColumnsTypes[]>([]);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [page, setPage] = useState(0);
  const classes = useStyles();
  const theme = useTheme();

  const handleSelectAllClick = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      const newSelected = [...rows];
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const isSelected = row =>
    selected.some(selectedCustomers => selectedCustomers.id === row.id);

  const handleClick = (event: React.MouseEvent, row) => {
    event.stopPropagation();

    const newSelected = [...selected];
    const index = newSelected.findIndex(
      selectedRow => selectedRow.id === row.id
    );

    if (index > -1) {
      newSelected.splice(index, 1);
    } else {
      newSelected.push(row);
    }

    setSelected(newSelected);
  };

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const columns = [
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%", lineHeight: 3 }}
            marginLeft="0px !important"
          >
            {rowData?.customer}
          </Typography>
        </Stack>
      ),
      name: "Customer",
      width: "120px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.address}
          </Typography>
        </Stack>
      ),
      name: "Address",
      width: "180px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.mobile}
          </Typography>
        </Stack>
      ),
      name: "Mobile",
      width: "100px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.email}
          </Typography>
        </Stack>
      ),
      name: "Email",
      width: "154px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.lastOrder}
          </Typography>
        </Stack>
      ),
      name: "Last Order",
      width: "150px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.pendingGarment}
          </Typography>
        </Stack>
      ),
      name: "Pending Garment",
      width: "154px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.orderTrend}
          </Typography>
        </Stack>
      ),
      name: "Order Trend",
      width: "120px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.overDueOrDay}
          </Typography>
        </Stack>
      ),
      name: "Over Due / Day",
      width: "120px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.liftimeRating}
          </Typography>
        </Stack>
      ),
      name: "Lifetime Rating",
      width: "100px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.currentRating}
          </Typography>
        </Stack>
      ),
      name: "Current Rating (Last 365 Days)",
      width: "100px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    },
    {
      formatter: (rowData: customerAtRiskColumnsTypes): React.JSX.Element => (
        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Typography
            variant="body2"
            sx={{ fontSize: "15.5px", width: "100%" }}
            marginLeft="5px"
          >
            {rowData?.remarks}
          </Typography>
        </Stack>
      ),
      name: "Remarks",
      width: "100px",
      align: "center",
      paddingLeft: "0",
      stylesHead: {
        backgroundColor: theme.palette.divider
      }
    }
  ];

  return (
    <Box>
      <Typography
        variant="h2"
        sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
      >
        Customer At Risk
      </Typography>
      <TableContainer
        sx={{
          marginTop: "1rem",
          border: `1.11px solid ${theme.palette.divider}`
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox
                  color="primary"
                  checked={rows.length > 0 && selected.length === rows.length}
                  onChange={handleSelectAllClick}
                  sx={{
                    "&.Mui-checked": {
                      color: "#e77a50"
                    }
                  }}
                />
              </TableCell>
              {columns.map(column => (
                <TableCell
                  key={column.name}
                  align="center"
                  sx={{
                    fontSize: "14px !important",
                    fontWeight: "600 !important",
                    minWidth: column.width,
                    border: "1.5px solid rgba(220, 223, 228, 1)",
                    backgroundColor: `rgba(220, 223, 228, 0.2)`
                  }}
                >
                  <Typography
                    sx={{
                      color: "#667085",
                      fontSize: "14px !important",
                      fontWeight: "600 !important"
                    }}
                  >
                    {column?.name}
                  </Typography>
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(row => {
              const isRowSelected = isSelected(row);
              return (
                <React.Fragment>
                  <TableRow
                    hover
                    role="checkbox"
                    className={isRowSelected ? classes.selectedRow : ""}
                    aria-checked={isRowSelected}
                    tabIndex={-1}
                    selected={isRowSelected}
                  >
                    <TableCell
                      padding="checkbox"
                      sx={{ border: "1px solid #DCDFE4", borderLeft: "none" }}
                    >
                      <Checkbox
                        color="primary"
                        checked={isRowSelected}
                        onClick={event => handleClick(event, row)}
                        sx={{
                          "&.Mui-checked": {
                            color: "#e77a50"
                          }
                        }}
                      />
                    </TableCell>
                    {columns.map(column => (
                      <TableCell
                        key={column.key}
                        sx={{ border: "1px solid #DCDFE4" }}
                      >
                        {column.formatter(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={rows.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
      <Stack direction={"row"} spacing={2}>
        <ButtonMui
          buttonType={"primary"}
          sx={{ fontWeight: 500, maxWidth: "7rem" }}
          fullWidth
        >
          <PlusCircle size={22} />
          <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
            Export
          </Typography>
        </ButtonMui>
        <ButtonMui
          buttonType={"secondary"}
          sx={{ fontWeight: 500, maxWidth: "9rem" }}
          fullWidth
        >
          <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
            Send Reminder
          </Typography>
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export default CustomerAtRisk;
