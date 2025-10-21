import { Avatar, Tooltip } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
// import DeleteIcon from "@material-ui/icons/Delete";
// import EditIcon from "@material-ui/icons/Edit";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableFooter from "@material-ui/core/TableFooter";
import TableRow from "@material-ui/core/TableRow";
import Typography from "@material-ui/core/Typography";
import Cached from "@material-ui/icons/Cached";
// import { ProductReviews_productReviews_edges_node}
import Date from "@saleor/components/Date";
// import LaunchIcon from "@material-ui/icons/Launch";
import ResponsiveTable from "@saleor/components/ResponsiveTable";
import Skeleton from "@saleor/components/Skeleton";
import TableCellHeader from "@saleor/components/TableCellHeader";
import TableHead from "@saleor/components/TableHead";
import TablePagination from "@saleor/components/TablePagination";
import { ProductReviewListColumns } from "@saleor/config";
import useNotifier from "@saleor/hooks/useNotifier";
// import { ProductListColumns } from "@saleor/config";
import { maybe, renderCollection, truncateString } from "@saleor/misc";
import { isAttributeColumnValue } from "@saleor/productsReview/components/ProductListPage/utils";
import {
  useDeleteReviewMutation,
  useEditReviewMutation
} from "@saleor/productsReview/mutations";
import { GridAttributes_grid_edges_node } from "@saleor/productsReview/types/GridAttributes";
// import { useMutation } from "@apollo/react-hooks";
// import { useProductReviewsAllQuery } from "@saleor/productsReview/queries";
// import axios from "axios";
import { ProductReviews_productReviews_edges_node } from "@saleor/productsReview/types/ProductReviews";
import { ProductReviewsListUrlSortField } from "@saleor/productsReview/urls";
import { ListActions, ListProps, SortPage } from "@saleor/types";
import TDisplayColumn, {
  DisplayColumnProps
} from "@saleor/utils/columns/DisplayColumn";
import { getArrowDirection } from "@saleor/utils/sort";
import classNames from "classnames";
import gql from "graphql-tag";
import React, { useState } from "react";
import { ExecutionResult, useMutation } from "react-apollo";
import { FormattedMessage, useIntl } from "react-intl";

import Image from "../../../icons/Image";
import Checkbox from "@saleor/components/Checkbox";
import ColumnTooltip from "../../../components/ColumnTooltip";

const useStyles = makeStyles(
  theme => ({
    colRating: {
      width: 100,
      textAlign: "center"
    },
    colPublished: {
      width: 150
    },
    colEdit: {
      width: 115
    },
    colDelete: {
      width: 140
    },
    colUserEmail: {
      width: 250
    },
    colDate: {
      width: 160
    },
    colUserName: {
      width: 182
    },
    colAdmin: {
      width: 250,
      wordBreak: "break-all"
    },
    colPhone: {
      width: 180
    },
    avatar: {
      background: "none",
      border: `1px solid ${theme.palette.divider}`,
      borderRadius: 2,
      color: "#bdbdbd",
      display: "inline-flex"
    },
    colType: {
      width: 150
    },
    wrapText: {
      wordBreak: "break-all"
    },
    textAlignCenter: {
      textAlign: "center"
    },
    colName: {
      width: 230,
      textAlign: "left"
    },
    colReview: {
      textAlign: "left",
      width: 250
    },
    colReviewTitle: {
      textAlign: "left",
      width: 160
    },
    link: {
      cursor: "pointer"
    },
    table: {
      tableLayout: "fixed"
    },
    tableContainer: {
      overflowX: "auto"
    },
    reviewTooltip: {
      fontSize: "13px"
    }
  }),
  { name: "ProductList" }
);

const DisplayColumn = TDisplayColumn as React.FunctionComponent<
  DisplayColumnProps<ProductReviewListColumns>
>;

interface ProductListProps
  extends ListProps<ProductReviewListColumns>,
  ListActions,
  SortPage<ProductReviewsListUrlSortField> {
  activeAttributeSortId: string;
  totalCount: number;
  gridAttributes: GridAttributes_grid_edges_node[];
  // products: ProductList_products_edges_node[];
  productReviewsAll: ProductReviews_productReviews_edges_node[];
  // created: ProductReviews_productReviews_edges_node["created"];
  loading: boolean;
  reviewNode?: ProductReviews_productReviews_edges_node;
  editReview?: (any) => Promise<ExecutionResult<any>>;
  updateAdminReply?: (any) => Promise<ExecutionResult<any>>;
  deleteReview?: (any) => Promise<ExecutionResult<any>>;
  refetch?: () => Promise<any>;
  openReviewUpdateDialog: (product: any) => void;
  toggleAll: any;
  toggle: any;
}

export const ProductList: React.FC<ProductListProps> = props => {
  const {
    refetch,
    totalCount,
    openReviewUpdateDialog,
    // activeAttributeSortId,
    settings,
    disabled,
    isChecked,
    // gridAttributes,
    pageInfo,
    // products,
    productReviewsAll,
    selected,

    loading,
    // created,
    sort,
    toggle,
    toggleAll,
    toolbar,
    onNextPage,
    onPreviousPage,
    onUpdateListSettings,
    onRowClick,
    onSort
  } = props;

  const classes = useStyles(props);
  const intl = useIntl();
  const gridAttributesFromSettings = settings?.columns?.filter(
    isAttributeColumnValue
  );
  const numberOfColumns = 12;
  // SHOW_PRINT_LABEL ? 9 : 7;
  // const showCheckBox = true;

  const notify = useNotifier();
  const [uploadDeleteReview] = useDeleteReviewMutation({
    onCompleted: (data: any) => {
      const errors = data?.productReviewDelete.errors;
      if (errors?.length) {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Deleted!",
            description: "Review Deleted"
          })
        });
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Failed",
            description: "Review Not Deleted"
          })
        });
      }
    }
  });

  const [uploadEnabledReview] = useEditReviewMutation({
    onCompleted: (data: any) => {
      const errors = data?.productReviewEdit.errors;

      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Failed!",
            description: " error while updating the Review"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Enabled",
            description: "Review Updated"
          })
        });
      }
    }
  });
  const [uploadDisabledReview] = useEditReviewMutation({
    onCompleted: (data: any) => {
      const errors = data?.productReviewEdit.errors;

      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Failed!",
            description: " error while updating the Review"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Disabled",
            description: "Review Updated"
          })
        });
      }
    }
  });

  const handleDelete = id => {
    uploadDeleteReview({
      variables: {
        id
      }
    }).then(() => refetch());
  };

  const handleEnable = (id: any, rating: any, review: any) => {
    uploadEnabledReview({
      variables: {
        id,
        input: {
          // id: id,
          rating,
          review,

          isPublished: true
        }
      }
    }).then(() => {
      refetch();
    });
  };
  const handleDisable = (id: any, rating: any, review: any) => {
    uploadDisabledReview({
      variables: {
        id,
        input: {
          // id: id,
          rating,
          review,

          isPublished: false
        }
      }
    }).then(() => {
      refetch();
    });
  };

  return (
    <div className={classes.tableContainer}>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              settings={settings}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              onUpdateListSettings={onUpdateListSettings}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
              totalCount={totalCount}
              countName={totalCount && "Total Reviews"}
              reversePaginator
            // reversepaginator : reverses the paginator icon
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableHead
          colSpan={numberOfColumns}
          selected={selected}
          disabled={disabled}
          items={productReviewsAll}
          toggleAll={toggleAll}
          toolbar={toolbar}
          className={classes.table}
        >
          <TableCellHeader
            style={{ textAlign: "left" }}
            arrowPosition="right"
            className={classes.colName}
            direction={
              sort.sort === ProductReviewsListUrlSortField.name
                ? getArrowDirection(!sort.asc)
                : undefined
            }
            onClick={() => onSort(ProductReviewsListUrlSortField.name)}
          >
            <span className={classes.colName}>
              <FormattedMessage
                defaultMessage="Product Name"
                description="product name"
                id="product_name"
              />
            </span>
          </TableCellHeader>

          <DisplayColumn column="rating" displayColumns={settings?.columns}>
            <TableCellHeader
              className={classes.colRating}
              direction={
                sort.sort === ProductReviewsListUrlSortField.rating
                  ? getArrowDirection(!sort.asc)
                  : undefined
              }
              onClick={() => onSort(ProductReviewsListUrlSortField.rating)}
            >
              <FormattedMessage
                defaultMessage="Rating"
                description="product rating"
                id="product_rating"
              />
            </TableCellHeader>
          </DisplayColumn>

          <TableCellHeader
            className={[classes.colReviewTitle, classes.textAlignCenter]}
          >
            <FormattedMessage
              defaultMessage="Review Title"
              description="product review"
              id="product_review"
            />
          </TableCellHeader>

          <DisplayColumn column="review" displayColumns={settings?.columns}>
            <TableCellHeader
              className={[classes.colReview, classes.textAlignCenter]}
            >
              <FormattedMessage
                defaultMessage="Review"
                description="product review"
                id="product_review"
              />
            </TableCellHeader>
          </DisplayColumn>

          <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader
              className={classes.colDate}
              arrowPosition="right"
              direction={
                sort.sort === ProductReviewsListUrlSortField.creationDate
                  ? getArrowDirection(!sort.asc)
                  : undefined
              }
              onClick={() =>
                onSort(ProductReviewsListUrlSortField.creationDate)
              }
            >
              <FormattedMessage
                defaultMessage="Created"
                description="product status"
                id="prouduct_status"
              />
            </TableCellHeader>
          </DisplayColumn>

          <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader className={classes.colUserEmail}>
              <FormattedMessage
                defaultMessage="Customer Email"
                description="customer email"
                id="customer_email"
              />
            </TableCellHeader>
          </DisplayColumn>

          <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader className={classes.colPhone}>
              <FormattedMessage
                defaultMessage="Customer Phone"
                description="phone number"
                id="phone_number"
              />
            </TableCellHeader>
          </DisplayColumn>

          <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader
              className={classes.colUserName}
              direction={
                sort.sort === ProductReviewsListUrlSortField.userName
                  ? getArrowDirection(!sort.asc)
                  : undefined
              }
              onClick={() => onSort(ProductReviewsListUrlSortField.userName)}
            >
              <FormattedMessage
                defaultMessage="Customer Name"
                description="name of the reviewer"
                id="user_name"
              />
            </TableCellHeader>
          </DisplayColumn>

          <TableCellHeader className={classes.colEdit}>
            <FormattedMessage
              defaultMessage="Image"
              description="product image"
              id="product_image"
            />
          </TableCellHeader>

          <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader
              className={classes.colPublished}
              direction={
                sort.sort === ProductReviewsListUrlSortField.published
                  ? getArrowDirection(!sort.asc)
                  : undefined
              }
              onClick={() => onSort(ProductReviewsListUrlSortField.published)}
            >
              <FormattedMessage
                defaultMessage="Published"
                description="product status"
                id="product_status"
              />
            </TableCellHeader>
          </DisplayColumn>

          <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader
              className={classes.colAdmin}
              direction={
                sort.sort === ProductReviewsListUrlSortField.adminReply
                  ? getArrowDirection(!sort.asc)
                  : undefined
              }
              onClick={() => onSort(ProductReviewsListUrlSortField.adminReply)}
            >
              <FormattedMessage
                defaultMessage="Admin Reply"
                description="admin reply"
                id="admin_reply"
              />
            </TableCellHeader>
          </DisplayColumn>
          {/* <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader className={classes.colEdit}>
              <FormattedMessage
                defaultMessage="Edit"
                description="product status"
                id="edit"
              />
            </TableCellHeader>
          </DisplayColumn> */}
          {/* <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader className={classes.colDelete}>
              <FormattedMessage
                defaultMessage="Delete"
                description="product status"
                id="product_status"
              />
            </TableCellHeader>
          </DisplayColumn> */}
          {/* <DisplayColumn
            column="isPublished"
            displayColumns={settings?.columns}
          >
            <TableCellHeader>
              <FormattedMessage
                defaultMessage="Redirect"
                description="redirect"
                id="redirect"
              />
            </TableCellHeader>
          </DisplayColumn> */}
        </TableHead>
        <TableBody>
          {Array.isArray(productReviewsAll) && productReviewsAll &&
            renderCollection(
              productReviewsAll.reverse(),

              product => (
                <Row
                  product={product}
                  classes={classes}
                  settings={settings}
                  gridAttributesFromSettings={gridAttributesFromSettings}
                  loading={loading}
                  openReviewUpdateDialog={openReviewUpdateDialog}
                  handleEnable={handleEnable}
                  handleDisable={handleDisable}
                  handleDelete={handleDelete}
                  // handleReviewChange={handleReviewChange}
                  // editReview={editReview}
                  refetch={refetch}
                  key={product?.id}
                  onRowClick={onRowClick}
                  isChecked={isChecked}
                  disabled={disabled}
                  toggle={toggle}
                  selected={selected}
                />
              ),
              () => (
                <TableRow>
                  <TableCell colSpan={numberOfColumns}>
                    <FormattedMessage
                      defaultMessage="No reviews found"
                      id="no_reviews_found"
                    />
                  </TableCell>
                </TableRow>
              )
            )}
        </TableBody>
      </ResponsiveTable>
      <ResponsiveTable className={classes.table}>
        <TableFooter>
          <TableRow>
            <TablePagination
              colSpan={numberOfColumns}
              settings={settings}
              hasNextPage={pageInfo && !disabled ? pageInfo.hasNextPage : false}
              onNextPage={onNextPage}
              onUpdateListSettings={onUpdateListSettings}
              hasPreviousPage={
                pageInfo && !disabled ? pageInfo.hasPreviousPage : false
              }
              onPreviousPage={onPreviousPage}
              totalCount={totalCount}
              countName={totalCount && "Total Reviews"}
            />
          </TableRow>
        </TableFooter>
      </ResponsiveTable>
    </div>
  );
};
ProductList.displayName = "ProductList";
export default ProductList;

export const Row = ({
  product,
  classes,
  settings,
  openReviewUpdateDialog,
  gridAttributesFromSettings,
  loading,
  handleEnable,
  handleDisable,
  handleDelete,
  refetch,
  onRowClick,
  isChecked,
  disabled,
  toggle,
  selected
  // editReview,
  // handleReviewChange
}) => {
  const updateAdminReplyMutation = gql`
    mutation ProductReviewUpdateReply($id: ID!, $reply: String!) {
      productReviewUpdateReply(id: $id, reply: $reply) {
        productReview {
          id
        }
        errors {
          message
        }
      }
    }
  `;
  const editReviewMutation = gql`
    mutation ProductReviewEdit($id: ID!, $input: ProductReviewInput) {
      productReviewEdit(id: $id, input: $input) {
        productReview {
          id
        }
        errors {
          message
        }
      }
    }
  `;
  const deleteReviewMutation = gql`
    mutation ProductReviewDelete($id: ID!) {
      productReviewDelete(id: $id) {
        errors {
          message
        }
      }
    }
  `;
  const [updatedReview, setUpdatedReview] = useState(String(product?.review));
  const [editReview] = useMutation(editReviewMutation);
  const [deleteReview] = useMutation(deleteReviewMutation);
  const [updateAdminReply] = useMutation(updateAdminReplyMutation);
  const [editing, setEditing] = useState(false);
  const [isVerified, setIsVerified] = useState(product?.verified);
  const [updatedRating, setUpdatedRating] = useState(Number(product?.rating));
  const [updatedAdminReply, setUpdatedAdminReply] = useState(
    String(product?.adminReply)
  );

  // console.log("ADMINREPLY", updatedAdminReply, product);

  const handleReviewChange = (id: any, isPublished: any) => {
    updateAdminReply({
      variables: {
        id,
        reply: updatedAdminReply
      }
    })
      .then(() => {
        editReview({
          variables: {
            id,
            input: {
              review: updatedReview,
              rating: Number(updatedRating),
              isPublished,
              verified: isVerified
            }
          }
        });
      })
      .then(() => {
        refetch();
      });
    setEditing(false);
  };

  const isSelected = product ? isChecked(product.id) : false;

  return (
    <>
      <TableRow
        selected={isSelected}
        hover={!!product}
        key={product ? product.id : "skeleton"}
        onClick={product && onRowClick(product.id)}
        className={classes.link}
        data-test="id"
        data-test-id={maybe(() => product.id)}
      >
        <TableCell padding="checkbox">
          <Checkbox
            checked={isSelected}
            disabled={disabled}
            disableClickPropagation
            onChange={() => toggle(product.id)}
          />
        </TableCell>
        <TableCell
          className={classes.colName}
          data-test="name"
          data-test-is-rating={maybe(() => product.product.name)}
        >
          <ColumnTooltip
            title={product?.product?.name}
            toolTopvalue={truncateString(product?.product?.name, selected ? 15 : 60)}
          />
        </TableCell>

        <DisplayColumn column="rating" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colRating}
            data-test="rating"
            data-test-is-rating={maybe(() => product.rating)}
          >
            {product && product.rating ? product.rating : <Skeleton />}
          </TableCell>
        </DisplayColumn>

        <TableCell
          // style={{ float: "right" }}
          className={classNames(classes.colReviewTitle, classes.wrapText)}
          // style={{ width: 500 }}
          data-test="review"
          data-test-is-review={maybe(() => product.title)}
        >
          <ColumnTooltip
            title={product?.title}
            toolTopvalue={maybe(() => truncateString(product?.title, selected ? 20 : 40))}
          />
        </TableCell>

        <DisplayColumn column="review" displayColumns={settings?.columns}>
          <TableCell
            // style={{ float: "right" }}
            className={classNames(classes.colReview, classes.wrapText)}
            // style={{ width: 500 }}
            data-test="review"
            data-test-is-review={maybe(() => product.review)}
          >
            <ColumnTooltip
              title={product?.review}
              toolTopvalue={truncateString(product?.review, selected ? 20 : 70)}
            />

          </TableCell>
        </DisplayColumn>

        <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colDate}
            data-test="created"
            data-test-is-published={maybe(() => product.created)}
          >
            {product && product.created ? (
              <>
                <span>
                  <Date date={product?.created} />
                </span>
              </>
            ) : (
              <Skeleton />
            )}
          </TableCell>
        </DisplayColumn>

        <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colUserEmail}
            data-test="userEmail"
            data-test-is-published={maybe(() => product.userEmail)}
          >
            <ColumnTooltip
              title={maybe(() => product?.userEmail)}
              toolTopvalue={maybe(() => truncateString(product?.userEmail, selected ? 7 : 20))}
            />
          </TableCell>
        </DisplayColumn>

        <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colPhone}
            data-test="userPhone"
            data-test-is-published={maybe(() => product.phone)}
          >
            <ColumnTooltip
              title={maybe(() => product.phone)}
              toolTopvalue={maybe(() => truncateString(product.phone, selected ? 7 : 15))}
            />
          </TableCell>
        </DisplayColumn>

        <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colUserName}
            data-test="user-name"
            data-test-is-published={maybe(() => product.userName)}
          >
            {/* {product && product.userName ? product.userName : <Skeleton />} */}
            <ColumnTooltip
              title={maybe(() => product.userName)}
              toolTopvalue={maybe(() => truncateString(product.userName, selected ? 7 : 20))}
            />
          </TableCell>
        </DisplayColumn>

        <TableCell className={classes.colEdit} data-test="image">
          {product?.product?.thumbnail?.url === undefined ? (
            <Avatar className={classes.avatar}>
              <Cached color="primary" />
            </Avatar>
          ) : product?.product?.thumbnail?.url === null ? (
            <Avatar className={classes.avatar}>
              <Image color="primary" />
            </Avatar>
          ) : (
            <Avatar
              className={classes.avatar}
              src={product.product.thumbnail.url}
            />
          )}
        </TableCell>

        <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colPublished}
            data-test="created"
            data-test-is-published={maybe(() => product.isPublished)}
          >
            {product?.isPublished ? (
              <>
                {/* <Button
                  onClick={() => {
                    handleDisable(
                      product.id,
                      product.rating,
                      product.review
                      // product.isPublished
                    );
                  }}
                  color="primary"
                  variant="outlined"
                  // variant="text"
                > */}
                <FormattedMessage
                  defaultMessage="Enabled"
                  description="enabled-text"
                  id="enabled-text"
                />
                {/* </Button> */}
              </>
            ) : (
              <>
                {/* <Button
                  onClick={() => {
                    handleEnable(
                      product.id,
                      product.rating,
                      product.review
                      // product.isPublished
                    );
                  }}
                  color="primary"
                  variant="outlined"
                  // variant="text"
                > */}
                <FormattedMessage
                  defaultMessage="Disabled"
                  description="disabled-text"
                  id="disabled-text"
                />
                {/* </Button> */}
              </>
            )}
          </TableCell>
        </DisplayColumn>

        <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colPublished}
            data-test="created"
            data-test-is-published={maybe(() => product.isPublished)}
          >
            {selected ? (
              <ColumnTooltip
                title={maybe(() => product?.adminReply)}
                toolTopvalue={maybe(() => truncateString(product?.adminReply, 15))}
              />
            ) : (
              <Typography
                style={{
                  color: "#3D3D3D",
                  fontSize: "1rem",
                  paddingTop: "8px",
                  paddingBottom: "8px"
                }}
                variant="caption"
              >
                {/* {updatedAdminReply} */}
                <ColumnTooltip
                  title={maybe(() => product?.adminReply)}
                  toolTopvalue={maybe(() => truncateString(product?.adminReply, 45))}
                />
                {/* {product?.adminReply
                ? truncateString(product?.adminReply, selected ? 15 : 45)
                : ""} */}
              </Typography>
            )}
          </TableCell>
        </DisplayColumn>
        {/* <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colEdit}
            data-test="created"
            data-test-is-published={maybe(() => product.isPublished)}
          >
            <IconButton
              color="primary"
              onClick={() => {
                openReviewUpdateDialog(product);
                // setEditing(true);
              }}
            >
              <EditIcon />
            </IconButton>
          </TableCell>
        </DisplayColumn> */}
        {/* <DisplayColumn column="isPublished" displayColumns={settings?.columns}>
          <TableCell
            className={classes.colDelete}
            data-test="created"
            data-test-is-published={maybe(() => product.isPublished)}
          >
            {product ? (
              <>
                <IconButton
                  color="primary"
                  onClick={() => {
                    handleDelete(product.id);
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </>
            ) : (
              <Skeleton />
            )}
          </TableCell>
        </DisplayColumn> */}
        {/* <TableCell>
          {loading ? (
            <Skeleton />
          ) : (
            <IconButton
              color="primary"
              onClick={e => {
                window.open(
                  `${window.location.href.split("/?")[0]}/${product.id}`,
                  "_blank"
                );
                e.stopPropagation();
              }}
            >
            </IconButton>
          )}
        </TableCell> */}
      </TableRow>
    </>
  );
};
