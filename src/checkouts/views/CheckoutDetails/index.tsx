import CheckoutDetailsPage from "@saleor/checkouts/components/CheckoutDetailsPage";
import { useCheckoutDetailsQuery } from "@saleor/checkouts/queries";
import {
  checkoutListUrl,
  CheckoutUrlQueryParams
} from "@saleor/checkouts/urls";
import NotFoundPage from "@saleor/components/NotFoundPage";
import Skeleton from "@saleor/components/Skeleton";
import { customerUrl } from "@saleor/customers/urls";
import useNavigator from "@saleor/hooks/useNavigator";
import useUser from "@saleor/hooks/useUser";
import React from "react";

interface CheckoutDetailsProps {
  token: string;
  params: CheckoutUrlQueryParams;
}

export const CheckoutDetails: React.FC<CheckoutDetailsProps> = ({
  token,
  params
}) => {
  const navigate = useNavigator();
  const { user } = useUser();

  const { data, loading } = useCheckoutDetailsQuery({ variables: { token } });
  const handleBack = () => navigate(checkoutListUrl());
  
  if (loading) {
    return <Skeleton />;
  }
  if (data && !loading && data.checkout === null) {
    return <NotFoundPage onBack={handleBack} />;
  }

  return (
    <>
      <CheckoutDetailsPage
        checkout={data?.checkout}
        userPermissions={user?.userPermissions || []}
        disabled={loading}
        onBack={handleBack}
        onProfileView={() => navigate(customerUrl(data?.checkout.user.id))}
        params={params}
      />
    </>
  );
};

export default CheckoutDetails;
