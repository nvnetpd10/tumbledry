import { Avatar } from "@material-ui/core";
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
// import { TemplateListUrlSortField } from "@saleor/banners/urls";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import StatusLabel from "../../../../components/StatusLabel/StatusLabel";
import { translateBoolean } from "../../../../intl";
import { ListActions } from "../../../../types";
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
      colMailType: { overflowing },
      link: {
        cursor: "pointer"
      },
    };
  },
  { name: "BannerList" }
);

interface BannerListProps
  extends ListProps,
  ListActions,
  SortPage {
  bannerList: any;
  totalCount: number;
}

const numberOfColumns = 5;

const BannerList: React.FC<BannerListProps> = props => {
  const {
    bannerList,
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
  const intl = useIntl();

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
          <TableCellHeader className={classes.colMailType}>
            <FormattedMessage defaultMessage="Name" id="name" />
          </TableCellHeader>
          <TableCellHeader className={classes.colEmail}>
            <FormattedMessage defaultMessage="Link" id="link" />
          </TableCellHeader>
          <TableCellHeader
            // direction={
            //   sort.sort === TemplateListUrlSortField.createdDate
            //     ? getArrowDirection(sort.asc)
            //     : undefined
            // }
            // arrowPosition="right"
            // onClick={() => onSort(TemplateListUrlSortField.createdDate)}
            className={classes.colDate}
          >
            <FormattedMessage defaultMessage="Position" id="position" />
          </TableCellHeader>
          <TableCellHeader className={classes.colSubject}>
            <FormattedMessage
              defaultMessage="Image"
              description="Image"
              id="image"
            />
          </TableCellHeader>
          <TableCellHeader className={classes.colHtmlBody}>
            <FormattedMessage defaultMessage="Image mobile" id="Image_mobile" />
          </TableCellHeader>
          <TableCellHeader className={classes.colHtmlBody}>
            <FormattedMessage defaultMessage="Enabled" id="enabled" />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            bannerList,
            banners => {
              return (
                <TableRow
                  className={classes.link}
                  onClick={banners ? onRowClick(banners?.id) : undefined}
                  // onClick={banners ? handleEdit(banners) : undefined}
                  hover={!!banners}
                  key={banners ? banners.id : "skeleton"}
                  data-test="id"
                  data-test-id={maybe(() => banners.id)}
                >
                  <TableCell className={classes.colMailType}>
                    {banners?.name ? banners.name : <Skeleton />}
                  </TableCell>
                  <TableCell className={classes.colEmail}>
                    {banners?.link ? (
                      <>{banners?.link}</>
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {banners?.position ? (
                      banners.position
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>

                  <TableCell>
                    <div>
                      <Avatar src={banners?.imageUrl} variant="rounded" />
                    </div>
                  </TableCell>

                  <TableCell>
                    <div>
                      <Avatar src={banners?.imageMobileUrl} variant="rounded" />
                    </div>
                  </TableCell>
                  <TableCell className={classes.colEnable}>
                    {maybe<React.ReactNode>(
                      () => (
                        <StatusLabel
                          label={translateBoolean(banners?.isEnabled, intl)}
                          status={banners?.isEnabled ? "success" : "error"}
                        />
                      ),
                      <Skeleton />
                    )}
                  </TableCell>
                </TableRow>
              );
            },
            () => (
              <TableRow>
                <TableCell colSpan={numberOfColumns}>
                  <FormattedMessage
                    defaultMessage="No banners found"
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
              countName={totalCount && "Total Banners"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
BannerList.displayName = "BannerList";
export default BannerList;
