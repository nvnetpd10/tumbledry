import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Stack, CircularProgress  } from '@mui/material';
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui';
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import useNotifier from "@saleor/hooks/useNotifier";
import { useOrderLineBulkStatusUpdate} from "../mutations";


const OrderManagementBulkActionDialog = ({
  openDialog,
  setOpenDialog,
  refetch,
  handleClose,
  setOrdersSelected,
  setPage
}) => {

    const notify = useNotifier();


    const [bulkOrderLineStatusUpdate, { loading, ...bulkOrderLineStatusUpdateResult }] = useOrderLineBulkStatusUpdate({
        onCompleted: (result) => {
            const error = result?.orderLineBulkStatusUpdate?.orderErrors;
            if(error?.length >0){   
            notify({
                status: "error",
                text: error[0]?.message,
                defaultMessage: "Error updating order status"
    
            })
            }else{
            notify({
                status: "success",
                text: "Order status updated successfully",
                defaultMessage: "Order status updated successfully"
            })
            setOrdersSelected([]);
            refetch();
            setOpenDialog({
                enable: false,
                dialog: "",
                submit: () => {},
                closeDialog: () => {},
                message: null,
                mutation: null,
                mutationResult: null
            });
            
            }
    
            setPage(0);
            
        },
    
        onError: (error) =>{
            console.error("mk ready erroor", error);
            notify({
            status: "error",
            text: error.message,
            defaultMessage: "Error updating order status"
            })
        }
    })

    const SendToWorkshoDialog = {
        title: (
            <Typography color={"orange"} variant="h5">
            Confirm!
            </Typography>
        ),
        content(openDialog) {
            return <Typography variant="h6">{openDialog.message}</Typography>;
        },
        actions(openDialog) {
            return (
            <Stack
                direction={"row"}
                spacing={2}
                justifyContent={"center"}
                alignItems={"center"}
                sx={{ width: "100%" }}
            >
                <ButtonMui
                onClick={() => {
                    bulkOrderLineStatusUpdate({
                        variables: {
                            ids: openDialog.allLineIds,
                            reason: "",
                            status: openDialog.orderStatus
                        },
                    });
                }}
                data-action = {openDialog.dialog}
                fullWidth
                buttonType={"primary"}
                sx={{minHeight: '40px'}}
                >
                { loading ? <CircularProgress size={20} sx={{
                            color: "#ffffff",
                            "& svg": { margin: "0 !important" }
                            }}/> : "Yes"}
                </ButtonMui>
                <ButtonMui
                onClick={openDialog.closeDialog}
                fullWidth
                buttonType={"secondary"}
                >
                Cancel
                </ButtonMui>
            </Stack>
            );
        }
        };


        
     const renderDialogProps = () => {
        switch (openDialog?.dialog) {
          case "sendToWorkshop":
            return SendToWorkshoDialog;
        case "markAsReady":
            return SendToWorkshoDialog;
        case "receivedFromWorkshopReady":
            return SendToWorkshoDialog;
          default:
            return {
              title: null,
              content(openDialog) {
                return null;
              },
              actions(openDialog) {
                return null;
              }
            };
        }
      };
    
      return (
        <>
          <CustomDialogMui
            open={openDialog?.enable}
            actions={renderDialogProps().actions(openDialog)}
            title={renderDialogProps().title}
            handleClose={handleClose}
            closeIcon={false}
            backDropClick={false}
          >
            {renderDialogProps().content(openDialog)}
          </CustomDialogMui>
        </>
      );

};

export default OrderManagementBulkActionDialog;