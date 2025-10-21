import { FormControlLabel } from "@material-ui/core";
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
import RadioGroupField from "@saleor/components/RadioGroupField";
import Skeleton from "@saleor/components/Skeleton";
import useNotifier from "@saleor/hooks/useNotifier";
import { buttonMessages } from "@saleor/intl";
import { getMetaDataValue, maybe, parseJson, renderCollection } from "@saleor/misc";
import { useDeliveryScheduleByPincode } from "@saleor/orders/queries";
import { OrderDetails_order } from "@saleor/orders/types/OrderDetails";
import { FetchMoreProps } from "@saleor/types";
import getOrderErrorMessage from "@saleor/utils/errors/order";
import { useMetadataUpdate } from "@saleor/utils/metadata/updateMetadata";
import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";

import {
  SearchOrderVariant_search_edges_node,
  SearchOrderVariant_search_edges_node_variants
} from "../../types/SearchOrderVariant";



export const DeliveryTypesMeta = {

  express: 'express',
  standard: 'standard',
}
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
    deliveryScheduleDays:{
       "&input[type=radio]":{
        opacity: 0,
       }
    }
    ,
    deliveryScheduleContainer:{
      "backgroundColor": "#EFF5F8",
      "padding": "1rem",
      "borderRadius": 4,
      "marginBottom": "1rem"
    },
    skusContainer:{
      "paddingLeft": "2rem",
      "color": "#8b8888",
      "display": "flex",
      "flexDirection": "column",
    },
    deliverScheduleLoader:{
      margin: "1rem",
      height:50,
    },
    standardDeliveryHeader:{
    "marginBottom": "1rem",
    "fontSize": "1rem",
    },
    skus:{
    "border": "2px dashed #06847B",
    "width": "7rem",
    "padding": 5,
    "borderRadius": 5,
    "text-align": "center",
    "marginBottom": "0.5rem"
    }
  }),
  { name: "OrderAddDeliveryScheduleDialog" }
);



const ScrollToElement = (elementString:string) =>{
   const element = document.querySelector(elementString).scrollIntoView({
        behavior: 'smooth'
      });
}

export interface OrderAddDeliveryScheduleDialogProps{
  confirmButtonState: ConfirmButtonTransitionState;
  open: boolean;
  order: OrderDetails_order;
  onClose: () => void;
}
const OrderAddDeliveryScheduleDialog: React.FC<OrderAddDeliveryScheduleDialogProps> = props => {
  const {
    confirmButtonState,
    open,
    order,
    onClose,
  } = props;
  const [updateMetadata, updateMetadataOpts] = useMetadataUpdate({});
  const classes = useStyles(props);
  const intl = useIntl();
  const notify = useNotifier();
  const metadata = order?.metadata;


  const pincodeMeta = getMetaDataValue(metadata, "pincode") && parseJson(getMetaDataValue(metadata, "pincode"));

  const expressSKUs = getMetaDataValue(metadata, DeliveryTypesMeta.express) && parseJson(getMetaDataValue(metadata, DeliveryTypesMeta.express));
  const StandardSKUs = getMetaDataValue(metadata, DeliveryTypesMeta.standard) && parseJson(getMetaDataValue(metadata, DeliveryTypesMeta.standard));

  
  const [pincode, setPincode] = useState(pincodeMeta);
  const [expressArray, setExpressArray] = useState(expressSKUs || []);
  const [standardArray, setstandardArray] = useState(StandardSKUs || []);
  const [ selectedDay, setSelectedDay] = useState();
  const [ selectedDate, setSelectedDate] = useState();
  const [selectDeliverySchedule, setSelectDeliverySchedule] = useState("");
  const [ expressSelected , setExpressSelected ] = useState(false);


//  if express or standard SKu meta change , set them.
 useEffect(()=> {
  if(expressSKUs?.length > 0){
    setExpressArray(expressSKUs || []);

  }
  if(StandardSKUs?.length > 0){
    setstandardArray(StandardSKUs || []);
  }

  if(order?.lines.length === 0){
    setExpressArray([]);
    setstandardArray([]);
  }

  if(StandardSKUs?.length === 0){
    setstandardArray([]);
  }

  if(expressSKUs?.length === 0){
    setExpressArray([]);
  }
 },[JSON.stringify(expressSKUs),JSON.stringify(StandardSKUs), order?.lines?.length])


 useEffect(()=> {
  if(pincodeMeta){
    setPincode(pincodeMeta)
  }
 },[pincodeMeta])
  const { data, loading} =  useDeliveryScheduleByPincode({
    displayLoader: true,
    variables: {
      pincode: pincodeMeta,
      first: 5
    }
  })

  const deliverySchedules = data?.deliverySchedulesByPincode?.edges?.map(schedule => schedule?.node)
  




// express delivery schedule data
const expressDelivery = deliverySchedules?.filter((schedule) => schedule.isExpress === true).map((schedule)=> ({
    label: schedule?.deliveryDay,
    value: schedule?.deliveryDay,
    id: schedule?.id,
    date: schedule?.deliveryDate,


  }))


useEffect(()=> {
  if(expressDelivery?.length > 0 && expressArray?.length > 0) {
    setExpressSelected(true)
  }else{
    setExpressSelected(false)
  }
 },[open])



// standard delivery options
const radioGroupChoices = deliverySchedules?.filter((schedule) => schedule.isExpress !== true)?.map((schedule)=> ({
    label: schedule?.deliveryDay,
    value: schedule?.deliveryDay,
    id: schedule?.id,
    date: schedule?.deliveryDate,



  }));

const onDeliveryDaySelect = (event: React.ChangeEvent<any>) => {
  setSelectDeliverySchedule(event?.target.value)
  if(expressArray.length > 0 && !expressSelected){
    setstandardArray([...standardArray, ...expressArray])
    setExpressArray([])
    setExpressSelected(false)
  }

  const deliveryDay = event?.target.value;
  const deliveryDate = radioGroupChoices.find((choices) => choices.value === deliveryDay)?.date
  setSelectedDay(deliveryDay)
  setSelectedDate(deliveryDate)

}

const handleExpressSelection = (event: React.ChangeEvent<any>) => {
  const expressSelectedValue = !expressSelected;
  if(expressSelectedValue){
    const newStandardArray = standardArray.filter( ( el ) => !expressSKUs.includes( el ) );
    if(newStandardArray.length === 0){
      setSelectDeliverySchedule("")
    }
    setstandardArray(newStandardArray)
    setExpressArray(expressSKUs)
  }else{
    setstandardArray([...standardArray, ...expressArray])
    setExpressArray([])
   
    setSelectDeliverySchedule(radioGroupChoices[0]?.value);
  }

  setExpressSelected((prev) =>!prev)
}

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();


    // handle if standard SKus exists and  standard delivery option is not select 
    if(StandardSKUs?.length > 0 && radioGroupChoices && radioGroupChoices?.length > 0  && !selectDeliverySchedule ){
      notify({
        status: 'error',
        text: "Select a Standard Delivery Option"
      });
      return;
    }
 


    
    const metaVal = {
      deliveryPincode: pincode,
      day: selectedDay || "",
      date: selectedDate || "",
      slotTime:"",
      normalProductIds: standardArray,
      expressProductIds: expressArray
    }

       // if standard Skus does not exist and standard delivery option is also not available, set delivery date as express
       if(!StandardSKUs && !selectDeliverySchedule){
       metaVal.date = expressDelivery[0]?.date;
        setSelectedDate(expressDelivery[0]?.date)
      }

    // update metaData for delivery_information and delivery date
    const res = await updateMetadata({
      variables:{
        keysToDelete: [],
        id: order?.id,
        input: [
          { key: "delivery_information", value:JSON.stringify(metaVal) },
          { key: "delivery_date", value: metaVal?.date || "" },
        ]
      }
    })

    if(res?.data?.updateMetadata?.errors?.length === 0){
      notify({
        status: 'success',
        text: "Delivery Schedule Added"
      });
      onClose();
      ScrollToElement("#DeliveryInfoCard")
     
    }else{
      throw new Error(`Unable to Save: ${res?.data?.updateMetadata?.errors[0]?.field}`);
      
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
          defaultMessage="Select Delivery Date"
          description="dialog header"
        />
      </DialogTitle>
      {loading ? <>
        <FormattedMessage
          defaultMessage="Getting Delivery Schedules..."
          description="delivery schedule loading"
        />
       <Skeleton className={classes.deliverScheduleLoader}/>
       <Skeleton className={classes.deliverScheduleLoader}/>
       </> : 
      ( <DialogContent className={classes.overflow}>
       {expressDelivery?.length > 0 && expressSKUs?.length > 0 && <div className={classes.deliveryScheduleContainer}>
        <FormControlLabel
            control={
              <Checkbox
              // disabled={disabled}
              checked={expressSelected}
              onChange={handleExpressSelection}
              
              />
            }
            label="Select for Express Delivery"
          />
          <div className={classes.skusContainer}>{Array.isArray(expressArray) && expressArray?.map((sku) => <div className={classes.skus}>{sku}</div>)}</div>
        </div>}
      {radioGroupChoices?.length > 0 ?
      <div  className={classes.deliveryScheduleContainer}>
        <div className={classes.standardDeliveryHeader}>
         <FormattedMessage
          defaultMessage="Standard Delivery Options"
          description="Standard Delivery Options"
        />

        </div>
         <RadioGroupField
          choices={radioGroupChoices}
          name=""
          onChange={(e) => {
            onDeliveryDaySelect(e)
          }}
          value={selectDeliverySchedule}
          className={classes.deliveryScheduleDays}
          // label={label}
        /> 
        <div className={classes.skusContainer}>{Array.isArray(standardArray) && standardArray?.map((sku) => <div  className={classes.skus}>{sku}</div>)}</div>
        </div>
        : <></>}
      </DialogContent>)}
     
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
OrderAddDeliveryScheduleDialog.displayName = "OrderAddDeliveryScheduleDialog";
export default OrderAddDeliveryScheduleDialog;
