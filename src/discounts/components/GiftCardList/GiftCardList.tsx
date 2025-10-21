import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TablePagination from "@saleor/components/TablePagination";
import { maybe, renderCollection } from "@saleor/misc";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import StatusLabel from "../../../components/StatusLabel/StatusLabel";
import { translateBoolean } from "../../../intl";
import Date from "@saleor/components/Date";
import { GiftCardListUrlSortField } from "../../urls";
import { getArrowDirection } from "@saleor/utils/sort";
import { DateTime } from "@saleor/components/Date";

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colDate: {
        width: 150
      },
      colBal: {
        width: 175
      },
      colCreated: {
        width: 160
      },
      colEmail: {},
      colStart: {
        width: 180
      },
      colUses: {
        width: 150
      },
      colValue: {
        width: 150
      },
      colCode: {
        width: 175
      },
      colStatus: {
        width: 155,
        textAlign: "left"
      }
    },
    colDate: {
      textAlign: "left"
    },
    colBal: {
      textAlign: "left"
    },
    colCode: {
      textAlign: "left"
    },
    colEmail: {
      paddingLeft: 0
    },
    colStart: {
      textAlign: "right"
    },
    colUses: {
      textAlign: "right"
    },
    colValue: {
      textAlign: "right"
    },
    tableRow: {
      cursor: "pointer"
    },
    textRight: {
      textAlign: "right"
    }
  }),
  { name: "GiftCardList" }
);

interface GiftCardListProps {
  giftCards: any;
  onRowClick: (id: string) => void;
  disabled: boolean;
  onNextPage: () => void;
}

const numberOfColumns = 7;

const GiftCardList: React.FC<GiftCardListProps> = props => {
  const {
    giftCards,
    onRowClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings,
    sort,
    onSort
  } = props;
  const classes = useStyles(props);
  const intl = useIntl();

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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead>
          <TableCellHeader className={classes.colEmail}>
            <FormattedMessage defaultMessage="Customer Email" id="email" />
          </TableCellHeader>
          <TableCellHeader
            className={classes.colCode}
            arrowPosition="right"
            direction={
              // setting direction for sorting
              sort.sort === GiftCardListUrlSortField.giftCode
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(GiftCardListUrlSortField.giftCode)}
          >
            <FormattedMessage defaultMessage="Gift Code" id="gift_code" />
          </TableCellHeader>
          <TableCellHeader
            className={classes.colCreated}
            direction={
              // setting direction for sorting
              sort.sort === GiftCardListUrlSortField.created
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(GiftCardListUrlSortField.created)}
          >
            <FormattedMessage defaultMessage="Created At" id="created_at" />
          </TableCellHeader>
          <TableCellHeader
            className={classes.colBal}
            direction={
              // setting direction for sorting
              sort.sort === GiftCardListUrlSortField.currentBalance
                ? getArrowDirection(sort.asc)
                : undefined
            }
            onClick={() => onSort(GiftCardListUrlSortField.currentBalance)}
          >
            <FormattedMessage
              defaultMessage="Current Balance"
              id="current_balance"
            />
          </TableCellHeader>
          <TableCellHeader className={classes.colDate}>
            <FormattedMessage defaultMessage="Last Used" id="last_used" />
          </TableCellHeader>
          <TableCellHeader className={classes.colDate}>
            <FormattedMessage defaultMessage="Expiry Date" id="expiry_date" />
          </TableCellHeader>
          <TableCellHeader className={classes.colStatus}>
            <FormattedMessage defaultMessage="Active" id="active" />
          </TableCellHeader>
        </TableHead>
        <TableBody>
          {renderCollection(
            giftCards,
            giftCard => {
              return (
                <TableRow
                  hover={!!giftCard}
                  key={giftCard ? giftCard.id : "skeleton"}
                  onClick={giftCard && onRowClick(giftCard?.id)}
                  className={classes.tableRow}
                  data-test="id"
                  data-test-id={maybe(() => giftCard.id)}
                >
                  <TableCell className={classes.colEmail}>
                    {maybe<React.ReactNode>(
                      () => giftCard?.usedBy?.email,
                      <strong>Gift card not used yet</strong>
                    )}
                  </TableCell>
                  <TableCell className={classes.colCode}>
                    {maybe<React.ReactNode>(() => giftCard?.code, <Skeleton />)}
                  </TableCell>
                  <TableCell className={classes.colCreated}>
                    {giftCard?.createdAt ? (
                      <DateTime date={giftCard.createdAt} />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colBal}>
                    {giftCard && giftCard?.currentBalance ? (
                      <Money
                        money={{
                          amount: giftCard?.currentBalance?.amount,
                          currency: "INR"
                        }}
                      />
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {giftCard && giftCard.lastUsedOn ? (
                      <Date date={giftCard.lastUsedOn} />
                    ) : giftCard && giftCard.lastUsedOn === null ? (
                      "-"
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colDate}>
                    {giftCard && giftCard.expiryDate ? (
                      <Date date={giftCard.expiryDate} />
                    ) : giftCard && giftCard.expiryDate === null ? (
                      "-"
                    ) : (
                      <Skeleton />
                    )}
                  </TableCell>
                  <TableCell className={classes.colStatus}>
                    {maybe<React.ReactNode>(
                      () => (
                        <StatusLabel
                          label={translateBoolean(giftCard?.isActive, intl)}
                          status={giftCard?.isActive ? "success" : "error"}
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
                    defaultMessage="No gift cards found"
                    id="no_gift_cards"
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
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
GiftCardList.displayName = "GiftCardList";
export default GiftCardList;
