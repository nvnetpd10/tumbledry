import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
// import { useCompanyListQuery } from "@saleor/company/queries";
import CardTitle from "@saleor/components/CardTitle";
import FormSpacer from "@saleor/components/FormSpacer";
import SingleAutocompleteSelectField, {
  SingleAutocompleteChoiceType
} from "@saleor/components/SingleAutocompleteSelectField";
import { maybe } from "@saleor/misc";
import { MetadataInput } from "@saleor/types/globalTypes";
import React from "react";

const META_KEYS = {
  BUYER: "buyer_company_id",
  BUYER_NAME: "buyer_company_name",
  SUPPLIER: "supplier_company_id",
  SUPPLIER_Name: "supplier_company_name"
};

export interface B2BOrderDetailsProps {
  metadata: MetadataInput[];
  setMetadata: React.Dispatch<React.SetStateAction<MetadataInput>>;
}

const B2BOrderDetails: React.FC<B2BOrderDetailsProps> = ({
  metadata,
  setMetadata
}) => {
  const supplierId = metadata?.find(meta => meta.key === META_KEYS.SUPPLIER)
    ?.value;
  const buyerId = metadata?.find(meta => meta.key === META_KEYS.BUYER)?.value;

  // const { data: listOfCompanies } = useCompanyListQuery({
  //   displayLoader: true,
  //   variables: { last: 100 }
  // });

  // const companyList: SingleAutocompleteChoiceType[] = maybe(
  //   () =>
  //     listOfCompanies.companies.edges && listOfCompanies.companies.edges.length
  // )
  //   ? listOfCompanies.companies.edges.map(edge => ({
  //       label: `${edge.node.companyName}`,
  //       value: edge.node.id
  //     }))
  //   : [];
  const companyList = [];
  return (
    <Card>
      <CardTitle title="Order Details" />
      <CardContent>
        <SingleAutocompleteSelectField
          displayValue={
            companyList.find(company => company.value === supplierId)?.label
          }
          label="Choose Supplier"
          choices={companyList}
          name={META_KEYS.SUPPLIER}
          value={supplierId}
          allowCustomValues={false}
          onChange={event => {
            setMetadata({
              key: event.target.name,
              value: event.target.value
            });
            setMetadata({
              key: META_KEYS.SUPPLIER_Name,
              value: companyList.find(
                company => company.value === event.target.value
              )?.label
            });
          }}
        />
        <FormSpacer />

        <SingleAutocompleteSelectField
          displayValue={
            companyList.find(company => company.value === buyerId)?.label
          }
          label="Choose Buyer"
          choices={companyList}
          name={META_KEYS.BUYER}
          value={buyerId}
          allowCustomValues={false}
          onChange={event => {
            setMetadata({
              key: event.target.name,
              value: event.target.value
            });
            setMetadata({
              key: META_KEYS.BUYER_NAME,
              value: companyList.find(
                company => company.value === event.target.value
              )?.label
            });
          }}
        />
      </CardContent>
    </Card>
  );
};

B2BOrderDetails.displayName = "B2BOrderDetails";
export default B2BOrderDetails;
