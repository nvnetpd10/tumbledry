import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import CardTitle from "@saleor/components/CardTitle";
import ExternalLink from "@saleor/components/ExternalLink";
import Form from "@saleor/components/Form";
import Hr from "@saleor/components/Hr";
import Link from "@saleor/components/Link";
import RequirePermissions from "@saleor/components/RequirePermissions";
import SingleAutocompleteSelectField from "@saleor/components/SingleAutocompleteSelectField";
import Skeleton from "@saleor/components/Skeleton";
import { getCustomerEmail } from "@saleor/customers/components/CustomerList";
import useStateFromProps from "@saleor/hooks/useStateFromProps";
import { buttonMessages } from "@saleor/intl";
import { SearchCustomers_search_edges_node } from "@saleor/searches/types/SearchCustomers";
import { FetchMoreProps, UserPermissionProps } from "@saleor/types";
import { PermissionEnum } from "@saleor/types/globalTypes";
import createSingleAutocompleteSelectHandler from "@saleor/utils/handlers/singleAutocompleteSelectChangeHandler";
import copy from "copy-to-clipboard";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { customerUrl } from "../../../customers/urls";
import useNotifier from "../../../hooks/useNotifier";
import { createHref, maybe } from "../../../misc";
import { OrderDetails_order } from "../../types/OrderDetails";
import { useOrderDraftUpdate } from "@saleor/orders/mutations";
import { Checkbox, FormControlLabel } from "@material-ui/core";

const useStyles = makeStyles(
  theme => ({
    sectionHeader: {
      alignItems: "center",
      display: "flex",
      marginBottom: theme.spacing(3)
    },
    sectionHeaderTitle: {
      flex: 1,
      fontWeight: 600 as 600,
      lineHeight: 1,
      textTransform: "uppercase"
    },
    sectionHeaderToolbar: {
      marginRight: -theme.spacing(2)
    },
    userEmail: {
      fontWeight: 600 as 600,
      marginBottom: theme.spacing(1)
    }
  }),
  { name: "OrderCustomer" }
);

export interface OrderCustomerProps
  extends Partial<FetchMoreProps>,
    UserPermissionProps {
  order: OrderDetails_order;
  users?: SearchCustomers_search_edges_node[];
  loading?: boolean;
  canEditAddresses: boolean;
  canEditCustomer: boolean;
  fetchUsers?: (query: string) => void;
  onCustomerEdit?: (data: { user?: string; userEmail?: string }) => void;
  onProfileView: () => void;
  onBillingAddressEdit?: () => void;
  onShippingAddressEdit?: () => void;
}

const OrderCustomer: React.FC<OrderCustomerProps> = props => {
  const {
    canEditAddresses,
    canEditCustomer,
    fetchUsers,
    hasMore: hasMoreUsers,
    loading,
    order,
    users,
    userPermissions,
    onCustomerEdit,
    onBillingAddressEdit,
    onFetchMore: onFetchMoreUsers,
    onProfileView,
    onShippingAddressEdit
  } = props;
  const classes = useStyles(props);
  const notify = useNotifier();
  const intl = useIntl();

  const user = maybe(() => order.user);
  const userEmail = maybe(() => getCustomerEmail(user));

  const [userDisplayName, setUserDisplayName] = useStateFromProps(
    maybe(() => getCustomerEmail(user), "")
  );
  const [isInEditMode, setEditModeStatus] = React.useState(false);
  const toggleEditMode = () => setEditModeStatus(!isInEditMode);

  const billingAddress = maybe(() => order.billingAddress);
  const shippingAddress = maybe(() => order.shippingAddress);
  const checkWhetherUndefined = (field: any) => (field ? field : "");
  const handleCopyAddress = () => {
    // const {
    //   companyName,
    //   firstName,
    //   lastName,
    //   streetAddress1,
    //   streetAddress2,
    //   postalCode,
    //   city,
    //   cityArea,
    //   countryArea,
    //   country,
    //   phone
    // } = shippingAddress;

    const copiedShippingAdrsData = `${
      checkWhetherUndefined(shippingAddress?.companyName)
        ? checkWhetherUndefined(shippingAddress?.companyName) + ","
        : ""
    } ${shippingAddress?.firstName} ${shippingAddress?.lastName}, ${shippingAddress?.streetAddress1} ${shippingAddress?.streetAddress2}, ${shippingAddress?.postalCode} ${shippingAddress?.city} ${shippingAddress?.cityArea}, ${shippingAddress?.countryArea} ${
      shippingAddress?.country.country
    }, ${shippingAddress?.phone}`;
    copy(copiedShippingAdrsData);
    notify({
      status: "success",
      text: "Copied!"
    });
  };

  const handleCopyBillingAddress = () => {
    // const {
    //   companyName,
    //   firstName,
    //   lastName,
    //   streetAddress1,
    //   streetAddress2,
    //   postalCode,
    //   city,
    //   cityArea,
    //   countryArea,
    //   country,
    //   phone
    // } = shippingAddress;

    const copiedBillingAdrsData = `${
      checkWhetherUndefined(billingAddress?.companyName)
        ? checkWhetherUndefined(billingAddress?.companyName) + ","
        : ""
    } ${billingAddress?.firstName} ${billingAddress?.lastName}, ${billingAddress?.streetAddress1} ${billingAddress?.streetAddress2}, ${billingAddress?.postalCode} ${billingAddress?.city} ${billingAddress?.cityArea}, ${billingAddress?.countryArea} ${
      billingAddress?.country.country
    }, ${billingAddress?.phone}`;
    copy(copiedBillingAdrsData);
    notify({
      status: "success",
      text: "Copied!"
    });
  };

  const handleCopyEmail = () => {
    copy(userEmail);
    notify({
      status: "success",
      text: "Copied!"
    });
  };

  const [ orderDraftUpdateMutation ] = useOrderDraftUpdate({
    onCompleted: (data: any) => {
      const errors = data?.draftOrderUpdate?.orderErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "Error Adding Billing Addrress",
            id: "update_billing_address_failed"
          })
        });
      } else {
        notify({
          status: "success",
          text: intl.formatMessage({
            defaultMessage: "Billing Address Added successfully",
            description: "Billing Address Added",
            id: "update_billing_address_success"
          })
        });
      }
    }
  })

  const setBillingAsShipping = () => {
    orderDraftUpdateMutation({
      variables:{
        id: order?.id,
        input:{
          billingAddress: {
          city: shippingAddress?.city,
          cityArea: shippingAddress?.cityArea,
          companyName: shippingAddress?.companyName,
          country: shippingAddress?.country?.code,
          countryArea: shippingAddress?.countryArea,
          firstName: shippingAddress?.firstName,
          lastName: shippingAddress?.lastName,
          phone: shippingAddress?.phone,
          postalCode:shippingAddress?.postalCode,
          streetAddress1: shippingAddress?.streetAddress1,
          streetAddress2: shippingAddress?.streetAddress2
        }}
      }
    })
  }
  return (
    <Card>
      <CardTitle
        title={intl.formatMessage({
          defaultMessage: "Customer",
          description: "section header",
          id: "customer-header"
        })}
        toolbar={
          !!canEditCustomer && (
            <RequirePermissions
              userPermissions={userPermissions}
              requiredPermissions={[PermissionEnum.MANAGE_USERS]}
            >
              <Button
                color="primary"
                variant="text"
                disabled={!onCustomerEdit}
                onClick={toggleEditMode}
              >
                {intl.formatMessage(buttonMessages.edit)}
              </Button>
            </RequirePermissions>
          )
        }
      />
      <CardContent>
        {user === undefined ? (
          <Skeleton />
        ) : isInEditMode && canEditCustomer ? (
          <Form initial={{ query: "" }}>
            {({ change, data }) => {
              const handleChange = (event: React.ChangeEvent<any>) => {
                change(event);
                const value = event.target.value;

                onCustomerEdit({
                  [value.includes("@") ? "userEmail" : "user"]: value
                });
                toggleEditMode();
              };
              const userChoices = maybe(() => users, []).map(user => ({
                label: getCustomerEmail(user),
                value: user.id
              }));
              const handleUserChange = createSingleAutocompleteSelectHandler(
                handleChange,
                setUserDisplayName,
                userChoices
              );
              return (
                <SingleAutocompleteSelectField
                  allowCustomValues={true}
                  choices={userChoices}
                  displayValue={userDisplayName}
                  fetchChoices={fetchUsers}
                  hasMore={hasMoreUsers}
                  loading={loading}
                  placeholder={intl.formatMessage({
                    defaultMessage: "Search Customers"
                  })}
                  onChange={handleUserChange}
                  onFetchMore={onFetchMoreUsers}
                  name="query"
                  value={data.query}
                  customMessageCustomerEdit
                />
              );
            }}
          </Form>
        ) : user === null ? (
          userEmail === null ? (
            <Typography>
              <FormattedMessage defaultMessage="Anonymous user" />
            </Typography>
          ) : (
            <Typography className={classes.userEmail}>{userEmail}</Typography>
          )
        ) : (
          <>
            <Typography className={classes.userEmail}>
              {getCustomerEmail(user)}
            </Typography>
            <RequirePermissions
              userPermissions={userPermissions}
              requiredPermissions={[PermissionEnum.MANAGE_USERS]}
            >
              <div>
                <Link
                  underline={false}
                  href={createHref(customerUrl(user.id))}
                  onClick={onProfileView}
                >
                  <FormattedMessage
                    defaultMessage="View Profile"
                    description="link"
                  />
                </Link>
              </div>
            </RequirePermissions>
            {/* TODO: Uncomment it after adding ability to filter
                    orders by customer */}
            {/* <div>
                <Link underline={false} href={}>
                  <FormattedMessage defaultMessage="View Orders"
                    description="link"
                     />
                </Link>
              </div> */}
          </>
        )}
      </CardContent>
      {!!user && (
        <>
          <Hr />
          <CardContent>
            <div className={classes.sectionHeader}>
              <Typography className={classes.sectionHeaderTitle}>
                <FormattedMessage
                  defaultMessage="Contact Information"
                  description="subheader"
                />
              </Typography>
              {maybe(() => userEmail) && (
                <Button
                  color="primary"
                  variant="text"
                  onClick={handleCopyEmail}
                >
                  <FileCopyIcon />
                </Button>
              )}
            </div>

            {maybe(() => userEmail) === undefined ? (
              <Skeleton />
            ) : userEmail === null ? (
              <Typography>
                <FormattedMessage
                  defaultMessage="Not set"
                  description="customer is not set in draft order"
                  id="orderCustomerCustomerNotSet"
                />
              </Typography>
            ) : (
              <ExternalLink
                href={`mailto:${maybe(() => userEmail)}`}
                typographyProps={{ color: "primary" }}
              >
                {maybe(() => userEmail)}
              </ExternalLink>
            )}
          </CardContent>
        </>
      )}
      <Hr />
      <CardContent>
        <div className={classes.sectionHeader}>
          <Typography className={classes.sectionHeaderTitle}>
            <FormattedMessage defaultMessage="Shipping Address" />
          </Typography>
          {canEditAddresses && (
            <div className={classes.sectionHeaderToolbar}>
              <Button
                color="primary"
                variant="text"
                onClick={handleCopyAddress}
              >
                <FileCopyIcon />
              </Button>
              <Button
                color="primary"
                variant="text"
                onClick={onShippingAddressEdit}
                disabled={!onShippingAddressEdit && user === undefined}
              >
                <FormattedMessage {...buttonMessages.edit} />
              </Button>
            </div>
          )}
        </div>
        {shippingAddress === undefined ? (
          <Skeleton />
        ) : shippingAddress === null ? (
          <Typography>
            <FormattedMessage
              defaultMessage="Not set"
              description="shipping address is not set in draft order"
              id="orderCustomerShippingAddressNotSet"
            />
          </Typography>
        ) : (
          <>
            {shippingAddress.companyName && (
              <Typography>{shippingAddress.companyName}</Typography>
            )}
            <Typography>
              {shippingAddress.firstName} {shippingAddress.lastName}
            </Typography>
            <Typography>
              {shippingAddress.streetAddress1}
              <br />
              {shippingAddress.streetAddress2}
            </Typography>
            <Typography>
              {shippingAddress.postalCode} {shippingAddress.city}
              {shippingAddress.cityArea ? ", " + shippingAddress.cityArea : ""}
            </Typography>
            <Typography>
              {shippingAddress.countryArea
                ? shippingAddress.countryArea +
                  ", " +
                  shippingAddress.country.country
                : shippingAddress.country.country}
            </Typography>
            <Typography>{shippingAddress.phone}</Typography>
          </>
        )}
      </CardContent>
      <Hr />
      <CardContent>
        
     
        <div className={classes.sectionHeader}>
          <Typography className={classes.sectionHeaderTitle}>
            <FormattedMessage defaultMessage="Billing Address" />
          </Typography>
          {canEditAddresses && (
            <div className={classes.sectionHeaderToolbar}>
               <Button
                color="primary"
                variant="text"
                onClick={handleCopyBillingAddress}
              >
                <FileCopyIcon />
              </Button>
              <Button
                color="primary"
                variant="text"
                onClick={onBillingAddressEdit}
                disabled={!onBillingAddressEdit && user === undefined}
              >
                <FormattedMessage {...buttonMessages.edit} />
              </Button>
            </div>
          )}
        </div>
        {billingAddress?.id ? <>
        {billingAddress === undefined ? (
          <Skeleton />
        ) : billingAddress === null ? (
          <Typography>
            <FormattedMessage
              defaultMessage="Not set"
              description="no address is set in draft order"
              id="orderCustomerBillingAddressNotSet"
            />
          </Typography>
        ) : maybe(() => shippingAddress.id) === billingAddress.id ? (
          <Typography>
            <FormattedMessage
              defaultMessage="Same as shipping address"
              description="billing address"
            />
          </Typography>
        ) : (
          <>
            {billingAddress.companyName && (
              <Typography>{billingAddress.companyName}</Typography>
            )}
            <Typography>
              {billingAddress.firstName} {billingAddress.lastName}
            </Typography>
            <Typography>
              {billingAddress.streetAddress1}
              <br />
              {billingAddress.streetAddress2}
            </Typography>
            <Typography>
              {billingAddress.postalCode} {billingAddress.city}
              {billingAddress.cityArea ? ", " + billingAddress.cityArea : ""}
            </Typography>
            <Typography>
              {billingAddress.countryArea
                ? billingAddress.countryArea +
                  ", " +
                  billingAddress.country.country
                : billingAddress.country.country}
            </Typography>
            <Typography>{billingAddress.phone}</Typography>
          </>
        )}
        </>: <>{shippingAddress?.id ? <>
  <FormControlLabel
            control={
              <Checkbox
              // disabled={disabled}
              checked={billingAddress?.id ? true : false}
              onChange={setBillingAsShipping}
              />
            }
            label="Same as Shipping Address"
          />
</> : <> <Typography>
            <FormattedMessage
              defaultMessage="Not set"
              description="no address is set in draft order"
              id="orderCustomerBillingAddressNotSet"
            />
          </Typography></>}
        </>}
      </CardContent>
    </Card>
  );
};

OrderCustomer.displayName = "OrderCustomer";
export default OrderCustomer;
