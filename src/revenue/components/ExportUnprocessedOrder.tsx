import ExportButton from "@saleor/components/ExportButton/ExportButton";
import useNotifier from "@saleor/hooks/useNotifier";
import useUser from "@saleor/hooks/useUser";
import { ExportScope, FileTypesEnum } from "@saleor/types/globalTypes";
import { OrderFieldEnum } from "@saleor/types/globalTypes";
import { OrderStatusFilter } from "@saleor/types/globalTypes";
import React from "react";
import { useIntl } from "react-intl";

import { useOrdersExport } from "../mutations";
import moment from "moment-timezone";

const ExportUnprocessedOrderButton = ({ selectedMonth }) => {
  const notify = useNotifier();
  const intl = useIntl();
  const [allLoading, setAllLoading] = React.useState(false);
  const [exportId, setExportId] = React.useState("");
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
              store: [store.id],
              havingUnprocessedLines: true,
              created: {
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
                OrderFieldEnum.TOTAL_GARMENT,
                OrderFieldEnum.RETURN_TOTAL_GARMENT,
                OrderFieldEnum.RETURNED_BY,
                OrderFieldEnum.TOTAL_NET_AMOUNT,
                OrderFieldEnum.REASON,
                OrderFieldEnum.SERVICE,
                OrderFieldEnum.RETURNED_BY_FIRST_NAME,
                OrderFieldEnum.RETURNED_BY_LAST_NAME
              ]
            }
          }
        }
      });
    } catch (error) {
      console.log(error);
      setAllLoading(false);
    }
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
    <ExportButton
      exportId={exportId}
      handleFunction={handleExport}
      setLoading={setAllLoading}
      loading={allLoading}
      isIcon={false}
      buttonLabel={"Export to Excel"}
      sx={{
        width: "160px",
        backgroundColor: "rgba(231, 122, 80, 0.12)",
        border: "1px solid rgba(231, 122, 80, 1)",
        color: "rgba(231, 122, 80, 1)",
        "&:hover": { color: "#ffffff" }
      }}
    />
  );
};

export default ExportUnprocessedOrderButton;
