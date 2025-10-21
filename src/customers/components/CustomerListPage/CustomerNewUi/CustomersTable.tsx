import * as React from "react";
import {
  Avatar,
  Box,
  Chip,
  Link,
  Skeleton,
  Stack,
  Typography
} from "@mui/material";
import { DataTable } from "./DataTable";

import { useCustomersSelection } from "./CustomersSelectionContext";

export interface Customer {
  customers?: [] | any;
  id: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  email: string;
  phone?: string;
  orders?: object | any;
  firstPlacedOrder?: object | any;
  created?: string;
  cbExpiry?: string;
  walletBalance?: string;
  recentOrders?: string;
  onRowClick?: any;
}

const getInitials = (firstName: string, lastName: string) => {
  const firstInitial = firstName?.charAt(0)?.toUpperCase();
  const lastInitial = lastName?.charAt(0)?.toUpperCase();
  return `${firstInitial}${lastInitial}`;
};

export interface CustomersTableProps {
  rows: Customer[];
}

// export function CustomersTable(): React.JSX.Element {
export const CustomersTable = ({ customers, onRowClick }: Customer) => {
  const {
    deselectAll,
    deselectOne,
    selectAll,
    selectOne,
    selected
  } = useCustomersSelection();
  // console.log({customers:customers})

  const columns = [
    {
      formatter: (row: Customer): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          {/* <Avatar src={row.avatar} />{' '} */}
          <Avatar
            sx={{
              backgroundColor: "#DCDFE4",
              width: "32.44px",
              height: "32.44px",
              gap: "0px",
              borderRadius: "111.11px "
            }}
          >
            {row.firstName ? (
              <Typography
                variant="body1"
                sx={{
                  color: "#212636",
                  fontFamily: "Inter",
                  fontSize: "13.56px",
                  fontWeight: 600,
                  lineHeight: "22.22px",
                  textAlign: "center"
                }}
              >
                {getInitials(row.firstName, row.lastName)}
              </Typography>
            ) : (
              <Typography
                variant="body1"
                sx={{
                  color: "#212636",
                  fontFamily: "Inter",
                  fontSize: "13.56px",
                  fontWeight: 600,
                  lineHeight: "22.22px",
                  textAlign: "center",
                  textTransform: "capitalize"
                }}
              >
                {row.email.split("@")[0][0]}
              </Typography>
            )}
          </Avatar>
          <Typography variant="body1">
            {row?.firstName ? (
              <Link
                onClick={row ? onRowClick(row?.id) : undefined}
                color="#212636"
                underline="hover"
                sx={{
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  fontFamily: "inter"
                }}
                // variant="body1"
              >
                {row?.firstName}&nbsp;
                {row?.lastName}
              </Link>
            ) : (
              <Link
                onClick={row ? onRowClick(row?.id) : undefined}
                color="#212636"
                underline="hover"
                sx={{
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  fontFamily: "inter"
                }}
                // variant="body1"
              >
                {row?.email.split("@")[0]}
              </Link>
            )}
          </Typography>
        </Stack>
      ),
      name: "Name",
      width: "auto"
    },
    {
      formatter: (row: Customer): React.JSX.Element => (
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Typography
            color="text.secondary"
            variant="body2"
            sx={{
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              width: "180px"
            }}
          >
            <Link
              onClick={row ? onRowClick(row.id) : undefined}
              underline="always"
              color="text.secondary"
              sx={{
                fontFamily: "Inter",
                fontSize: "15.56px",
                fontWeight: 400,
                lineHeight: "24.42px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              {row?.email}
            </Link>
          </Typography>
        </Stack>
      ),
      name: "Email",
      width: "200px"
    },
    {
      formatter: (row: Customer): React.JSX.Element => (
        <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
          <Typography variant="body2" marginLeft="5px">
            {row?.orders?.totalCount}
          </Typography>
        </Stack>
      ),
      name: "No. of Orders",
      width: "auto"
    },
    // {
    //   formatter: (row: Customer): React.JSX.Element => (
    //     <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
    //       {row?.cbExpiry?(
    //         <Typography  variant="body2">
    //         {row?.cbExpiry}
    //     </Typography>
    //       ):("N/A")}

    //     </Stack>
    //   ),
    //   name: 'CB Expiry',
    //   width: 'auto',
    // },
    {
      formatter: (row: Customer): React.JSX.Element => {
        if (row?.orders?.edges[0]?.node?.created) {
          const date = new Date(row?.orders?.edges[0]?.node?.created);
          // console.log({date:date})
          const formattedDate = `${date.toLocaleString("default", {
            month: "short"
          })} ${date.getDate()}, ${date.getFullYear()} `;
          return (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2">{formattedDate}</Typography>
            </Stack>
          );
        } else {
          return (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2"></Typography>
            </Stack>
          );
        }
      },
      name: "First Order",
      width: "auto"
    },
    {
      formatter: (row: Customer): React.JSX.Element => {
        if (row?.firstPlacedOrder?.edges[0]?.node?.created) {
          const date = new Date(row?.firstPlacedOrder?.edges[0]?.node?.created);
          // console.log({date:date})
          const formattedDate = `${date.toLocaleString("default", {
            month: "short"
          })} ${date.getDate()}, ${date.getFullYear()}`;
          return (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2">{formattedDate}</Typography>
            </Stack>
          );
        } else {
          return (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
              <Typography variant="body2"></Typography>
            </Stack>
          );
        }
      },
      name: "Recent Order",
      width: "auto"
    },
    {
      formatter: (row: Customer): React.JSX.Element => {
        let walletBalance;
        if (row.walletBalance !== "0.00") {
          walletBalance = parseInt(row?.walletBalance, 10);
        }
        if (row.walletBalance === null) {
          walletBalance = "0.00";
        }
        return walletBalance ? (
          <Chip
            label={walletBalance}
            size="small"
            variant="outlined"
            sx={{
              color: walletBalance === "0.00" ? "#FF0000" : "#03C73A",
              width: "auto",
              height: 21.67,
              padding: "3.33px 1.44px",
              borderRadius: "7.89px",
              font: "inter",
              fontSize: "14.44px",
              alignItems: "center"
            }}
          />
        ) : (
          <Chip
            label={"0.00"}
            size="small"
            variant="outlined"
            sx={{
              color: "#FF0000",
              width: "auto",
              height: 21.67,
              padding: "3.33px 1.44px",
              borderRadius: "7.89px",
              font: "inter",
              fontSize: "14.44px",
              alignItems: "center"
            }}
          />
        );
      },
      name: "Wallet Balance",
      width: "auto",
      align: "center"
    }
    // {
    //   formatter: (): React.JSX.Element => (
    //    <div>
    //      <IconButton
    //       // component={RouterLink}
    //       // href={paths.dashboard.customers.details('1')}
    //       href={'/'}
    //      >
    //       <PencilSimpleIcon />
    //     </IconButton>

    //     <IconButton
    //       // component={RouterLink}
    //       // href={paths.dashboard.customers.details('1')}
    //       href={'/'}
    //      >
    //       <DotsThreeVertical/>
    //     </IconButton>
    //    </div>

    //   ),
    //   name: 'Actions',
    //   width: '100px',
    //   align: 'center',
    // },
  ];
  return (
    <React.Fragment>
      {customers ? (
        customers.length ? (
          <DataTable<Customer>
            columns={columns}
            onDeselectAll={deselectAll}
            onDeselectOne={(_, row) => {
              deselectOne(row.id);
            }}
            onSelectAll={selectAll}
            onSelectOne={(_, row) => {
              selectOne(row.id);
            }}
            rows={customers}
            selectable
            selected={selected}
          />
        ) : (
          <Box sx={{ p: 3 }}>
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center" }}
            variant="body1"
          >
            No Customer found
          </Typography>
        </Box>
        )
      ) : (
        <Box sx={{ p: 3 }}>
          <Typography
            color="text.secondary"
            sx={{ textAlign: "center" }}
            variant="body1"
          >
            <Box sx={{ width: "full" }}>
              <Skeleton animation="wave" height={40} />
              <Skeleton animation="wave" height={40} />
              <Skeleton animation="wave" height={40} />
            </Box>
            {/* No Customer found */}
          </Typography>
        </Box>
      )}
    </React.Fragment>
  );
};
