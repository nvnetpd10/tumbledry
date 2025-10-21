import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Skeleton,
  Typography
} from "@mui/material";
import { makeStyles } from "@material-ui/core";
import {
  SortableContainer,
  SortableElement,
  SortableHandle
} from "react-sortable-hoc";
import { ArrowsDownUp } from "@phosphor-icons/react";
import { ArrowsOutCardinal } from "@phosphor-icons/react/dist/ssr/ArrowsOutCardinal";
import { CaretUpDown } from "@phosphor-icons/react/dist/ssr/CaretUpDown";

const DragHandle = SortableHandle(() => (
  <span style={{ marginRight: "8px" }}>
    <ArrowsOutCardinal size={24} style={{ cursor: "grab" }} />
  </span>
));

const SortableRow = SortableElement(({ row, columns, rowIndex }) => (
  <TableRow
    key={`row-${rowIndex}`}
    sx={{
      backgroundColor:
        rowIndex % 2 === 0 ? "#FEF7ED !important" : "#ffffff !important"
    }}
  >
    <TableCell
      sx={{
        width: "50px",
        padding: "11px",
        textAlign: "center",
        cursor: "grab"
      }}
    >
      {/* <DragHandle /> */}
    </TableCell>
    {columns?.map((column, colIndex) => (
      <TableCell
        key={`cell-${rowIndex}-${colIndex}`}
        sx={{
          paddingLeft: column?.paddingLeft || "16px",
          paddingRight: 0,
          paddingTop: "11px",
          paddingBottom: "11px",
          width: column?.width,
          textAlign: column?.align || "start",
          fontFamily: "Inter",
          fontSize: "15.5px",
          lineHeight: "16px",
          ...column?.stylesBody
        }}
      >
        {column?.formatter
          ? column?.formatter(row, rowIndex)
          : column?.field
          ? row[column?.field]
          : null}
      </TableCell>
    ))}
  </TableRow>
));

const SortableTableBody = SortableContainer(({ rows, columns, classes }) => (
  <TableBody className={classes.disableSelection}>
    {rows?.length > 0 ? (
      <>
        {rows?.map((row, index) => (
          <SortableRow
            key={`sortable-row-${index}`}
            index={index}
            row={row}
            rowIndex={index}
            columns={columns}
          />
        ))}
      </>
    ) : (
      <TableRow>
        <TableCell
          colSpan={columns?.length}
          sx={{ textAlign: "center", padding: "16px" }}
        >
          <Typography>No Results Found</Typography>
        </TableCell>
      </TableRow>
    )}
  </TableBody>
));

const useStyles = makeStyles(
  () => ({
    customScrollbar: {
      overflowX: "auto",
      borderRadius: "1rem",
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
      scrollbarWidth: "thin",
      scrollbarColor: "#888 #f1f1f1"
    },
    disableSelection: {
      userSelect: "none"
    }
  }),
  { name: "DataTable" }
);

const DataTable = ({ rows: initialRows, columns, loading, ...props }) => {
  const [rows, setRows] = useState(initialRows);
  const classes = useStyles();

  useEffect(() => {
    setRows(initialRows);
  }, [initialRows, loading]);

  const onSortEnd = ({ oldIndex, newIndex }) => {
    const updatedRows = [...rows];
    const [movedRow] = updatedRows?.splice(oldIndex, 1);
    updatedRows?.splice(newIndex, 0, movedRow);
    setRows(updatedRows);
  };

  if (loading) {
    return (
      <Box sx={{ ...props.sx }} className={classes.customScrollbar}>
        <Table {...props}>
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell
                  key={`skeleton-header-${index}`}
                  sx={{
                    paddingLeft: column?.paddingLeft || "16px",
                    paddingRight: 0,
                    paddingTop: "11px",
                    paddingBottom: "11px",
                    minWidth: column.width,
                    border:
                      column?.border || "1.5px solid rgba(220, 223, 228, 1)",
                    ...column?.stylesHead
                  }}
                >
                  <Skeleton
                    variant="rectangular"
                    width={column.width || "100%"}
                    height={20}
                    sx={{ borderRadius: 1 }}
                  />
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from(new Array(5)).map((_, rowIndex) => (
              <TableRow key={`skeleton-row-${rowIndex}`}>
                {columns.map((column, colIndex) => (
                  <TableCell
                    key={`skeleton-cell-${rowIndex}-${colIndex}`}
                    sx={{
                      paddingLeft: column?.paddingLeft || "15px",
                      paddingRight: 0,
                      paddingTop: "11px",
                      paddingBottom: "11px",
                      border:
                        column?.border || "1.5px solid rgba(220, 223, 228, 1)",
                      ...column?.stylesBody
                    }}
                  >
                    <Skeleton
                      variant="rectangular"
                      width="100%"
                      height={20}
                      sx={{ borderRadius: 1 }}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    );
  }

  return (
    <Box sx={{ ...props.sx }} className={classes.customScrollbar}>
      <Table {...props}>
        <TableHead>
          <TableRow>
            <TableCell
              sx={{
                width: "50px",
                textAlign: "center",
                fontFamily: "Inter",
                fontSize: "15.5px",
                lineHeight: "16px",
                color: "#667085",
                backgroundColor: "rgb(246, 247, 249)",
                borderTopLeftRadius: "16px"
              }}
            />
            {columns.map((column, index) => (
              <TableCell
                key={`header-${index}`}
                sx={{
                  paddingLeft: column?.paddingLeft || "16px",
                  paddingRight: 0,
                  paddingTop: "11px",
                  paddingBottom: "11px",
                  color: "#667085",
                  fontFamily: "Inter",
                  fontSize: "15.5px",
                  lineHeight: "16px",
                  minWidth: column.width,
                  textAlign: column.align || "left",
                  ...column?.stylesHead
                }}
              >
                <button
                  onClick={() => column?.onClick?.(column)}
                  style={{
                    all: "unset",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center"
                  }}
                >
                  {column.name}
                  {column.key && (
                    <CaretUpDown
                      size={16}
                      weight="fill"
                      style={{ marginLeft: "8px" }}
                    />
                  )}
                </button>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <SortableTableBody
          classes={classes}
          rows={rows}
          columns={columns}
          onSortEnd={onSortEnd}
          useDragHandle
        />
      </Table>
    </Box>
  );
};

export default DataTable;
