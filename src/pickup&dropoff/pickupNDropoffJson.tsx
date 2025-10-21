import {
  BillGeneratedClickedSvg,
  BillGeneratedSvg
} from "@saleor/_assets/svgIcons/BillGeneratedSvg";
import {
  CancelledClickedSvg,
  CancelledSvg
} from "@saleor/_assets/svgIcons/CancelledSvg";
import {
  ClockIconClickedSvg,
  ClockIconSvg
} from "@saleor/_assets/svgIcons/Clock";
import {
  DeliveredClickedSvg,
  DeliveredSvg
} from "@saleor/_assets/svgIcons/DeliveredSvg";
import {
  OrdersIconClickedSvg,
  OrdersIconSvg
} from "@saleor/_assets/svgIcons/OrdersIconSvg";
import {
  PendingDeliveriesClickedSvg,
  PendingDeliveriesSvg
} from "@saleor/_assets/svgIcons/PendingDeliveriesSvg";
import {
  WarningClickedSvg,
  WarningSvg
} from "@saleor/_assets/svgIcons/Warning";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader.tsx";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { useLocation } from "react-router";

import useNotifier from "../hooks/useNotifier";
import useUser from "../hooks/useUser";
import { isUserAdmin } from "../misc";
import { useAllCounts, useDropOffCounts, usePickUpCounts } from "./queries";

const dropOffStatuses = [
  { status: "Pending", overdue: "Overdue by 2 days" },
  { status: "Ready", overdue: "" },
  { status: "Completed", overdue: "" },
  { status: "Failed", overdue: "Failed delivery attempt" },
  { status: "In Progress", overdue: "" }
];

const getRandomDropOffStatus = () =>
  dropOffStatuses[Math.floor(Math.random() * dropOffStatuses.length)];

export const pickupFlowCards = (
  pickUpMetrics,
  pickUpMetricsError,
  pickUpMetricsLoading,
  pickupFilter
) => {
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user);
  const intl = useIntl();
  const notify = useNotifier();

  React.useEffect(() => {
    if (pickUpMetricsLoading) {
      return;
    }
    if (pickUpMetricsError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Metrics Fetch Error",
          description: pickUpMetricsError,
          id: "metrics_fetch_fail"
        })
      });
      return;
    }
  }, [pickUpMetricsLoading]);
  return [
    {
      svg:
        pickupFilter === "total-received" ? (
          <OrdersIconClickedSvg />
        ) : (
          <OrdersIconSvg />
        ),
      title: "Total Pickups",
      slug: "total-received",
      value: pickUpMetricsLoading ? (
        <CustomLoader size={21} />
      ) : (
        pickUpMetrics?.pickUpCounts?.totalCount ?? "NA"
      )
    },
    {
      svg:
        pickupFilter === "unassigned" ? <WarningClickedSvg /> : <WarningSvg />,
      title: "Unassigned Pickups",
      slug: "unassigned",
      value: pickUpMetricsLoading ? (
        <CustomLoader size={21} />
      ) : (
        pickUpMetrics?.pickUpCounts?.unassignedCount ?? "NA"
      )
    },
    {
      svg:
        pickupFilter === "assigned" ? (
          <ClockIconClickedSvg />
        ) : (
          <ClockIconSvg />
        ),
      title: "Assigned Pickups",
      slug: "assigned",
      value: pickUpMetricsLoading ? (
        <CustomLoader size={21} />
      ) : (
        pickUpMetrics?.pickUpCounts?.assignedCount ?? "NA"
      )
    },
    {
      svg:
        pickupFilter === "bill-generated" ? (
          <BillGeneratedClickedSvg />
        ) : (
          <BillGeneratedSvg />
        ),
      title: "Bills Generated",
      slug: "bill-generated",
      value: pickUpMetricsLoading ? (
        <CustomLoader size={21} />
      ) : (
        pickUpMetrics?.pickUpCounts?.billGeneratedCount ?? "NA"
      )
    },
    {
      svg:
        pickupFilter === "cancelled" ? (
          <CancelledClickedSvg />
        ) : (
          <CancelledSvg />
        ),
      title: "Cancelled Pickups",
      slug: "cancelled",
      value: pickUpMetricsLoading ? (
        <CustomLoader size={21} />
      ) : (
        pickUpMetrics?.pickUpCounts?.cancelledCount ?? "NA"
      )
    }
  ];
};

export const allPickupDropOffFlowCards = (
  allMetrics,
  allMetricsRefetch,
  allMetricsError,
  allMetricsLoading
) => [
  {
    svg: <OrdersIconSvg />,
    title: "Total Received",
    slug: "total-received",
    value: allMetricsLoading ? (
      <CustomLoader size={21} />
    ) : (
      allMetrics?.allCounts?.totalCount ?? "NA"
    )
  },
  {
    svg: <WarningSvg />,
    title: "Unassigned",
    slug: "unassigned",
    value: allMetricsLoading ? (
      <CustomLoader size={21} />
    ) : (
      allMetrics?.allCounts?.unassignedCount ?? "NA"
    )
  },
  {
    svg: <ClockIconSvg />,
    title: "Assigned",
    slug: "assigned",
    value: allMetricsLoading ? (
      <CustomLoader size={21} />
    ) : (
      allMetrics?.allCounts?.assignedCount ?? "NA"
    )
  },
  {
    svg: <CancelledSvg />,
    title: "Cancelled",
    slug: "cancelled",
    value: allMetricsLoading ? (
      <CustomLoader size={21} />
    ) : (
      allMetrics?.allCounts?.cancelledCount ?? "NA"
    )
  }
];

export const dropOffFlowCards = (
  dropOffMetrics,
  dropOffMetricsError,
  dropOffLoading,
  dropOffFilter
) => {
  const { user, store } = useUser();
  const isAdmin = isUserAdmin(user);
  const intl = useIntl();

  const notify = useNotifier();

  React.useEffect(() => {
    if (dropOffLoading) {
      return;
    }
    if (dropOffMetricsError) {
      notify({
        status: "error",
        text: intl.formatMessage({
          defaultMessage: "Metrics Fetch Error",
          description: dropOffMetricsError,
          id: "metrics_fetch_fail"
        })
      });
      return;
    }
  }, [dropOffLoading]);
  return [
    {
      slug: "total-received",
      svg:
        dropOffFilter === "total-received" ? (
          <OrdersIconClickedSvg />
        ) : (
          <OrdersIconSvg />
        ),
      title: "Total Created",
      value: dropOffLoading ? (
        <CustomLoader size={21} />
      ) : (
        dropOffMetrics?.dropOffCounts?.totalRecieved ?? "NA"
      )
    },
    {
      slug: "assigned",
      svg:
        dropOffFilter === "assigned" ? (
          <ClockIconClickedSvg />
        ) : (
          <ClockIconSvg />
        ),
      title: "Assigned Runner",
      value: dropOffLoading ? (
        <CustomLoader size={21} />
      ) : (
        dropOffMetrics?.dropOffCounts?.assignedCount ?? "NA"
      )
    },
    {
      slug: "delivered",
      svg:
        dropOffFilter === "delivered" ? (
          <DeliveredClickedSvg />
        ) : (
          <DeliveredSvg />
        ),
      title: "Delivered",
      value: dropOffLoading ? (
        <CustomLoader size={21} />
      ) : (
        dropOffMetrics?.dropOffCounts?.deliveredCount ?? "NA"
      )
    },
    {
      slug: "unassigned",
      svg:
        dropOffFilter === "unassigned" ? <WarningClickedSvg /> : <WarningSvg />,
      title: "Unassigned Runner",
      value: dropOffLoading ? (
        <CustomLoader size={21} />
      ) : (
        dropOffMetrics?.dropOffCounts?.unassignedCount ?? "NA"
      )
    },
    {
      slug: "pending-delivery",
      svg:
        dropOffFilter === "pending-delivery" ? (
          <PendingDeliveriesClickedSvg />
        ) : (
          <PendingDeliveriesSvg />
        ),
      title: "Pending Deliveries",
      value: dropOffLoading ? (
        <CustomLoader size={21} />
      ) : (
        dropOffMetrics?.dropOffCounts?.pendingDeliveryCount ?? "NA"
      )
    }
  ];
};

export const runnerProductivity = [
  { name: "Akash", assigned: 15, bill_generated: 15, ongoing: 15 },
  { name: "Bipin", assigned: 15, bill_generated: 15, ongoing: 15 },
  { name: "Chandra", assigned: 15, bill_generated: 15, ongoing: 15 },
  { name: "Divit", assigned: 15, bill_generated: 15, ongoing: 15 }
];

export const dropOffHistory = Array.from({ length: 4 }, (_, index) => ({
  eventDate: "20/05/24",
  eventTime: "6:03:46 PM",
  message: {
    dropOffTime: "9:00 AM - 10:00 AM",
    dropOffDate: "05 Jun 2024"
  }
}));

export const unassignedList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  address: "Pune Undri",
  pickup: "T13720",
  customerName: "Amit Singh",
  mobile: "9988776655",
  pickupDate: "20/05/2024",
  pickupTime: "12:00 PM - 1:00 PM",
  urgent: "Create Express Service",
  status: "Unassigned",
  source: "Store",
  created: {
    time: "11:41:21 AM",
    date: "04/06/24"
  },
  customerType: "Existing",
  actions: ""
}));

export const unassignedDropList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  dropOffNo: "T13720",
  pickupNo: "T13720",
  orderNo: "T12537",
  orderStatus: "Ready",
  customerName: "Amit Singh",
  address: "A128 Shiv Durga Vihar,Greater Noida",
  mobile: "9864567987",
  pincode: "301002",
  dropOffDate: "20/05/24",
  dropOffTime: "12:00 PM - 1:00 PM",
  specialInstruction: "Loreum Ipsum",
  actions: ""
}));

export const pendingDeliveryDropList = Array.from(
  { length: 100 },
  (_, index) => ({
    id: index + 1,
    dropOffNo: "T13720",
    pickupNo: "T13720",
    orderNo: "T12537",
    dropOffStatus: {
      status: "Pending",
      overdue: "Over due by 2 days"
    },
    customerName: "Amit Singh",
    address: "A128 Shiv Durga Vihar,Greater Noida",
    mobile: "9864567987",
    runnerName: "John",
    pincode: "301002",
    dropOffDate: "20/05/24",
    dropOffTime: "12:00 PM - 1:00 PM",
    specialInstruction: "Loreum Ipsum",
    actions: ""
  })
);

export const allDropList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  dropOffNo: "T13720",
  pickupNo: "T13720",
  orderNo: "T12537",
  dropOffStatus: getRandomDropOffStatus(),
  customerName: "Amit Singh",
  address: "A128 Shiv Durga Vihar,Greater Noida",
  mobile: "9864567987",
  runnerName: "John",
  pincode: "301002",
  dropOffDate: "20/05/24",
  dropOffTime: "12:00 PM - 1:00 PM",
  specialInstruction: "Loreum Ipsum",
  actions: ""
}));

export const assignedDropList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  dropOffNo: "T13720",
  pickupNo: "T13720",
  orderNo: "T12537",
  orderStatus: "Ready",
  customerName: "Amit Singh",
  address: "A128 Shiv Durga Vihar,Greater Noida",
  mobile: "9864567987",
  runnerName: "John",
  pincode: "301002",
  dropOffDate: "20/05/24",
  dropOffTime: "12:00 PM - 1:00 PM",
  specialInstruction: "Loreum Ipsum",
  actions: ""
}));

export const deliveredDropList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  dropOffNo: "T13720",
  pickupNo: "T13720",
  orderNo: "T12537",
  orderStatus: "Ready",
  customerName: "Amit Singh",
  address: "A128 Shiv Durga Vihar,Greater Noida",
  mobile: "9864567987",
  status: "Completed",
  pincode: "301002",
  dropOffDate: "20/05/24",
  dropOffTime: "12:00 PM - 1:00 PM",
  specialInstruction: "Loreum Ipsum",
  runnerName: "John",
  actions: ""
}));

export const billGeneratedList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  address: "Pune Undri",
  pickup: "T13720",
  customerName: "Amit Singh",
  mobile: "9988776655",
  pickupDate: "20/05/2024",
  pickupTime: "12:00 PM - 1:00 PM",
  urgent: "Create Express Service",
  status: "Unassigned",
  source: "Store",
  runner: "John",
  created: {
    time: "11:41:21 AM",
    date: "04/06/24"
  },
  customerType: "Existing",
  actions: ""
}));

export const allPickupDropOff = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  dropOff: "T13720",
  pickup: "T13720",
  created: {
    time: "11:41:21 AM",
    date: "04/06/24"
  },
  orderNo: "T13270",
  orderStatus: "Ready",
  customerName: "Amit Singh",
  address: "Pune Undri",
  mobile: "9988776655",
  pickupDate: "20/05/2024",
  pickupTime: "12:00 PM - 1:00 PM",
  dropOffDate: "20/05/24",
  dropOffTime: "12:00 PM - 1:00 PM",
  urgent: "Create Express Service",
  specialInstruction: "Loreum Ipsum",
  status: "Unassigned",
  source: "Store",
  reasonforCancellation: "TAT issue",
  customerType: "Existing",
  runner: "John",
  actions: ""
}));

export const cancelledPickupList = Array.from({ length: 100 }, (_, index) => ({
  id: index + 1,
  pickup: "T13720",
  customerName: "Amit Singh",
  address: "Pune Undri",
  mobile: "9988776655",
  pickupDate: "20/05/2024",
  pickupTime: "12:00 PM - 1:00 PM",
  urgent: "Create Express Service",
  status: "Unassigned",
  specialInstruction: "Loreum Ipsum",
  source: "Store",
  created: {
    time: "11:41:21 AM",
    date: "04/06/24"
  },
  reasonforCancellation: "TAT issue"
}));

export const dummyCustomers = [
  { name: "Aarav", age: 25 },
  { name: "Bhavya", age: 30 },
  { name: "Chirag", age: 22 },
  { name: "Divya", age: 28 },
  { name: "Eshan", age: 26 },
  { name: "Farhan", age: 24 },
  { name: "Gaurav", age: 29 },
  { name: "Hina", age: 27 },
  { name: "Ishaan", age: 23 },
  { name: "Jaya", age: 31 },
  { name: "Kunal", age: 32 },
  { name: "Lavanya", age: 21 },
  { name: "Manav", age: 33 },
  { name: "Neha", age: 20 },
  { name: "Omkar", age: 35 },
  { name: "Pranav", age: 19 },
  { name: "Quinn", age: 28 },
  { name: "Riya", age: 24 },
  { name: "Sanjay", age: 30 },
  { name: "Tanvi", age: 22 },
  { name: "Umesh", age: 26 },
  { name: "Varun", age: 29 },
  { name: "Wafa", age: 25 },
  { name: "Xavier", age: 27 },
  { name: "Yash", age: 23 },
  { name: "Zara", age: 20 }
];
