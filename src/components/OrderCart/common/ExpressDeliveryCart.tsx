import {
  Box,
  Checkbox,
  CircularProgress,
  Radio,
  Stack,
  Typography
} from "@mui/material";
import React, { useState } from "react";
import { useTheme } from "@material-ui/core";
import useCheckout from "@saleor/hooks/useCheckout";
import { ActionTypeEnum } from "../constant";
import DialogMui from "@saleor/components/DialogMui";
import ButtonMui from "@saleor/components/ButtonMui";

const ExpressDeliveryCart = ({ serviceSlug }: { serviceSlug: string }) => {
  const { expressService, checkout, cart } = useCheckout();
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  // const [openDialog, setOpenDialog] = useState<boolean>(false);

  const serviceCheckout = checkout[serviceSlug];
  const isExpress = serviceCheckout?.isExpress || false;

  const afterATC = () => {
    setLoading(false);
  };

  const handleChange = (isChecked: boolean) => {
    const checkoutId = checkout[serviceSlug]?.id || null;
    if (checkoutId) {
      setLoading(true);
      if (isChecked) {
        expressService(checkoutId, ActionTypeEnum.ADD, afterATC);
      } else {
        expressService(checkoutId, ActionTypeEnum.REMOVE, afterATC);
      }
    }
  };

  // const handleClose = () => {
  //   setOpenDialog(false);
  // };

  const expressChange = e => {
    const isChecked: boolean = e.target.checked;
    handleChange(isChecked);
  };

  return (
    <Stack sx={{ paddingBottom: "0.8rem", position: "relative" }}>
      {/* <DialogMui openDialog={openDialog} onClose={handleClose}>
        <Box sx={{ padding: "0.5rem 1rem 1rem 1rem" }}>
          <Typography
            variant="h4"
            sx={{
              fontSize: "16px",
              fontWeight: 600,
              width: "85%",
              textAlign: "center",
              margin: "0 auto",
            }}
          >
            If you select express service, the overall express option will be
            removed!
          </Typography>
          <Stack
            direction={"row"}
            spacing={2}
            justifyContent={"space-between"}
            alignItems={"center"}
            sx={{ margin: "2rem 0 0 0" }}
          >
            <ButtonMui
              sx={{
                padding: "0.6rem !important",
                borderRadius: "0.6rem",
                display: "flex",
                gap: "0.5rem",
                backgroundColor: "white !important",
                border: "1px solid rgba(176, 176, 176, 1)",
                color: "rgba(176, 176, 176, 1)",
                width: "25%"
              }}
              onClick={handleClose}
              buttonType={"secondary"}
            >
              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                Cancel
              </Typography>
            </ButtonMui>
            <ButtonMui
              onClick={() => {
                setOpenDialog(false);
                handleChange(true);
              }}
              sx={{
                color: "#fff",
                padding: "0.6rem !important",
                borderRadius: "0.6rem",
                display: "flex",
                gap: "0.5rem",
                width: "25%"
              }}
              buttonType={"primary"}
            >
              <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                Yes
              </Typography>
            </ButtonMui>
          </Stack>
        </Box>
      </DialogMui> */}
      {loading && (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(255, 255, 255, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1
          }}
        ></Box>
      )}
      <Stack
        direction="row"
        alignItems="center"
        spacing={0.5}
        sx={{
          border: "1px solid #E77A50",
          backgroundColor: "rgba(231, 122, 80, 0.1)",
          padding: "0px 12px",
          borderRadius: "12px",
          alignItems: "center",
          maxWidth: "fit-content",
          fontSize: 15,
          fontWeight: 700,
          color: "#323130",
          ml: "auto"
        }}
      >
        <Checkbox
          checked={isExpress}
          sx={{
            color: theme.palette.primary.main,
            // paddingLeft: 0,
            "&.Mui-checked": {
              color: theme.palette.primary.main
            }
          }}
          onChange={expressChange}
        />
        <span style={{ fontSize: 12, fontWeight: 600 }}>Express delivery</span>
      </Stack>
    </Stack>
  );
};

export default ExpressDeliveryCart;
