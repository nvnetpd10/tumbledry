import { DialogTitle } from "@material-ui/core";
import Modal from "@material-ui/core/Modal";
import { makeStyles } from "@material-ui/core/styles";
import React from "react";

import CheckBoxOrder from "../CheckBoxOrder";

// function rand() {
//   return Math.round(Math.random() * 20) - 10;
// }

// function getModalStyle() {
//   const top = 50;
//   const left = 50;

//   return {
//     top: `${top}%`,
//     left: `${left}%`,
//     transform: `translate(-${top}%, -${left}%)`
//   };
// }

const useStyles = makeStyles(
  theme => ({
    paper: {
      position: "absolute",
      borderRadius: "5px",
      textAlign: "center",
      alignItems: "center",
      color: "#3D3D3D",
      transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms",
      backgroundColor: "#FFFFFF",
      width: 350,
      height: 500,
      overflow: "scroll",
      top: "50%",
      left: "50%",
      boxShadow: theme.shadows[5],
      padding: theme.spacing(1, 3, 3),
      transform: "translate(-50%, -50%)"
    }
  }),
  {
    name: "OrderExportModal"
  }
);

export default function OrderExportModal(props) {
  const classes = useStyles({});

  const body = (
    <div className={classes.paper}>
      {/* <h2 id="simple-modal-title" style={{ textAlign: "left" }}>
        Order Export
      </h2> */}
      <DialogTitle style={{ textAlign: "left" }}>{"Export Orders"}</DialogTitle>

      <br />

      <CheckBoxOrder setOpen={props.setOpen} />
    </div>
  );

  return (
    <Modal
      style={{
        justifyContent: "center",
        textAlign: "center"
      }}
      open={props.open}
      onClose={props.handleClose}
      aria-labelledby="simple-modal-title"
      aria-describedby="simple-modal-description"
    >
      {body}
    </Modal>
  );
}
