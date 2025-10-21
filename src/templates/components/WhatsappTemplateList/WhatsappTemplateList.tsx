import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import { CSSProperties } from "@material-ui/styles";
import { DateTime } from "@saleor/components/Date";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TablePagination from "@saleor/components/TablePagination";
import { maybe, renderCollection } from "@saleor/misc";
import { ListProps, SortPage } from "@saleor/types";
import { getArrowDirection } from "@saleor/utils/sort";
import { WhatsappTemplateListUrlSortField } from "@saleor/templates/urls";
import React from "react";
import { FormattedMessage } from "react-intl";
import { ListActions } from "../../../types";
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
  { name: "WhatsappTemplateList" }
);

interface WhatsappTemplateListProps
  extends ListProps,
  ListActions,
  SortPage<WhatsappTemplateListUrlSortField> {
  WhatsappTemplateList: any;
  totalCount: number;
}

const numberOfColumns = 5;

const WhatsappTemplateList: React.FC<WhatsappTemplateListProps> = props => {
  const {
    whatsapptemplateList,
    totalCount,
    sort,
    onSort,
    onRowClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings
  } = props;
  const classes = useStyles(props);

  const truncateString = (str, num) => {
    if (str.length > num) {
      return str.slice(0, num) + "...";
    } else {
      return str;
    }
  };
  return (
    <div className={classes.tableContainer}>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              settings={settings}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              onUpdateListSettings={onUpdateListSettings}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
              totalCount={totalCount}
              countName={totalCount && "Total Templates"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead>
        <TableCellHeader className={classes.colEmail}>
            <FormattedMessage defaultMessage="Name" id="template_name" />
          </TableCellHeader>
          {/* <TableCellHeader className={classes.colEmail}>
            <FormattedMessage defaultMessage="Sender" id="sender_email" />
          </TableCellHeader> */}
          <TableCellHeader className={classes.colMailType}>
            <FormattedMessage defaultMessage="Template Type" id="template_type" />
          </TableCellHeader>
          <TableCellHeader
            direction={
              sort.sort === WhatsappTemplateListUrlSortField.createdDate
                ? getArrowDirection(sort.asc)
                : undefined
            }
            arrowPosition="right"
            onClick={() => onSort(WhatsappTemplateListUrlSortField.createdDate)}
            className={classes.colDate}
          >
            <FormattedMessage defaultMessage="Created At" id="created_at" />
          </TableCellHeader>
          {/* <TableCellHeader className={classes.colSubject}>
            <FormattedMessage
              defaultMessage="Subject"
              description="subject" 
              id="subject"
            />
          </TableCellHeader> */}
          <TableCellHeader className={classes.colHtmlBody}>
            <FormattedMessage defaultMessage="Template Body" id="template_body" />
          </TableCellHeader>
          <TableCellHeader className={classes.colHtmlBody}>
            <FormattedMessage defaultMessage="WhatsappTemplateType" id="WhatsappTemplate_Type" />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            whatsapptemplateList,
            templates => {
              return (
                <TableRow
                  className={classes.tableRow}
                  onClick={templates ? onRowClick(templates.id) : undefined}
                  hover={!!templates}
                  key={templates ? templates.id : "skeleton"}
                  data-test="id"
                  data-test-id={maybe(() => templates.id)}
                >
                  <TableCell className={classes.colEmail}>
                    {templates?.name ? templates.name : <Skeleton />}
                  </TableCell>
                  {/* <TableCell className={classes.colEmail}>
                    {templates?.sender ? templates.sender : <Skeleton />}
                  </TableCell> */}
                  <TableCell className={classes.colMailType}>
                    {templates?.templateType ? (
                      <>{templates?.templateType}</>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {templates?.createdAt ? (
                      <DateTime date={templates.createdAt} />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>

                  {/* <TableCell className={classes.colSubject}>
                    {maybe(() => templates.subject) ? (
                      templates.subject
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell> */}

                  <TableCell className={classes.colHtmlBody}>
                    {maybe(() => templates.templateContent) !== undefined ? (
                      templates.templateContent === null ? null : (
                        truncateString(templates.templateContent, 150)
                      )
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colHtmlBody}>
                    {templates?.id ? (atob(templates.id)): <Skeleton/>}
                  </TableCell>
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage
                    defaultMessage="No templates found"
                    id="no_template_files"
                  />
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              settings={settings}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              onUpdateListSettings={onUpdateListSettings}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
              totalCount={totalCount}
              countName={totalCount && "Total Templates"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
WhatsappTemplateList.displayName = "WhatsappTemplateList";
export default WhatsappTemplateList;
