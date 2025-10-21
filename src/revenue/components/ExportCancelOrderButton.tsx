import ExportButton from "@saleor/components/ExportButton/ExportButton";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import {
  ExportScope,
  FileTypesEnum,
  OrderFieldEnum,
  OrderStatusFilter
} from "@saleor/types/globalTypes";
import moment, { Moment } from "moment-timezone";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import { useOrdersExport } from "../mutations";

interface ExportCancelOrderButtonProps {
  selectedMonth?: Moment | null;
}

const ExportCancelOrderButton: React.FC<ExportCancelOrderButtonProps> = ({
  selectedMonth = null
}) => {
  const notify = useNotifier();
  const intl = useIntl();
  const [allLoading, setAllLoading] = useState<boolean>(false);
  const [exportId, setExportId] = useState<string>("");
  const { store } = useUser();

  const [exportOrders, { loading: exportOrdersLoading }] = useOrdersExport({
    onCompleted: async (data: any) => {
      const errors = data?.exportOrders?.exportErrors;
      if (errors?.length) {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: "Error Exporting Orders",
            description: errors[0].message,
            id: "export_orders_fail"
          })
        });
        setAllLoading(false);
      } else {
        const id = data?.exportOrders?.exportFile?.id;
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
          defaultMessage: "Error exporting orders",
          description: err.message || "An unknown error occurred",
          id: "export_orders_fail"
        })
      });
    }
  });

  const handleExport = async () => {
    setAllLoading(true);
    try {
      await exportOrders({
        variables: {
          input: {
            fileType: FileTypesEnum.CSV,
            scope: ExportScope.FILTER,
            filter: {
              status: [OrderStatusFilter.CANCELED],
              store: [store.id],
              canceledDate: {
                gte: `${(selectedMonth ?? moment())
                  .clone()
                  .startOf("month")
                  .format("YYYY-MM-DD")}`,
                lte: `${(selectedMonth ?? moment())
                  .clone()
                  .endOf("month")
                  .format("YYYY-MM-DD")}`
              }
            },
            exportInfo: {
              fields: [
                OrderFieldEnum.CREATED,
                OrderFieldEnum.CANCELED_DATE,
                OrderFieldEnum.TOTAL_NET_AMOUNT,
                OrderFieldEnum.REASON,
                OrderFieldEnum.SERVICE,
                OrderFieldEnum.TOTAL_GARMENT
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

export default ExportCancelOrderButton;
