import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Input,
  InputBase,
  InputLabel,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import ButtonMui from "@saleor/components/ButtonMui";
import DialogMui from "@saleor/components/DialogMui";
import useCheckout from "@saleor/hooks/useCheckout";
import useNotifier from "@saleor/hooks/useNotifier";
import { globalFonts } from "@saleor/theme";
import { useTheme } from "@material-ui/core";
import moment from "moment-timezone";
import debounce from "lodash/debounce";
import React, { FC, useCallback, useEffect, useRef } from "react";
import { useGetWorkloads } from "@saleor/containers/CheckoutState/queries";
import useUser from "@saleor/hooks/useUser";
import { Calendar } from "@phosphor-icons/react";

interface WorkLoadModalType {
  openWorkLoadModal: boolean;
  handleCloseWorkLoadModal: () => void;
  workLoadData: any;
  checkoutData: {};
  handleOpenPackageDetailsModal: () => void;
}

const sharedStackStyles = {
  position: "relative",
  padding: "0.7rem 0.5rem",
  textAlign: "center",
  border: "1px solid rgba(190, 188, 189, 1)",
  borderRadius: "8px",
  width: "100%",
  minWidth: "160px",
  cursor: "pointer",
  justifyContent: "center",
  maxWidth: "200px" // Ensures consistent width
};

const WorkLoadModal: FC<WorkLoadModalType> = ({
  openWorkLoadModal,
  handleCloseWorkLoadModal,
  handleOpenPackageDetailsModal,
  workLoadData,
  checkoutData
}) => {
  const { Holidays, updateCheckoutData } = useCheckout();
  const inputDateRef = useRef(null);
  const theme = useTheme();
  const { store } = useUser();
  const notify = useNotifier();

  const deliveryDate = checkoutData?.deliveryDate;
  const storeId = store?.id || null;
  const checkoutId = checkoutData?.id;
  const initialTime = deliveryDate
    ? moment(deliveryDate).format("HH:mm")
    : moment().format("HH:mm");

  const initialDate = deliveryDate
    ? moment(deliveryDate).format("YYYY-MM-DD")
    : moment().format("YYYY-MM-DD");

  useEffect(() => {
    setDate(initialDate);
  }, [deliveryDate]);

  const [date, setDate] = React.useState(initialDate);

  const { data: workLoad, loading: workLoading } = useGetWorkloads({
    displayLoader: true,
    skip: !openWorkLoadModal || date == initialDate,
    variables: {
      deliveryDate: {
        gte: date,
        lte: date
      },
      client: storeId
    }
  });
  const workloadOrders = workLoad?.serviceWiseOrders || workLoadData;

  const { data: holidayData } = Holidays;
  const [
    updateDate,
    { data: updatedDateTime, loading: loadingUpdateDate }
  ] = updateCheckoutData;

  const setDateTime = useCallback(
    debounce((combinedDateTime: string, changedDate: string) => {
      updateDate({
        variables: {
          checkoutId,
          input: {
            deliveryDateTime: combinedDateTime
          }
        }
      }).then(({ data }) => {
        const checkout = data.checkoutUpdateData?.checkout;
        if (checkout) {
          setDate(changedDate);
        }
      });
    }, 300),
    [checkoutId]
  );

  const handleSaveOrder = () => {
    handleCloseWorkLoadModal()
    handleOpenPackageDetailsModal();
  }

  const formatDateWithSuffix = date => {
    const formate = moment(date).format("DD MMM YYYY");
    return formate;
  };

  const disabledDates = holidayData?.holidayDeclaredList?.edges?.reduce(
    (dates, edge) => {
      const fromDate = moment(edge.node.fromDate);
      const toDate = moment(edge.node.toDate);
      const range = [];

      let currentDate = fromDate.clone();
      while (currentDate.isSameOrBefore(toDate)) {
        range.push(currentDate.format("YYYY-MM-DD"));
        currentDate.add(1, "days");
      }

      return [...dates, ...range];
    },
    []
  );

  const isDateDisabled = (date: Date): boolean => {
    return disabledDates?.includes(moment(date).format("YYYY-MM-DD"));
  };

  const handleDateChange = date => {
    if (!isDateDisabled(new Date(date))) {
      const changedDate = moment(date).format("YYYY-MM-DD");
      const combinedDateTime = moment(
        `${date} ${initialTime}`,
        "YYYY-MM-DD HH:mm"
      ).format();
      setDateTime(combinedDateTime, changedDate);
    } else {
      notify({
        status: "error",
        text: "Holiday is declared on this date, please select another date."
      });
    }
  };

  return (
    <DialogMui
      title="Confirm Due Date"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "24px"
        }
      }}
      sxTitle={{
        fontSize: "1.25rem",
        color: "#000",
        fontWeight: 600,
        paddingBottom: "0.5rem",
        fontFamily: globalFonts.jkarta
      }}
      openDialog={openWorkLoadModal}
      onClose={handleCloseWorkLoadModal}
    >
      {(loadingUpdateDate || workLoading) && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.8)",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <CircularProgress sx={{ color: theme.palette.primary.main }} />
        </Box>
      )}
      <Box sx={{ paddingBottom: "1rem" }}>
        {/* Due Date */}
        <Typography variant="subtitle1" fontWeight={600} mb={1}>
          Due Date
        </Typography>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid #d0d0d0",
            borderRadius: "12px",
            padding: "0 16px",
            minHeight: "50px",
            cursor: "pointer",
            width: "100%"
          }}
          onClick={() => inputDateRef.current?.showPicker()} // Trigger picker on click
        >
          <Typography sx={{ color: "#737373", fontSize: "14px" }}>
            {date ? formatDateWithSuffix(date) : "Select Date"}
          </Typography>

          <Calendar size={24} color="#888" />

          <InputBase
            type="date"
            inputRef={inputDateRef}
            value={date}
            onChange={e => {
              if (e.target.value) handleDateChange(e.target.value);
            }}
            inputProps={{
              min: new Date().toISOString().split("T")[0],
              onKeyDown: e => e.preventDefault()
            }}
            sx={{
              position: "absolute",
              opacity: 0,
              pointerEvents: "none",
              width: 0,
              height: 0
            }}
          />
        </Box>

        {/* Workload Section */}
        {workloadOrders?.length ? (
          <Box sx={{ paddingTop: 1.7 }}>
            <Typography variant="subtitle1" fontWeight={600} mb={2}>
              Work load on selected date
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                justifyContent: { xs: "center", sm: "flex-start" }
              }}
            >
              {workloadOrders.map((item, index) => (
                <Paper
                  key={index}
                  elevation={0}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    p: 1,
                    textAlign: "center",
                    backgroundColor: "#f1f1f1",
                    borderRadius: 2,
                    flex: "0 0 auto",
                    minWidth: "120px",
                    maxWidth: "130px",
                    alignItems: "center",
                    border: "1px solid #0000001A"
                  }}
                >
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      backgroundColor: "#e4774e",
                      borderRadius: "50%",
                      mx: "auto",
                      color: "#fff",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 1
                    }}
                  >
                    {item.orderCount}
                  </Box>
                  <Typography
                    color="#e4774e"
                    fontWeight={500}
                    sx={{ fontSize: "14px" }}
                  >
                    {item.serviceName}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Box>
        ) : (
          <Typography
            variant="subtitle1"
            fontWeight={600}
            fontSize={"1rem"}
            sx={{ textAlign: "center", paddingTop: 1.7 }}
            mb={2}
          >
            This is the first order for the selected due date.
          </Typography>
        )}

        {/* Save Button */}
        <Box mt={4} textAlign="right">
          <Box
            sx={{
              display: "flex",
              justifyContent: { xs: "center", sm: "flex-end" }
            }}
          >
            <ButtonMui
              sx={{
                borderRadius: "0.75rem",
                padding: "0.5rem 1rem",
                fontWeight: 700,
                fontSize: "0.85rem",
                width: { xs: "100%", sm: "auto" },
                fontFamily: `${globalFonts.jkarta} !important`
              }}
              buttonType="primary"
              onClick={handleSaveOrder}
            >
              Save Order
            </ButtonMui>
          </Box>
        </Box>
      </Box>
    </DialogMui>
  );
};

export default WorkLoadModal;
