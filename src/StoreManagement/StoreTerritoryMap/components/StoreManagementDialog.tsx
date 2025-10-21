import { Box, Button } from "@mui/material";
import DialogMui from "@saleor/components/DialogMui";
import * as React from "react";
const StoreManagementDialog = ({ open, handleClose, type, title }) => {
  const renderDialogContent = () => {
    switch (type) {
      case "overlapping":
        return (
          <>
            <Box>Overlaping Dialog</Box>
            <Button onClick={handleClose}>allow</Button>
            <Button onClick={handleClose}>no</Button>
          </>
        );
      case "edit":
        return <div>Edit Store Content</div>;
      case "delete":
        return <div>Delete Store Confirmation</div>;
      default:
        return <div>Default Content</div>;
    }
  };
  return (
    <DialogMui openDialog={open} onClose={handleClose} title={title}>
      {renderDialogContent()}
    </DialogMui>
  );
};

export default StoreManagementDialog;
