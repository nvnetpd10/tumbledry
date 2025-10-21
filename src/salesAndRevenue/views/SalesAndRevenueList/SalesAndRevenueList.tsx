import SalesAndRevenueListPage from "../../components/SalesAndRevenueListPage";
import useNavigator from "@saleor/hooks/useNavigator";
import useShop from "@saleor/hooks/useShop";
import { maybe } from "@saleor/misc";
import React from "react";
import { SalesAndRevenueListUrlQueryParams } from "../../urls";
import { configurationMenuUrl } from "../../../configuration";

interface ArchiveListProps {
  params: SalesAndRevenueListUrlQueryParams;
}

export const SalesAndRevenueList: React.FC<ArchiveListProps> = ({ params }) => {
  const navigate = useNavigator();
  const shop = useShop();

  const currencySymbol = maybe(() => shop.defaultCurrency, "INR");

  return (
    <>
      <SalesAndRevenueListPage
        onBack={() => navigate(configurationMenuUrl)}
        currencySymbol={currencySymbol}
      />
    </>
  );
};
export default SalesAndRevenueList;
