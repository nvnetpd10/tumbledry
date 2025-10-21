import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import AddressFormatter from "@saleor/components/AddressFormatter";
import CardTitle from "@saleor/components/CardTitle";
import { Hr } from "@saleor/components/Hr";
import { buttonMessages } from "@saleor/intl";
import React, { useEffect, useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";

import { maybe } from "../../../misc";
import { CustomerDetails_user } from "../../types/CustomerDetails";
import { useApolloClient } from "react-apollo";
import { clientExtraDataQuery } from "./queries";
import createDialogActionHandlers from "@saleor/utils/handlers/dialogActionHandlers";
import useNavigator from "@saleor/hooks/useNavigator";
import { customerUrl } from "@saleor/customers/urls";
import { parseJwt } from "@saleor/auth/utils";
// import { useGetReferhashMutation } from "@saleor/Engagement/mutation";
import Skeleton from "@saleor/components/Skeleton";
import useNotifier from "@saleor/hooks/useNotifier";
import { commonMessages } from "../../../intl";
const useStyles = makeStyles(
  theme => ({
    label: {
      fontWeight: 600,
      marginBottom: theme.spacing(1)
    }
  }),
  { name: "CustomerReferHash" }
);
export interface CustomerReferHashProps {
  customer: CustomerDetails_user;
  disabled: boolean;
  onReferalManageClick: (referPrefix: string, referPrefixID: string) => void;
  rerenderCustomer?: boolean;
  setReferLink?:any;
  referLink?:any;
}

const CustomerReferHash: React.FC<CustomerReferHashProps> = props => {
  const { customer, disabled, onReferalManageClick, rerenderCustomer,referLink,setReferLink } = props;
  const classes = useStyles(props);
  // const [referLink, setReferLink] = useState("");
  const apolloClient = useApolloClient();
  const [loading, setLoading] = useState(true);
  const [referPrefix, setReferPrefix] = useState("");
  const [referPrefixID, setReferPrefixID] = useState("");
  const notify = useNotifier();
  const navigate = useNavigator();
  const intl = useIntl();

  // const [getReferHash, getReferHashOpts] = useGetReferhashMutation({
  //   onCompleted: data => {
  //     // if (data?.clientExtraDataUpdate?.ClientExtraDataErrors?.length === 0) {
  //     //   notify({
  //     //     status: "success",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Refer link Updated",
  //     //       id: "refer_link_updation_success"
  //     //     })
  //     //   });
  //     //   refetch();
  //     // } else {
  //     //   notify({
  //     //     status: "error",
  //     //     text: intl.formatMessage({
  //     //       defaultMessage: "Refer link not updated",
  //     //       id: "refer_link_updation_failed"
  //     //     })
  //     //   });
  //     // }
  //   }
  // });

  const copyReferHashLink = ()=>{
    navigator.clipboard.writeText(referLink);
    notify({
      status: "success",
      text: intl.formatMessage(commonMessages.copy)
    });
  }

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
            const externalUserId =
              customer?.externalUserId;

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
          console.log(err);
        } finally {
          setLoading(false);
        }
      })();
    }
  }, [rerenderCustomer, customer?.id]);

  return (
    <Card>
      <CardTitle
        title={intl.formatMessage({
          defaultMessage: "Refer Hash Link",
          description: "header"
        })}
        toolbar={
          <Button
            color="primary"
            disabled={disabled}
            variant="text"
            // onClick={() => onReferalManageClick(referPrefix, referPrefixID)}
            onClick={()=> copyReferHashLink()}
          >
            <FormattedMessage {...buttonMessages.copy} />
          </Button>
        }
      />
      <CardContent>
        {loading ? (
          <><Skeleton/></>
        ) : (
          <>
            {referLink ? (
              <Typography component="p">{referLink}</Typography>
            ) : (
              <Typography component="p">
                Click on Manage to enter refer link prefix
              </Typography>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};
CustomerReferHash.displayName = "CustomerReferHash";
export default CustomerReferHash;
