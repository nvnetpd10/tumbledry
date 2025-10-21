import crossIcon from "@assets/images/cross-icon.svg";
import redBackground from "@assets/images/red-background.svg";
import runningCar from "@assets/images/running-car.svg";
import {
  CalendarX,
  CarProfile,
  CheckCircle,
  EnvelopeSimple,
  Handbag,
  Handshake,
  TShirt,
  Users,
  XCircle
} from "@phosphor-icons/react";
import React from "react";
interface CardData {
  amount: string | number;
  diff: string;
  field: string;
  timePeriod: string;
  tooltip: string;
}

interface ActionableData {
  title: string;
  value: string;
  icon: any;
  link: string;
}

export const TopCardsData = revenueData => {
  let revenueCards: CardData[] = [];
  let profitLoss: number | null = null;
  if (revenueData?.storeRevenue) {
    profitLoss =
      revenueData.storeRevenue?.mtdRevenue -
      revenueData.storeRevenue?.lmtdRevenue;

    // Helper function to extract "Mon,YY" from "01 Apr,25 - 30 Apr,25"
    // const extractMonthYear = (dateRange: string) => {
    //   if (!dateRange) {
    //     return "";
    //   }
    //   const match = dateRange.match(/\b([A-Za-z]+,\d{2})\b/);
    //   return match ? match[1] : dateRange;
    // };

    revenueCards = [
      {
        amount: revenueData.storeRevenue?.totalRevenue || "",
        diff: "",
        field: "Total Revenue",
        timePeriod: revenueData.storeRevenue?.totalRevenueDateRange,
        tooltip: "Lorem Epsum"
      },
      {
        amount: revenueData.storeRevenue?.bicRevenue || "",
        diff: "",
        field: "Best in class",
        timePeriod: revenueData.storeRevenue?.bicRevenueDateRange,
        tooltip: "Lorem Epsum"
      },
      {
        amount: revenueData.storeRevenue?.lmtdRevenue || "",
        diff: "",
        field: "LMTD",
        timePeriod: revenueData.storeRevenue?.lmtdRevenueDateRange,
        tooltip: "Lorem Epsum"
      },
      {
        amount: revenueData.storeRevenue?.mtdRevenue || "",
        diff:
          revenueData.storeRevenue?.mtdPercentage != null
            ? `${parseFloat(revenueData.storeRevenue?.mtdPercentage).toFixed(
                2
              )}`
            : "",
        field: "MTD",
        timePeriod: revenueData.storeRevenue?.mtdRevenueDateRange,
        tooltip: "Lorem Epsum"
      }
    ];
  }
  return { revenueCards };
};

export const ActionableDataSet = actionableInfoData => {
  let actionableData: ActionableData[] = [];

  if (actionableInfoData?.storeActionableInformation) {
    actionableData = [
      {
        title: "Pending Pickup",
        value:
          actionableInfoData.storeActionableInformation?.pendingPickup ?? "",
        icon: React.createElement(CheckCircle, { size: 18, color: "#00832f" }),
        link: "/runner?order-details=pickup&screen=pending-pickups"
      },
      {
        title: "Due Deliveries Till Date",
        value: actionableInfoData.storeActionableInformation?.dueDeliveriesTd,
        icon: React.createElement(EnvelopeSimple, {
          size: 18,
          color: "#f49000"
        }),
        link: "/orders?screen=due-deliveries-till-date"
      },
      // PARTIALLY_DELIVERED,IN_PROCESS,PARTIALLY_READY,AT_WORKSHOP
      {
        title: "Not Ready garments with due date today & tomorrow ",
        value: actionableInfoData.storeActionableInformation?.notReadyGarments,
        icon: React.createElement(
          "div",
          {
            style: {
              width: 18,
              height: 18,
              backgroundImage: `url(${redBackground})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%" // optional if background should be round
            }
          },
          React.createElement("img", {
            src: crossIcon,
            alt: "cross",
            style: { width: 18, height: 18 }
          })
        ),
        link: "/orders?screen=not-ready-garments"
      },
      {
        title: "Customer Complaints",
        value:
          actionableInfoData.storeActionableInformation?.customerComplaints,
        icon: React.createElement(Handshake, { size: 32, color: "#0088f3" }),
        link: ""
      },
      {
        title: "Express Delivery",
        value: actionableInfoData.storeActionableInformation?.expressDeliveries,
        icon: React.createElement("img", { src: runningCar, alt: "" }),
        link: "/runner?order-details=dropoff&screen=express"
        // icon: <CarProfile size={32} color="#f49000" />
      }
    ];
  }
  return { actionableData };
};
