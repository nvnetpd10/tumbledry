import { useTheme } from "@material-ui/core/styles";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableFooter,
  Chip,
  Button,
  Card,
  Box,
  Typography
} from "@mui/material";
import { Plus, Minus } from "@phosphor-icons/react";
import CardTitle from "@saleor/components/CardTitle";
import { DateTime } from "@saleor/components/Date";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import StatusLabel from "@saleor/components/StatusLabel";
// import TablePagination from "@saleor/components/TablePagination";
import TablePagination from "../../../components/TablePagination/TablePagination";
import { CustomerWallet_wallet } from "@saleor/customers/types/CustomerWallet";
import { ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage } from "react-intl";
import { maybe, renderCollection } from "../../../misc";
import { ListSettings } from "../../../types";

const statusObject = {
  ADD: {
    label: "Credited",
    status: "success"
  },
  SUB: {
    label: "Debited",
    status: "error"
  }
};

interface CustomerDetailsProps extends ListProps {
  wallet: CustomerWallet_wallet;
  onAddWalletClick: () => void;
  onDeductWalletClick: () => void;
  onUpdateListSettings?(key: keyof ListSettings, value: any): void;
  // onRowClick: (id: string) => void;
}

const CustomerDetails: React.FC<CustomerDetailsProps> = props => {
  const {
    wallet,
    onAddWalletClick,
    onDeductWalletClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings
  } = props;
  // const classes = useStyles(props);

  // const intl = useIntl();

  const numberOfColumns = 4;
  const theme = useTheme();
  const walletLogs = wallet ? wallet?.logs?.edges : undefined;
  const walletAmount = wallet ? wallet?.amount : undefined;
  const totalCount = wallet ? wallet?.logs?.edges?.length : undefined;
  // console.log(wallet, "Wallet");

  return (
    <Card>
      <CardTitle
        title={
          <>
            <span style={{ fontSize: "18px" }}>
              {" "}
              Current Cashback &ensp; : &ensp;
            </span>
            <span
              style={{ color: theme?.palette?.primary?.main, fontSize: "18px" }}
            >
              <Money money={{ amount: walletAmount || 0, currency: "INR" }} />
            </span>
          </>
        }
        toolbar={
          <>
            <Button
              color="primary"
              onClick={onAddWalletClick}
              startIcon={<Plus color="#434A60" size="15px" fontWeight="bold" />}
              sx={{
                fontFamily: "Inter",
                fontWeight: 500,
                lineHeight: "22px",
                letterSpacing: "0.2px",
                textAlign: "left",
                color: "#434A60",
                textTransform: "capitalize"
              }}
            >
              <FormattedMessage defaultMessage="Add" description="button" />
            </Button>

            <Button
              color="primary"
              onClick={onDeductWalletClick}
              startIcon={
                <Minus color="#434A60" size="15px" fontWeight="bold" />
              }
              sx={{
                fontFamily: "Inter",
                fontWeight: 500,
                lineHeight: "22px",
                letterSpacing: "0.2px",
                textAlign: "left",
                color: "#434A60",
                textTransform: "capitalize"
              }}
            >
              <FormattedMessage defaultMessage="Deduct" description="button" />
            </Button>
          </>
        }
      />
      <Table>
        <TableHead sx={{ paddingLeft: "10px" }}>
          <TableRow sx={{ backgroundColor: "#f6f7f9" }}>
            <TableCell
              sx={{
                color: "#667085",
                fontFamily: "Inter",
                fontWeight: 500,
                width: "150px"
              }}
            >
              <FormattedMessage
                defaultMessage="Amount"
                description="total amount"
              />
            </TableCell>
            <TableCell
              sx={{
                color: "#667085",
                fontFamily: "Inter",
                fontWeight: 500,
                width: "150px"
              }}
            >
              <FormattedMessage
                defaultMessage="Status"
                description="order status"
              />
            </TableCell>
            <TableCell
              sx={{
                color: "#667085",
                fontFamily: "Inter",
                fontWeight: 500,
                width: "150px"
              }}
            >
              <FormattedMessage
                defaultMessage="Date"
                description="order placement date"
              />
            </TableCell>
            <TableCell
              sx={{ color: "#667085", fontFamily: "Inter", fontWeight: 500 }}
            >
              <FormattedMessage defaultMessage="Reason" description="reason" />
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody sx={{ paddingLeft: "10px" }}>
          {renderCollection(
            walletLogs,
            walletLog => (
              <TableRow
                hover={!!walletLog?.node}
                sx={!!walletLog?.node ? { cursor: "pointer" } : undefined}
                // onClick={order ? () => onRowClick(order.id) : undefined}
                key={walletLog?.node ? walletLog?.node?.id : "skeleton"}
              >
                <TableCell
                  sx={{
                    fontFamily: "Inter",
                    fontSize: "14px",
                    fontWeight: "600",
                    width: "150px"
                  }}
                >
                  {walletLog?.node?.amount === 0 || walletLog?.node?.amount ? (
                    <>
                      {walletLog?.node?.type === "SUB" ? <> - </> : <> + </>}
                      {walletLog.node?.amount}.00
                      {/* currency: "INR"
                        }}
                      /> */}
                    </>
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>
                <TableCell>
                  {maybe(() => walletLog?.node?.type) !== undefined ? (
                    walletLog.node.type === null ? null : (
                      <Chip
                        label={statusObject[walletLog?.node?.type].label}
                        style={{
                          padding: "3px 4px",
                          borderRadius: "8px",
                          fontFamily: "Inter",
                          fontSize: "13px",
                          fontWeight: "500",
                          lineHeight: "18px",
                          letterSpacing: "0.16px",
                          textAlign: "left",
                          backgroundColor:
                            statusObject[walletLog?.node?.type].status ===
                            "success"
                              ? "#F0FDFA"
                              : "#FEE4E2",
                          color:
                            statusObject[walletLog?.node?.type].status ===
                            "success"
                              ? "#134E48"
                              : "#80231C"
                        }}
                        size="small"
                      />
                    )
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>
                <TableCell
                  sx={{
                    fontFamily: "Inter",
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: "21.98px",
                    textAlign: "left",
                    color: "#667085"
                  }}
                >
                  {maybe(() => walletLog?.node?.created) ? (
                    <DateTime date={walletLog?.node?.created} />
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>
                <TableCell
                  sx={{
                    fontFamily: "Inter",
                    fontSize: "14px",
                    fontWeight: 400,
                    lineHeight: "21.98px",
                    textAlign: "left",
                    color: "#667085"
                  }}
                >
                  {maybe(() => walletLog?.node?.reason) ? (
                    walletLog?.node?.reason
                  ) : (
                    <Skeleton />
                  )}
                </TableCell>
              </TableRow>
            ),
            () => (
              <TableRow>
                <TableCell
                  colSpan={6}
                  color="text.secondary"
                  sx={{ textAlign: "center", fontFamily: "Inter" }}
                >
                  <Typography color="text.secondary" variant="body1">
                    No Wallet Logs found
                  </Typography>
                </TableCell>
              </TableRow>
            )
          )}
        </TableBody>
      </Table>
      <TablePagination
        colSpan={numberOfColumns}
        settings={settings}
        hasNextPage={pageInfo && !disabled ? pageInfo?.hasNextPage : false}
        onNextPage={onNextPage}
        onUpdateListSettings={onUpdateListSettings}
        hasPreviousPage={
          pageInfo && !disabled ? pageInfo?.hasPreviousPage : false
        }
        onPreviousPage={onPreviousPage}
        totalCount={totalCount}
        countName={totalCount && "Total logs"}
      />
    </Card>
  );
};

CustomerDetails.displayName = "CustomerDetails";
export default CustomerDetails;
