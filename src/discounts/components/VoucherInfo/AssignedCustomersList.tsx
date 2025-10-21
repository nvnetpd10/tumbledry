import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import IconButton from "@material-ui/core/IconButton";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import DeleteIcon from "@material-ui/icons/Delete";
import CardTitle from "@saleor/components/CardTitle";
import Checkbox from "@saleor/components/Checkbox";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableHead from "@saleor/components/TableHead";
import { renderCollection } from "@saleor/misc";
import { ListActions, ListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage } from "react-intl";

const useStyles = makeStyles(
  theme => ({
    [theme.breakpoints.up("lg")]: {
      colName: {
        width: 280
      },
      colPrice: {
        width: 140
      },
      colPublished: {
        width: 180
      },
      colType: {
        width: 150
      },
      colActions: {
        width: 140
      }
    },
    colCheckbox: {
      width: 52
    },
    colFill: {
      padding: 0,
      width: "100%"
    },
    colName: {},
    colNameHeader: {
      // marginLeft: AVATAR_MARGIN
    },
    colPrice: {
      display: "flex",
      justifyContent: "center",
      width: "100%",
      marginTop: "20px",
      marginLeft: "1rem"
    },
    colPublished: {},
    colType: {},
    colActions: {
      "&:last-child": {
        paddingRight: 0
      },
      width: 136 + theme.spacing(0.5)
    },
    // link: {
    //   cursor: "pointer"
    // },
    table: {
      tableLayout: "fixed"
    },
    tableContainer: {
      overflow: "scroll",
      maxHeight: "95vh"
    },
    textLeft: {
      textAlign: "left"
    },
    textRight: {
      textAlign: "right"
    }
  }),
  {
    name: "AssignedCustomersList"
  }
);

interface IAssignedCustomersListProps
  extends Pick<
      ListProps,
      Exclude<keyof ListProps, "onPreviousPage" | "onNextPage" | "pageInfo">
    >,
    ListActions {
  customers: any;
  sectionName: string;
  assignClickHandler: () => void;
  unassignClickHandler: (email: string) => void;
}

export const AssignedCustomersList: React.FC<IAssignedCustomersListProps> = props => {
  const {
    disabled,
    isSelectedCustomer,
    customerListElements,
    customerToggle,
    customerToggleAll,
    customers,
    toolbar,
    sectionName,
    assignClickHandler,
    unassignClickHandler
  } = props;
  const classes = useStyles(props);

  const numberOfColumns = 4;
  const customerItems =
    Array.isArray(customers) &&
    customers.map(customer => {
      return { id: customer };
    });

  return (
    <>
      <Card>
        <CardTitle
          title={sectionName}
          toolbar={
            <Button
              color="primary"
              variant="text"
              onClick={() => {
                assignClickHandler();
              }}
            >
              <FormattedMessage
                defaultMessage="Add customer"
                description="button"
                id="button"
              />
            </Button>
          }
        />
        <div className={classes.tableContainer}>
          <ResponsiveTable className={classes.table}>
            <colgroup>
              <col className={classes.colCheckbox} />
              <col className={classes.colName} />
              <col />
              <col className={classes.colActions} />
            </colgroup>
            <TableHead
              colSpan={numberOfColumns}
              selected={customerListElements}
              disabled={disabled}
              items={customerItems ? customerItems : []}
              toggleAll={customerToggleAll}
              toolbar={toolbar}
            >
              {(!customers || customers.length === 0) && (
                <TableCell className={classes.colCheckbox}>&nbsp;</TableCell>
              )}
              <TableCell className={classes.colName}>
                <span className={classes.colNameHeader}>
                  <FormattedMessage
                    defaultMessage="Customer Email"
                    description="customer"
                    id="customer"
                  />
                </span>
              </TableCell>
              <TableCell />
              <TableCell className={classes.colActions} />
            </TableHead>
            <TableBody>
              {renderCollection(
                customers,
                customer => {
                  const isSelected = customer
                    ? isSelectedCustomer(customer)
                    : false;

                  return (
                    <TableRow
                      selected={isSelected}
                      key={customer ? customer : "skeleton"}
                      className={classes.link}
                    >
                      <TableCell
                        padding="checkbox"
                        className={classes.colCheckbox}
                      >
                        <Checkbox
                          checked={isSelected}
                          disabled={disabled}
                          disableClickPropagation
                          onChange={() => customerToggle(customer)}
                        />
                      </TableCell>

                      <TableCell className={classes.colName}>
                        {customer ? customer : <Skeleton />}
                      </TableCell>

                      <TableCell />

                      <TableCell className={classes.colActions}>
                        <IconButton
                          disabled={!customer}
                          onClick={event => {
                            event.stopPropagation();
                            unassignClickHandler(customer);
                          }}
                        >
                          <DeleteIcon color="primary" />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                },
                () => (
                  <TableRow>
                    <TableCell colSpan={numberOfColumns}>
                      <FormattedMessage
                        defaultMessage="No customers found"
                        id="No_Customer"
                      />
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </ResponsiveTable>
        </div>
      </Card>
    </>
  );
};

AssignedCustomersList.displayName = "AssignedCustomersList";
export default AssignedCustomersList;
