import Button from "@material-ui/core/Button";
import CircularProgress from "@material-ui/core/CircularProgress";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import Radio from "@material-ui/core/Radio";
import { makeStyles } from "@material-ui/core/styles";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableRow from "@material-ui/core/TableRow";
import TextField from "@material-ui/core/TextField";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "@saleor/components/ConfirmButton";
import FormSpacer from "@saleor/components/FormSpacer";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
// import TableCellAvatar from "@saleor/components/TableCellAvatar";
import useSearchQuery from "@saleor/hooks/useSearchQuery";
import { buttonMessages } from "@saleor/intl";
// import { maybe } from "@saleor/misc";
import { SearchCustomers_search_edges_node } from "@saleor/searches/types/SearchCategories";
import useScrollableDialogStyle from "@saleor/styles/useScrollableDialogStyle";
import { FetchMoreProps } from "@saleor/types";
import React, { useEffect } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";
import { isJson, setLocalItem } from "../../misc";
import Checkbox from "../Checkbox";

export interface FormData {
  customers: SearchCustomers_search_edges_node[];
  query: string;
}

const useStyles = makeStyles(
  {
    avatar: {
      "&&:first-child": {
        paddingLeft: 0
      },
      width: 72
    },
    checkboxCell: {
      paddingLeft: 0,
      width: 88
    },
    colName: {
      paddingLeft: 0
    }
  },
  { name: "AssignVoucherCustomerDialog" }
);

export interface AssignVoucherCustomerDialogProps extends FetchMoreProps {
  confirmButtonState?: ConfirmButtonTransitionState;
  open: boolean;
  customers: SearchCustomers_search_edges_node[];
  loading: boolean;
  onClose: () => void;
  onFetch: (value: string) => void;
  onSubmit: (data: SearchCustomers_search_edges_node[]) => void;
  selectedItems?: any | undefined;
  hasMore: any;
  onFetchMore: (value: string) => void;
  isMulti?: boolean;
}

function handleCustomerAssign(
  customer: SearchCustomers_search_edges_node,
  isSelected: boolean,
  selectedCustomers: SearchCustomers_search_edges_node[],
  setSelectedCustomers: (data: SearchCustomers_search_edges_node[]) => void,
  isMulti: boolean
) {
  if (!isMulti) {
    setSelectedCustomers([customer?.email]);
    return;
  }
  if (isSelected) {
    const newCustomerSelected = selectedCustomers.filter(
      selectedCustomer => selectedCustomer !== customer.email
    );
    setLocalItem("cust", JSON.stringify(newCustomerSelected));
    setSelectedCustomers(newCustomerSelected);
  } else {
    const customerSelected = [...selectedCustomers, customer.email];
    setLocalItem("cust", JSON.stringify(customerSelected));
    setSelectedCustomers(customerSelected);
  }
}

/**
 * Modal to show customer list with image, name checkbox to show whether it is currently selected
 * @param isMulti - Boolean indicating whether multiple customer be selected or only single product with Radio button
 */
const AssignVoucherCustomerDialog: React.FC<AssignVoucherCustomerDialogProps> = props => {
  const {
    confirmButtonState,
    hasMore,
    open,
    loading,
    customers,
    onClose,
    onFetch,
    onFetchMore,
    onSubmit,
    selectedItems,
    // selectedProdWithDetail,
    isMulti = true
  } = props;
  const classes = useStyles(props);
  const scrollableDialogClasses = useScrollableDialogStyle({});
  const intl = useIntl();
  // saving in local storage
  const [query, onQueryChange] = useSearchQuery(onFetch);
  const [selectedCustomers, setSelectedCustomers] = React.useState<
    SearchCustomers_search_edges_node[]
  >([]);

  useEffect(() => {
    setLocalItem("cust", JSON.stringify(selectedItems));
  }, [open]);
  useEffect(() => {
    if (open) {
      const result =
        isJson(localStorage.getItem("cust")) &&
        JSON.parse(localStorage.getItem("cust"));
      // selectedItems &&
      // selectedItems.length !== 0 &&
      // customers.filter(item => selectedItems.includes(item.id));
      const final = result ? result : [];
      setSelectedCustomers(final);
    }
  }, [open, customers]);
  const container = React.useRef<HTMLDivElement>();

  const handleSubmit = () => {
    onSubmit(selectedCustomers);
    localStorage.removeItem("cust");
  };

  const containerHeight = container?.current?.scrollHeight - 130;

  return (
    <Dialog
      onClose={onClose}
      open={open}
      classes={{ paper: scrollableDialogClasses.dialog }}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Assign Customer"
          description="dialog header"
          id="dialog_header"
        />
      </DialogTitle>
      <DialogContent
        className={scrollableDialogClasses.content}
        ref={container}
      >
        <TextField
          name="query"
          value={query}
          onChange={onQueryChange}
          label={intl.formatMessage({
            defaultMessage: "Search Customers",
            id: "Search_Customers"
          })}
          placeholder={intl.formatMessage({
            defaultMessage: "Search by customer email",
            id: "SearchByCustomersType"
          })}
          fullWidth
          InputProps={{
            autoComplete: "off",
            endAdornment: loading && <CircularProgress size={16} />
          }}
        />
        <FormSpacer />
        <div
          className={scrollableDialogClasses.scrollArea}
          style={{ height: containerHeight }}
        >
          <InfiniteScroll
            pageStart={0}
            loadMore={onFetchMore}
            hasMore={hasMore}
            useWindow={false}
            loader={
              <div className={scrollableDialogClasses.loadMoreLoaderContainer}>
                <CircularProgress size={16} />
              </div>
            }
            threshold={10}
          >
            <ResponsiveTable key="table">
              <TableBody>
                {customers &&
                  customers.map(customer => {
                    const isSelected = selectedCustomers.some(
                      selectedCustomer => selectedCustomer === customer.email
                    );
                    return (
                      <TableRow key={customer.id}>
                        <TableCell className={classes.colName}>
                          {customer.email}
                        </TableCell>
                        <TableCell
                          padding="checkbox"
                          className={classes.checkboxCell}
                        >
                          {isMulti && (
                            <Checkbox
                              checked={isSelected}
                              onChange={() =>
                                handleCustomerAssign(
                                  customer,
                                  isSelected,
                                  selectedCustomers,
                                  setSelectedCustomers,
                                  isMulti
                                )
                              }
                            />
                          )}

                          {!isMulti && (
                            <Radio
                              name="assign-product-radio-btn"
                              inputProps={{ "aria-label": "assign" }}
                              color="primary"
                              checked={isSelected}
                              onChange={() =>
                                handleCustomerAssign(
                                  customer,
                                  isSelected,
                                  selectedCustomers,
                                  setSelectedCustomers,
                                  isMulti
                                )
                              }
                            />
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
              </TableBody>
            </ResponsiveTable>
          </InfiniteScroll>
        </div>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>
          <FormattedMessage {...buttonMessages.back} />
        </Button>
        <ConfirmButton
          transitionState={confirmButtonState}
          color="primary"
          variant="contained"
          type="submit"
          onClick={handleSubmit}
        >
          <FormattedMessage
            defaultMessage="Assign customer"
            description="button"
            id="button"
          />
        </ConfirmButton>
      </DialogActions>
    </Dialog>
  );
};
AssignVoucherCustomerDialog.displayName = "AssignVoucherCustomerDialog";
export default AssignVoucherCustomerDialog;
