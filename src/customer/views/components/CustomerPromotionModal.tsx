import React from "react";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  styled
} from "@mui/material";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import { globalFonts } from "@saleor/theme";
import CustomerBanner1 from "@assets/images/add-customer-img1.svg";
import CustomerBanner2 from "@assets/images/add-customer-img2.svg";
import CustomerBanner3 from "@assets/images/add-customer-img3.svg";
import CustomerBanner4 from "@assets/images/add-customer-img4.svg";
import { useHistory } from "react-router";
import { customerPath } from "@saleor/customers/urls";
import { createOrderUrl } from "@saleor/order/urls";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2)
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1)
  },
  "& .MuiDialog-paper": {
    [theme.breakpoints.up("md")]: {
      minWidth: "30rem"
    },
    borderRadius: "1rem"
  }
}));

interface CustomerPromotionModalProps {
  title: string;
  redirectionId: string;
  open: boolean;
}

const CustomerPromotionModal: React.FC<CustomerPromotionModalProps> = ({
  title,
  redirectionId,
  open = false
}) => {
  const navigate = useHistory();
  const handleClose = () => {
    navigate.push("/customers");
  };
  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      maxWidth="md"
      sx={{ borderRadius: "1rem !important" }}
    >
      <DialogTitle
        variant="h5"
        sx={{ m: 0, p: 2, color: "orange", fontWeight: "bold" }}
        id="customized-dialog-title"
      >
        {/* {title} */}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleClose}
        sx={theme => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500]
        })}
      >
        <X size={20} color="black" fontWeight={700} />
      </IconButton>
      <DialogContent>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr"
            },
            gap: 1.5,
            alignItems: "center",
            width: "100%",
            mb: 1
          }}
        >
          <Box
            component="img"
            src={CustomerBanner1}
            sx={{
              width: "100%",
              maxWidth: "345px",
              height: "auto",
              maxHeight: "155px"
            }}
          />
          <Box
            component="img"
            src={CustomerBanner2}
            sx={{
              width: "100%",
              maxWidth: "345px",
              height: "auto",
              maxHeight: "155px"
            }}
          />
          <Box
            component="img"
            src={CustomerBanner3}
            sx={{
              width: "100%",
              maxWidth: "345px",
              height: "auto",
              maxHeight: "155px"
            }}
          />
          <Box
            component="img"
            src={CustomerBanner4}
            sx={{
              width: "100%",
              maxWidth: "345px",
              height: "auto",
              maxHeight: "155px"
            }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Box
          display={"flex"}
          sx={{
            width: "100%",
            justifyContent: "flex-end",
            gap: 4,
            paddingRight: { sm: 1 },
            marginBottom: 1
          }}
        >
          <ButtonMui
            buttonType="tertiary"
            sx={{
              fontWeight: 600,
              py: 1.5,
              px: 2,
              borderRadius: "12px"
            }}
            onClick={() => navigate.push(customerPath(redirectionId))}
          >
            Go To Details
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            sx={{
              // borderRadius: "0.7rem",
              // fontSize: "0.9rem",
              fontWeight: 600,
              borderRadius: "12px",
              py: 1.5,
              px: 2
            }}
            onClick={() => navigate.push(createOrderUrl(redirectionId))}
          >
            Create Order Now
          </ButtonMui>
        </Box>
      </DialogActions>
    </BootstrapDialog>
  );
};

export default CustomerPromotionModal;
