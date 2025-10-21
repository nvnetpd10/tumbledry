import { useMutation } from "@apollo/react-hooks";
import {
  Button,
  Card,
  CardContent,
  Container,
  FormGroup,
  TextField
} from "@material-ui/core";
import CardSpacer from "@saleor/components/CardSpacer";
import makeMutation from "@saleor/hooks/makeMutation";
import useNotifier from "@saleor/hooks/useNotifier";
import gql from "graphql-tag";
import React, { useState } from "react";
import { FormattedMessage } from "react-intl";
import { VoucherDetailsPageFormData } from "../VoucherDetailsPage";

const createVoucherLink = gql`
  mutation VoucherRuleLinkCreate($input: VoucherRuleLinkInput!) {
    voucherRuleLinkCreate(input: $input) {
      voucherRuleLink {
        id
        code
        rule {
          id
          name
        }
      }
      voucherErrors {
        field
        message
        code
      }
    }
  }
`;
const useCreateVoucherLink = makeMutation(createVoucherLink);
function AddCoupon({ voucher, refetch }: { voucher: any; refetch: any }) {
  const notify = useNotifier();
  const [voucherLinkCreate] = useCreateVoucherLink({
    onCompleted: (data: any) => {
      console.log(data);
      if (data.voucherRuleLinkCreate.voucherErrors.length === 0) {
        setCreateLink("");
        notify({
          status: "success",
          text: " Coupan Added"
        });
      }
    }
  });
  const [createLink, setCreateLink] = useState<any>("");
  const coupon = voucher?.links?.edges.map(item => item.node);

  const handleVoucherLinkCreate = (data: any) => {
    voucherLinkCreate({
      variables: {
        input: {
          code: data.code,
          rule: data.rule,
          isEnabled: data.isEnabled
        }
      }
    });
  };
  function Coupan() {
    return (
      <div>
        {coupon?.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%"
            }}
          >
            <p
              style={{
                fontFamily: "Inter, roboto, sans-serif",
                fontSize: "1rem",
                color: "#3D3D3D"
              }}
            >
              {item.code}
            </p>

            <p
              style={{
                fontFamily: "Inter, roboto, sans-serif",
                fontSize: "1rem",
                color: "#3D3D3D"
              }}
            >
              {String(item.isEnabled)}
            </p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <CardContent>
      <Card style={{ width: "100%" }}>
        <CardContent>
          <form
            onSubmit={() => {
              handleVoucherLinkCreate({
                code: createLink,
                rule: voucher.id,
                isEnabled: true
              });
              refetch();
            }}
            style={{ display: "flex", gap: "1rem" }}
          >
            <TextField
              // error={!!formerrors.maxUsage}
              fullWidth
              inputMode="text"
              // style={{
              //   marginTop: "8px",
              //   font: "inherit",
              //   color: "currentColor",
              //   width: "600px",
              //   border: "0",
              //   height: "1.1876em",
              //   margin: "0",
              //   display: "block",
              //   padding: "6px 0 7px",
              //   // zIndex: "2",
              //   minWidth: 0,
              //   background: "none",
              //   boxSizing: "content-box",
              //   // animationName: mui - auto - fill - cancel,
              //   letterSpacing: "inherit",
              //   animationDuration: "10ms"
              //   // -webkitTapHighlightColor: transparent,
              // }}
              // // helperText={getDiscountErrorMessage(
              // //   formerrors.maxUsage,
              // //   intl
              // // )}
              name={"maxUsage" as keyof VoucherDetailsPageFormData}
              label="Add Coupon"
              value={createLink}
              onChange={event => setCreateLink(event.target.value)}
            />
            <Button
              color="secondary"
              variant="outlined"
              data-test="add-coupon"
              type="submit"
            >
              <FormattedMessage defaultMessage="ADD" description="button" />
            </Button>
          </form>
        </CardContent>
      </Card>
      <CardSpacer />
      <Card>
        <CardContent>
          <Container>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%"
              }}
            >
              <p
                style={{
                  fontSize: "1.3125rem",
                  fontFamily: "Inter, roboto, sans-serif",
                  flex: "1",
                  fontWeight: 500,
                  lineHeight: "1"
                }}
              >
                Code
              </p>

              <p
                style={{
                  fontSize: "1.3125rem",
                  fontFamily: "Inter, roboto, sans-serif",
                  // flex: "1",
                  fontWeight: 500,
                  lineHeight: "1"
                }}
              >
                &emsp;IsEnabled
              </p>
            </div>

            {Coupan()}
          </Container>
        </CardContent>
      </Card>
    </CardContent>
  );
}

export default AddCoupon;
