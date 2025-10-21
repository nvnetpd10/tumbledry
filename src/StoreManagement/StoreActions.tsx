import React from "react";
import { Box, Typography, Stack, MenuItem, Select } from "@mui/material";
import ButtonMui from "../components/ButtonMui/ButtonMui";
import DialogMui from "../components/DialogMui/DialogMui";
import { useUpdateClientStatus } from "./mutations";
import useNotifier from "@saleor/hooks/useNotifier";
import { IntlShape, useIntl } from "react-intl";

export const StoreSuspend = ({
  handleClose,
  storeCode,
  handleConfirm,
  loading
}) => {
  return (
    <Box sx={{ padding: "0.5rem 1rem 2rem 1rem" }}>
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "22px",
          fontWeight: 700,
          width: "90%"
        }}
      >
        Are you sure you want to Suspend this store ?
      </Typography>
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
      >
        <ButtonMui
          onClick={() => handleConfirm("SUSPENDED")}
          sx={{ color: "#fff" }}
          fullWidth
          buttonType={"primary"}
          disabled={loading}
        >
          Suspend
        </ButtonMui>
        <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
          Cancel
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const StoreLive = ({
  handleClose,
  storeCode,
  handleConfirm,
  loading
}) => {
  return (
    <Box sx={{ padding: "0.5rem 1rem 1.5rem 1rem" }}>
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "22px",
          fontWeight: 700,
          width: "90%"
        }}
      >
        Are you sure you want to make this store live ?
      </Typography>
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
      >
        <ButtonMui
          onClick={() => handleConfirm("LIVE")}
          fullWidth
          buttonType={"primary"}
          sx={{ color: "#fff" }}
          disabled={loading}
        >
          Yes
        </ButtonMui>
        <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
          Cancel
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const StoreTermination = ({
  handleClose,
  storeCode,
  handleConfirm,
  loading
}) => {
  const [select, setSelect] = React.useState("Other");
  const handleChange = (event: any) => {
    setSelect(event.target.value);
  };
  return (
    <Box sx={{ padding: "0.5rem 1rem 1.5rem 1rem" }}>
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "22px",
          fontWeight: 700,
          width: "90%"
        }}
      >
        Are you sure you want to terminate this store ?
      </Typography>
      <Typography sx={{ fontSize: "14px", marginTop: "2rem" }} variant="body2">
        Select Reason
      </Typography>
      <Select
        labelId="source-select-label"
        value={select}
        onChange={handleChange}
        displayEmpty
        sx={{
          borderRadius: "8px",
          width: "100%",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(220, 223, 228, 1)" // Focus border color (on click)
          },
          "& .MuiSelect-select": {
            padding: "10px"
          },
          "& .MuiPaper-root": {
            border: "1px solid rgba(220, 223, 228, 1) !important", // Dropdown border color
            borderRadius: "12px !important", // Dropdown border radius
            overflow: "hidden"
          },
          "& .MuiMenu-paper": {
            border: "1px solid rgba(220, 223, 228, 1)", // Dropdown border color
            borderRadius: "12px" // Dropdown border radius
          }
        }}
      >
        <MenuItem value="Reason 1">
          <Typography>Reason 1</Typography>
        </MenuItem>
        <MenuItem value="Reason 2">
          <Typography>Reason 2</Typography>
        </MenuItem>
        <MenuItem value="Reason 3">
          <Typography>Reason 3</Typography>
        </MenuItem>
        <MenuItem value="Other">
          <Typography>Other</Typography>
        </MenuItem>
      </Select>
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
      >
        <ButtonMui
          onClick={() => handleConfirm("TERMINATED")}
          fullWidth
          buttonType={"primary"}
          sx={{ color: "#fff" }}
          disabled={loading}
        >
          Terminate
        </ButtonMui>
        <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
          Cancel
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const StoreResell = ({
  handleClose,
  storeCode,
  handleConfirm,
  loading
}) => {
  const [select, setSelect] = React.useState("Other");
  const handleChange = (event: any) => {
    setSelect(event.target.value);
  };
  return (
    <Box sx={{ padding: "0.5rem 1rem 1.5rem 1rem" }}>
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "22px",
          fontWeight: 700,
          width: "90%"
        }}
      >
        Do you wish to resell the store ?
      </Typography>
      <Typography sx={{ fontSize: "14px", marginTop: "2rem" }} variant="body2">
        Select Reason
      </Typography>
      <Select
        labelId="source-select-label"
        value={select}
        onChange={handleChange}
        displayEmpty
        sx={{
          borderRadius: "8px",
          width: "100%",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(220, 223, 228, 1)" // Focus border color (on click)
          },
          "& .MuiSelect-select": {
            padding: "10px"
          },
          "& .MuiPaper-root": {
            border: "1px solid rgba(220, 223, 228, 1) !important", // Dropdown border color
            borderRadius: "12px !important", // Dropdown border radius
            overflow: "hidden"
          },
          "& .MuiMenu-paper": {
            border: "1px solid rgba(220, 223, 228, 1)", // Dropdown border color
            borderRadius: "12px" // Dropdown border radius
          }
        }}
      >
        <MenuItem value="Reason 1">
          <Typography>Reason 1</Typography>
        </MenuItem>
        <MenuItem value="Reason 2">
          <Typography>Reason 2</Typography>
        </MenuItem>
        <MenuItem value="Reason 3">
          <Typography>Reason 3</Typography>
        </MenuItem>
        <MenuItem value="Other">
          <Typography>Other</Typography>
        </MenuItem>
      </Select>
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
      >
        <ButtonMui
          onClick={() => handleConfirm("RESELL")}
          fullWidth
          buttonType={"primary"}
          sx={{ color: "#fff" }}
          disabled={loading}
        >
          Resell
        </ButtonMui>
        <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
          Cancel
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const StoreRevive = ({
  handleClose,
  storeCode,
  handleConfirm,
  loading
}) => {
  return (
    <Box sx={{ padding: "1.4rem 1rem 2rem 1rem" }}>
      <Typography
        variant="h2"
        sx={{
          color: "#FCBC0C",
          fontSize: "22px",
          fontWeight: 700
        }}
      >
        Do you wish to Revive the store ?
      </Typography>
      <Stack
        direction={"row"}
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{ margin: "4rem auto auto auto", maxWidth: "80%" }}
      >
        <ButtonMui
          onClick={() => handleConfirm("REVIVE")}
          sx={{ color: "#fff" }}
          fullWidth
          buttonType={"primary"}
          disabled={loading}
        >
          Yes
        </ButtonMui>
        <ButtonMui onClick={handleClose} fullWidth buttonType={"secondary"}>
          Cancel
        </ButtonMui>
      </Stack>
    </Box>
  );
};

export const StoreAction = ({ row, refetch }) => {
  const notify = useNotifier();
  const intl = useIntl();
  const [clientUpdate, { loading }] = useUpdateClientStatus({
    onCompleted: data => {
      const errors = data?.clientUpdate?.clientErrors;

      if (errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0]?.message || "An unknown error occurred",
            description: "Store update error",
            id: "store_update_error"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Store status updated successfully",
            description: "Store update success",
            id: "store_update_success"
          })
        });
      }
      refetch();
    }
  });

  const handleConfirm = async action => {
    try {
      const response = await clientUpdate({
        variables: {
          client: row?.action?.[0]?.id,
          input: {
            storeName: row?.action?.[0]?.clientName,
            status: action
          }
        }
      });

      if (response?.data?.clientUpdate?.errors?.length > 0) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: response.data.clientUpdate.errors[0].message,
            description: "Store update error",
            id: "store"
          })
        });
      }
    } catch (error) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Something went wrong while updating client Store",
          description: "Store update error",
          id: "store_update_error_generic"
        })
      });
    } finally {
      handleClose();
      refetch();
    }
  };

  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialog: "",
    code: ""
  });

  const handleClose = () => {
    setOpenDialog({
      enable: false,
      dialog: "",
      code: ""
    });
  };

  function DialogBox(openDialog, handleClose) {
    switch (openDialog?.dialog) {
      case "suspend":
        return (
          <StoreSuspend
            handleClose={handleClose}
            storeCode={openDialog?.code}
            handleConfirm={handleConfirm}
            loading={loading}
          />
        );
      case "live":
        return (
          <StoreLive
            handleClose={handleClose}
            storeCode={openDialog?.code}
            handleConfirm={handleConfirm}
            loading={loading}
          />
        );
      case "terminate":
        return (
          <StoreTermination
            handleClose={handleClose}
            storeCode={openDialog?.code}
            handleConfirm={handleConfirm}
            loading={loading}
          />
        );
      case "resell":
        return (
          <StoreResell
            handleClose={handleClose}
            storeCode={openDialog?.code}
            handleConfirm={handleConfirm}
            loading={loading}
          />
        );

      case "revive":
        return (
          <StoreRevive
            handleClose={handleClose}
            storeCode={openDialog?.code}
            handleConfirm={handleConfirm}
          />
        );
      default:
        return <></>;
    }
  }
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      <DialogMui openDialog={openDialog?.enable} onClose={handleClose}>
        {DialogBox(openDialog, handleClose)}
      </DialogMui>
      {row?.action?.map(item => {
        if (item?.enable) {
          return (
            <Typography
              variant="body2"
              sx={{
                borderRadius: "9px",
                fontSize: "14px",
                color: item?.color,
                fontWeight: 600,
                border: "1px solid #B3B9C6",
                padding: "0.3rem 0.6rem",
                cursor: "pointer"
              }}
              marginLeft="5px"
              onClick={() => {
                setOpenDialog({
                  enable: true,
                  dialog: item?.name,
                  code: row?.store_code
                });
              }}
            >
              {item?.name?.charAt(0).toUpperCase() + item?.name?.slice(1)}
            </Typography>
          );
        }
        return <></>;
      })}
    </Stack>
  );
};
