import {
  Button,
  Card,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputLabel,
  makeStyles,
  MenuItem,
  Portal,
  Select,
  TextField
} from "@material-ui/core";
import { ErrorOutline } from "@material-ui/icons";
import CancelOutlinedIcon from "@material-ui/icons/CancelOutlined";
import ImageIcon from "@material-ui/icons/Image";
import Form from "@rjsf/material-ui";
import React, { useEffect } from "react";
import FileUpload from "../../content/FileUploadForMeta/FileUpload";

export interface IPopupProps {
  title: string;
  schema: any;
  formData?: object;
  openPopup: boolean;
  setOpenPopup: Function;
  onChange?: (e) => void;
  handleSubmit?: (e, value) => void;
}
const useStyles = makeStyles(
  {
    dialogPaper: {
      height: "100%",
      width: "100%"
    },
    form: {
      "& button": {
        "&:hover": {
          backgroundColor: "#067069"
        },
        backgroundColor: "#06847B",
        marginLeft: "3px",
        marginRight: "3px"
      },
      "& input": {
        overflow: "unset"
      },
      "& label": {
        overflowX: "unset"
      },
      "& span": {
        color: "#EFF5F8"
      },
      "& svg": {
        color: "#EFF5F8",
        margin: 0
      },
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between"
    },
    popupDialog: {
      height: "100%",
      width: "100%"
    },
    propupTitle: {
      padding: 0
    },
    submitButton: {
      alignSelf: "center",
      margin: "15px",

      width: "200px"
    },
    submitContainer: {
      borderRadius: "8px",
      bottom: "-24px",
      position: "sticky",
      textAlign: "center",
      zIndex: 9
    },
    titleDiv: {
      alignItems: "center",
      display: "flex",
      justifyContent: "space-between",
      padding: "0 24px",
      textTransform: "uppercase"
    }
  },
  { name: "PopUpForm" }
);
export const Popup: React.FC<IPopupProps> = props => {
  const {
    schema,
    title,
    formData,
    openPopup,
    setOpenPopup,
    onChange,
    handleSubmit
  } = props;
  const classes = useStyles({});

  let errorMsg = "Farzicom ran into an unexpected problem";
  const isError = (data: any) => {
    try {
      if (data === undefined) {
        errorMsg = "Undefined";
        return true;
      }
      if (data === null) {
        errorMsg = "Null";
        return true;
      }

      if (Array.isArray(data) && data.length === 0) {
        errorMsg = "Empty Array";
        return true;
      }

      if (Array.isArray(data)) {
        const type = data.map(item => typeof item);

        if (!(new Set(type).size === 1)) {
          errorMsg = "Array with different Type of child";
          return true;
        }

        if (type[0] === "object") {
          const empty = data.map(
            item =>
              Object.keys(item).length === 0 && item.constructor === Object
          );

          if (empty.includes(true) && new Set(empty).size === 1) {
            errorMsg = "Array of Objects Empty";
            return true;
          }
        }
      }
      if (
        data !== "null" &&
        Object.keys(data).length === 0 &&
        data.constructor === Object
      ) {
        errorMsg = "Empty Object";
        return true;
      }
      return false;
    } catch (err) {
      return true;
    }
  };

  const CustomString = props => {
    console.log(props)
    const [imgUpload, setImgUpload] = React.useState(false);
    const [imageExists, setImageExists] = React.useState(false);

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

    useEffect(() => {
      checkIfImageExists(props.value);
    }, []);

    return (
      <>
        <TextField
          type="text"
          className="custom"
          label={props.label}
          InputProps={{
            endAdornment: (
              <>
                {imageExists ? (
                  <img src={props.value} style={{ height: "50px" }} />
                ) : (
                  <></>
                )}
                <IconButton color="primary" onClick={() => setImgUpload(true)}>
                  <ImageIcon fontSize="small" />
                </IconButton>
              </>
            )
          }}
          fullWidth
          onChange={event => props.onChange(event.target.value)}
          required={props.required}
          value={props.value}
        />
        <Portal>
          {imgUpload && (
            <Dialog
              open={imgUpload}
              maxWidth="xl"
              classes={{ paper: classes.dialogPaper }}
            >
              <DialogTitle className={classes.propupTitle}>
                <div className={classes.titleDiv}>
                  {" "}
                  Upload image
                  <IconButton onClick={() => setImgUpload(false)}>
                    <CancelOutlinedIcon fontSize="large" />
                  </IconButton>
                </div>
              </DialogTitle>
              <DialogContent>
                <FileUpload
                  onChange={e => {
                    props.onChange(e.imageUrl);
                    // setImgUpload(false);
                  }}
                />
              </DialogContent>
            </Dialog>
          )}
        </Portal>
      </>
    );
  };
  const CustomCheckbox = function(props) {
    return (
      <>
        <FormControl>
          <InputLabel>{props.label}</InputLabel>
          <Select
            value={props.value}
            onChange={() => props.onChange(!props.value)}
          >
            <MenuItem value={"true"}>True</MenuItem>
            <MenuItem value={"false"}>False</MenuItem>
          </Select>
        </FormControl>
      </>
    );
  };


  // const [imgUpload, setImgUpload] = React.useState(false);
  const [imageVal, setImageVal] = React.useState(formData);
  // const [imageExists, setImageExists] = React.useState(false);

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



  // const customFields = { StringField: CustomString };
  const customWidgets = {
    CheckboxWidget: CustomCheckbox,
    TextWidget: CustomString
  };
  return (
    <>
      <Dialog
        open={openPopup}
        maxWidth="xl"
        classes={{ paper: classes.dialogPaper }}
      >
        <DialogTitle className={classes.propupTitle}>
          <div className={classes.titleDiv}>
            {title || "Key"}

            <IconButton onClick={() => setOpenPopup(false)}>
              <CancelOutlinedIcon fontSize="large" />
            </IconButton>
          </div>
        </DialogTitle>
        <DialogContent>
        <>
         <FileUpload
                  onChange={e => {
                    // onChange(e.imageUrl);
                    setImageVal(e.imageUrl);
                    // setImgUpload(false);
                  }}
                />
            <div className={classes.submitContainer}>
                <Button
                  type="submit"
                  variant="contained"
                  onClick={(e) => handleSubmit(e, imageVal)}
                  size="large"
                  color="primary"
                  className={classes.submitButton}
                >
                  Submit
                </Button>
              </div>

            </>
        </DialogContent>
      </Dialog>
    </>
  );
};
Popup.displayName = "Popup";
export default Popup;
