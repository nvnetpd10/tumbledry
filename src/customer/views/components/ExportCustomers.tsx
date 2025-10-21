import { Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { customers } from "@saleor/customer/views/queries.ts";
import useNotifier from "@saleor/hooks/useNotifier";
import { useExportCustomer } from "../mutations";
import React, { useState } from "react";
import { useLazyQuery } from "react-apollo";
import { useIntl } from "react-intl";
import { ExportScope, FileTypesEnum } from "@saleor/types/globalTypes";
import { globalFonts } from "@saleor/theme";
import { CUSTOMERS, CUSTOMERSVariables } from "../types/CUSTOMERS";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import { exportColumnsFields } from "@saleor/customer/misc";
import { CustomerActions } from "./CustomerActions";

const ExportCustomers = ({ selectedStore }) => {
  const notify = useNotifier();
  const intl = useIntl();
  const [customersListExport, setCustomersListExport] = React.useState<
    string[]
  >([]);
  const [exportId, setExportId] = useState("");
  const [openDialog, setOpenDialog] = React.useState({
    enable: false,
    dialogTitle: "OTP Verification",
    dialogDiscription: "Code has been sent to the Franchise Owner's Mobile Number",
    dialogPhoneOrMail: "xxxxxxx7463",
    submit: () => {},
    closeDialog: () => {},
    message: null,
    props: {}
  });

  const [exportCustomer, { loading: exportLoading }] = useExportCustomer({
    onCompleted: async (data: any) => {
      setExportId(data.exportCustomer.exportFile?.id);
      const errors = data?.exportCustomer?.exportErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Error exporting customers",
            description: errors[0].message,
            id: "export_customer_fail"
          })
        });
      } else {
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "Export request sent",
            id: "export_customer_success"
          })
        });
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error exporting customers",
          description: err.message || "An unknown error occurred",
          id: "export_customer_fail"
        })
      });
    }
  });

  const [
    getCustomerList,
    {
      data: customerList,
      loading: customerListLoading,
      error,
      fetchMore,
      refetch
    }
  ] = useLazyQuery<CUSTOMERS, CUSTOMERSVariables>(customers);

  React.useEffect(() => {
    if (customerListLoading || error) {
      if (error) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Customers Export Error",
            description: error.message,
            id: "customer_list_fetch_fail"
          })
        });
      }
      return;
    }

    const pageInfo = customerList?.customers?.pageInfo;
    if (pageInfo?.hasNextPage) {
      fetchMore({
        variables: { after: pageInfo.endCursor },
        updateQuery: (prevData, { fetchMoreResult }) => {
          if (!fetchMoreResult) {
            return prevData;
          }
          return {
            customers: {
              ...fetchMoreResult.customers,
              edges: [
                ...(prevData?.customers?.edges || []),
                ...(fetchMoreResult.customers?.edges || [])
              ]
            }
          };
        }
      });
    } else if (!pageInfo?.hasNextPage) {
      const customerIds =
        customerList?.customers?.edges?.map(({ node }) => node.id) || [];
      setCustomersListExport(customerIds);

      if (customerIds.length > 0) {
        exportCustomer({ variables: { Ids: customerIds } });
      }
    }
  }, [customerList, customerListLoading]);

  const handleExport = async () => {
    try {
      const exportVariables = {
        variables: {
          input: {
            scope: ExportScope.ALL,
            fileType: FileTypesEnum.CSV,
            exportInfo: {
              fields: exportColumnsFields
            }
          }
        }
      };
      const response = await exportCustomer(exportVariables);
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    setCustomersListExport([]);
  }, [selectedStore]);

  return (
    <ExportButton
      sx={{
        fontSize: "12px !important",
        display: "flex !important",
        gap: "0.5rem !important",
        fontFamily: `${globalFonts.poppins} !important`,
        fontWeight: 600,
        color: "#E77A50 !important",
        backgroundColor: "#E77A501F !important",
        borderRadius: "0.8rem !important",
        width: { xs: "100%", sm: "125px" }
      }}
      buttonLabel="Export to Excel"
      exportId={exportId}
      isOtpRequired={true}
      openDialog={openDialog}
      setOpenDialog={setOpenDialog}
      handleFunction={handleExport}
      isIcon={false}
    />
  );
};

export default ExportCustomers;
