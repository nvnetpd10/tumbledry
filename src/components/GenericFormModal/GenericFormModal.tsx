import { IconButton, Portal, Tooltip, Typography } from "@material-ui/core";
import Modal from "@material-ui/core/Modal";
import { makeStyles } from "@material-ui/core/styles";
import ArrowDownwardIcon from "@material-ui/icons/ArrowDownward";
import FormSpacer from "@saleor/components/FormSpacer";
import ejs from "easy-json-schema";
import React from "react";
import Popup from "../Metadata/Popup";
import { isJson } from "../../misc";

function getModalStyle() {
  const top = 50;
  const left = 50;

  return {
    top: `${top}%`,
    left: `${left}%`,
    transform: `translate(-${top}%, -${left}%)`
  };
}

const useStyles = makeStyles(
  theme => ({
    paper: {
      position: "absolute",
      textAlign: "center",
      alignItems: "center",
      width: 600,
      height: 575,
      overflow: "auto",
      backgroundColor: theme.palette.background.paper,
      borderRadius: "7",
      border: "none",
      outline: "none",
      boxShadow: theme.shadows[5],
      padding: theme.spacing(2, 4, 3)
    },
    title: {
      fontSize: "1.5rem",
      margin: theme.spacing(1.5),
      textAlign: "left"
    },
    rowLabel: {
      float: "left",
      marginBottom: 10,
      fontSize: 17,
      marginLeft: 22
    },
    inputstyle: {
      width: 490,
      height: 40,
      fontSize: 15,
      color: "#3D3D3D",
      outline: "none"
    },
    responseContainer: {
      display: "flex",
      flexDirection: "column"
    },
    response: {
      display: "flex",
      height: 40,
      fontSize: 15,
      margin: "10px 0 0 22px"
    },
    responseLabel: {
      textAlign: "left",
      fontSize: 17,
      marginLeft: 22
    }
  }),
  { name: "GenericFormModal" }
);

export default function GenericFormModal(props) {
  const classes = useStyles({});
  // getModalStyle is not a pure function, we roll the style only on the first render
  const [OpenPopup, setOpenPopup] = React.useState(false);
  const responseBody = props.data.responseBody;

  const [modalStyle] = React.useState(getModalStyle);
  const formData = isJson(responseBody)
    ? JSON.parse(responseBody)
    : responseBody;
  const schema = ejs(
    isJson(responseBody) ? JSON.parse(responseBody) : responseBody
  );

  const body = (
    <div style={modalStyle} className={classes.paper}>
      <Typography className={classes.title} variant="subtitle2">
        Form
      </Typography>
      <FormSpacer />
      <label className={classes.rowLabel} htmlFor="customerName">
        Name
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Name"
        value={props.data.name}
      />

      <FormSpacer />
      <label className={classes.rowLabel} htmlFor="formName">
        Form Name
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Form Name"
        value={props.data.formName}
      />
      <FormSpacer />
      <label className={classes.rowLabel} htmlFor="phoneNumber">
        Phone Number
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Phone Number"
        value={props.data.phone}
      />

      <FormSpacer />
      <label className={classes.rowLabel} htmlFor="emailAddress">
        Email address
      </label>
      <input
        className={classes.inputstyle}
        type="email"
        placeholder="Email Address"
        value={props.data.email}
      />
      <FormSpacer />
      <div className={classes.responseContainer}>
        <label className={classes.responseLabel} htmlFor="responseBody">
          Response Body
        </label>
        <div className={classes.response}>
          <input
            className={classes.inputstyle}
            placeholder="Response Body"
            value={props.data.responseBody}
          />
          <IconButton
            color="primary"
            onClick={() => setOpenPopup(true)}
            style={{ marginLeft: "1rem" }}
          >
            <Tooltip title="Expand">
              <ArrowDownwardIcon />
            </Tooltip>
          </IconButton>
        </div>
      </div>
      <FormSpacer />
    </div>
  );

  return (
    <>
      <Modal
        open={props.open}
        onClose={props.handleClose}
        aria-labelledby="simple-modal-title"
        aria-describedby="simple-modal-description"
      >
        {body}
      </Modal>
      <Portal>
        {OpenPopup && (
          <Popup
            title="Response Body"
            schema={schema}
            formData={formData && formData}
            openPopup={OpenPopup}
            setOpenPopup={setOpenPopup}
            // onChange={onFormChange}
            // handleSubmit={handleSubmit}
          />
        )}
      </Portal>
    </>
  );
}
