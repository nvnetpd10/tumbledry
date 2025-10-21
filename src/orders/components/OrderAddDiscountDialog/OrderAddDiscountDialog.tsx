import { Checkbox, FormControl, FormControlLabel, InputLabel, Select, TextField } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import CardSpacer from "@saleor/components/CardSpacer";
import { buttonMessages } from "@saleor/intl";
import React, { useEffect } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import useNotifier from "../../../hooks/useNotifier";
import { useDraftOrderAddCode } from "../../mutations";
import { OrderDetails_order } from "@saleor/orders/types/OrderDetails";

const useStyles = makeStyles(
  {
    overflow: {
      overflowY: "visible"
    },
    discountType: {
      display: "flex",
      justifyContent: "space-between",
      gap: "1rem"
    },
    dicountTypeRight: {
      width: "50%"
    },
    discountTypeLeft: {
      width: "50%"
    },
    reasonField: {
      width: "100%"
    }
  },
  { name: "OrderAddDiscountDialog" }
);

interface OrderAddDiscountDialogProps {
  // confirmButtonState: ConfirmButtonTransitionState;
  // address: AddressTypeInput;
  open: boolean;
  // errors: OrderErrorFragment[];
  // variant: "billing" | "shipping" | string;
  // countries?: Array<{
  //   code: string;
  //   label: string;
  // }>;
  recall: any;
  orderId: string;
  order?: OrderDetails_order;
  onClose();
  // onConfirm(data: AddressInput);
}

const OrderAddDiscountDialog: React.FC<OrderAddDiscountDialogProps> = props => {
  const {
    // address,
    // confirmButtonState,
    open,
    orderId,
    recall,
    order,
    // errors = [],
    // variant,
    // countries = [],
    onClose

    // onConfirm
  } = props;
  const classes = useStyles(props);
  const intl = useIntl();
  const notify = useNotifier();
  const [couponInfo, setCouponInfo] = React.useState({
    code: "",
    discountAmount: ""
  });

  const [ showDiscountAmount, setShowDiscountAmount] = React.useState(false);
  const [type, setType] = React.useState("FIXED");

useEffect(()=>{
  if(showDiscountAmount && type !== "FIXED"){
    setType("FIXED");
  }
},[showDiscountAmount, type])

  const [addCode, addCodeResult] = useDraftOrderAddCode({
    onCompleted: (data: any) => {
      if (!data.draftOrderAddPromoCode.orderErrors.length) {
        recall();
        notify({
          status: "success",
          text: "promo code added !"
        });
        onClose();
        setCouponInfo({
          code: "",
          discountAmount: ""
        });
      } else {
        notify({
          status: "error",
          text: "Failed!"
        });
      }
    }
  });

  const handleChangeType = event => {
    event.stopPropagation();
    event.preventDefault();
    setType(event.target.value);
  };
  const handleCouponData = event => {
    event.stopPropagation();
    event.preventDefault();
    const { name, value } = event.target;
    setCouponInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleCouponSubmit = event => {
    event.stopPropagation();
    event.preventDefault();

    if(!showDiscountAmount){
      addCode({
        variables: {
          input: {
            orderId,
            code: couponInfo.code,
            discountType: type,
            discountAmount: Number(couponInfo.discountAmount),
            // discountWithoutCoupon: false
          }
        }
      });
    }else{
      const discountAmount = Number(order?.subtotal?.gross?.amount) -  Number(couponInfo.discountAmount)
      if(!isNaN(discountAmount) && discountAmount >= 0){
        addCode({
          variables: {
            input: {
              orderId,
              // code: couponInfo.code,
              code:"",
              discountType: type,
              discountAmount: Number(discountAmount),
              discountWithoutCoupon: true

            }
          }
        });
        
      }else{
        notify({
          status: "error",
          text: "Inavlid Discount Amount"
        });
      }
    }
  };
  return (
    <Dialog onClose={onClose} open={open} classes={{ paper: classes.overflow }}>
      <form onSubmit={handleCouponSubmit}>
        <DialogTitle>
          {intl.formatMessage({
            defaultMessage: "Add Coupon Discount",
            description: "dialog header",
            id: "add-discount-header"
          })}
        </DialogTitle>

        <DialogContent className={classes.overflow}>
          {/* <form noValidate autoComplete="off" className={classes.reasonField}> */}
          {!showDiscountAmount ? <TextField
            id="standard-secondary"
            label="Coupon Code"
            color="secondary"
            value={couponInfo.code}
            name="code"
            onChange={handleCouponData}
            className={classes.reasonField}
            required
            // helperText="Your customers can see this reason."
          /> : <></>}
          {/* </form> */}
          <CardSpacer />
          <div className={classes.discountType}>
            <FormControl
              variant="outlined"
              className={classes.discountTypeLeft}
            >
              <InputLabel htmlFor="outlined-age-native-simple">
                Discount Type
              </InputLabel>
              <Select
                native
                value={type}
                onChange={handleChangeType}
                // label="Type"
                // inputProps={{
                //   name: 'age',
                //   id: 'outlined-age-native-simple',
                // }}
              >
                <option value={"FIXED"}>Amount</option>
                <option value={"PERCENTAGE"}>Percentage</option>
              </Select>
            </FormControl>
            <TextField
              id="outlined-number"
              className={classes.dicountTypeRight}
              type="number"
              variant="outlined"
              // helperText={getErrorMessage(formErrors.lastName, intl)}
              value={couponInfo.discountAmount}
              label={type === "PERCENTAGE" ? "%" : "₹"}
              name="discountAmount"
              onChange={handleCouponData}
              required
              fullWidth
            />
          </div>
          <FormControlLabel
            control={
              <Checkbox
              // disabled={disabled}
              checked={showDiscountAmount}
              onChange={(e) => setShowDiscountAmount(prev => !prev)}
              />
            }
            label="Set Purchase Amount"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>
            <FormattedMessage {...buttonMessages.back} />
          </Button>
          <Button color="primary" variant="contained" type="submit">
            <FormattedMessage {...buttonMessages.confirm} />
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

OrderAddDiscountDialog.displayName = "OrderAddDiscountDialog";
export default OrderAddDiscountDialog;