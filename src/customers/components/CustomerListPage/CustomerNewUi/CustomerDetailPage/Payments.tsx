
import * as React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Stack,
  Typography,
  IconButton,
  Box,
  Tooltip
} from "@mui/material";
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineItem,
  TimelineSeparator
} from "@mui/lab";
import { useTheme } from "@material-ui/core/styles";
import { Copy } from "@phosphor-icons/react";
import TablePagination from "@saleor/components/TablePagination";
import useNotifier from "@saleor/hooks/useNotifier";
import { commonMessages } from "../../../../../intl";
import {  useIntl } from "react-intl";
import CustomerWallet from "../../../CustomerWallet/CustomerWallet";
import { maybe } from "../../../../../misc";

export interface Payment {
  currency: string;
  amount: number;
  status: "pending" | "completed" | "canceled" | "refunded";
  createdAt: string;
  reason: string;
}

const columns: ColumnDef<Payment>[] = [
  {
    formatter: (row): React.JSX.Element => (
      <Typography sx={{ whiteSpace: "nowrap" }} variant="subtitle2">
        {row?.amount}
      </Typography>
    ),
    name: "Amount"
  },
  {
    formatter: (row): React.JSX.Element => {
      const mapping = {
        pending: { label: "Pending", color: "warning" },
        completed: { label: "Completed", color: "success" },
        canceled: { label: "Canceled", color: "error" },
        refunded: { label: "Refunded", color: "error" }
      } as const;
      const { label, color } = mapping[row.status] || {
        label: "Unknown",
        color: "secondary"
      };

      return <Chip color={color} label={label} size="small" />;
    },
    name: "Status"
  },
  {
    formatter: (row): React.JSX.Element => (
      <Typography sx={{ whiteSpace: "nowrap" }} variant="inherit">
        {row?.createdAt}
      </Typography>
    ),
    name: "Date"
  },
  {
    formatter: (row): React.JSX.Element => (
      <Typography sx={{ whiteSpace: "nowrap" }} variant="inherit">
        {row?.reason}
      </Typography>
    ),
    name: "Reason"
  }
];

export interface PaymentsProps {
  birthDate: string;
  payments: Payment[];
  anniversaryDate: string;
  referHashLink: string;
  ReferralBy: string;
  wallet: any;
  onAddWalletClick: any;
  onDeductWalletClick: any;
  disabled: any;
  onNextPage: any;
  onPreviousPage: any;
  settings: any;
  pageInfo: any;
  onUpdateListSettings: any;
}

export function Payments(props: PaymentsProps): React.JSX.Element {
  const {
    wallet,
    onAddWalletClick,
    onDeductWalletClick,
    disabled,
    onNextPage,
    onPreviousPage,
    settings,
    pageInfo,
    onUpdateListSettings,
    birthDate,

    anniversaryDate,
    referHashLink,
    ReferralBy
  } = props;

  const notify = useNotifier();
  const intl = useIntl();

  const theme = useTheme();
  const copyReferHashLink = () => {
    navigator.clipboard.writeText(referHashLink);
    notify({
      status: "success",
      text: intl.formatMessage(commonMessages.copy)
    });
  };
  return (
    <Card
      sx={{
        borderRadius: 4,
        px: 0.5,
        boxShadow: "0px 5px 22px 0px #0000000A",
        color: "white"
      }}
    >
      <CardContent>
        <Stack spacing={3}>
          <Card sx={{ borderRadius: 2 }} variant="outlined">
            <Stack
              direction="row"
              divider={<Divider flexItem orientation="vertical" />}
              spacing={3}
              sx={{ justifyContent: "space-between", p: 2 }}
            >
              <div>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: 600,
                    lineHeight: "30px",
                    letterSpacing: "0.5px",
                    textAlign: "left",
                    color: "#667085",
                    
                  }}
                  variant="overline"
                >
                  Refer Hash Link
                </Typography>
                <Typography
                  sx={{
                    fontSize: "15px",
                    fontWeight: 500,
                    lineHeight: "21.6px",
                    textAlign: "left"
                  }}
                >
                   {referHashLink.split("?")[1]} &nbsp;{" "}
                   <Tooltip title="Copy">
                   <IconButton onClick={() => copyReferHashLink()}>
                    <Copy size="25px" color="#2A353D"/>
                  </IconButton>
                  </Tooltip>
                </Typography>
              </div>
              <div>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: 600,
                    lineHeight: "30px",
                    letterSpacing: "0.5px",
                    textAlign: "left",
                    color: "#667085"
                  }}
                  variant="overline"
                >
                  Birth Date
                </Typography>
                <Typography variant="h5" textAlign="center">{birthDate}</Typography>
              </div>
              <div>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: 600,
                    lineHeight: "30px",
                    letterSpacing: "0.5px",
                    textAlign: "left",
                    color: "#667085"
                  }}
                  variant="overline"
                >
                  Anniversary Date
                </Typography>
                <Typography variant="h5" textAlign="center">{anniversaryDate}</Typography>
              </div>
              {/* <div>
                <Typography
                  sx={{
                    fontSize: "11px",
                    fontWeight: 600,
                    lineHeight: "30px",
                    letterSpacing: "0.5px",
                    textAlign: "left",
                    color: "#667085"
                  }}
                  variant="overline"
                >
                  Referral By
                </Typography>
                <Typography variant="h5" textAlign="center">{ReferralBy}</Typography>
              </div> */}
            </Stack>
          </Card>
          {/* <Card sx={{ borderRadius: 1 }} variant="outlined">
            <Box sx={{ overflowX: "auto" }}>
              <DataTable<Payment> columns={columns} rows={payments} />
            </Box>
          </Card> */}

          <Card sx={{ borderRadius: 2 }} variant="outlined">
            <CustomerWallet 
              wallet={maybe(() => wallet)}
              onAddWalletClick={onAddWalletClick}
              onDeductWalletClick={onDeductWalletClick}
              {...props}
            />
          </Card>

{/* ***** timeline ****** */}
          {/* <Card sx={{ borderRadius: 2 }} variant="outlined">
            <CardHeader
              title="Communication History"
              titleTypographyProps={{
                sx: {
                  fontWeight: 500,
                  fontSize: "18px",
                  lineHeight: "21.6px",
                  alignItems: "center",
                  fontFamily: "Inter"
                }
              }}
            />
            <Box sx={{ p: 3 }}>
      <Typography variant="h6">Coming Soon...</Typography>
          <Typography variant="subtitle2">We are working hard to bring you something amazing!</Typography>

      </Box>
            <Timeline
              sx={{
                paddingLeft: 4,
                paddingRight: 0,
                marginBottom: 0,
                "& .MuiTimelineItem-root:before": { flex: 0, p: 0 }
              }}
            >
              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot
                    sx={{ backgroundColor: theme?.palette?.primary?.main }}
                  />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <div>
                    <Typography
                      variant="body2"
                      color="#212636"
                      fontFamily="Inter"
                    >
                      WhatsApp confirmation was sent to customers
                    </Typography>
                    <Typography color="#667085" variant="caption">
                      Sep 01, 7:53 AM
                    </Typography>
                  </div>
                </TimelineContent>
              </TimelineItem>

              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot
                    sx={{ backgroundColor: theme?.palette?.primary?.main }}
                  />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <div>
                    <Typography
                      variant="body2"
                      color="#212636"
                      fontFamily="Inter"
                    >
                      Email updates changes
                    </Typography>
                    <Typography color="#667085" variant="caption">
                      Sep 01, 7:53 AM
                    </Typography>
                  </div>
                </TimelineContent>
              </TimelineItem>

              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot
                    sx={{ backgroundColor: theme?.palette?.primary?.main }}
                  />
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                  <div>
                    <Typography
                      variant="body2"
                      color="#212636"
                      fontFamily="Inter"
                    >
                      SMS was sent to customers
                    </Typography>
                    <Typography color="#667085" variant="caption">
                      Sep 01, 7:53 AM
                    </Typography>
                  </div>
                </TimelineContent>
              </TimelineItem>

              <TimelineItem>
                <TimelineSeparator>
                  <TimelineDot
                    sx={{ backgroundColor: theme?.palette?.primary?.main }}
                  />
                </TimelineSeparator>
                <TimelineContent>
                  <div>
                    <Typography
                      variant="body2"
                      color="#212636"
                      fontFamily="Inter"
                    >
                      Email updates changes
                    </Typography>
                    <Typography
                      color="#667085"
                      variant="caption"
                      fontSize="12px"
                      fontWeight="400"
                      fontFamily="Inter"
                    >
                      Sep 01, 7:53 AM
                    </Typography>
                  </div>
                </TimelineContent>
              </TimelineItem>

              <TablePagination
                colSpan="5"
                settings={settings}
                hasNextPage={
                  pageInfo && !disabled ? pageInfo.hasNextPage : false
                }
                onNextPage={onNextPage}
                onUpdateListSettings={onUpdateListSettings}
                hasPreviousPage={
                  pageInfo && !disabled ? pageInfo.hasPreviousPage : false
                }
                onPreviousPage={onPreviousPage}
                totalCount="5"
              />
            </Timeline>
          </Card> */}
        </Stack>
      </CardContent>
    </Card>
  );
}
