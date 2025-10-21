import Button from "@material-ui/core/Button";
import CircularProgress from "@material-ui/core/CircularProgress";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogContentText from "@material-ui/core/DialogContentText";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import TextField from "@material-ui/core/TextField";
import Checkbox from "@saleor/components/Checkbox";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import FormSpacer from "@saleor/components/FormSpacer";
import Money from "@saleor/components/Money";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import TableCellAvatar from "@saleor/components/TableCellAvatar";
import { OrderErrorFragment } from "@saleor/fragments/types/OrderErrorFragment";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
import useModalDialogOpen from "@saleor/hooks/useModalDialogOpen";
import useSearchQuery from "@saleor/hooks/useSearchQuery";
import { buttonMessages } from "@saleor/intl";
import { getMetaDataValue, maybe, parseJson, renderCollection } from "@saleor/misc";
import { FetchMoreProps } from "@saleor/types";
import getOrderErrorMessage from "@saleor/utils/errors/order";
import React, { useState } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";

import {
  SearchOrderVariant_search_edges_node,
  SearchOrderVariant_search_edges_node_variants
} from "../../types/SearchOrderVariant";
import { OrderDetails_order } from "@saleor/orders/types/OrderDetails";
import { useMetadataUpdate } from "@saleor/utils/metadata/updateMetadata";
import useNotifier from "@saleor/hooks/useNotifier";
import { useApolloClient } from "react-apollo";
import { PINCODE } from "@saleor/orders/queries";
import { usedraftOrderLinesBulkDelete } from "@saleor/orders/mutations";

const useStyles = makeStyles(
  theme => ({
    
    avatar: {
      paddingLeft: 0,
      width: 64
    },
    colName: {
      paddingLeft: 0
    },
    colVariantCheckbox: {
      padding: 0
    },
    content: {
      overflowY: "scroll"
    },
    grayText: {
      color: theme.palette.text.disabled
    },
    loadMoreLoaderContainer: {
      alignItems: "center",
      display: "flex",
      height: theme.spacing(3),
      justifyContent: "center",
      marginTop: theme.spacing(3)
    },
    overflow: {
      overflowY: "visible"
    },
    productCheckboxCell: {
      "&:first-child": {
        paddingLeft: 0,
        paddingRight: 0
      }
    },
    textRight: {
      textAlign: "right"
    },
    variantCheckbox: {
      left: theme.spacing(),
      position: "relative"
    },
    wideCell: {
      width: "100%"
    },
    input: {
      '& input[type=number]': {
          '-moz-appearance': 'textfield'
      },
      '& input[type=number]::-webkit-outer-spin-button': {
          '-webkit-appearance': 'none',
          margin: 0
      },
      '& input[type=number]::-webkit-inner-spin-button': {
          '-webkit-appearance': 'none',
          margin: 0
      }
    },
  }),
  { name: "OrderPincodeAddDialog" }
);


export interface OrderPincodeAddDialogProps{
  confirmButtonState: ConfirmButtonTransitionState;
  open: boolean;
  order: OrderDetails_order;
  onClose: () => void;
  refetch();

}
const OrderPincodeAddDialog: React.FC<OrderPincodeAddDialogProps> = props => {
  const {
    confirmButtonState,
    open,
    order,
    onClose,
    refetch,
  } = props;
  const [updateMetadata, updateMetadataOpts] = useMetadataUpdate({});
  const apolloClient = useApolloClient();
  const classes = useStyles(props);
  const intl = useIntl();
  const notify = useNotifier();
  const metadata = order?.metadata;


  const pincodeMeta = getMetaDataValue(metadata, "pincode") && parseJson(getMetaDataValue(metadata, "pincode"));


  const [pincode, setPincode] = useState(pincodeMeta)


const [ draftOrderLinesBulkDelete, draftOrderLinesBulkDeleteOpts] = usedraftOrderLinesBulkDelete({
  onCompleted: async (data:any) => {
    const res = await updateMetadata({
      variables:{
        keysToDelete: ["delivery_date", "delivery_information", "express", "standard"],
        id: order?.id,
        input: []
      }
    })
  },
})



const performLinesBulkDelete = async () => {
  const orderLinesIds = order?.lines.map((line) => line.id)
  const res = await draftOrderLinesBulkDelete({
    variables: {
      ids: orderLinesIds,
    }
  })

  if(res?.data?.draftOrderLinesBulkDelete?.orderErrors?.length > 0){
    notify({
      status: 'error',
      text: "Error in Bulk Order Lines Delete",
    });
  }else{
    refetch();
  }
 
}
  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

   
    const resData = await apolloClient.query<any, any>({
      query: PINCODE,
      variables: {
        pin: pincode
      }
    });
    if(resData?.data?.pincode?.serviceable){
      if(pincodeMeta !== pincode){
        performLinesBulkDelete();
       }
      const res = await updateMetadata({
        variables:{
          keysToDelete: [],
          id: order?.id,
          input: [
            { key: "pincode", value: pincode}
          ]
        }
      })
  
      if(res.data.updateMetadata.errors?.length === 0){
        notify({
          status: 'success',
          text: "Pincode Added"
        });
        onClose();
      }else{
        throw new Error(`Unable to Save: ${res?.data?.updateMetadata?.errors[0]?.field}`);
        
      }
     
  }else{
    notify({
      status: 'error',
      text: "Pincode Invalid"
    });
  }

  };

  return (
    <Dialog
      onClose={onClose}
      open={open}
      classes={{ paper: classes.overflow }}
      fullWidth
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit}>

    
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Add Pincode"
          description="dialog header"
        />
      </DialogTitle>
      <DialogContent className={classes.content}>
      <TextField
          placeholder="Enter Pincode"
          className={classes.input}
          fullWidth
          onChange={event => setPincode(event.target.value)}
          value={pincode}
          type="number"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          <FormattedMessage {...buttonMessages.back} />
        </Button>
        <ConfirmButton
          transitionState={updateMetadataOpts?.status}
          color="primary"
          variant="contained"
          type="submit"
          onClick={handleSubmit}
        >
          <FormattedMessage {...buttonMessages.confirm} />
        </ConfirmButton>
      </DialogActions>
      </form>
    </Dialog>
  );
};
OrderPincodeAddDialog.displayName = "OrderPincodeAddDialog";
export default OrderPincodeAddDialog;
