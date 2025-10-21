import { useTheme } from "@material-ui/core";
import { Stack, Typography } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { styled } from "@mui/material/styles";
import { X } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import React, { useMemo, useRef, useState } from "react";
import useRouter from "use-react-router";
import { globalFonts } from "@saleor/theme";

import { createOrder } from "../urls";
import OrderLogDialog from "./OrderLogDialog";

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
    }
  }
}));

const OrderEditOrderDialog = ({ handleClose, open }) => {
  // const [orderLogDialogOpen, setOrderLogDialogOpen] = React.useState(false);
  const { history } = useRouter();
  const theme = useTheme();
  // const handleSubmit = () => {
  //   setOrderLogDialogOpen(true);
  // };
  // const handleOrderLogClose = () => {
  //   setOrderLogDialogOpen(false);
  //   handleClose();
  // };

  const editOrderOpen = () => {
    history.push("/order/edit/1");
  };
  if (open === "Inprocess") {
    return (
      <DialogMui
        title={"Edit Order"}
        openDialog={open}
        onClose={handleClose}
        sx={{
          "& .MuiDialogTitle-root": {
            color: "#000",
            fontSize: "20px",
            fontFamily: `${globalFonts.jkarta}`,
            fontWeight: 600,
            marginLeft: "1rem !important"
          },
          "& .MuiPaper-root": {
            borderRadius: "20px !important",
            border: "2px solid #E7E7E7 !important",
            maxWidth: "28rem"
            //   minWidth: { md: "40rem" }
          }
        }}
      >
        <Stack
          direction={"column"}
          justifyContent={"center"}
          alignItems={"center"}
          sx={{ padding: "0 1rem" }}
        >
          <Typography
            variant="h5"
            sx={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "#ED3939",
              fontFamily: `${globalFonts.jkarta}`
            }}
          >
            Warning:{" "}
            <span style={{ color: "#000" }}>
              If the order is edited, the status of the garment(s) will be
              reset. You need to reprint tags and follow workflow. Want to
              continue?
            </span>
          </Typography>
          <Stack
            direction={"row"}
            spacing={2}
            justifyContent={"space-between"}
            sx={{ width: "100%", margin: "3rem auto 1rem" }}
          >
            <ButtonMui
              onClick={handleClose}
              buttonType={"tertiary"}
              sx={{
                padding: "0.7rem 0.1rem !important",
                borderRadius: "0.7rem !important",
                fontSize: "1rem !important",
                width: "6rem",
                fontWeight: "bold",
                border: "2px solid"
              }}
            >
              Cancel
            </ButtonMui>
            <ButtonMui
              buttonType={"primary"}
              sx={{
                color: theme.palette.primary.contrastText,
                padding: "0.7rem 0.1rem !important",
                borderRadius: "0.7rem !important",
                fontSize: "1rem !important",
                width: "6rem",
                fontWeight: "bold"
              }}
              onClick={editOrderOpen}
            >
              Yes
            </ButtonMui>
          </Stack>
        </Stack>
      </DialogMui>
    );
  }
  return (
    <DialogMui
      openDialog={open}
      onClose={handleClose}
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "20px !important",
          border: "2px solid #E7E7E7 !important"
          //   minWidth: { md: "40rem" }
        }
      }}
    >
      <Stack
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ padding: "0 1rem" }}
      >
        <Typography
          variant="h5"
          sx={{
            fontSize: "1.5rem",
            fontWeight: 700,
            color: theme.palette.secondary.light,
            textAlign: "center"
          }}
        >
          You can’t edit this order as garments are either in workshop or our of
          delivery.
        </Typography>
        <Stack
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
          spacing={2}
          sx={{ width: "90%", margin: "3rem auto 1rem" }}
        >
          <ButtonMui
            buttonType={"primary"}
            sx={{
              color: theme.palette.primary.contrastText,
              minWidth: "12.5rem"
            }}
            onClick={handleClose}
          >
            Ok
          </ButtonMui>
        </Stack>
      </Stack>
    </DialogMui>
  );
  // return (
  //   <BootstrapDialog
  //     onClose={handleClose}
  //     aria-labelledby="customized-dialog-title"
  //     open={open}
  //   >
  //     <DialogTitle
  //       variant="h5"
  //       sx={{ mr: 6, p: 2, color: "orange", fontWeight: "bold" }}
  //       id="customized-dialog-title"
  //     >
  //       Edit order
  //     </DialogTitle>
  //     <IconButton
  //       aria-label="close"
  //       onClick={handleClose}
  //       sx={theme => ({
  //         position: "absolute",
  //         right: 8,
  //         top: 8,
  //         color: theme.palette.grey[500]
  //       })}
  //     >
  //       <X size={20} />
  //     </IconButton>
  //     <DialogContent>
  //       <Box mb={2}>
  //         <InputLabel htmlFor="select">Choose Garment</InputLabel>

  //         <CustomSelect
  //           options={["T-shirt", "Pant", "Jacket"]}
  //           value={"T-shirt"}
  //           //   onChange={event => {
  //           //     setFormData(prevData => ({
  //           //       ...prevData,
  //           //       prefix: event.target.value
  //           //     }));
  //           //   }}
  //         />
  //       </Box>
  //       <Box>
  //         <InputLabel htmlFor="detail-remark">Detail Remark</InputLabel>

  //         <InputTextMui
  //           id="detail-remark"
  //           fullWidth
  //           multiline
  //           rows={4}
  //           // value={remark}
  //           // onChange={e => setRemark(e.target.value)}
  //           margin="normal"
  //         />
  //       </Box>
  //     </DialogContent>
  //     <DialogActions>
  //       <Box
  //         display={"flex"}
  //         sx={{
  //           width: "100%",
  //           justifyContent: "space-between",
  //           my: 1,
  //           gap: 2
  //         }}
  //       >
  //         <Button
  //           variant="contained"
  //           color="primary"
  //           sx={{
  //             height: "40.5px",
  //             backgroundColor: "#A8C820",
  //             width: "50%",
  //             borderRadius: "10px",
  //             fontFamily: "Inter, sans-serif",
  //             fontSize: "15px",
  //             fontWeight: 500,
  //             lineHeight: "24px",
  //             textAlign: "center",
  //             color: "black",
  //             cursor: "pointer",
  //             textTransform: "capitalize",
  //             textWrap: "nowrap",
  //             "&:hover": {
  //               backgroundColor: "#A8C820"
  //             }
  //           }}
  //           onClick={handleSubmit}
  //         >
  //           Yes
  //         </Button>
  //         <Button
  //           variant="contained"
  //           color="primary"
  //           sx={{
  //             height: "40.5px",
  //             backgroundColor: "#ddd",
  //             borderRadius: "10px",
  //             fontFamily: "Inter, sans-serif",
  //             fontSize: "15px",
  //             fontWeight: 500,
  //             width: "50%",
  //             lineHeight: "24px",
  //             textWrap: "nowrap",
  //             textAlign: "center",
  //             color: "black",
  //             cursor: "pointer",
  //             textTransform: "capitalize",
  //             "&:hover": {
  //               backgroundColor: "#ddd"
  //             }
  //           }}
  //           onClick={handleClose}
  //         >
  //           No
  //         </Button>
  //       </Box>
  //     </DialogActions>
  //     <OrderLogDialog
  //       handleClose={handleOrderLogClose}
  //       open={orderLogDialogOpen}
  //       // handleSubmit={handleSubmit}
  //     />
  //   </BootstrapDialog>
  // );
};

export default OrderEditOrderDialog;
