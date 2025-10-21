import React, { FC, useState } from "react";
import { Typography, Stack } from "@mui/material";
import { Plus } from "@phosphor-icons/react";
import SummaryContainer from "../components/SummaryContainer";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { DateRange } from "materialui-daterange-picker";

interface ReferralSummaryTypes {
    totalOrdersCreatedInAMonth: string;
    totalOrdersCreatedValue: string;
    referralUsedOnNumberOfOrders: string;
    referralDiscountedValues: string;
    referralPercentage: string;
};

interface RevenueListTypes {
    orderNumber: string;
    orderValue: string;
    referralDiscount: string;
    referralUsedPercentage: string;
    service: string;
    referredBy: string;
    referee: string;
    referredDiscountedValue: string;
    refereeDiscountedValue: string;
};

const columns = [
    {
        formatter: (row: ReferralSummaryTypes): React.JSX.Element => (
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
        formatter: (row: ReferralSummaryTypes): React.JSX.Element => (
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
        formatter: (row: ReferralSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referralUsedOnNumberOfOrders}
                </Typography>
            </Stack>
        ),
        name: "Referral Used On Number Of Orders",
        width: "150px"
    },
    {
        formatter: (row: ReferralSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referralDiscountedValues}
                </Typography>
            </Stack>
        ),
        name: "Referral Discounted Values",
        width: "150px"
    },
    {
        formatter: (row: ReferralSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referralPercentage}
                </Typography>
            </Stack>
        ),
        name: "Referral %",
        width: "150px"
    },
];

const referralSummaryRows = [
    {
        totalOrdersCreatedInAMonth: "200",
        totalOrdersCreatedValue: "Rs 100000",
        referralUsedOnNumberOfOrders: "50",
        referralDiscountedValues: "Rs 10000",
        referralPercentage: "1%",
    }
];

const columns2 = [
    {
        formatter: (row: RevenueListTypes): React.JSX.Element => (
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
        formatter: (row: RevenueListTypes): React.JSX.Element => (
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
        formatter: (row: RevenueListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referralDiscount}
                </Typography>
            </Stack>
        ),
        name: "Referral Discount",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: RevenueListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referralUsedPercentage}
                </Typography>
            </Stack>
        ),
        name: "Referral Used %",
        width: "100px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: RevenueListTypes): React.JSX.Element => (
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
        formatter: (row: RevenueListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referredBy}
                </Typography>
            </Stack>
        ),
        name: "Referred By",
        width: "100px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: RevenueListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referee}
                </Typography>
            </Stack>
        ),
        name: "Referee",
        width: "100px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: RevenueListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.referredDiscountedValue}
                </Typography>
            </Stack>
        ),
        name: "Referred Discounted Value",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: RevenueListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.refereeDiscountedValue}
                </Typography>
            </Stack>
        ),
        name: "Referee Discounted Value",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
];

const referralListRows = [
    {
        orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
        orderValue: "Rs 10000",
        referralDiscount: "Rs 500",
        referralUsedPercentage: "5%",
        service: "DC",
        referredBy: "Kush",
        referee: "Luv",
        referredDiscountedValue: "Rs 200",
        refereeDiscountedValue: "Rs 100",
    },
    {
        orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
        orderValue: "Rs 20000",
        referralDiscount: "Rs 1200",
        referralUsedPercentage: "6%",
        service: "Laundry",
        referredBy: "Aman",
        referee: "Neha",
        referredDiscountedValue: "Rs 200",
        refereeDiscountedValue: "Rs 100",
    },
    {
        orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
        orderValue: "Rs 30000",
        referralDiscount: "Rs 5000",
        referralUsedPercentage: "16.6%",
        service: "Shoes",
        referredBy: "Sooraj",
        referee: "Hina",
        referredDiscountedValue: "Rs 200",
        refereeDiscountedValue: "Rs 100",
    },
];

const referralListActionsButtons = (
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

const Discount: FC = () => {

    const [dateRange, setDateRange] = useState<DateRange>({});

    const handleDateChange = (range: DateRange) => {
        setDateRange(range);
    };

    const referralSummaryActionsButtons = (
        <>
            <DateRangeSelector dateRange={dateRange} handleDateChange={handleDateChange} />
        </>
    );

    return (
        <SummaryContainer
            summaryHeading="Referral Summary"
            summaryRows={referralSummaryRows}
            summaryColumns={columns}
            summaryActionButtons={referralSummaryActionsButtons}
            listHeading="Referral List"
            listRows={referralListRows}
            listColumns={columns2}
            listActionButtons={referralListActionsButtons}
        />
    );
};

export default Discount;