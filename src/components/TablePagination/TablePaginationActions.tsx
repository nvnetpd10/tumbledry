import { IconButton } from "@mui/material";
import { useTheme as useMuiTheme } from "@material-ui/core/styles";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import useTheme from "@saleor/hooks/useTheme";
import classNames from "classnames";
import React from "react";

export interface TablePaginationActionsProps {
  backIconButtonProps?: any;
  className?: string;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  reverseIcon?: boolean;
  nextIconButtonProps?: any;
  onNextPage(event);
  onPreviousPage(event);
}

export const TablePaginationActions: React.FC<TablePaginationActionsProps> = (props) => {
  const {
    backIconButtonProps,
    className,
    hasNextPage,
    hasPreviousPage,
    nextIconButtonProps,
    onNextPage,
    onPreviousPage,
    reverseIcon,
    ...other
  } = props;

  const { isDark } = useTheme();
  const { direction } = useMuiTheme();

  // Styles for IconButton
  const iconButtonSx = {
    padding: 1,
    "& > span:first-of-type": {
      backgroundColor: isDark ? "rgba(0,0,0,0.2)" : "rgba(255,255,255,0.2)",
      borderRadius: "100%",
      transition: "200ms",
    },
    "& svg": {
      borderRadius: "50%",
      color: "#667085",
      height: "15.42px",
      position: "relative",
    },
    "&:focus, &:hover": {
      "& > span:first-of-type": {
        backgroundColor: "rgba(33,38,54,0.2)",
      },
      backgroundColor: "transparent",
      cursor: "pointer",
    },
  };

  // Styles for root div
  const rootStyle = {
    color: "#667085",
    flexShrink: 0,
    marginLeft: "20px",
    marginRight: "10px",
    display: "flex", // Ensure buttons are in a row
  };

  if (reverseIcon) {
    return (
      <div style={rootStyle} className={classNames(className)} {...other}>
        <IconButton
          sx={iconButtonSx}
          onClick={onNextPage}
          disabled={!hasNextPage}
          data-test="button-pagination-next"
          {...nextIconButtonProps}
        >
          {direction === "rtl" ? <CaretRight size="17px" fontWeight="bold" /> : <CaretLeft size="17px" fontWeight="bold" />}
        </IconButton>
        <IconButton
          sx={iconButtonSx}
          onClick={onPreviousPage}
          disabled={!hasPreviousPage}
          data-test="button-pagination-back"
          {...backIconButtonProps}
        >
          {direction === "rtl" ? <CaretLeft size="17px" fontWeight="bold" /> : <CaretRight size="17px" fontWeight="bold" />}
        </IconButton>
      </div>
    );
  }

  return (
    <div style={rootStyle} className={classNames(className)} {...other}>
      <IconButton
        sx={iconButtonSx}
        onClick={onPreviousPage}
        disabled={!hasPreviousPage}
        data-test="button-pagination-back"
        {...backIconButtonProps}
      >
        {direction === "rtl" ? <CaretRight size="17px" fontWeight="bold" /> : <CaretLeft size="17px" fontWeight="bold" />}
      </IconButton>
      <IconButton
        sx={iconButtonSx}
        onClick={onNextPage}
        disabled={!hasNextPage}
        data-test="button-pagination-next"
        {...nextIconButtonProps}
      >
        {direction === "rtl" ? <CaretLeft size="17px" fontWeight="bold" /> : <CaretRight size="17px" fontWeight="bold" />}
      </IconButton>
    </div>
  );
};

TablePaginationActions.displayName = "TablePaginationActions";
export default TablePaginationActions;
