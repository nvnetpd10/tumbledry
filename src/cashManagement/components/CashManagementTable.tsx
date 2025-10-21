import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box
} from "@mui/material";
import { makeStyles } from "@material-ui/core";

const useStyles = makeStyles(
  theme => ({
    customScrollbar: {
      overflowX: "auto",
      overflowY: "hidden",
      "&::-webkit-scrollbar": {
        width: "8px",
        height: "8px"
      },
      "&::-webkit-scrollbar-track": {
        background: "#f1f1f1",
        borderRadius: "8px"
      },
      "&::-webkit-scrollbar-thumb": {
        background: "#888",
        borderRadius: "8px"
      },
      "&::-webkit-scrollbar-thumb:hover": {
        background: "#555"
      },
      // Firefox Support
      scrollbarWidth: "thin", // For Firefox
      scrollbarColor: "#888 #f1f1f1" // Thumb color | Track color
    }
  }),
  { name: "CashManagementTable" }
);

const CashManagementTable = ({ rows, columns, ...props }) => {
  const classes = useStyles();
  return (
    <Box className={classes.customScrollbar}>
      <Table {...props}>
        <TableHead>
          <TableRow style={{ backgroundColor: "#f6f7f9", color: "#667085" }}>
            {columns?.map(
              (column): React.ReactElement => (
                <TableCell
                  key={column?.name}
                  sx={{
                    paddingLeft: column?.paddingLeft || "16px",
                    paddingRight: 0,
                    paddingTop: "11px",
                    paddingBottom: "11px",
                    color: "#667085",
                    minWidth: column.width,
                    textAlign: column.align,
                    fontFamily: "inter",
                    fontSize: "15.5px",
                    lineHeight: "16px",
                    border:
                      column?.border || "1.5px solid rgba(220, 223, 228, 1)",
                    ...column?.stylesHead
                  }}
                >
                  {column.name}
                </TableCell>
              )
            )}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(
            (row, index): React.ReactElement => {
              return (
                <TableRow key={index}>
                  {columns.map(
                    (column): React.ReactElement => (
                      <TableCell
                        key={column.name}
                        sx={{
                          paddingLeft: column?.paddingLeft || "15px",
                          paddingRight: 0,
                          paddingTop: "11px",
                          paddingBottom: "11px",
                          textAlign: column?.align || "start",
                          border:
                            column?.border ||
                            "1.5px solid rgba(220, 223, 228, 1)",
                          ...column?.stylesBody
                        }}
                      >
                        {
                          (column.formatter
                            ? column.formatter(row, index)
                            : column.field
                            ? row[column.field]
                            : null) as React.ReactNode
                        }
                      </TableCell>
                    )
                  )}
                </TableRow>
              );
            }
          )}
        </TableBody>
      </Table>
    </Box>
  );
};

export default CashManagementTable;
