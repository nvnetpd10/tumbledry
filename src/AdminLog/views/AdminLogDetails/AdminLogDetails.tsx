import NotFoundPage from "@saleor/components/NotFoundPage";
import { WindowTitle } from "@saleor/components/WindowTitle";
import useNavigator from "@saleor/hooks/useNavigator";
import React from "react";
import { maybe } from "../../../misc";
import { CategoryUrlQueryParams } from "../../../categories/urls";
import { adminLogUrl } from "../../url";
import { useAdminLoginDetailsQuery } from "../../queries";
import AdminLogDetailsPage from "../../components/AdminLogDetailsPage";

export interface AdminLogDetailsProps {
  params: CategoryUrlQueryParams;
  id: string;
}

export const AdminLogDetails: React.FC<AdminLogDetailsProps> = ({
  id,
  params
}) => {
  const navigate = useNavigator();

  const { data, loading, refetch } = useAdminLoginDetailsQuery({
    displayLoader: true,
    variables: {
      id
    }
  });

  const adminLog = data?.apiCall;


  if (adminLog === null) {
    return <NotFoundPage onBack={() => navigate(adminLogUrl())} />;
  }

  return (
    <>
      <WindowTitle title={maybe(() => adminLog?.apiName)} />
      <AdminLogDetailsPage
        id={id}
        adminLog={adminLog}
        disabled={loading}
        onBack={() => navigate(adminLogUrl())}
      />
    </>
  );
};
export default AdminLogDetails;
