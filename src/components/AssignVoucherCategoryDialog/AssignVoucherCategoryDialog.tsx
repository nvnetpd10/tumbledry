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
import { SearchCategories_search_edges_node } from "@saleor/searches/types/SearchCategories";
import useScrollableDialogStyle from "@saleor/styles/useScrollableDialogStyle";
import { FetchMoreProps } from "@saleor/types";
import React, { useEffect } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { FormattedMessage, useIntl } from "react-intl";

import Checkbox from "../Checkbox";

export interface FormData {
  categories: SearchCategories_search_edges_node[];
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
  { name: "AssignVoucherCategoryDialog" }
);

export interface AssignVoucherCategoryDialogProps extends FetchMoreProps {
  confirmButtonState?: ConfirmButtonTransitionState;
  open: boolean;
  categories: SearchCategories_search_edges_node[];
  loading: boolean;
  onClose: () => void;
  onFetch: (value: string) => void;
  onSubmit: (data: SearchCategories_search_edges_node[]) => void;
  selectedItems?: any | undefined;
  hasMore: any;
  onFetchMore: (value: string) => void;
  isMulti?: boolean;
}

function handleCategoryAssign(
  category: SearchCategories_search_edges_node,
  isSelected: boolean,
  selectedCategories: SearchCategories_search_edges_node[],
  setSelectedCategories: (data: SearchCategories_search_edges_node[]) => void,
  isMulti: boolean
) {
  if (!isMulti) {
    setSelectedCategories([category]);
    return;
  }
  if (isSelected) {
    const newCategorySelected = selectedCategories.filter(
      selectedCategory => selectedCategory.id !== category.id
    );
    localStorage.setItem("prod", JSON.stringify(newCategorySelected));
    setSelectedCategories(newCategorySelected);
  } else {
    const categorySelected = [...selectedCategories, category];
    localStorage.setItem("prod", JSON.stringify(categorySelected));
    setSelectedCategories(categorySelected);
  }
}

/**
 * Modal to show category list with image, name checkbox to show whether it is currently selected
 * @param isMulti - Boolean indicating whether multiple category be selected or only single product with Radio button
 */
const AssignVoucherCategoryDialog: React.FC<AssignVoucherCategoryDialogProps> = props => {
  const {
    confirmButtonState,
    hasMore,
    open,
    loading,
    categories,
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
  const [selectedCategories, setSelectedCategories] = React.useState<
    SearchCategories_search_edges_node[]
  >([]);

  useEffect(() => {
    localStorage.setItem("cat", JSON.stringify(selectedItems));
  }, [open]);
  useEffect(() => {
    if (open) {
      const result = JSON.parse(localStorage.getItem("cat"));
      // selectedItems &&
      // selectedItems.length !== 0 &&
      // categories.filter(item => selectedItems.includes(item.id));
      const final = result ? result : [];
      setSelectedCategories(final);
    }
  }, [open, categories]);
  const container = React.useRef<HTMLDivElement>();

  const handleSubmit = () => {
    onSubmit(selectedCategories);
    localStorage.removeItem("cat");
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
          defaultMessage="Assign Category"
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
            defaultMessage: "Search Categories",
            id: "Search_Categories"
          })}
          placeholder={intl.formatMessage({
            defaultMessage: "Search by category name, attribute, etc...",
            id: "SearchByCategoriesType"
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
                {categories &&
                  categories.map(category => {
                    const isSelected = selectedCategories.some(
                      selectedCategory => selectedCategory.id === category.id
                    );
                    return (
                      <TableRow key={category.id}>
                        {/* <TableCellAvatar
                            className={classes.avatar}
                            thumbnail={maybe(() => product.thumbnail.url)}
                        /> */}
                        <TableCell className={classes.colName}>
                          {category.name}
                        </TableCell>
                        <TableCell
                          padding="checkbox"
                          className={classes.checkboxCell}
                        >
                          {isMulti && (
                            <Checkbox
                              checked={isSelected}
                              onChange={() =>
                                handleCategoryAssign(
                                  category,
                                  isSelected,
                                  selectedCategories,
                                  setSelectedCategories,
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
                                handleCategoryAssign(
                                  category,
                                  isSelected,
                                  selectedCategories,
                                  setSelectedCategories,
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
            defaultMessage="Assign category"
            description="button"
            id="button"
          />
        </ConfirmButton>
      </DialogActions>
    </Dialog>
  );
};
AssignVoucherCategoryDialog.displayName = "AssignVoucherCategoryDialog";
export default AssignVoucherCategoryDialog;
