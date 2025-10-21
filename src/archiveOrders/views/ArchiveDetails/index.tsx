import ArchiveDetailsPage from "../../components/ArchiveDetailsPage";
import { useArchiveDetailsQuery } from "@saleor/archiveOrders/queries";
import { archiveListUrl, ArchiveUrlQueryParams } from "../../urls";
import NotFoundPage from "@saleor/components/NotFoundPage";
import Skeleton from "@saleor/components/Skeleton";
import { customerUrl } from "@saleor/customers/urls";
import useNavigator from "@saleor/hooks/useNavigator";
import useUser from "@saleor/hooks/useUser";
import React from "react";

interface ArchiveDetailsProps {
  id: string;
  params: ArchiveUrlQueryParams;
}

export const ArchiveDetails: React.FC<ArchiveDetailsProps> = ({
  id,
  params
}) => {
  const navigate = useNavigator();
  const { user } = useUser();

  const { data, loading } = useArchiveDetailsQuery({
    displayLoader: true,
    variables: { id }
  });
  const handleBack = () => navigate(archiveListUrl());

  if (loading) {
    return <Skeleton />;
  }
  if (data && !loading && data.archiveOrder === null) {
    return <NotFoundPage onBack={handleBack} />;
  }

  return (
    <>
      <ArchiveDetailsPage
        archive={data?.archiveOrder}
        userPermissions={user?.userPermissions || []}
        disabled={loading}
        onBack={handleBack}
        onProfileView={() => navigate(customerUrl(data?.archiveOrder.user.id))}
        params={params}
      />
    </>
  );
};

export default ArchiveDetails;
