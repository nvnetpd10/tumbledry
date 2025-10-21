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
import TableCellAvatar from "@saleor/components/TableCellAvatar";
import useSearchQuery from "@saleor/hooks/useSearchQuery";
import { buttonMessages } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { SearchCollections_search_edges_node } from "@saleor/searches/types/SearchCollections";
import useScrollableDialogStyle from "@saleor/styles/useScrollableDialogStyle";
import { FetchMoreProps } from "@saleor/types";
import React, { useEffect } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";

import Checkbox from "../Checkbox";

export interface FormData {
  collections: SearchCollections_search_edges_node[];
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
  { name: "AssignVoucherCollectionDialog" }
);

export interface AssignVoucherCollectionDialogProps extends FetchMoreProps {
  confirmButtonState?: ConfirmButtonTransitionState;
  open: boolean;
  collections: SearchCollections_search_edges_node[];
  // collections: SearchCollections_search_edges_node[];
  loading: boolean;
  onClose: () => void;
  onFetch: (value: string) => void;
  onSubmit: (data: SearchCollections_search_edges_node[]) => void;
  // onSubmit: (data: SearchCollections_search_edges_node[]) => void;
  selectedItems?: any | undefined;
  // selectedProdWithDetail?: any;
  isMulti?: boolean;
  hasMore: any;
  onFetchMore: (value: string) => void;
}

function handleCollectionAssign(
  collection: SearchCollections_search_edges_node,
  isSelected: boolean,
  selectedCollections: SearchCollections_search_edges_node[],
  setSelectedCollections: (data: SearchCollections_search_edges_node[]) => void,
  isMulti: boolean
) {
  if (!isMulti) {
    setSelectedCollections([collection]);
    return;
  }
  if (isSelected) {
    const newCollectionSelected = selectedCollections.filter(
      selectedCollection => selectedCollection.id !== collection.id
    );
    localStorage.setItem("prod", JSON.stringify(newCollectionSelected));
    setSelectedCollections(newCollectionSelected);
  } else {
    const collectionSelected = [...selectedCollections, collection];
    localStorage.setItem("prod", JSON.stringify(collectionSelected));
    setSelectedCollections(collectionSelected);
  }
}

/**
 * Modal to show collections list with image, name checkbox to show whether it is currently selected
 * @param isMulti - Boolean indicating whether multiple collections be selected or only single product with Radio button
 */
const AssignVoucherCollectionDialog: React.FC<AssignVoucherCollectionDialogProps> = props => {
  const {
    confirmButtonState,
    hasMore,
    open,
    loading,
    collections,
    // collections,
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
  const [query, onQueryChange, resetQuery] = useSearchQuery(onFetch);
  const [selectedCollections, setSelectedCollections] = React.useState<
    SearchCollections_search_edges_node[]
  >([]);

  useEffect(() => {
    localStorage.setItem("coll", JSON.stringify(selectedItems));
  }, [open]);
  useEffect(() => {
    if (open) {
      const result = JSON.parse(localStorage.getItem("coll"));
      // selectedItems &&
      // selectedItems.length !== 0 &&
      // collections.filter(item => selectedItems.includes(item.id));
      const final = result ? result : [];
      setSelectedCollections(final);
    }
  }, [open, collections]);
  const container = React.useRef<HTMLDivElement>();

  const handleSubmit = () => {
    onSubmit(selectedCollections);
    localStorage.removeItem("coll");
    resetQuery();
  };

  const containerHeight = container.current?.scrollHeight - 130;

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
          defaultMessage="Assign Collection"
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
            defaultMessage: "Search Collections",
            id: "Search_Collections"
          })}
          placeholder={intl.formatMessage({
            defaultMessage: "Search by collection name, attribute, etc...",
            id: "SearchByCollectionType"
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
                {collections &&
                  collections.map(collection => {
                    const isSelected = Array.isArray(selectedCollections) && selectedCollections.some(
                      selectedCollection =>
                        selectedCollection?.id === collection?.id
                    );
                    return (
                      <TableRow key={collection.id}>
                        {/* <TableCellAvatar
                            className={classes.avatar}
                            thumbnail={maybe(() => product.thumbnail.url)}
                        /> */}
                        <TableCell className={classes.colName}>
                          {collection.name}
                        </TableCell>
                        <TableCell
                          padding="checkbox"
                          className={classes.checkboxCell}
                        >
                          {isMulti && (
                            <Checkbox
                              checked={isSelected}
                              onChange={() =>
                                handleCollectionAssign(
                                  collection,
                                  isSelected,
                                  selectedCollections,
                                  setSelectedCollections,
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
                                handleCollectionAssign(
                                  collection,
                                  isSelected,
                                  selectedCollections,
                                  setSelectedCollections,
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
            defaultMessage="Assign collections"
            description="button"
            id="button"
          />
        </ConfirmButton>
      </DialogActions>
    </Dialog>
  );
};
AssignVoucherCollectionDialog.displayName = "AssignVoucherCollectionDialog";
export default AssignVoucherCollectionDialog;
