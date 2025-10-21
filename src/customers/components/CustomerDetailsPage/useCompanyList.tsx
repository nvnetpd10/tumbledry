import { useLazyQuery } from "@apollo/react-hooks";
import { SingleAutocompleteChoiceType } from "@saleor/components/SingleAutocompleteSelectField";
import { IS_B2B } from "@saleor/config";
import { maybe } from "@saleor/misc";
import { useEffect } from "react";

export function useCompanyList(): [
  SingleAutocompleteChoiceType[],
  CompaniesList
] {
  // const [getCustomers, { data: listOfCompanies }] = useLazyQuery(
  //   companyListQuery
  // );

  // useEffect(() => {
  //   if (IS_B2B) {
  //     getCustomers({ variables: { first: 100 } });
  //   }
  // }, []);

  // const companyList: SingleAutocompleteChoiceType[] = maybe(
  //   () =>
  //     listOfCompanies.companies.edges && listOfCompanies.companies.edges.length
  // )
  //   ? listOfCompanies.companies.edges.map(edge => ({
  //       label: `${edge.node.companyName}`,
  //       value: edge.node.id
  //     }))
  //   : [];

  // return [companyList, listOfCompanies];
  return [[], null];
}
