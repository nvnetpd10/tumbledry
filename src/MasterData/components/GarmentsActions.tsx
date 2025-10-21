import {
  Box,
  Stack,
  Typography,
  useTheme,
  Tooltip,
  IconButton
} from "@mui/material";
import React, { useState } from "react";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { NotePencil, TrashSimple } from "@phosphor-icons/react";
import AddGarments from "../GarmentsManagement/AddGarments";
import { useDeleteGarment } from "../GarmentsManagement/mutation";
import useNotifier from "@saleor/hooks/useNotifier";
import { useIntl } from "react-intl";
import { commonMessages } from "../../intl";
import {
  GarmentDelete_garmentDelete,
  GarmentDeleteVariables
} from "../GarmentsManagement/types/GarmentDelete";
import AddNewGarment from "../GarmentsManagement/AddNewGarment";
import { useHistory } from "react-router";

export const GarmentsActions = ({ row, garmentListRefetch, setPage }) => {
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

  const [deleteGarment, { loading: garmentDeleteLoading }] = useDeleteGarment<
    GarmentDelete_garmentDelete,
    GarmentDeleteVariables
  >({
    onCompleted: (data: any) => {
      if (data?.garmentDelete?.dropOffErrors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage(commonMessages.somethingWentWrong)
        });
      } else {
        notify({
          status: "success",
          text: "Garment Deleted Successfully"
        });
        setPage(0);
        garmentListRefetch();
        setOpenDialog({
          enable: false,
          dialog: ""
        });
      }
    }
  });

  const handleDelete = (id: string) => {
    deleteGarment({
      variables: {
        garmentDeleteId: id
      }
    });
  };

  function DialogBox(openDialog, handleClose, handleDelete) {
    const defaultData = {
      services: row?.services?.edges?.map((item: any) => item?.node?.id),
      garmentCategory: row?.category?.id,
      name: row?.name,
      garmentType:
        row?.garmentType?.charAt(0).toUpperCase() +
        row?.garmentType?.slice(1).toLowerCase(),
      shortCode: row?.shortCode,
      measurementUnit: row?.measurementUnit?.replace(/\s+/g, ""), // empty spaces removed
      packagingType:
        row?.packagingType?.charAt(0).toUpperCase() +
        row?.packagingType?.slice(1).toLowerCase(), // making text lowercase with first letter capital
      icon: row?.icon?.url,
      iconPreview: row?.icon?.url,
      referenceGarment: row?.referenceGarment?.id,
      referenceMultiplier: row?.multiplier
    };
    const garmentExtraData = {
      garmentId: row?.id
    };
    switch (openDialog.dialog) {
      case "delete":
        return (
          <Box sx={{ padding: "0.5rem 1rem 2rem 1rem" }}>
            <Typography
              variant="h2"
              sx={{
                color: "#FCBC0C",
                fontSize: "22px",
                fontWeight: 500,
                width: "85%",
                textAlign: "center",
                margin: "0 auto"
              }}
            >
              Are you sure to delete this{" "}
              {row?.garmentType === "BASE" ? "base" : "reference"} garment{" "}
              <strong>{row?.name}</strong> ?
            </Typography>
            <Stack
              direction={"row"}
              spacing={2}
              justifyContent={"center"}
              alignItems={"center"}
              sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
            >
              <ButtonMui
                onClick={() => handleDelete(row?.id)}
                sx={{ color: "#fff" }}
                fullWidth
                buttonType={"primary"}
                disabled={garmentDeleteLoading}
              >
                Yes
              </ButtonMui>
              <ButtonMui
                onClick={handleClose}
                fullWidth
                buttonType={"secondary"}
              >
                Cancel
              </ButtonMui>
            </Stack>
          </Box>
        );
      case "edit":
        return (
          <AddGarments
            garmentExtraData={garmentExtraData}
            defaultData={defaultData}
            close={handleClose}
            garmentListRefetch={garmentListRefetch}
            type="edit"
          />
          // <AddNewGarment
          //   garmentExtraData={garmentExtraData}
          //   defaultData={defaultData}
          //   close={handleClose}
          //   garmentListRefetch={garmentListRefetch}
          //   type="edit"
          // />
        );
      default:
        return <></>;
    }
  }

  const handleAddServiceClick = id => {
    history.push(`/master-data/garments-management/edit-garment/${id}`);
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
      <Stack direction={"row"} justifyContent={"flext-start"} spacing={2}>
        <Tooltip title="Edit">
          <IconButton>
            <NotePencil
              size={22}
              color="#667085"
              style={{ cursor: "pointer" }}
              // onClick={() => {
              //   setOpenDialog({
              //     enable: true,
              //     dialog: "edit"
              //   });
              // }}
              onClick={() => {
                handleAddServiceClick(row.id);
              }}
            />
          </IconButton>
        </Tooltip>
        {/* {row?.garmentType === "BASE" ? (
          <></>
        ) : ( */}
          <Tooltip title="Delete">
            <IconButton>
              <TrashSimple
                size={22}
                color="#667085"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setOpenDialog({
                    enable: true,
                    dialog: "delete"
                  });
                }}
              />
            </IconButton>
          </Tooltip>
        {/* )} */}
      </Stack>
    </Box>
  );
};
