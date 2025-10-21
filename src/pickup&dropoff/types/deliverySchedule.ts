/* tslint:disable */
/* eslint-disable */
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: deliverySchedule
// ====================================================

export interface deliverySchedule_deliverySchedulesByPolygon_slots {
  __typename: "DeliverySchedulerStoreType";
  startTime: any | null;
  endTime: any | null;
}

export interface deliverySchedule_deliverySchedulesByPolygon {
  __typename: "MultipleDeliverySchedulerSlotsStoreType";
  /**
   * Delivery date
   */
  deliveryDate: any | null;
  /**
   * Delivery day
   */
  deliveryDay: string | null;
  /**
   * territory slots
   */
  slots: (deliverySchedule_deliverySchedulesByPolygon_slots | null)[] | null;
}

export interface deliverySchedule {
  /**
   * List of the Delivery Schedules.
   */
  deliverySchedulesByPolygon: (deliverySchedule_deliverySchedulesByPolygon | null)[] | null;
}

export interface deliveryScheduleVariables {
  storeId?: string | null;
}
