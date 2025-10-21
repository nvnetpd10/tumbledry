import { Checkbox, FormControl, FormControlLabel, IconButton, InputLabel, Portal, Select, TextField } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { makeStyles } from "@material-ui/core/styles";
import CardSpacer from "@saleor/components/CardSpacer";
import { buttonMessages } from "@saleor/intl";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { OrderDetails_order } from "@saleor/orders/types/OrderDetails";
import { MetadataInput } from "@saleor/types/globalTypes";
import useNotifier from "@saleor/hooks/useNotifier";
import { getMetaDataValue, isJson, parseJson } from "@saleor/misc";
import { Metadata_metadata } from "@saleor/fragments/types/Metadata";
import { useMetadataUpdateV2 } from "@saleor/utils/metadata/updateMetadata";
import ConfirmButton from "../ConfirmButton/ConfirmButton";
import { DEFAULT_SHOP_LOGO } from "@saleor/config";
import Popup from "./Popup";
import EditIcon from "@material-ui/icons/Edit";
import ejs from "easy-json-schema";
import ImageIcon from "@material-ui/icons/Image";
import CancelOutlinedIcon from "@material-ui/icons/CancelOutlined";
import FileUpload from "../FileUpload";




const useStyles = makeStyles(
  {
    dialogPaper: {
      overflowY: "visible",
      minWidth: 600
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
    },
    svgBtn: {
        padding: "6px",
        paddingLeft:"1rem",
        "& svg": {
          fontSize: "1.25rem"
        }
      },
   inputContainer:{
        display: "flex",
      },
      popupDialog: {
        height: "100%",
        width: "100%"
      },
      propupTitle: {
        padding: 0
      },
      titleDiv: {
        alignItems: "center",
        display: "flex",
        justifyContent: "space-between",
        padding: "0 24px",
        textTransform: "uppercase"
      }
  },
  { name: "LogoUrlDialog" }
);

interface LogoUrlInputProps {
  // confirmButtonState: ConfirmButtonTransitionState;
  // address: AddressTypeInput;
  open: boolean;
  // errors: OrderErrorFragment[];
  // variant: "billing" | "shipping" | string;
  // countries?: Array<{
  //   code: string;
  //   label: string;
  // }>;
  // data: Record<"metadata" | "privateMetadata", Metadata_metadata[]>;
  data: Metadata_metadata[];
  shopMetaId: string;
  onClose();
  // onConfirm(data: AddressInput);
}



const LogoUrlInput: React.FC<LogoUrlInputProps> = props => {
  const {
    // address,
    // confirmButtonState,
    open,
    data,
    shopMetaId,
    // errors = [],
    // variant,
    // countries = [],
    onClose

    // onConfirm
  } = props;
  const [
    updateMetadataV2,
    updateMetadataV2Opts
  ] = useMetadataUpdateV2({});
  const [imageExists, setImageExists] = useState(false);
  const checkIfImageExists = (url: string) => {
    const img: HTMLImageElement = new Image();
    img.src = url;

    if (img.complete) {
      setImageExists(true);
    } else {
      img.onload = () => {
        setImageExists(true);
      };

      img.onerror = () => {
        setImageExists(false);
      };
    }
  };




  const classes = useStyles(props);
  const [OpenPopup, setOpenPopup] = React.useState(false);

  const intl = useIntl();
  const notify = useNotifier();



  const logoMeta:string = data && getMetaDataValue(data, 'logo') && parseJson(getMetaDataValue(data, 'logo'));

  const getLogoValue = logoMeta || DEFAULT_SHOP_LOGO;
  const [ logoValue, setLogoValue ] = useState(getLogoValue);
  const schema = ejs(
    isJson(logoValue) ? parseJson(logoValue) : logoValue
  );


  useEffect(()=> {
    checkIfImageExists(logoValue);
 },[logoValue])

  const formData = isJson(logoValue)
                  ? parseJson(logoValue)
                  : logoValue;

  useEffect(()=> {
     if(logoMeta){
      setLogoValue(getLogoValue)
     }
  },[logoMeta])
  useEffect(()=> {
     if(getLogoValue){
      setLogoValue(getLogoValue)
     }
  },[open])
  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try{
      if(typeof formData ===  'string' && formData !== ''){
       const res =  await updateMetadataV2({
          variables: {
            keysToDelete: [],
            id: shopMetaId,
            input:
            [
              { key: 'logo', value: JSON.stringify(formData) }
            ],
          }
        })
        if(res.data.updateMetadataV2.errors?.length === 0){
          notify({
            status: 'success',
            text: "Logo URL Added"
          });
          onClose();
        }else{
          throw new Error(`Unable to Save: ${res?.data?.updateMetadataV2?.errors[0]?.field}`);
          
        }
      }else{
        notify({
          status: "error",
          text: "Invalid Logo Url"
        });
      }

    }catch(e){
      notify({
        status: "error",
        text: `API Error: ${e}`
      });
      onClose();
    }
  }


  const onLogoInputChange = (e) => {
    setLogoValue(e.target.value);
  }

  let UpdatedData = formData;

  const onFormChange = (e: any) => {

    UpdatedData = JSON.stringify(e.formData);
  };

  const handleSubmitPopUp = (e, value) => {
    e.preventDefault();
    setLogoValue(value);
    if (UpdatedData !== formData) {
      setLogoValue(UpdatedData);
    }
    setOpenPopup(false);
  };
  return (
    <Dialog onClose={onClose} open={open} classes={{ paper: classes.dialogPaper }} maxWidth="md">
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {intl.formatMessage({
            defaultMessage: "Add Logo",
            description: "dialog header",
            id: "add-discount-header"
          })}
        </DialogTitle>

        <DialogContent className={classes.overflow}>
          <div className={classes.inputContainer}>

          <TextField
          className="custom"
          InputProps={{
            endAdornment: (
              <>
                {imageExists ? (
                  <img src={logoValue} style={{ height: "50px" }} />
                ) : (
                  <></>
                )}
              </>
            )
          }}
          fullWidth
          onChange={event => setLogoValue(event.target.value)}
          value={logoValue}
        />
        <IconButton
            className={classes.svgBtn}
            color="primary"
            onClick={() => setOpenPopup(true)}
          >
            <EditIcon />
          </IconButton>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>
            <FormattedMessage {...buttonMessages.back} />
          </Button>
          <ConfirmButton
              transitionState={updateMetadataV2Opts?.status}
              variant="contained"
              type="submit"
              data-test="submit"
            >
               <FormattedMessage {...buttonMessages.confirm} />
            </ConfirmButton>
        </DialogActions>
      </form>
      <Portal>
          {OpenPopup && (
            <Popup
              title={"Edit Logo"}
              schema={schema}
              formData={formData && formData}
              openPopup={OpenPopup}
              setOpenPopup={setOpenPopup}
              onChange={onFormChange}
              handleSubmit={handleSubmitPopUp}
            />
          )}
        </Portal>
    </Dialog>
  );
};

LogoUrlInput.displayName = "LogoUrlInput";
export default LogoUrlInput;
