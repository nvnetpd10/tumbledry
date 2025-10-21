import React, { FC, useState } from "react";
import { Typography, Stack } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import SummaryContainer from "../components/SummaryContainer";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import { DateRange } from "materialui-daterange-picker";

interface DiscountSummaryTypes {
  totalOrdersCreatedInAMonth: number;
  totalOrdersCreatedValue: number;
  discountsGivenOnNumberOfOrders: number;
  discountsGivenValue: number;
  discount: string;
  netValueOfTotalOrdersAfterDiscount: number;
}

interface DiscountListTypes {
  orderNumber: string;
  orderValue: number;
  discountGiven: number;
  discount: string;
  service: string;
  customerName: string;
  onPackage: string;
  netValueAfterDiscount: number;
}

const columns = [
  {
    formatter: (row: DiscountSummaryTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.totalOrdersCreatedInAMonth}
        </Typography>
      </Stack>
    ),
    name: "Total Orders Created In a Month",
    width: "150px"
  },
  {
    formatter: (row: DiscountSummaryTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.totalOrdersCreatedValue}
        </Typography>
      </Stack>
    ),
    name: "Total Orders Created Value",
    width: "150px"
  },
  {
    formatter: (row: DiscountSummaryTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.discountsGivenOnNumberOfOrders}
        </Typography>
      </Stack>
    ),
    name: "Discounts Given On No. Of Orders",
    width: "150px"
  },
  {
    formatter: (row: DiscountSummaryTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.discountsGivenValue}
        </Typography>
      </Stack>
    ),
    name: "Discounts Given Value",
    width: "150px"
  },
  {
    formatter: (row: DiscountSummaryTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.discount}
        </Typography>
      </Stack>
    ),
    name: "Discount %",
    width: "150px"
  },
  {
    formatter: (row: DiscountSummaryTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.netValueOfTotalOrdersAfterDiscount}
        </Typography>
      </Stack>
    ),
    name: "Net Value Of Total Orders After Discount",
    width: "150px"
  }
];

const discountSummaryRows = [
  {
    totalOrdersCreatedInAMonth: 200,
    totalOrdersCreatedValue: "Rs 10000",
    discountsGivenOnNumberOfOrders: 50,
    discountsGivenValue: "Rs 1000",
    discount: "1%",
    netValueOfTotalOrdersAfterDiscount: "Rs 500"
  }
];

const columns2 = [
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.orderNumber}
        </Typography>
      </Stack>
    ),
    name: "Order No.",
    width: "130px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.orderValue}
        </Typography>
      </Stack>
    ),
    name: "Order Value",
    width: "130px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.discountGiven}
        </Typography>
      </Stack>
    ),
    name: "Discount Given",
    width: "150px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.discount}
        </Typography>
      </Stack>
    ),
    name: "Discount %",
    width: "150px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.service}
        </Typography>
      </Stack>
    ),
    name: "Service",
    width: "100px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.customerName}
        </Typography>
      </Stack>
    ),
    name: "Customer Name",
    width: "150px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.onPackage}
        </Typography>
      </Stack>
    ),
    name: "On Package",
    width: "150px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  },
  {
    formatter: (row: DiscountListTypes): React.JSX.Element => (
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <Typography
          variant="body2"
          sx={{
            fontSize: "15.5px",
            padding: "0 0.5rem"
          }}
          marginLeft="5px"
        >
          {row?.netValueAfterDiscount}
        </Typography>
      </Stack>
    ),
    name: "Net Vaue After Discount",
    width: "150px",
    stylesHead: {
      backgroundColor: "rgb(246, 247, 249)",
      textAlign: "center",
      paddingLeft: 0
    }
  }
];

const discountListRows = [
  {
    orderNumber: (
      <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
        T13720
      </Typography>
    ),
    orderValue: "Rs 10000",
    discountGiven: "Rs 500",
    discount: "5%",
    service: "DC",
    customerName: "Aman Mehra",
    onPackage: "Applied Package Name",
    netValueAfterDiscount: "Rs 9500"
  },
  {
    orderNumber: (
      <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
        T13720
      </Typography>
    ),
    orderValue: "Rs 20000",
    discountGiven: "Rs 1200",
    discount: "6%",
    service: "Laundry",
    customerName: "Aman Mehra",
    onPackage: "Applied Package Name",
    netValueAfterDiscount: "Rs 18000"
  },
  {
    orderNumber: (
      <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>
        T13720
      </Typography>
    ),
    orderValue: "Rs 30000",
    discountGiven: "Rs 5000",
    discount: "16.6%",
    service: "Shoes",
    customerName: "Aman Mehra",
    onPackage: "Applied Package Name",
    netValueAfterDiscount: "Rs 22000"
  }
];

const discountListActionsButtons = (
  <>
    <ButtonMui
      buttonType="primary"
      sx={{ fontSize: "15.5px", height: "40px", width: "112px" }}
      onClick={() => {}}
    >
      {" "}
      <Plus size={18} style={{ marginRight: "5px" }} /> Export
    </ButtonMui>
  </>
);

const Discount: FC = () => {
  const [dateRange, setDateRange] = useState<DateRange>({});

  const handleDateChange = (range: DateRange) => {
    setDateRange(range);
  };

  const discountSummaryActionButtons = (
    <>
      <FilterSelectButton
        filterKey={"customer_type"}
        label={"Customer Type"}
        menuItems={[
          "All",
          "Existing Customer",
          "New Customer",
          "Packaged Customer"
        ]}
        setFilterObject={() => {}}
        handleApply={() => {}}
      />
      <DateRangeSelector
        dateRange={dateRange}
        handleDateChange={handleDateChange}
      />
    </>
  );

  return (
    <SummaryContainer
      summaryHeading="Discount Summary"
      summaryRows={discountSummaryRows}
      summaryColumns={columns}
      summaryActionButtons={discountSummaryActionButtons}
      listHeading="Discount List"
      listRows={discountListRows}
      listColumns={columns2}
      listActionButtons={discountListActionsButtons}
    />
  );
};

export default Discount;
