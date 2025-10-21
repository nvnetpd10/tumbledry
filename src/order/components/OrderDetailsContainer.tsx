import React, { ReactNode } from "react";
import {
  Box,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import { makeStyles } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui";
import OrderDetailsTable from "./OrderDetailsTable";
import { Barcode, PencilSimple } from "@phosphor-icons/react";
import OrderDetailsSummary from "./OrderDetailsSummary";
import OrderDetailsTableActions from "./OrderDetailsTableActions";
import OrderDetailsContainerActions from "./OrderDetailsContainerActions";
import { useParams } from "react-router";
import { useOrder } from "../queries";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { OrderStatus } from "@saleor/types/globalTypes";
import NotFound from "../../NotFound";
import LoginLoading from "@saleor/auth/components/LoginLoading/LoginLoading";
import OrderQrTicketDialog from "./OrderQrTicketDialog";
import OrderPdfViewer from "@saleor/CreateOrder/components/OrderPdfViewer";

const useStyles = makeStyles(
  () => ({
    statBox: {
      backgroundColor: "#fff6f2",
      borderRadius: "12px",
      padding: "5px 20px",
      textAlign: "start",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between"
    },
    number: {
      fontWeight: "bold",
      fontSize: "2rem",
      color: "#ff6a00"
    },
    label: {
      fontSize: "14px",
      color: "#666666",
      marginTop: "4px"
    }
  }),
  { name: "OrderDetailsContainerStyles" }
);
interface OpenDialogProps {
  enable: boolean;
  title: string | null;
  message: string | null | ReactNode;
  dialog: string | null;
  submit: () => void;
  closeDialog: () => void;
  props: Record<string, any>; // allows any object with string keys
}

const OrderDetailsContainer = () => {
  const classes = useStyles();
  const { id: orderId } = useParams();
  const [selectedLines, setSelectedLines] = React.useState([]);
  const [qrDialogOpen, setQrDialogOpen] = React.useState(false);
  const [BillDialogOpen, setBillDialogOpen] = React.useState(false);
  const [openDialog, setOpenDialog] = React.useState<OpenDialogProps>({
    enable: false,
    title: null,
    message: null,
    dialog: null,
    submit: () => {},
    closeDialog: () => {},
    props: {}
  });

  const handleDialogClose = () => {
    setOpenDialog({
      enable: false,
      title: null,
      message: null,
      dialog: null,
      submit: () => {},
      closeDialog: () => {},
      props: {}
    });
  };
  const {
    data: orderData,
    loading: orderDataLoading,
    error: orderDataError,
    refetch: orderDataRefetch
  } = useOrder({
    displayLoader: true,
    variables: {
      id: [orderId]
    },
    skip: !orderId
  });

  const ordersDelivered =
    orderData?.order?.[0]?.lines?.filter(
      line => line.status === OrderStatus.DELIVERED
    ) || [];

  const handleDialogOpen = dialog => {
    if (dialog === "confirmation") {
      setOpenDialog({
        enable: true,
        title: "Edit Order",
        message: (
          <Box
            sx={{ width: "100%", display: "flex", justifyContent: "center" }}
          >
            <Typography
              variant="body1"
              sx={{
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: 1.5,
                width: "30rem",
                fontFamily: "Poppins"
              }}
            >
              <Typography
                component="span"
                sx={{ color: "error.main", fontWeight: 600 }}
              >
                Warning:
              </Typography>{" "}
              if the order is edited, the status of the garment(s) will be
              reset. You need to reprint tags and follow workflow. Want to
              continue?
            </Typography>
          </Box>
        ),
        dialog,
        submit: () => {},
        closeDialog: handleDialogClose,
        props: {}
      });
    }
  };
  
  const stats = [
    {
      label: "Total",
      value: orderData?.order?.[0]?.lines?.length || <CustomLoader size={16} />
    },
    { label: "Selected", value: selectedLines.length },
    { label: "Delivered", value: ordersDelivered.length }
  ];

  return (
    <>
      {orderDataLoading ? (
        <LoginLoading />
      ) : orderDataError || !orderData || orderData.order[0] === null ? (
        <NotFound />
      ) : (
        <Box display={"flex"} gap={2} flexDirection={"column"}>
          <Box
            sx={{ display: "flex", width: "100%", justifyContent: "flex-end" }}
          >
            <ButtonMui
              buttonType={"primary"}
              sx={{
                backgroundColor: "rgba(231, 122, 80, 0.12)",
                border: "1px solid rgba(231, 122, 80, 1)",
                color: "rgba(231, 122, 80, 1)",
                "&:hover": {
                  backgroundColor: "rgba(231, 122, 80, 0.12)"
                }
              }}
              endIcon={<PencilSimple size={20} weight="fill" color="#E77A50" />}
              onClick={() => {
                handleDialogOpen("confirmation");
              }}
            >
              Edit Order
            </ButtonMui>
          </Box>
          <Grid container spacing={2} justifyContent={"space-between"}>
            <Grid item xs={12} lg={3}>
              <Box width={"100%"} height={"100%"}>
                <InputTextMui
                  inputType={"secondary"}
                  icon={Barcode}
                  placeholder={"Select Code by Barcode"}
                  sx={{
                    borderRadius: "12px"
                  }}
                />
              </Box>
            </Grid>
            {stats.map((stat, index) => (
              <Grid item xs={12} sm={4} md={4} lg={3} key={index}>
                <Box className={classes.statBox} sx={{ height: "100%" }}>
                  <Typography
                    sx={{
                      fontWeight: "bolder",
                      fontSize: "1.3rem",
                      color: "#ff6a00",
                      height: "100%",
                      display: "flex",
                      alignItems: "center"
                      // lineHeight: 1
                    }}
                  >
                    {stat.value}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      color: "#666666",
                      mt: "-4px"
                    }}
                    variant="subtitle2"
                  >
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Grid container spacing={2}>
            <Grid
              item
              xs={12}
              md={9}
              gap={2}
              sx={{
                display: "flex",
                flexDirection: "column"
              }}
            >
              <OrderDetailsTable
                orderData={orderData}
                orderDataLoading={orderDataLoading}
                selectedLines={selectedLines}
                setSelectedLines={setSelectedLines}
              />
              <OrderDetailsTableActions
                orderDataLoading={orderDataLoading}
                setQrDialogOpen={setQrDialogOpen}
                setBillDialogOpen={setBillDialogOpen}
                selectedLines={selectedLines}
                orderDataRefetch={orderDataRefetch}
                setOpenDialog={setOpenDialog}
                setSelectedLines={setSelectedLines}
                orderData={orderData}
                handleClose={handleDialogClose}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <OrderDetailsSummary
                orderData={orderData}
                orderDataLoading={orderDataLoading}
                orderDataError={orderDataError}
              />
            </Grid>
          </Grid>
          <OrderDetailsContainerActions
            openDialog={openDialog}
            handleClose={handleDialogClose}
          />
          <OrderQrTicketDialog
            selectedRow={orderData?.order[0]}
            open={qrDialogOpen}
            handleClose={() => setQrDialogOpen(false)}
            sx={{
              "& .MuiDialog-paper": {
                borderRadius: "20px"
              }
            }}
          />
          <OrderPdfViewer
            pdfViewerModalVisibility={BillDialogOpen}
            handleClosePdfViewerModal={() => setBillDialogOpen(false)}
            rawHtml={orderData?.order[0]?.invoiceTemplate}
          />
        </Box>
      )}
    </>
  );
};

export default OrderDetailsContainer;
