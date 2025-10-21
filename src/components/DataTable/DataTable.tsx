
import { makeStyles } from "@material-ui/core";
import {
  Box,
  Checkbox,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  TableSortLabel,
  Typography
} from "@mui/material";
import { CaretDown, CaretUp, CaretUpDown } from "@phosphor-icons/react";
import React, { useMemo } from "react";
const useStyles = makeStyles(
  theme => ({
    customScrollbar: {
      overflowX: "auto",
      boxShadow: "none",
      border: "1px solid #0000001A",
      borderRadius: "6px",
      "&::-webkit-scrollbar": {
        height: 10
      },
      "&::-webkit-scrollbar-track": {
        backgroundColor: "#D9D9D9",
        borderRadius: 8,
        padding: "8px 0"
      },
      "&::-webkit-scrollbar-thumb": {
        backgroundColor: "#E87928",
        borderRadius: 8,
        paddingTop: "8px"
      },
      scrollbarWidth: "thick",
      scrollbarColor: "#E87928 #D9D9D9"
    }
  }),
  { name: "DataTable" }
);
interface Column {
  name: string;
  key?: string;
  field?: string;
  formatter?: (row: any, index: number) => React.ReactNode;
  align?: "left" | "center" | "right";
  width?: number | string;
  paddingLeft?: string;
  border?: string;
  stylesHead?: object;
  stylesBody?: object;
  sortIconSpacing?: number | string;
}
interface TotalSummary {
  columnTotals?: Array<{
    column: string;
    total: number | string;
    textAlign: string;
  }>;
  fullSummary?: { value: string; textAlign: string };
}
interface DataTableProps {
  rows?: any[];
  columns: Column[];
  loading?: boolean;
  sx?: any;
  totalSummary?: TotalSummary;
  newTable?: boolean;
  sorted?: boolean;
  sortOrder?: any;
  sortOrderBy?: any;
  handleSortChange?: (order: "asc" | "desc", orderBy: string) => void;
  selectedRows?: any[];
  setSelectedRows: (rows: string[]) => void;
  getRows?: boolean;
}
const DataTable: React.FC<DataTableProps> = ({
  rows = [],
  columns,
  loading,
  totalSummary,
  sorted = false,
  sortOrder,
  sortOrderBy,
  handleSortChange,
  setSelectedRows,
  selectedRows,
  getRows = false,
  ...props
}) => {
  const classes = useStyles();
  const [order, setOrder] = React.useState<"asc" | "desc">("asc");
  const [orderBy, setOrderBy] = React.useState<string | null>(null);

  const handleRequestSort = (property: string) => {
    if (handleSortChange) {
      const isAsc = sortOrderBy === property && sortOrder === "asc";
      return handleSortChange(isAsc ? "desc" : "asc", property);
    }
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const toggleRow = (id: string, row) => {
    let newSelected;
    if (getRows) {
      const isSelected = selectedRows?.some(
        item => item.node?.id === row?.node.id
      );
      if (isSelected) {
        newSelected = selectedRows?.filter(
          item => item.node?.id !== row?.node.id
        );
      } else {
        newSelected = [...(selectedRows ?? []), row];
      }
    } else {
      const isSelected = selectedRows?.includes(id);
      if (isSelected) {
        newSelected = selectedRows?.filter(rid => rid !== id);
      } else {
        newSelected = [...(selectedRows ?? []), id];
      }
    }
    setSelectedRows(newSelected);
  };

  const toggleAll = (checked: boolean, rows: any[]) => {
    if (getRows) {
      if (checked) {
        setSelectedRows(rows);
      } else {
        setSelectedRows([]);
      }
    } else {
      if (checked) {
        const ids = rows.map(item => item.node?.id || item.id);
        setSelectedRows(ids);
      } else {
        setSelectedRows([]);
      }
    }
  };

  const sortedRows = useMemo(() => {
    if (!sorted || !orderBy || sortOrder || sortOrderBy) {
      return rows;
    }

    const getValueByPath = (obj, path) =>
      path.split(".").reduce((acc, key) => acc?.[key], obj);

    return [...rows].sort((a, b) => {
      const aValue = getValueByPath(a, orderBy);
      const bValue = getValueByPath(b, orderBy);
      if (aValue < bValue) {
        return order === "asc" ? -1 : 1;
      }
      if (aValue > bValue) {
        return order === "asc" ? 1 : -1;
      }
      return 0;
    });
  }, [rows, order, orderBy, sorted]);

  const CustomSortIcon = ({ order, orderBy, columnId }) => {
    const isActive = handleSortChange
      ? sortOrderBy === columnId
      : orderBy === columnId;
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginLeft: "1rem",
          lineHeight: 0
        }}
      >
        <CaretUp
          size={15}
          weight="fill"
          color={
            isActive &&
            (handleSortChange ? sortOrder === "desc" : order === "desc")
              ? "#000000"
              : "#B0B0B0"
          }
          style={{ display: "block", marginBottom: "-4px" }}
        />
        <CaretDown
          size={15}
          weight="fill"
          color={
            isActive &&
            (handleSortChange ? sortOrder === "asc" : order === "asc")
              ? "#000000"
              : "#B0B0B0"
          }
          style={{ display: "block", marginTop: "-4px" }}
        />
      </div>
    );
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
    <TableContainer
      sx={{
        boxShadow: "none",
        border: "1px solid #0000001A",
        borderRadius: "6px",
        overflowX: "auto",
        "&::-webkit-scrollbar": {
          height: 4
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "#D9D9D9",
          borderRadius: 8,
          padding: "8px 0"
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#E87928",
          borderRadius: 8,
          paddingTop: "8px"
        },
        ...props.sx
      }}
    >
      <Table {...props} sx={{ marginBottom: "5px" }}>
        <TableHead>
          <TableRow>
            {selectedRows && (
              <TableCell
                padding="checkbox"
                sx={{
                  width: "50px",
                  textAlign: "center",
                  backgroundColor: "#eeeeee"
                }}
              >
                <Checkbox
                  checked={selectedRows.length === rows.length}
                  onChange={e => toggleAll(e.target.checked, rows)}
                  sx={{
                    "&.Mui-checked": { color: "#e77a50" },
                    padding: "1rem 1rem"
                  }}
                />
              </TableCell>
            )}
            {columns.map((column, index) => (
              <TableCell
                key={`${column?.name}-${index}`}
                sortDirection={sorted && orderBy === column.key ? order : false}
                sx={{
                  paddingLeft: column?.paddingLeft || "16px",
                  paddingRight: 0,
                  paddingTop: "11px",
                  paddingBottom: "11px",
                  color: "#454545",
                  minWidth: column.width,
                  textAlign: column.align,
                  fontFamily: "inter",
                  fontSize: "15.5px",
                  lineHeight: "16px",
                  border: column?.border,
                  ...column?.stylesHead
                }}
              >
                {sorted && column.key ? (
                  <TableSortLabel
                    active={orderBy === column.key}
                    direction={orderBy === column.key ? order : "asc"}
                    onClick={() =>
                      column.key ? handleRequestSort(column.key) : null
                    }
                    IconComponent={() => {
                      return (
                        <CustomSortIcon
                          orderBy={orderBy}
                          columnId={column.key}
                          order={order}
                        />
                      );
                    }}
                    hideSortIcon={false}
                    sx={{
                      color: column.stylesHead.color, // default color
                      "&.Mui-active": {
                        color: column.stylesHead.color // ensure active state doesn't override color
                      },
                      "& .MuiTableSortLabel-icon": {
                        opacity: 1,
                        color: "#454545" // optional: custom icon color
                      },
                      "& svg": {
                        marginLeft: column.sortIconSpacing ?? "8px" // target the actual <svg>
                      }
                    }}
                  >
                    {column.name}
                  </TableSortLabel>
                ) : (
                  column.name
                )}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {(sorted ? sortedRows : rows).length > 0 ? (
            <>
              {(sorted ? sortedRows : rows).map((row, index) => {
                const rowId = row.node?.id || row.id;

                const isSelected = getRows
                  ? selectedRows?.some(item => item.node?.id === rowId)
                  : selectedRows?.includes(rowId);

                return (
                  <TableRow
                    key={`row-${index}`}
                    sx={{
                      backgroundColor: isSelected
                        ? "#fee8c3ff !important" // Highlight color for selected row
                        : props.newTable
                        ? index % 2 === 0
                          ? "#FEF7ED !important"
                          : "#FFFFFF !important"
                        : undefined
                    }}
                  >
                    {selectedRows && (
                      <TableCell
                        padding="checkbox"
                        sx={{
                          width: "50px",
                          textAlign: "center",
                          border: "1px solid #e0e0e0"
                        }}
                      >
                        <Checkbox
                          checked={isSelected}
                          onChange={() =>
                            toggleRow(row.node?.id || row.id, row)
                          }
                          sx={{
                            "&.Mui-checked": { color: "#e77a50" },
                            padding: "1rem 1rem"
                          }}
                        />
                      </TableCell>
                    )}
                    {columns.map(column => (
                      <TableCell
                        key={`cell-${index}-${column.name}`}
                        sx={{
                          paddingLeft: column?.paddingLeft || "15px",
                          paddingRight: 0,
                          paddingTop: "11px",
                          paddingBottom: "11px",
                          textAlign: column?.align || "start",
                          border: column?.border,
                          backgroundColor: isSelected
                            ? "#fee8c3ff !important"
                            : props.newTable
                            ? index % 2 === 0
                              ? "#FEF7ED !important"
                              : "#FFFFFF !important"
                            : undefined,
                          ...column?.stylesBody
                        }}
                      >
                        {column.formatter
                          ? column.formatter(row, index)
                          : column.field
                          ? row[column.field]
                          : null}
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
              {totalSummary?.columnTotals && (
                <TableRow>
                  {columns.map((column, index) => {
                    const totalEntry = totalSummary.columnTotals?.find(
                      t => t.column === column.name
                    );
                    return (
                      <TableCell
                        key={`total-${index}`}
                        sx={{
                          paddingLeft: column?.paddingLeft || "15px",
                          paddingRight: 0,
                          textAlign:
                            totalEntry?.textAlign || column?.align || "start",
                          fontSize: "15.5px",
                          fontWeight: "bold",
                          backgroundColor: "rgba(220, 223, 228, 0.2)",
                          lineHeight: 3,
                          border:
                            column?.border ||
                            "1.5px solid rgba(220, 223, 228, 1)",
                          ...column?.stylesBody
                        }}
                      >
                        {totalEntry ? totalEntry.total : ""}
                      </TableCell>
                    );
                  })}
                </TableRow>
              )}
              {totalSummary?.fullSummary && (
                <TableRow>
                  <TableCell
                    colSpan={columns.length}
                    sx={{
                      padding: "12px",
                      textAlign: totalSummary.fullSummary.textAlign || "center",
                      fontWeight: "bold",
                      backgroundColor: "rgba(220, 223, 228, 0.2)",
                      border: "1.5px solid rgba(220, 223, 228, 1)"
                    }}
                  >
                    {totalSummary.fullSummary.value}
                  </TableCell>
                </TableRow>
              )}
            </>
          ) : (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                sx={{ textAlign: "center", padding: "16px" }}
              >
                <Typography>No Results Found</Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
export default DataTable;
