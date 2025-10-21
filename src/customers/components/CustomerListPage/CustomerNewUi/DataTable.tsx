import * as React from "react";
// import Checkbox from "@mui/material/Checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Checkbox
} from "@mui/material";
import { useTheme } from "@material-ui/core/styles";
import CheckedSvg from "../../../../_assets/svgIcons/CheckedSvg";
import UncheckedSvg from "../../../../_assets/svgIcons/UncheckedSvg";
export interface ColumnDef<TRowModel> {
  align?: "left" | "right" | "center";
  field?: keyof TRowModel;
  formatter?: (row: TRowModel, index: number) => React.ReactNode;
  hideName?: boolean;
  name: string;
  width?: number | string;
}

type RowId = number | string;

export interface DataTableProps<TRowModel> extends Omit<TableProps, "onClick"> {
  columns: ColumnDef<TRowModel>[];
  hideHead?: boolean;
  hover?: boolean;
  onClick?: (event: React.MouseEvent, row: TRowModel) => void;
  onDeselectAll?: (event: React.ChangeEvent) => void;
  onDeselectOne?: (event: React.ChangeEvent, row: TRowModel) => void;
  onSelectAll?: (event: React.ChangeEvent) => void;
  onSelectOne?: (event: React.ChangeEvent, row: TRowModel) => void;
  rows: TRowModel[];
  selectable?: boolean;
  selected?: Set<RowId>;
  uniqueRowId?: (row: TRowModel) => RowId;
}

export function DataTable<TRowModel extends object & { id?: RowId | null }>({
  columns,
  hideHead,
  hover,
  onClick,
  onDeselectAll,
  onDeselectOne,
  onSelectOne,
  onSelectAll,
  rows,
  selectable,
  selected,
  uniqueRowId,
  ...props
}: DataTableProps<TRowModel>): React.ReactElement {
  const selectedSome =
    selected && selected.size > 0 && selected && selected.size < rows.length;
  const selectedAll = rows.length > 0 && selected?.size === rows.length;
  const theme = useTheme();
  return (
    <Table {...props}>
      <TableHead
        style={hideHead ? { visibility: "collapse", borderWidth: 0 } : {}}
      >
        <TableRow style={{ backgroundColor: "#f6f7f9", color: "#667085" }}>
          {/* {selectable ? (
            <TableCell
              padding="checkbox"
              style={{ width: "30px", minWidth: "30px", maxWidth: "40px" }}
            >
              <Checkbox
                icon={<UncheckedSvg />}
                checkedIcon={<CheckedSvg />}
                checked={selectedAll}
                onChange={(event: React.ChangeEvent) => {
                  if (selectedAll) {
                    onDeselectAll?.(event);
                  } else {
                    onSelectAll?.(event);
                  }
                }}
              />
            </TableCell>
          ) : null} */}
          {columns?.map(
            (column): React.ReactElement => (
              <TableCell
                key={column?.name}
                sx={{
                  paddingLeft: "16px",
                  paddingRight: 0,
                  paddingTop:"11px", 
                  paddingBottom:"11px",
                  color:"#667085",
                  width: column.width,
                  minWidth: column.width,
                  maxWidth: column.width,
                  textAlign: column.align,
                  fontFamily:"inter"
                }}
              >
                {column?.hideName ? null : column.name}
              </TableCell>
            )
          )}
        </TableRow>
      </TableHead>
      <TableBody>
        {rows.map(
          (row, index): React.ReactElement => {
            const rowId = row.id ? row.id : uniqueRowId?.(row);
            const rowSelected = rowId ? selected?.has(rowId) : false;

            return (
              
              <TableRow
                hover={hover}
                key={rowId || index}
                selected={rowSelected}
                onClick={onClick ? event => onClick(event, row) : undefined}
                sx={onClick ? { cursor: "pointer" } : {}}
              >
                {/* {selectable ? (
                  <TableCell padding="checkbox">
                    <Checkbox
                      icon={<UncheckedSvg />}
                      checkedIcon={<CheckedSvg />}
                      sx={{
                        "&.Mui-checked": {
                          color: theme?.palette?.primary?.main
                        }
                      }}
                      checked={rowId ? rowSelected : false}
                      onChange={(event: React.ChangeEvent) => {
                        if (rowSelected) {
                          onDeselectOne?.(event, row);
                        } else {
                          onSelectOne?.(event, row);
                        }
                      }}
                      onClick={(event: React.MouseEvent) => {
                        if (onClick) {
                          event.stopPropagation();
                        }
                      }}
                    />
                  </TableCell>
                ) : null} */}
                {columns.map(
                  (column): React.ReactElement => (
                    <TableCell
                      key={column.name}
                      sx={{ paddingLeft: "15px", paddingRight: 0, paddingTop:"11px", paddingBottom:"11px", textAlign: column.align }}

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
  );
}
