import React, { useState } from "react";
import { IconButtonProps } from "@mui/material/IconButton";
import { Toolbar, TableCell } from "@mui/material";
import RowNumberSelect from "@saleor/components/RowNumberSelect";
import { maybe } from "@saleor/misc";

import { ListSettings } from "../../types";
import TablePaginationActions from "./TablePaginationActions";

interface TablePaginationProps {
  backIconButtonProps?: Partial<IconButtonProps>;
  colSpan: number;
  component?: string | typeof TableCell;
  settings?: ListSettings;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  reversePaginator: boolean;
  totalCount?: number;
  nextIconButtonProps?: Partial<IconButtonProps>;
  onNextPage(event);
  onPreviousPage(event);
  onUpdateListSettings?(key: keyof ListSettings, value: any): void;
  countName?: string;
}

const TablePagination: React.FC<TablePaginationProps> = (props) => {
  const {
    backIconButtonProps,
    colSpan: colSpanProp,
    component: Component,
    settings,
    hasNextPage,
    hasPreviousPage,
    nextIconButtonProps,
    onNextPage,
    reversePaginator,
    totalCount,
    countName,
    onPreviousPage,
    onUpdateListSettings,
    ...other
  } = props;

  const [currentPage, setCurrentPage] = useState(1);
  const rowNumber = settings?.rowNumber || 10; 

  const handleNextPage = (event) => {
    if (hasNextPage) {
      setCurrentPage(prev => prev + 1);
      onNextPage(event);
    }
  };

  const handlePreviousPage = (event) => {
    if (hasPreviousPage) {
      setCurrentPage(prev => prev - 1);
      onPreviousPage(event);
    }
  };

  const startItem = (currentPage - 1) * rowNumber + 1;
  const endItem = Math.min(currentPage * rowNumber, totalCount || 0);

  let colSpan;

  if (Component === TableCell || Component === "td") {
    colSpan = colSpanProp || 1000;
  }

  return (
    <Toolbar
      sx={{
        display: "flex",
        justifyContent: "space-between",
        height: 56,
        minHeight: 56,
        "&:last-child": {
          padding: 0,
          display: "flex",
          justifyContent: "end",
        },
      }}
      {...other}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {maybe(() => settings?.rowNumber) && (
          <RowNumberSelect
            choices={[5, 10, 20, 30, 50, 100]}
            settings={settings}
            onChange={onUpdateListSettings}
          />
        )}
      </div>
      <div
        style={{
          margin: "0px 15px 0px 20px",
          color: "#212636",
          fontFamily: "Inter",
          fontSize: "13.33px",
          fontWeight: 400,
          lineHeight: "22.13px",
          textAlign: "left",
        }}
      >
        {startItem}-{endItem} of {totalCount}
      </div>
      <TablePaginationActions
        backIconButtonProps={backIconButtonProps}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        nextIconButtonProps={nextIconButtonProps}
        onNextPage={handleNextPage}
        onPreviousPage={handlePreviousPage}
        reverseIcon={reversePaginator}
      />
    </Toolbar>
  );
};

TablePagination.defaultProps = {
  component: TableCell,
};

TablePagination.displayName = "TablePagination";
export default TablePagination;