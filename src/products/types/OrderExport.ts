// import { ExportOrderInput } from "@saleor/types/globalTypes";

// export interface OrderExportVariables {
//     input: ExportOrderInput;
//   }
import { ExportOrdersInput, JobStatusEnum, ExportErrorCode } from "./../../types/globalTypes";
export interface OrdersExport_exportOrders_exportFile {
    __typename: "ExportFile";
    /**
     * The ID of the object.
     */
    id: string;
    /**
     * Job status.
     */
    status: JobStatusEnum;
    /**
     * The URL of field to download.
     */
    url: string | null;
  }
  export interface OrdersExport_exportOrders_errors {
    __typename: "ExportError";
    /**
     * The error code.
     */
    code: ExportErrorCode;
    /**
     * Name of a field that caused the error. A value of `null` indicates that the
     * error isn't associated with a particular field.
     */
    field: string | null;
  }
export interface OrdersExport_exportOrders {
    __typename: "ExportOrders";
    /**
     * The newly created export file job which is responsible for export data.
     */
    exportFile: OrdersExport_exportOrders_exportFile | null;
    errors: OrdersExport_exportOrders_errors[];
  }
  

export interface OrdersExport {
    /**
     * Export products to csv file.
     */
    exportOrders: OrdersExport_exportOrders | null;
  }

  export interface OrdersExportVariables {
    input: ExportOrdersInput;
  }
  