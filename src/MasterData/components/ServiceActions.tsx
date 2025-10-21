import React, { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  useTheme,
  IconButton,
  Tooltip
} from "@mui/material";
import { useIntl } from "react-intl";
import { commonMessages } from "../../intl";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { NotePencil, TrashSimple } from "@phosphor-icons/react";
import useNotifier from "@saleor/hooks/useNotifier";
import { useDeleteService } from "../StoreInformation/mutations";
import { useHistory } from "react-router";

export const ServiceActions = ({ row, serviceListRefetch, setPage }) => {
  const theme = useTheme();
  const notify = useNotifier();
  const intl = useIntl();
  const history = useHistory();

  const [openDialog, setOpenDialog] = useState({
    enable: false,
    dialog: ""
  });

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dialog: ""
    });
  };

  const [deleteService, { loading: deleteServiceLoading }] = useDeleteService({
    onCompleted: (data: any) => {
      if (data?.garmentDelete?.dropOffErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage(commonMessages.somethingWentWrong)
        });
      } else {
        notify({
          status: "success",
          text: "Service Deleted Successfully"
        });
        setOpenDialog({
          enable: false,
          dialog: ""
        });
        setPage(0);
        serviceListRefetch();
      }
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  const handleDelete = (id: string) => {
    deleteService({
      variables: {
        deleteServiceId: id
      }
    });
  };

  function DialogBox(openDialog, handleClose, handleDelete) {
    switch (openDialog.dialog) {
      case "delete":
        return (
          <Box sx={{ padding: "0.5rem 1rem 2rem 1rem" }}>
            <Typography
              variant="h4"
              sx={{
                fontSize: "16px",
                fontWeight: 600,
                width: "85%",
                textAlign: "start",
                margin: "0 auto",
                marginTop: "3rem",
                marginLeft: "0rem"
              }}
            >
              Are you sure to delete this Service?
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
                disabled={deleteServiceLoading}
              >
                <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                  Cancel
                </Typography>
              </ButtonMui>
              <ButtonMui
                onClick={() => handleDelete(row?.id)}
                sx={{
                  color: "#fff",
                  padding: "0.6rem !important",
                  borderRadius: "0.6rem",
                  display: "flex",
                  gap: "0.5rem",
                  width: "25%"
                }}
                buttonType={"primary"}
                disabled={deleteServiceLoading}
              >
                <Typography sx={{ fontSize: "0.8rem", fontWeight: 700 }}>
                  Yes
                </Typography>
              </ButtonMui>
            </Stack>
          </Box>
        );
      default:
        return <></>;
    }
  }

  const handleAddServiceClick = id => {
    history.push(`/master-data/store-information/edit-service/${id}`);
  };

  return (
    <Box>
      <DialogMui
        sx={{
          "& .MuiDialogContent-root": {
            paddingTop: "0 !important",
            paddingBottom: "0 !important"
          },
          "& .MuiDialog-paper": {
            minWidth:
              openDialog?.dialog === "edit" ? "60% !important" : "30rem",
            borderRadius: openDialog?.dialog === "delete" ? "25px" : "0px",
            color: "#000",
            [theme.breakpoints.down("sm")]: {
              minWidth: "fit-content !important"
            }
          }
        }}
        openDialog={openDialog?.enable}
        onClose={handleClose}
      >
        {DialogBox(openDialog, handleClose, handleDelete)}
      </DialogMui>
      <Stack direction={"row"} justifyContent={"center"} spacing={2}>
        <Tooltip title="Edit">
          <IconButton>
            <NotePencil
              size={22}
              color="#667085"
              style={{ cursor: "pointer" }}
              onClick={() => {
                handleAddServiceClick(row.id);
              }}
            />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton
            onClick={() => {
              setOpenDialog({
                enable: true,
                dialog: "delete"
              });
            }}
          >
            <TrashSimple
              size={22}
              color="#667085"
              style={{ cursor: "pointer" }}
            />
          </IconButton>
        </Tooltip>
      </Stack>
    </Box>
  );
};
