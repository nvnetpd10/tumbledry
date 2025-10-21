// import { useLazyQuery } from "@apollo/react-hooks";
import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import Container from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import Metadata from "@saleor/components/Metadata/Metadata";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
// import {
//   useAddUserToCompany,
// useCreateUserMeta,
//   useUpdateUserMeta
// } from "@saleor/customers/mutations";
// import { getUserMeta } from "@saleor/customers/queries";
import { CustomerWallet_wallet } from "@saleor/customers/types/CustomerWallet";
// import {
//   GetUserMeta,
//   GetUserMetaVariables
// } from "@saleor/customers/types/GetUserMeta";
import { AccountErrorFragment } from "@saleor/fragments/types/AccountErrorFragment";
import { SubmitPromise } from "@saleor/hooks/useForm";
import { sectionNames } from "@saleor/intl";
import { ListProps } from "@saleor/types";
import { MetadataInput } from "@saleor/types/globalTypes";
import omit from "lodash-es/omit";
import React, { useEffect, useState } from "react";
import { useIntl } from "react-intl";
import CustomerTags from "../../../components/Tags";

import { maybe } from "../../../misc";
// import { CustomerDetails_user } from "../../types/CustomerDetails";
import CustomerAddresses from "../CustomerAddresses";
import CustomerDetails from "../CustomerDetails";
import CustomerInfo from "../CustomerInfo";
import { getCustomerEmail } from "../CustomerList";
import { getCustomerPhone } from "../CustomerList";
import CustomerOrders from "../CustomerOrders";
import CustomerStats from "../CustomerStats";
import CustomerWallet from "../CustomerWallet/CustomerWallet";
import CustomerReferHash from "../CustomerReferHash";
import CustomerBirthdayAnniversary from "../CustomerBirthdayAnniversary/CustomerBirthdayAnniversary";
import { Page } from "../CustomerListPage/CustomerNewUi/CustomerDetailPage/Details";
// import EmployeeDetails from "../EmployeeDetails";
// import { useCompanyList } from "./useCompanyList";
// import { mapUserMetaAccessType } from "./utils";
// import { useGetReferhashMutation } from "@saleor/Engagement/mutation";
import useNavigator from "@saleor/hooks/useNavigator";
import { CustomerDetails_user } from "../../types/CustomerDetails";
import { useApolloClient } from "react-apollo";
import { clientExtraDataQuery } from "../CustomerReferHash/queries";
import { parseJwt } from "@saleor/auth/utils";
import useNotifier from "@saleor/hooks/useNotifier";
import { PageChanger } from "../../../_CommonComponents/PageChanger/PageChanger";

export interface CustomerDetailsPageFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isActive: boolean;
  note: string;
}

export interface CustomerDetailsPageProps extends ListProps {
  customer: CustomerDetails_user;
  disabled: boolean;
  errors: AccountErrorFragment[];
  saveButtonBar: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (
    data: CustomerDetailsPageFormData,
    metadata: MetadataInput[]
  ) => SubmitPromise;
  onViewAllOrdersClick: () => void;
  onAddWalletClick: () => void;
  onDeductWalletClick: () => void;
  // onRowClick: (id: string) => void;
  onAddressManageClick: () => void;
  onUpdateListSettings: () => void;
  onDelete: () => void;
  wallet: CustomerWallet_wallet;
  refetchCustomer: () => void;
  onReferalManageClick?: (referPrefix: string, referPrefixID: string) => void;
  rerenderCustomer?: boolean;
}

const CustomerDetailsPage: React.FC<CustomerDetailsPageProps> = (
  props: CustomerDetailsPageProps
) => {
  const {
    customer,
    disabled,
    errors,
    saveButtonBar,
    onBack,
    onSubmit,
    onViewAllOrdersClick,
    onAddWalletClick,
    onDeductWalletClick,
    onRowClick,
    onAddressManageClick,
    onDelete,
    wallet,
    refetchCustomer,
    onReferalManageClick,
    rerenderCustomer,
    onUpdateListSettings
  } = props;

  const intl = useIntl();
  const [metadataState, setMetadataState] = useState<MetadataInput[]>([]);
  const [referLink, setReferLink] = useState("");

  const apolloClient = useApolloClient();
  const [loading, setLoading] = useState(true);
  const [referPrefix, setReferPrefix] = useState("");
  const [referPrefixID, setReferPrefixID] = useState("");
  const notify = useNotifier();
  const navigate = useNavigator();
  // const [getReferHash, getReferHashOpts] = useGetReferhashMutation({
  //   onCompleted: data => {}
  // });
  useEffect(() => {
    if (customer?.id) {
      (async () => {
        try {
          const token = localStorage.getItem("auth");
          const client_id = parseJwt(token)?.client_id;
          const res = await apolloClient.query<any, any>({
            query: clientExtraDataQuery,
            variables: {
              id: btoa(`Client:${client_id}`),
              key: "REFER_A_FRIEND.link.prefix"
            }
          });
          if (res?.data?.clientExtraData?.length) {
            setReferPrefix(res?.data?.clientExtraData[0]?.value);
            setReferPrefixID(res?.data?.clientExtraData[0]?.id);
            const externalUserId = customer?.externalUserId;

            // const result = await getReferHash({
            //   variables: {
            //     client: btoa(`Client:${client_id}`),
            //     externalUserId
            //   }
            // });

            // setReferLink(
            //   `${res?.data?.clientExtraData[0]?.value}?fc_refer_hash=${result?.data?.referAFriend?.referHash}`
            // );
          }
        } catch (err) {
          // eslint-disable-next-line no-console
          // console.log(err);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [rerenderCustomer, customer?.id]);

  // console.log("customer data " , customer?.orders?.totalCount);
  // const [companiesList, listOfCompanies] = useCompanyList();
  // const [addUserToCompany] = useAddUserToCompany({});
  // const [createUserMeta, createdUserMetaResponse] = useCreateUserMeta({});
  // const [updateUserMeta] = useUpdateUserMeta({});
  // const [
  //   lazyGetUserMeta,
  //   { data: userMetaResponse, called, loading }
  // ] = useLazyQuery<GetUserMeta, GetUserMetaVariables>(getUserMeta);

  // const userMetaId = maybe(
  //   () =>
  //     createdUserMetaResponse?.data?.createUserMeta?.userMeta?.id ||
  //     userMetaResponse.userMeta.edges[0].node.id
  // );
  // const userCompanyId = maybe(
  //   () => userMetaResponse.userMeta.edges[0].node.company.id
  // );

  // useEffect(() => {
  //   if (customer?.id) {
  //     lazyGetUserMeta({ variables: { last: 100, userId: customer?.id } });
  //   }
  // }, [customer?.id]);

  useEffect(() => {
    if (customer?.metadata) {
      const responseMeta = customer?.metadata.map(meta => ({
        key: meta.key,
        value: meta.value
      }));
      if (responseMeta.length) {
        setMetadataState(responseMeta);
      }
    }
  }, [customer?.metadata]);

  // useEffect(() => {
  //   if (!userMetaId && called && !loading) {
  //     createUserMeta({ variables: { input: {}, userId: customer?.id } });
  //   }
  // }, [called, loading, userMetaId]);

  const submitHandler = data => {
    // const adminId = maybe(
    //   () =>
    //     listOfCompanies.companies.edges.find(
    //       edge => edge.node.id === data.companyId
    //     )?.node?.user?.id
    // );

    // if (userCompanyId !== data.companyId && adminId && userMetaId) {
    //   addUserToCompany({
    //     variables: {
    //       adminId,
    //       companyId: data.companyId,
    //       userId: [userMetaId]
    //     }
    //   });
    // }

    // if (userMetaId) {
    //   updateUserMeta({
    //     variables: {
    //       input: {
    //         access: data.access || null,
    //         company: data.companyId,
    //         department: data.department,
    //         designation: data.designation
    //       },
    //       userId: userMetaId
    //     }
    //   });
    // }

    return onSubmit(
      omit(data, [
        "access",
        "companyId",
        "department",
        "designation"
      ]) as CustomerDetailsPageFormData,
      metadataState
    );
  };

  const initialValues = {
    // access: mapUserMetaAccessType(userMetaResponse),
    // companyId: userCompanyId || "",
    // department: maybe(() => userMetaResponse.userMeta.edges[0].node.department),
    // designation: maybe(
    //   () => userMetaResponse.userMeta.edges[0].node.designation
    // ),
    email: maybe(() => getCustomerEmail(customer), ""),
    firstName: maybe(() => customer.firstName, ""),
    isActive: maybe(() => customer.isActive, false),
    lastName: maybe(() => customer.lastName, ""),
    phone: maybe(() => getCustomerPhone(customer), ""),
    note: maybe(() => customer.note, "")
  };

  return (
      <div>
        {/* <Form initial={initialValues} onSubmit={submitHandler} confirmLeave>
{({ change, data, hasChanged, submit, triggerChange }) => (
  <Container>
    <AppHeader onBack={onBack}>
      {intl.formatMessage(sectionNames.customers)}
    </AppHeader>
    <PageHeader title={maybe(() => getCustomerEmail(customer), "")} />
    <Grid>
      <div>
        <CustomerDetails
          customer={customer}
          data={data}
          disabled={disabled}
          errors={errors}
          onChange={change}
        /> */}
        {/* <CardSpacer />

        <EmployeeDetails
          data={data}
          change={change}
          companiesList={companiesList}
        /> */}
        {/* <CardSpacer />

        <CustomerInfo
          data={data}
          disabled={disabled}
          errors={errors}
          onChange={change}
        /> */}

        {/* <CardSpacer />
        <CustomerOrders
          orders={maybe(() =>
            customer.orders.edges.map(edge => edge.node)
          )}
          onViewAllOrdersClick={onViewAllOrdersClick}
          onRowClick={onRowClick}
          totalcount={customer?.orders?.totalCount}
        /> */}
        {/* <CardSpacer />
        <CustomerWallet
          wallet={maybe(() => wallet)}
          onAddWalletClick={onAddWalletClick}
          onDeductWalletClick={onDeductWalletClick}
          {...props}
        />
        <CardSpacer /> */}

        {/* <Metadata
          data={{ metadata: metadataState, privateMetadata: [] }}
          onChange={event => {
            triggerChange();
            setMetadataState(() => event.target.value);
          }}
        /> */}
        {/* </div>
      <div> */}
        {/* <CustomerAddresses
          customer={customer}
          disabled={disabled}
          onAddressManageClick={onAddressManageClick}
        />
        <CardSpacer /> */}
        {/* <CustomerReferHash
          customer={customer}
          disabled={disabled}
          onReferalManageClick={onReferalManageClick}
          rerenderCustomer={rerenderCustomer}
          referLink={referLink}
          setReferLink={setReferLink}
        />  */}
        {/* <CardSpacer />
        <CustomerTags
          tagList={maybe(() => customer.tags.map(item => item.name))}
          id={customer?.id}
          onRefetch={refetchCustomer}
        /> */}
        {/* <CardSpacer />
        <CustomerStats customer={customer} />
        <CardSpacer />
        <CustomerBirthdayAnniversary
          customer={customer}
          data={data}
          disabled={disabled}
          rerenderCustomer={rerenderCustomer}
          errors={errors}
          onChange={change}
        /> */}
        {/* </div>
    </Grid> */}
        {/* <SaveButtonBar
      disabled={disabled || !hasChanged}
      state={saveButtonBar}
      onSave={submit}
      onCancel={onBack}
      onDelete={onDelete}
    /> */}
        {/* </Container>
)}
</Form> */}

        <Form initial={initialValues} onSubmit={submitHandler} confirmLeave>
          {({ change, data, hasChanged, submit, triggerChange }) => {
            return (
              <Container>
                <Page
                  data={data}
                  customer={customer}
                  wallet={maybe(() => wallet)}
                  onAddWalletClick={onAddWalletClick}
                  onDeductWalletClick={onDeductWalletClick}
                  referLink={referLink}
                  errors={errors}
                  onChange={change}
                  {...props}
                />

                <SaveButtonBar
                  disabled={disabled || !hasChanged}
                  state={saveButtonBar}
                  onSave={submit}
                  onCancel={onBack}
                  onDelete={onDelete}
                />
              </Container>
            );
          }}
        </Form>
      </div>
  );
};
CustomerDetailsPage.displayName = "CustomerDetailsPage";
export default CustomerDetailsPage;
