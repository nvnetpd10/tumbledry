import ExportButton from "@saleor/components/ExportButton/ExportButton";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import {
  ExportScope,
  FileTypesEnum,
  MigrationCustomerFieldEnum,
  PolygonActionEnum
} from "@saleor/types/globalTypes";
import moment, { Moment } from "moment-timezone";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import { useExportMigratedCustomer } from "../mutations";

interface LatLng {
  lat: number;
  lng: number;
}

interface ExportCustomerConflictButtonProps {
  action: string | null;
  territoryId?: string | null;
  polygonId?: string | null;
  coordinates?: LatLng[];
  customerIds?: string[];
}

const ExportCustomerConflictButton: React.FC<ExportCustomerConflictButtonProps> = ({
  action = null,
  territoryId = null,
  polygonId = null,
  coordinates = [],
  customerIds = []
}) => {
  const notify = useNotifier();
  const intl = useIntl();
  const [allLoading, setAllLoading] = useState<boolean>(false);
  const [exportId, setExportId] = useState<string>("");
  const [
    exportMigratedCustomer,
    { loading: exportMigratedCustomerLoading }
  ] = useExportMigratedCustomer({
    onCompleted: async (data: any) => {
      const errors = data?.exportOrders?.exportErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Error Exporting Customers",
            description: errors[0].message,
            id: "export_customers_fail"
          })
        });
        setAllLoading(false);
      } else {
        const id = data?.exportMigratedCustomer?.exportFile?.id;
        setExportId(id);
        notify({
          text: intl.formatMessage({
            defaultMessage: "Export request sent successfully. Please wait ...",
            description: "Export request sent",
            id: "export_orders_success"
          })
        });
      }
    },
    onError: (err: any) => {
      setAllLoading(false);
      console.error(err);
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Error Exporting Customers",
          description: err.message || "An unknown error occurred",
          id: "export_customers_fail"
        })
      });
    }
  });

  const handleExport = async () => {
    setAllLoading(true);
    try {
      await exportMigratedCustomer({
        variables: {
          input: {
            fileType: FileTypesEnum.CSV,
            scope: ExportScope.IDS,
            ids: customerIds,
            territoryData: {
              action: PolygonActionEnum[action],
              ...(territoryId ? { territoryId } : {}),
              ...(polygonId ? { polygonId } : {}),
              ...(coordinates.length ? { coordinates } : {})
            },
            exportInfo: {
              fields: [
                MigrationCustomerFieldEnum.FIRST_NAME,
                MigrationCustomerFieldEnum.LAST_NAME,
                MigrationCustomerFieldEnum.PHONE,
                MigrationCustomerFieldEnum.EMAIL,
                MigrationCustomerFieldEnum.FULL_ADDRESS,
                MigrationCustomerFieldEnum.OLD_STORE,
                MigrationCustomerFieldEnum.OLD_STORE_ADDRESS,
                MigrationCustomerFieldEnum.NEW_STORE,
                MigrationCustomerFieldEnum.NEW_STORE_ADDRESS
              ]
            }
          }
        }
      });
    } catch (error) {
      console.error(error);
      setAllLoading(false);
    }
  };

  return (
    <ExportButton
      exportId={exportId}
      handleFunction={handleExport}
      setLoading={setAllLoading}
      loading={allLoading}
      isIcon={true}
    />
  );
};

export default ExportCustomerConflictButton;
