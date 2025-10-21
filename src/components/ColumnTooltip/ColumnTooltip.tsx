import { makeStyles } from "@material-ui/core/styles";
import { fade } from "@material-ui/core/styles/colorManipulator";
import Typography from "@material-ui/core/Typography";
import CloseIcon from "@material-ui/icons/Close";
import classNames from "classnames";
import React from "react";
import { maybe } from "@saleor/misc";
import Tooltip from "@material-ui/core/Tooltip";
import Skeleton from "@saleor/components/Skeleton";

export interface ColumnTooltipProps {
  className?: string;
  title: string;
  toolTopvalue: string;
}

const useStyles = makeStyles(
  theme => ({
    root: {
      fontSize: 13
    }
  }),
  { name: "ColumnTooltip" }
);
const ColumnTooltip: React.FC<ColumnTooltipProps> = props => {
  const { className, title, toolTopvalue } = props;

  const classes = useStyles(props);

  return (
    <Tooltip
      title={title ? (
        <span className={classNames(classes.root, className)}>
          {title}
        </span>
      ) : "empty"}
    >
      <span>
        {maybe(() => toolTopvalue) ? toolTopvalue
          : (
            <Skeleton />
          )}
      </span>
    </Tooltip>
  );
};
ColumnTooltip.displayName = "ColumnTooltip";
export default ColumnTooltip;
