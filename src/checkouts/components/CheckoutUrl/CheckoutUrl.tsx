import {
  Button,
  Card,
  makeStyles,
  TableBody,
  TableCell,
  TableRow,
  Typography
} from "@material-ui/core";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import copy from "copy-to-clipboard";
import useNotifier from "@saleor/hooks/useNotifier";
import { maybe } from "@saleor/misc";
import React from "react";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import CardTitle from "@saleor/components/CardTitle";

const useStyles = makeStyles(
  () => ({
    leftField: {
      width: "80%"
    },
    rightField: {
      width: "20%",
      textAlign: "right"
    }
  }),
  { name: "CheckoutUrl" }
);

interface CheckoutUrlProps {
  checkoutUrl?: string;
}

const CheckoutUrl: React.FC<CheckoutUrlProps> = props => {
  const classes = useStyles(props);
  const notify = useNotifier();
  const handleCopyUrl = () => {
    copy(props.checkoutUrl);
    notify({
      status: "success",
      text: "Copied!"
    });
  };
  return (
    <Card>
      <CardTitle title="CheckoutUrl" />
      <ResponsiveTable>
        <TableBody>
          <TableRow>
            <TableCell className={classes.leftField}>
              <Typography color="primary">
                {maybe(() => props.checkoutUrl)}
              </Typography>
            </TableCell>
            <TableCell className={classes.rightField}>
              <Button color="primary" variant="text" onClick={handleCopyUrl}>
                <FileCopyIcon />
              </Button>
            </TableCell>
          </TableRow>
        </TableBody>
      </ResponsiveTable>
    </Card>
  );
};
CheckoutUrl.displayName = "CheckoutUrl";
export default CheckoutUrl;
