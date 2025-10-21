import React from "react";
import makeStyles from "@material-ui/core/styles/makeStyles";
import { GetItemPropsOptions } from "downshift";
import { QuickSearchAction } from "./types";
import { Grid, ListItem, ListItemText, Typography } from "@mui/material";
import { isUserAdmin } from "@saleor/misc";
import useUser from "@saleor/hooks/useUser";

const useStyles = makeStyles(
  theme => ({
    item: {
      "&:hover": {
        backgroundColor: theme.palette.primary.main,
        "& .MuiTypography-root": {
          color: "#fff"
        }
      },
      margin: "6px 0",
      cursor: "pointer",
      borderRadius: "0.5rem",
      marginBottom: "0.5rem"
    },
    itemLabel: {
      display: "inline-block"
    },
    label: {
      paddingLeft: theme.spacing(2),
      textTransform: "uppercase"
    },
    root: {
      maxHeight: '400px',
      overflowY: "auto",
      "&:last-child": {
        marginBottom: 0
      },
      borderTop: "1px solid lightgray",
      padding: theme.spacing(0, 1),
    },
    spacer: {
      flex: 1
    },
    symbol: {
      display: "inline-block",
      fontWeight: 600,
      width: theme.spacing(4)
    }
  }),
  {
    name: "NavigatorSection"
  }
);

interface NavigatorSectionProps {
  getItemProps: (options: GetItemPropsOptions) => any;
  highlightedIndex: number;
  label: string;
  query: string;
  items: QuickSearchAction[];
  offset: number;
}

const NavigatorCustomerSection: React.FC<NavigatorSectionProps> = props => {
  // This component displays customer order details
  const { getItemProps, highlightedIndex, label, items, offset, query } = props;
  const { user } = useUser();
  const isAdmin = isUserAdmin(user) || false;
  const classes = useStyles(props);
  if (!query.trim()) {
    return <></>;
  }
  return (
    <div className={classes.root}>
      {items.map((item, itemIndex) => {
        const index = offset + itemIndex;
        const itemProps = getItemProps({
          index,
          item
        });

        return (
          <ListItem
            {...itemProps}
            key={[item.label, item.orderNo].join(":")}
            className={classes.item}
          >
            <ListItemText
              primary={
                <Grid
                  container
                  justifyContent="space-between"
                  alignItems="center"
                  direction="row"
                  spacing={2}
                  sx={{ padding: "0 1rem" }}
                >
                  <Grid
                    item
                    xs={3}
                    sm={3}
                    md={3}
                    sx={{ paddingTop: "0.5rem !important" }}
                  >
                    <Typography
                      sx={{
                        color: "#222",
                        fontSize: "1.1rem",
                        fontWeight: "bold"
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Grid>
                  <Grid item sx={{ paddingTop: "0rem !important" }}>
                    <Typography variant="body2" sx={{ color: "#444" }}>
                      {item.phone &&
                        `${item.phone.slice(0, 3)}-${item.phone.slice(
                          3,
                          9
                        )}${item.phone.slice(-4).replace(/\d/g, "X")}`}
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sm={12}
                    md={12}
                    sx={{ paddingTop: "0rem !important" }}
                  >
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      {item.address}
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={3}
                    sm={3}
                    md={3}
                    sx={{ paddingTop: "0rem !important" }}
                  >
                    <Typography variant="body2" sx={{ color: "#666" }}>
                      {item.city}
                    </Typography>
                  </Grid>

                  <Grid item sx={{ paddingTop: "0rem !important" }}>
                    <Typography
                      variant="body2"
                      sx={{ fontSize: "1rem", fontWeight: "bold" }}
                    >
                      {item.orderNo}
                    </Typography>
                  </Grid>
                </Grid>
              }
            />
          </ListItem>
        );
      })}
    </div>
  );
};

export default NavigatorCustomerSection;
