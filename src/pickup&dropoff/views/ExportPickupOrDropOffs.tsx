import { Plus } from "@phosphor-icons/react";
import ButtonMui from "@saleor/components/ButtonMui";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { customers } from "@saleor/customer/views/queries.ts";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import { useExportCustomer } from "@saleor/StoreManagement/StoreTerritoryMap/mutations.ts";
import { ExportScope, FileTypesEnum } from "@saleor/types/globalTypes";
import React from "react";
import { useLazyQuery } from "react-apollo";
import { useIntl } from "react-intl";

import { pickupsListQuery } from "../queries";
import { useExportDropOffs, useExportPickup } from "./mutations";
import ExportButton from "@saleor/components/ExportButton/ExportButton";
import { parse as parseQs } from "qs";
import { DROP_OFF_EXPORT_FIELDS } from "../utils";
// import { CUSTOMERS, CUSTOMERSVariables } from "../types/CUSTOMERS";

const ExportPickupAndDropOffs = ({
  exportFilters,
  selectedRows,
  setSelected,
  location
}) => {
  const notify = useNotifier();
  const intl = useIntl();
  const [allLoading, setAllLoading] = React.useState(false);
  const [exportId, setExportId] = React.useState("");
  const qs = parseQs(location?.search?.substr(1));
  const exportType = qs["order-details"];

  const [exportPickup, { loading: exportLoading }] = useExportPickup({
    onCompleted: async (data: any) => {
      const errors = data?.exportPickup?.exportErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Error Exporting Pickups",
            description: errors[0].message,
            id: "export_pickup_fail"
          })
        });
        setAllLoading(false);
      } else {
        const id = data?.exportPickUp?.exportFile?.id;
        setExportId(id);
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "Export request sent",
            id: "export_pickup_success"
          })
        });
        setAllLoading(false);
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error exporting pickups",
          description: err.message || "An unknown error occurred",
          id: "export_pickup_fail"
        })
      });
    }
  });

   const [exportDropoff, { loading: exportDropoffLoading }] = useExportDropOffs({
    onCompleted: async (data: any) => {
      const errors = data?.exportDropoffs?.exportErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Error Exporting Drop offs",
            description: errors[0].message,
            id: "export_dropoff_fail"
          })
        });
        setAllLoading(false);
      } else {
        const id = data?.exportDropOffs?.exportFile?.id;
        setExportId(id);
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "Export request sent",
            id: "export_dropoff_success"
          })
        });
        setAllLoading(false);
      }
    },
    onError: (err: any) => {
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error exporting dropoffs",
          description: err.message || "An unknown error occurred",
          id: "export_dropofff_fail"
        })
      });
    }
  });
  // const [
  //   getPickupsList,
  //   {
  //     data: pickupsList,
  //     loading: pickupsListLoading,
  //     error,
  //     fetchMore,
  //     refetch
  //   }
  // ] = useLazyQuery(pickupsListQuery, {
  //   fetchPolicy: "network-only"
  // });

  // React.useEffect(() => {
  //   if (pickupsListLoading || error) {
  //     setAllLoading(true);
  //     if (error) {
  //       notify({
  //         status: "error",
  //         text: intl.formatMessage({
  //           defaultMessage: "Customers Export Error",
  //           description: error.message,
  //           id: "customer_list_fetch_fail"
  //         })
  //       });
  //       setAllLoading(false);
  //     }
  //     return;
  //   }

  //   const pageInfo = pickupsList?.pickUps?.pageInfo;
  //   if (pageInfo?.hasNextPage) {
  //     fetchMore({
  //       variables: { after: pageInfo.endCursor },
  //       updateQuery: (prevData, { fetchMoreResult }) => {
  //         if (!fetchMoreResult) {
  //           return prevData;
  //         }
  //         return {
  //           pickUps: {
  //             ...fetchMoreResult.pickUps,
  //             edges: [
  //               ...(prevData?.pickUps?.edges || []),
  //               ...(fetchMoreResult.pickUps?.edges || [])
  //             ]
  //           }
  //         };
  //       }
  //     });
  //   } else {
  //     // const pickupIds =
  //     //   pickupsList?.pickUps?.edges?.map(({ node }) => node.id) || [];
  //     //   console.log("pickupIds", pickupIds);
  //     // console.log("selectedRows", selectedRows)
  //     // if (selectedRows.length > 0) {
  //     //   exportPickup({
  //     //     variables: {
  //     //       input: {
  //     //         ids: selectedRows,
  //     //         fileType: FileTypesEnum.CSV,
  //     //         scope: ExportScope.IDS
  //     //       }
  //     //     }
  //     //   });
  //     // } else {
  //     //   setAllLoading(false);
  //     // }
  //   }
  // }, [pickupsList, pickupsListLoading]);

  // console.log("ExportFilters", exportFilters);

  const handleExport = async () => {
    if (exportType === "pickup") {
      try {
        if (selectedRows?.length > 0) {
          await exportPickup({
            variables: {
              input: {
                ids: selectedRows,
                fileType: FileTypesEnum.CSV,
                scope: ExportScope.IDS,
                filter: { ...exportFilters }
              }
            }
          });
        } else {
          await exportPickup({
            variables: {
              input: {
                ids: [],
                fileType: FileTypesEnum.CSV,
                scope: ExportScope.FILTER,
                filter: { ...exportFilters }
              }
            }
          });
          // setAllLoading(false);
        }
      } catch (error) {
        console.log(error);
      }
    } else if (exportType === "dropoff") {
      try {
        if (selectedRows?.length > 0) {
          await exportDropoff({
            variables: {
              input: {
                ids: selectedRows,
                fileType: FileTypesEnum.CSV,
                scope: ExportScope.IDS,
                filter: { ...exportFilters },
                exportInfo: {
                    fields: DROP_OFF_EXPORT_FIELDS
                  }
              }
            }
          });
        } else {
          await exportDropoff({
            variables: {
              input: {
                ids: [],
                fileType: FileTypesEnum.CSV,
                scope: ExportScope.FILTER,
                filter: { ...exportFilters },
                exportInfo: {
                    fields: DROP_OFF_EXPORT_FIELDS
                  }
              }
            }
          });
          // setAllLoading(false);
        }
      } catch (error) {
        console.error(error);
      }
    }
    setSelected([]);
  };

  return (
    // <ButtonMui
    //   buttonType={allLoading ? "secondary" : "primary"}
    //   disabled={allLoading}
    //   sx={{ fontSize: "15.5px", height: "40px", width: "112px" }}
    //   onClick={handleExport}
    // >
    //   {allLoading ? (
    //     <CustomLoader size={25} />
    //   ) : (
    //     <>
    //       <Plus size={18} style={{ marginRight: "5px" }} /> Export
    //     </>
    //   )}
    // </ButtonMui>
    <ExportButton exportId={exportId} handleFunction={handleExport} isIcon={true}/>
  );
};

export default ExportPickupAndDropOffs;
