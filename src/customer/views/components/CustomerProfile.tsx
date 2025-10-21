import {
  Avatar,
  Box,
  Button,
  Divider,
  Grid,
  Paper,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tabs,
  Typography,
  Chip
} from "@mui/material";
import {
  EnvelopeOpen,
  Lightning,
  NavigationArrow,
  Phone,
  Pencil
} from "@phosphor-icons/react";
import LoginLoading from "@saleor/auth/components/LoginLoading/LoginLoading";
import { useCustomersListingQuery } from "@saleor/customer/views/queries.ts";
import useNotifier from "@saleor/hooks/useNotifier.ts";
import NotFound from "@saleor/NotFound";
import * as React from "react";
import { useIntl } from "react-intl";
import { useHistory, useParams, useLocation } from "react-router";
import ButtonMui from "../../../components/ButtonMui/ButtonMui";
import useUser from "@saleor/hooks/useUser";
import CustomerPackageDialog from "./CustomerPackageDialog";
import CustomerMigratedSvg from "@saleor/_assets/svgIcons/CustomerMigratedSvg";
import RedFlagSvg from "@saleor/_assets/svgIcons/RedFlagSvg";

const CustomerDetailPage = () => {
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const navigate = useHistory();
  const { id: customerId } = useParams();
  const location = useLocation();
  const { store } = useUser();
  const intl = useIntl();
  const notify = useNotifier();
  const {
    data: customersListData,
    loading: customersListLoading,
    error: customersListError,
    loadMore: customersListLoadMoreData,
    refetch
  } = useCustomersListingQuery({
    displayLoader: true,
    variables: {
      first: rowsPerPage,
      filter: {
        customerId: [decodeURIComponent(customerId)],
        ...(store?.id && location?.state?.from !== "customer-migration-modal"
          ? { store: [store?.id] }
          : {})
      },
      packageFirst: 10
    }
  });

  React.useEffect(() => {
    if (customersListLoading) {
      return;
    }
    if (customersListError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Customer Fetch Error",
          description: customersListError,
          id: "customers_list_fetch_fail"
        })
      });
      return;
    }
  }, [customersListLoading]);

  const customer = customersListData?.customers?.edges[0]?.node;
  const customerMigrated = customer?.client?.id !== store?.id;
  const customerBlocked = customer?.tags?.some((tag) => tag?.name === "USER_BLOCKED");
  const extraData = React.useMemo(
    () =>
      customer?.extraData?.reduce((acc, item) => {
        acc[item.key] = item.value;
        return acc;
      }, {}) || {},
    [customer]
  );
  const packages =
    customer?.packageCustomers?.edges?.map(({ node }) => ({
      balance: node?.balanceAmount
        ? Number(node.balanceAmount).toFixed(2)
        : "0.00",
      date: node?.startDate ?? 0,
      savings: node?.totalSaved ? Number(node.totalSaved).toFixed(2) : "0.00",
      packageName: node?.package?.name,
      packageDescription: node?.package?.description
    })) || [];

  const packagesOptions =
    customer?.activePackages?.edges?.map(({ node }) => ({
      name: node?.name ?? "Unknown",
      price: node?.amount ?? 0
    })) || [];

  const customerStats = [
    {
      bg: "#E8F9ED",
      label: "TOTAL PENDING ORDERS",
      value: customer?.pendingOrderCount ?? 0
    },
    {
      bg: "#FFF8ED",
      label: "OUTSTANDING AMOUNT",
      value: `₹ ${
        customer?.outstandingAmount
          ? Number(customer.outstandingAmount).toFixed(2)
          : 0
      }`
    },
    {
      bg: "#F2F8FE",
      label: "LAST 10 BILL AMOUNT",
      value: `₹ ${customer?.lastBillAmount ?? 0}`
    },
    {
      bg: "#FEF2F2",
      label: "AVAILABLE CREDITS",
      value: customer?.availablePackageCredit ?? 0
    }
  ];

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    title: null,
    message: null,
    dialog: null,
    submit: () => {},
    closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
    props: {}
  });

  const handleOpenPaymentDialog = pkg => {
    setOpenDialog({
      enable: true,
      title: "Package Payment",
      message: null,
      dialog: "payment",
      submit: () => {},
      closeDialog: () => setOpenDialog(prev => ({ ...prev, enable: false })),
      props: {
        order: {
          number: pkg?.name,
          user: {
            firstName: customer?.firstName || "",
            lastName: customer?.lastName || ""
          },
          deliveryDate: new Date(),
          totalNetAmount: pkg?.price,
          capturedAmount: 0,
          totalBalance: { amount: pkg?.price }
        }
      }
    });
  };


  const render = () =>
    customersListError || (!customersListLoading && !customer) ? (
      <NotFound />
    ) : (
      <>
        {customersListLoading ? (
          <LoginLoading />
        ) : (
          <>
            <Stack spacing={2}>
              <Typography sx={{ fontSize: "1.25rem", fontWeight: 600 }}>
                Registered Customer Detail
              </Typography>

              {location?.state?.from !== "customer-migration-modal" ? (
                <Box display="flex" justifyContent="flex-end" width="100%">
                  <ButtonMui
                    buttonType="primary"
                    onClick={() =>
                      navigate.push(`/customers/edit/${customerId}`)
                    }
                    endIcon={<Pencil />}
                    disabled={customerMigrated || customerBlocked}
                  >
                    Edit Details
                  </ButtonMui>
                </Box>
              ) : (
                <></>
              )}

              {/* Customer Info */}
              <Grid container>
                <Grid
                  item
                  xs={12}
                  md={4}
                  display="flex"
                  alignItems="center"
                  gap={2}
                  mb={2}
                >
                  <Avatar
                    sx={{ width: 100, height: 100 }}
                    src={
                      extraData.gender === "MALE"
                        ? "https://farzistore-media.farziengineer.co/hosted/3135715-5df56e43b61b.png"
                        : extraData.gender === "FEMALE"
                        ? "https://farzistore-media.farziengineer.co/hosted/3135789-d1396a398bbb.png"
                        : "https://farzistore-media.farziengineer.co/hosted/73-730477_first-name-profile-image-placeholder-png-a7d49a1f68cc.png"
                    }
                  />
                  <Box
                    display="flex"
                    flexDirection="column"
                    gap={0.5}
                    sx={{ py: 1 }}
                  >
                    <Typography sx={{ fontSize: 30, fontWeight: 500 }}>
                      {customer?.firstName} {customer?.lastName}
                    </Typography>
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={1}
                      sx={{ color: "#667085" }}
                    >
                      <Phone size={18} />{" "}
                      <Typography sx={{ fontSize: 14, fontWeight: 400 }}>
                        {customer?.phone}
                      </Typography>
                    </Box>
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={1}
                      sx={{ color: "#667085" }}
                    >
                      <EnvelopeOpen size={18} />{" "}
                      <Typography sx={{ fontSize: 14, fontWeight: 400 }}>
                        {customer?.email}
                      </Typography>
                    </Box>
                    <Box
                      display="flex"
                      alignItems="center"
                      gap={1}
                      sx={{ color: "#667085" }}
                    >
                      <NavigationArrow size={18} />{" "}
                      <Typography sx={{ fontSize: 14, fontWeight: 400 }}>
                        {customer?.defaultShippingAddress?.city}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                {/* Stats boxes */}
                <Grid item xs={12} md={8}>
                  <Grid container spacing={2}>
                    {customerStats?.map((stat, i) => (
                      <Grid item xs={6} md={3} key={i}>
                        <Box
                          sx={{
                            bgcolor: stat.bg,
                            borderRadius: "10px",
                            p: 2,
                            height: "100%"
                          }}
                        >
                          <Typography
                            sx={{ fontSize: 18, fontWeight: 600, mb: 1 }}
                          >
                            {stat.value}
                          </Typography>
                          <Typography sx={{ fontSize: 14, fontWeight: 400 }}>
                            {stat.label}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                  {customerMigrated && !customerBlocked ? (
                    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, backgroundColor: "#D3FFE2", fontWeight: 400, fontSize: "0.875rem", py: 0.9, px: 1.2, mt: 1, borderRadius: "0.5rem", color: "#009D32" }}><CustomerMigratedSvg />This customer is Migrated to New Store</Box>
                  ) : (
                    <></>
                  )}
                  {customerBlocked ? (
                    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, backgroundColor: "#FBD8D8", fontWeight: 400, fontSize: "0.875rem", py: 0.9, px: 1.2, mt: 1, borderRadius: "0.5rem", color: "#ED3939" }}><RedFlagSvg />This customer is Black listed</Box>
                  ) : (
                    <></>
                  )}
                </Grid>
              </Grid>

              {/* Package Details */}
              <Box>
                <Typography sx={{ fontSize: 22, fontWeight: 600, mb: 2 }}>
                  Package Details
                </Typography>

                {packages.map((pkg, i) => (
                  <Box key={i} sx={{ mb: 1.5 }}>
                    <Box
                      sx={{
                        display: "inline-block", // border hugs content
                        border: "1px solid #F5C6C6",
                        borderRadius: "8px",
                        px: 2,
                        py: 1.2,
                        fontSize: "14px",
                        whiteSpace: "normal", // allow wrapping
                        maxWidth: "100%" // still responsive
                      }}
                    >
                      <Typography component="span" sx={{ fontSize: 14 }}>
                        <b>Package Balance</b> - {pkg.balance}
                      </Typography>

                      <Typography component="span" sx={{ mx: 1 }}>
                        |
                      </Typography>

                      <Typography component="span" sx={{ fontSize: 14 }}>
                        <b>Package Date</b> - {pkg.date}
                      </Typography>

                      <Typography component="span" sx={{ mx: 1 }}>
                        |
                      </Typography>

                      <Typography component="span" sx={{ fontSize: 14 }}>
                        <b>Savings</b> - {pkg.savings}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>

              {/* Activate Package */}
              <Box>
                <Typography
                  Typography
                  sx={{ fontSize: 22, fontWeight: 600, mb: 2 }}
                >
                  Activate Package
                </Typography>
                <Grid container spacing={4}>
                  {packagesOptions.map((pkg, i) => (
                    <Grid item xs={12} sm={6} md={3} key={i}>
                      <Box
                      onClick={() =>
                            i === 0 && handleOpenPaymentDialog(pkg)
                          }
                        sx={{
                          border: "1px solid #CC8725",
                          borderRadius: "10px",
                          backgroundColor: "#FEF7ED",
                          px: 1,
                          py: 6,
                          textAlign: "center",
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: 2,
                          height: 100,
                          overflow: "hidden"
                        }}
                      >
                        <Lightning size={18} />
                        <Typography
                          variant="body2"
                          sx={{
                            textDecoration: "underline",
                            cursor: "pointer",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            display: "-webkit-box",
                            WebkitLineClamp: 2, // allow wrapping to 2 lines max
                            WebkitBoxOrient: "vertical",
                            wordBreak: "break-word"
                          }}
                        >
                          {pkg.name}: {pkg.price}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Buttons */}
              <Box display="flex" justifyContent="space-between">
                <ButtonMui
                  buttonType="primary"
                  onClick={() => navigate.push(`/customers/billing-history`)}
                >
                  Billing History
                </ButtonMui>
                <ButtonMui
                  buttonType="primary"
                  onClick={() => navigate.push(`/create-orders/${customerId}`)}
                  disabled={customerMigrated || customerBlocked}
                >
                  Create Order
                </ButtonMui>
              </Box>
            </Stack>
            <CustomerPackageDialog
              openDialog={openDialog}
              setOpenDialog={setOpenDialog}
              handleClose={() =>
                setOpenDialog(prev => ({ ...prev, enable: false }))
              }
            />
          </>
        )}
      </>
    );
  return render();
};

export default CustomerDetailPage;
