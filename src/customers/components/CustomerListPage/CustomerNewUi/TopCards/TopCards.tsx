import React, { useEffect, useState } from "react";
import Summary from "./Summary";
import { parseJwt } from "@saleor/auth/utils";
import CustomersHeader from "../CustomersHeader/CustomersHeader";

import { Box } from "@mui/material";
import {
  Repeat,
  HandCoins,
  HandPointing,
  ShoppingCartSimple,
  MegaphoneSimple,
  StackOverflowLogo,
  ChartLineUp
} from "@phosphor-icons/react";

interface CardData {
  amount: number;
  diff: number;
  field: string;
  icon: any;
}

const data: CardData[] = [
  {
    amount: 0,
    diff: 0,
    field: "Total Customer Signup",
    icon: <HandPointing fontSize="30.75px" />
  },
  {
    amount: 0,
    diff: 0,
    field: "Nos Customer having CB",
    icon: <StackOverflowLogo fontSize="30.75px" />
  },
  {
    amount: 0,
    diff: 0,
    field: "Total CB Earned",
    icon: <HandCoins fontSize="30.75px" />
  },
  {
    amount: 0,
    diff: 0,
    field: "Total CB Burned",
    icon: <ChartLineUp fontSize="30.75px" />
  }
];

const TopCards: React.FC = () => {
  const [timeRange, setTimeRange] = useState<string>("this-week");
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = async () => {
    setLoading(true);
    const token = localStorage.getItem("auth");
    const clientId = parseJwt(token)?.client_id;

    try {
      const response = await fetch(
        `https://farzitracker.farziengineer.co/farzione/get-cards-data?client_id=${clientId}&type=${timeRange}`
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      if (result.status === "success") {
        const relevantData = [result.resp[6], result.resp[1], result.resp[7], result.resp[5]];

        if (Array.isArray(relevantData) && relevantData.length > 0) {
          relevantData.forEach((item, index) => {
            data[index].amount = item?.amount || 0;
            data[index].diff = item?.percentage_increase || 0;
          });
        } else {
          data.forEach((item, index) => {
            data[index].amount = 0;
            data[index].diff = 0;
          });
        }
      }
    } catch (error) {
      // console.error(error instanceof Error ? error.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [timeRange]);

  return (
    <>
      <CustomersHeader timeRange={timeRange} setTimeRange={setTimeRange} />
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "10px"
        }}
      >
        {data.map((e, index) => (
          <Summary
            key={index}
            loading={loading}
            amount={
              e?.field === "Total CB Earned" || e?.field === "Total CB Burned" ? (
                <>
                  <span style={{marginRight:"1px", fontSize:"24px"}}>₹</span>{e?.amount || 0}
                </>
              ) : (
                e?.amount || 0
              )
            }
            diff={e?.diff || 0.0}
            icon={e?.icon}
            title={e?.field}
            trend={e?.diff < 0 ? "down" : "up"}
            timePeriod={timeRange}
          />
        ))}
      </Box>
    </>
  );
};

export default TopCards;
