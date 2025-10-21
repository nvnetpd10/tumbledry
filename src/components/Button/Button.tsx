import Button from "@material-ui/core/Button";
import { createStyles, makeStyles, Theme } from "@material-ui/core/styles";
import React from "react";

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {
      "& > *": {
        margin: theme.spacing(1)
      }
    }
  })
);

export default function ButtonLink(props) {
  const classes = useStyles();

  return (
    <div className={classes.root}>
      <Button
        style={{ color: "#3D3D3D" }}
        variant="outlined"
        href="#outlined-buttons"
      >
        <a
          target="_blank"
          style={{ textDecoration: "none", color: "#3D3D3D" }}
          href={props.href}
          download={props.download}
        >
          {props.text}
        </a>
      </Button>
    </div>
  );
}
