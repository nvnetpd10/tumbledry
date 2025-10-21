import React, { useState, useMemo } from "react";
import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  Typography
} from "@mui/material";
import { useTheme } from "@material-ui/core";
import { storePriceData } from "../masterDataJson";
import { pricePrototype } from "./EditPriceByPercent";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DialogMui from "@saleor/components/DialogMui/DialogMui";

interface EditPriceTableContainerTypes {
  columns: Array<{
    formatter: any;
    name: string;
    width: string;
    stylesHead?: any;
    styledBody?: any;
    key?: string;
  }>;
  store: string;
}

const EditPriceTableContainer = ({
  columns = [],
  store
}: EditPriceTableContainerTypes) => {
  const [openTable, setOpenTable] = useState(false);
  const [order, setOrder] = useState<"asc" | "desc">("asc");
  const [openDialog, setDialog] = useState(false);

  const [orderBy, setOrderBy] = useState<keyof pricePrototype>();
  const theme = useTheme();

  const handleRequestSort = (property: keyof pricePrototype) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc"); 
    setOrderBy(property); 
  };

  const sortedRows = useMemo(
    () =>
      [...storePriceData].sort((a, b) => {
        if (a[orderBy] < b[orderBy]) {
          return order === "asc" ? -1 : 1;
        }
        if (a[orderBy] > b[orderBy]) {
          return order === "asc" ? 1 : -1;
        }
        return 0;
      }),
    [storePriceData, order, orderBy]
  );

  return (
    <div>
      <DialogMui openDialog={openDialog}>
        <Box sx={{ padding: "0.5rem 1rem 1.5rem 1rem" }}>
          <Typography
            variant="h2"
            sx={{
              color: "#FCBC0C",
              fontSize: "22px",
              fontWeight: 700,
              width: "90%",
              textAlign: "center"
            }}
          >
            Do you want to update price?
          </Typography>
          <Stack
            direction={"row"}
            spacing={2}
            justifyContent={"center"}
            alignItems={"center"}
            sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
          >
            <ButtonMui
              onClick={() => {
                setDialog(false);
              }}
              fullWidth
              buttonType={"primary"}
              sx={{ color: "#fff" }}
            >
              Yes
            </ButtonMui>
            <ButtonMui
              onClick={() => {
                setDialog(false);
              }}
              fullWidth
              buttonType={"secondary"}
            >
              Cancel
            </ButtonMui>
          </Stack>
        </Box>
      </DialogMui>
      {openTable ? (
        <Box sx={{ marginTop: "1rem" }}>
          <Typography
            sx={{
              textAlign: "start",
              fontSize: "1.1rem",
              fontWeight: 700,
              margin: "1.5rem 0 0.5rem"
            }}
            variant="body1"
          >
            {store}
          </Typography>
          <TableContainer
            sx={{
              backgroundColor: "rgba(220, 223, 228, 0.2) !important"
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  {columns.map(column => (
                    <TableCell
                      key={column.name}
                      sortDirection={orderBy === column.key ? order : false}
                      align="left"
                      sx={{
                        border: "1px solid #DCDFE4",
                        fontSize: "14px !important",
                        fontWeight: "600 !important",
                        minWidth: column.width
                      }}
                    >
                      {column.key ? (
                        <TableSortLabel
                          active={orderBy === column.key}
                          direction={orderBy === column.key ? order : "asc"}
                          onClick={() =>
                            column.key ? handleRequestSort(column?.key) : null
                          }
                          hideSortIcon={false}
                          sx={{
                            color: "#667085",
                            "& .MuiTableSortLabel-icon": {
                              opacity: 1 // Always show the icon
                            }
                          }}
                        >
                          {column.name}
                        </TableSortLabel>
                      ) : (
                        <Typography
                          sx={{
                            color: "#667085",
                            fontSize: "14px !important",
                            fontWeight: "600 !important"
                          }}
                        >
                          {column.name}
                        </Typography>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {sortedRows.map(row => {
                  const rowKey = `${row.old_price}-${row.new_price}`;
                  return (
                    <React.Fragment>
                      <TableRow
                        key={rowKey}
                        hover
                        role="checkbox"
                        tabIndex={-1}
                      >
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
        </Box>
      ) : (
        <></>
      )}
      <Stack
        direction={"row"}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{
          marginTop: "2rem",
          gap: "1rem",
          [theme.breakpoints.down("sm")]: {
            flexDirection: "column",
            gap: "1rem"
          }
        }}
      >
        <ButtonMui
          sx={{
            color: "#fff",
            maxWidth: "15rem",
            fontWeight: "700 !important",
            fontSize: "1.1rem"
          }}
          buttonType={"primary"}
          fullWidth
          onClick={() => {
            setOpenTable(prev => !prev);
          }}
        >
          {openTable ? <>Hide Comparison</> : <>View Comparison</>}
        </ButtonMui>
        <ButtonMui
          fullWidth
          sx={{
            color: "#fff",
            maxWidth: "15rem",
            fontWeight: "700 !important",
            fontSize: "1.1rem",
            [theme.breakpoints.down("sm")]: {
              marginLeft: "0"
            }
          }}
          buttonType={"primary"}
          onClick={() => {
            setDialog(true);
          }}
        >
          Update Pricing
        </ButtonMui>
      </Stack>
    </div>
  );
};

export default EditPriceTableContainer;
