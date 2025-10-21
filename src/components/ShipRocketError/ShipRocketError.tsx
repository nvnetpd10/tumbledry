import { Card, CardContent, makeStyles, Typography } from "@material-ui/core";
import CardTitle from "@saleor/components/CardTitle";
import React from "react";

const useStyles = makeStyles(
  theme => ({
    errorContent: {
      backgroundColor: "#ffff00b0",
      borderStyle: "dashed",
      borderRadius: "0 0 0.5rem 0.5rem"
    }
  }),
  { name: "ShipRocketError" }
);

interface ShipRocketErrorProps {
  error: string;
  type: string;
}

const ShipRocketError: React.FC<ShipRocketErrorProps> = props => {
  const { error, type } = props;
  const classes = useStyles(props);
  return (
    <Card>
      <CardTitle title="Error" />
      <CardContent className={classes.errorContent}>
        <Typography variant="subtitle1">
          {type}: {error}
        </Typography>
      </CardContent>
    </Card>
  );
};
ShipRocketError.displayName = "ShipRocketError";
export default ShipRocketError;
