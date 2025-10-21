import { Typography } from "@material-ui/core";
import Modal from "@material-ui/core/Modal";
import { makeStyles } from "@material-ui/core/styles";
import FormSpacer from "@saleor/components/FormSpacer";
import React from "react";
import { parseJson } from "../../misc";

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
      height: 538,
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
      marginLeft: 12
    },
    inputstyle: {
      width: 490,
      height: 40,
      fontSize: 15,
      color: "#3D3D3D",
      outline: "none"
    }
  }),
  {
    name: "ContactUsModal"
  }
);

export default function ContactUsModal(props) {
  const metadata = props.data.meta && parseJson(props.data.meta);

  const classes = useStyles({});
  // getModalStyle is not a pure function, we roll the style only on the first render
  const [modalStyle] = React.useState(getModalStyle);

  const body = (
    <div style={modalStyle} className={classes.paper}>
      <Typography className={classes.title} variant="subtitle2">
        CONTACT US
      </Typography>
      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="selectQuery"
        htmlFor="selectQuery"
      >
        Select subject of your query
      </label>
      <input
        className={classes.inputstyle}
        placeholder="Select subject of your query"
        value={props.data.queryType}
      />
      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="yourName"
        htmlFor="yourName"
      >
        Your name
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Your Name"
        value={props.data.name}
      />
      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="phoneNumber"
        htmlFor="phoneNumber"
      >
        Phone Number
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Phone Number"
        value={props.data.phone}
      />
      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="emailAddress"
        htmlFor="emailAddress"
      >
        Email address
      </label>
      <input
        className={classes.inputstyle}
        type="email"
        placeholder="Email Address"
        value={props.data.email}
      />
      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="company"
        htmlFor="company"
      >
        Company
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Company"
        name="company"
        value={metadata?.company}
      />

      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="designation"
        htmlFor="designation"
      >
        Designation
      </label>
      <input
        className={classes.inputstyle}
        type="text"
        placeholder="Designation"
        value={metadata?.designation}
      />

      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="selectIndustry"
        htmlFor="selectIndustry"
      >
        Select industry
      </label>
      <input
        className={classes.inputstyle}
        placeholder="Select Industry"
        value={metadata?.industry}
      />

      <FormSpacer />
      <label
        className={classes.rowLabel}
        // for="message"
        htmlFor="message"
      >
        Message
      </label>
      <input
        className={classes.inputstyle}
        placeholder="Message"
        value={props.data.message}
      />
      <FormSpacer />
    </div>
  );

  return (
    <Modal
      open={props.open}
      onClose={props.handleClose}
      aria-labelledby="simple-modal-title"
      aria-describedby="simple-modal-description"
    >
      {body}
    </Modal>
  );
}
