import {
  CircularProgress,
  FormLabel,
  IconButton,
  MenuItem,
  MenuList,
  Paper,
  Typography
} from "@material-ui/core";
import makeStyles from "@material-ui/core/styles/makeStyles";
import { SearchPageProps, TabPageProps } from "@saleor/types";
import React, { useState } from "react";
import { useApolloClient } from "react-apollo";
import { useIntl } from "react-intl";
import { customerUrl } from "../../customers/urls";
import { voucherUrl } from "../../discounts/urls";
import useNavigator from "../../hooks/useNavigator";
import { getMetaDataValue, maybe, parseJson, transformPaymentStatus } from "../../misc";
import ClickAwayListener from "@material-ui/core/ClickAwayListener";
import { orderUrl } from "../../orders/urls";
import { productUrl } from "../../products/urls";
import SearchBox from "../SearchBox";
import StatusLabel from "@saleor/components/StatusLabel";
import { globalSearchList, updatedGlobalSearchList } from "./queries";
import { Metadata_metadata } from "../../fragments/types/Metadata";

export interface GlobalSearchProps extends SearchPageProps, TabPageProps {
  //   allTabLabel: string;
  //   searchPlaceholder: string;
  shopMeta: Metadata_metadata[];
}

const useStyles = makeStyles(
  theme => ({
    root: {
      display: "flex",
      position: "relative",
      flexWrap: "wrap",
      margin: theme.spacing(0, 2),
      width: "45vw"
    },
    paper: {
      maxHeight: 500,
      position: "absolute",
      top: "100%",
      overflow: "auto",
      width: "inherit",
      zIndex: 10
    },
    loading: {
      position: "absolute",
      right: 10,
      alignItems: "center",
      display: "flex",
      height: "100%",
      justifyContent: "center"
    },
    formLabel: {
      borderBottom: `1px solid ${theme.palette.divider}`,
      padding: theme.spacing(1),
      fontWeight: 500 as 500
    },
    typoLabel: {
      paddingLeft: theme.spacing(2)
    },
    inputBox: {
      width: "inherit",
      backgroundColor:"#E0E0E0",
      right:"146px"
    },
    item: {
      justifyContent: "space-between"
    },
    truncateItem: {
      flexBasis: "40%",
      overflow: "hidden",
      textOverflow: "ellipsis"
    },
    menuItem: {
      textAlign: "center",
      flexBasis: "30%"
    }
  }),
  {
    name: "GlobalSearch"
  }
);

const GlobalSearch: React.FC<GlobalSearchProps> = props => {
  const {shopMeta} = props
  const navigate = useNavigator();
  const classes = useStyles(props);
  const intl = useIntl();
  const apolloClient = useApolloClient();
  const [query, setQuery] = useState("");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const navItemMeta = getMetaDataValue(shopMeta, "hideNavItem")
  const finalMetaData = parseJson(navItemMeta);

  const globalSearchQuery = finalMetaData?.hideBlogs === true ? globalSearchList : updatedGlobalSearchList

  const handleSearchChange = async value => {
    setQuery(value);
    try {
      if (value?.length > 0) {
        setLoading(true);
        const resData = await apolloClient.query<any, any>({
          query: globalSearchQuery,
          variables: {
            search: value
          }
        });
        setData(resData?.data);
        setLoading(false);
      }
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const orderList = data && data?.globalSearch?.orders?.length
    ? data?.globalSearch?.orders.map(order => ({
      ...order,
      paymentStatus: transformPaymentStatus(order.paymentStatus, intl)
    }))
    : undefined;

  const handleClickAway = () => {
    setData(null)
    setQuery("")
  }

  return (
    <>
      <ClickAwayListener
        onClickAway={handleClickAway}
        mouseEvent="onClick"
      >
        <div className={classes.root}>
          <SearchBox
            initialSearch={query || ""}
            placeholder={intl.formatMessage({
              defaultMessage: "Search orders, customers, products and vouchers",
              id: "global_search_query"
            })}
            onSearchChange={handleSearchChange}
            className={classes.inputBox}
          />
          {data && query?.length > 0 && (
            <Paper className={classes.paper}>
              <>
                <MenuList>
                  <FormLabel className={classes.formLabel}>Orders:</FormLabel>
                  {orderList && Array.isArray(orderList) ? (
                    orderList.map(item => {
                      return (
                        <MenuItem
                          onClick={() => {
                            navigate(orderUrl(item?.id));
                            setQuery("");
                          }}
                          key={item.id}
                          className={classes.item}
                        >
                          <span className={classes.truncateItem}>
                            {item?.userEmail ? item?.userEmail : "-"}
                          </span>
                          <span
                            className={classes.menuItem}
                          >{`#${item?.number}`}</span>
                          <span className={classes.menuItem}>
                            {maybe(() => item?.paymentStatus?.status) !==
                              undefined ? (
                              item?.paymentStatus?.status === null ? null : (
                                <StatusLabel
                                  status={item?.paymentStatus?.status}
                                  label={item?.paymentStatus?.localized}
                                />
                              )
                            ) : (
                              "-"
                            )}
                          </span>
                        </MenuItem>
                      );
                    })
                  ) : (
                    <Typography className={classes.typoLabel}>
                      No orders found for this query!
                    </Typography>
                  )}
                </MenuList>
                <MenuList>
                  <FormLabel className={classes.formLabel}>Customers:</FormLabel>
                  {data?.globalSearch?.customers?.length ? (
                    data?.globalSearch?.customers?.map(item => {
                      return (
                        <MenuItem
                          onClick={() => {
                            navigate(customerUrl(item?.id));
                            setQuery("");
                          }}
                          key={item.id}
                          className={classes.item}
                        >
                          <span className={classes.truncateItem}>
                            {item?.email ? item?.email : "-"}
                          </span>
                          <span className={classes.menuItem}>
                            {item?.firstName || item?.lastName
                              ? `${item?.firstName} ${item?.lastName}`
                              : "-"}
                          </span>
                          <span className={classes.menuItem}>
                            {item?.phone ? item?.phone : "-"}
                          </span>
                        </MenuItem>
                      );
                    })
                  ) : (
                    <Typography className={classes.typoLabel}>
                      No Customers found for this query!
                    </Typography>
                  )}
                </MenuList>
                <MenuList>
                  <FormLabel className={classes.formLabel}>Products:</FormLabel>
                  {data?.globalSearch?.products?.length ? (
                    data?.globalSearch?.products?.map(item => {
                      return (
                        <MenuItem
                          onClick={() => {
                            navigate(productUrl(item?.id));
                            setQuery("");
                          }}
                          key={item.id}
                          className={classes.item}
                        >
                          <span className={classes.truncateItem}>
                            {maybe(() => item?.name, "-")}
                          </span>
                          <span className={classes.truncateItem}>
                            {maybe(() => item?.slug, "-")}
                          </span>
                        </MenuItem>
                      );
                    })
                  ) : (
                    <Typography className={classes.typoLabel}>
                      No products found for this query!
                    </Typography>
                  )}
                </MenuList>
                <MenuList>
                  <FormLabel className={classes.formLabel}>Vouchers:</FormLabel>
                  {data?.globalSearch?.vouchers?.length ? (
                    data?.globalSearch?.vouchers?.map(item => {
                      return (
                        <MenuItem
                          onClick={() => {
                            navigate(voucherUrl(item?.id));
                            setQuery("");
                          }}
                          key={item.id}
                          className={classes.item}
                        >
                          <span className={classes.truncateItem}>
                            {maybe<React.ReactNode>(() => item.rule.name, "-")}
                          </span>
                          <span>
                            {maybe<React.ReactNode>(() => item?.code, "-")}
                          </span>
                          <span />
                        </MenuItem>
                      );
                    })
                  ) : (
                    <Typography className={classes.typoLabel}>
                      No vouchers found for this query!
                    </Typography>
                  )}
                </MenuList>
              </>
            </Paper>
          )}
          {loading && (
            <div className={classes.loading}>
              <CircularProgress size={20} />
            </div>
          )}
        </div>
      </ClickAwayListener>
    </>
  );
};

GlobalSearch.displayName = "GlobalSearch";
export default GlobalSearch;
