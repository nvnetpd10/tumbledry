import React, { FC, useState } from "react";
import { Typography, Stack } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import SummaryContainer from "../components/SummaryContainer";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import { DateRange } from "materialui-daterange-picker";

interface CouponsSummaryTypes {
    totalOrdersCreatedInAMonth: string;
    totalOrdersCreatedValue: string;
    couponAppliedOnNumberOfOrders: string;
    couponsDiscountedValues: string;
    couponApplied: string;
};

interface CouponListTypes {
    orderNumber: string;
    orderValue: string;
    couponApplied: string;
    couponAppliedPercentage: string;
    service: string;
    customerName: string;
};

const columns = [
    {
        formatter: (row: CouponsSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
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
        formatter: (row: CouponsSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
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
        formatter: (row: CouponsSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.couponAppliedOnNumberOfOrders}
                </Typography>
            </Stack>
        ),
        name: "Coupons Applied On Number Of Orders",
        width: "150px"
    },
    {
        formatter: (row: CouponsSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.couponsDiscountedValues}
                </Typography>
            </Stack>
        ),
        name: "Coupons Discounted Values",
        width: "150px"
    },
    {
        formatter: (row: CouponsSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.couponApplied}
                </Typography>
            </Stack>
        ),
        name: "Coupon Applied %",
        width: "150px"
    },
];

const CouponSummaryRows = [
    {
        totalOrdersCreatedInAMonth: "200",
        totalOrdersCreatedValue: "Rs 100000",
        couponAppliedOnNumberOfOrders: "50",
        couponsDiscountedValues: "Rs 10000",
        couponApplied: "10%",
    }
];

const columns2 = [
    {
        formatter: (row: CouponListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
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
        formatter: (row: CouponListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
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
        formatter: (row: CouponListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.couponApplied}
                </Typography>
            </Stack>
        ),
        name: "Coupon Applied",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: CouponListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.couponAppliedPercentage}
                </Typography>
            </Stack>
        ),
        name: "Coupon Applied %",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: CouponListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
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
        formatter: (row: CouponListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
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
];

const CouponListRows = [
    {
        orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
        orderValue: "Rs 10000",
        couponApplied: "Rs 500",
        couponAppliedPercentage: "5%",
        service: "DC",
        customerName: "Aman Mehra",
    },
    {
        orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
        orderValue: "Rs 20000",
        couponApplied: "Rs 1200",
        couponAppliedPercentage: "6%",
        service: "Laundry",
        customerName: "Aman Mehra",
    },
    {
        orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
        orderValue: "Rs 30000",
        couponApplied: "Rs 5000",
        couponAppliedPercentage: "16.6%",
        service: "Shoes",
        customerName: "Aman Mehra",
    }
];

const couponListActionsButtons = (
    <>
        <ButtonMui
            buttonType="primary"
            sx={{ fontSize: "15.5px", height: "40px", width: "112px" }}
            onClick={() => { }}
        >
            {" "}
            <Plus size={18} style={{ marginRight: "5px" }} /> Export
        </ButtonMui>
    </>
);

const Coupon: FC = () => {

    const [dateRange, setDateRange] = useState<DateRange>({});

    const handleDateChange = (range: DateRange) => {
        setDateRange(range);
    };

    const couponSummaryActionsButtons = (
        <>
            <DateRangeSelector dateRange={dateRange} handleDateChange={handleDateChange} />
        </>
    );

    return (
        <SummaryContainer
            summaryHeading="Coupon Summary"
            summaryRows={CouponSummaryRows}
            summaryColumns={columns}
            summaryActionButtons={couponSummaryActionsButtons}
            listHeading="Coupon List"
            listRows={CouponListRows}
            listColumns={columns2}
            listActionButtons={couponListActionsButtons}
        />
    );
};

export default Coupon;