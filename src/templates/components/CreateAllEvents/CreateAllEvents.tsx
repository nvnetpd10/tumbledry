import {
  makeStyles,
  TableHead,
  TableBody,
  TableRow,
  TableCell
} from "@material-ui/core";
import React, { CSSProperties } from "react";
import { FormattedMessage } from "react-intl";
import TableCellHeader from "../../../components/TableCellHeader";
import { renderCollection, maybe, truncateString } from "../../../misc";
import { getArrowDirection } from "../../../utils/sort";
import { TemplateListUrlSortField } from "../../urls";
import ResponsiveTable from "@saleor/components/ResponsiveTable";

const useStyles = makeStyles(
  theme => {
    const overflowing: CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis"
    };

    return {
      [theme.breakpoints.up("lg")]: {
        colDate: {
          width: 180,
          cursor: "pointer"
        },
        colEmail: {
          width: 240
        },
        colMailType: {
          width: 180
        },
        colHtmlBody: {
          Width: 180
        },
        colSubject: {
          width: 180
        },
        tableRow: {
          cursor: "pointer"
        }
      },
      colEmail: overflowing,
      colHtmlBody: overflowing,
      colMailType: { overflowing }
    };
  },
  { name: "TemplateList" }
);
const CreateAllEvents = () => {
  const classes = useStyles();
  const numberOfColumns = 5;
  return (
    <ResponsiveTable >
      
            <TableRow>
              <TableCell colSpan={numberOfColumns}>
                <FormattedMessage
                  defaultMessage="No templates found"
                  id="no_template_files"
                />
              </TableCell>
            </TableRow>
          
    </ResponsiveTable>
  );
};

export default CreateAllEvents;
