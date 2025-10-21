import React, { FC, useState } from "react";
import { Typography, Stack, Box } from "@mui/material";
import { Plus, Notepad, Scales, ArrowDown, ArrowUp } from "@phosphor-icons/react";
import SummaryContainer from "../components/SummaryContainer";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import LogModal from "../components/LogModal";
import { DateRange } from "materialui-daterange-picker";

interface EditOrderSummaryTypes {
    totalOrdersCreated: string;
    totalOrdersCreatedValue: string;
    totalOrdersEdited: string;
    percentageOrdersEdited: string;
    totalEditedOrdersValue: string;
    totalEditedOrdersValuePercentage: string;
    totalEditedOrdersNewValue: string;
    differenceOfTheOrderValue: string;
};

interface EditOrderListTypes {
    orderNumber: string;
    orderBillValue: string;
    newBillValue: string;
    billDifference: string;
    service: string;
    totalGarments: string;
    viewEditLog: string;
};

interface editOrderLogColumnTypes {
    revision: string;
    bookedOreditedBy: string;
    bookedOreditedOn: string;
    editingRemarks: string;
    compare: string
};

const columns = [
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.totalOrdersCreated}
                </Typography>
            </Stack>
        ),
        name: "Total Orders Created",
        width: "120px"
    },
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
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
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.totalOrdersEdited}
                </Typography>
            </Stack>
        ),
        name: "Total Orders Edited",
        width: "120px"
    },
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.percentageOrdersEdited}
                </Typography>
            </Stack>
        ),
        name: "% Order Edited",
        width: "120px"
    },
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.totalEditedOrdersValue}
                </Typography>
            </Stack>
        ),
        name: "Total Edited Orders Value",
        width: "150px"
    },
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.totalEditedOrdersValuePercentage}
                </Typography>
            </Stack>
        ),
        name: "Total Edited Orders Value %",
        width: "150px"
    },
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.totalEditedOrdersNewValue}
                </Typography>
            </Stack>
        ),
        name: "Total Edited Orders New Value",
        width: "150px"
    },
    {
        formatter: (row: EditOrderSummaryTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.differenceOfTheOrderValue}
                </Typography>
            </Stack>
        ),
        name: "Difference Of The Order Value",
        width: "150px"
    },
];

const EditOrderSummaryRows = [
    {
        totalOrdersCreated: "200",
        totalOrdersCreatedValue: "Rs 100000",
        totalOrdersEdited: "50",
        percentageOrdersEdited: "25%",
        totalEditedOrdersValue: "Rs 10000",
        totalEditedOrdersValuePercentage: "10%",
        totalEditedOrdersNewValue: "Rs 8000",
        differenceOfTheOrderValue: "Rs 2000"
    }
];

const columns2 = [
    {
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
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
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.orderBillValue}
                </Typography>
            </Stack>
        ),
        name: "Order Bill Value",
        width: "130px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.newBillValue}
                </Typography>
            </Stack>
        ),
        name: "New Bill Value",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.billDifference}
                </Typography>
            </Stack>
        ),
        name: "Bill Difference",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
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
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.totalGarments}
                </Typography>
            </Stack>
        ),
        name: "Total Garments",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: EditOrderListTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.viewEditLog}
                </Typography>
            </Stack>
        ),
        name: "View Edit Log",
        width: "150px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
];

const editOrderLogColumns = [
    {
        formatter: (row: editOrderLogColumnTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.revision}
                </Typography>
            </Stack>
        ),
        name: "Revision",
        width: "130px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: editOrderLogColumnTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.bookedOreditedBy}
                </Typography>
            </Stack>
        ),
        name: "Edited By",
        width: "130px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: editOrderLogColumnTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.bookedOreditedOn}
                </Typography>
            </Stack>
        ),
        name: "Edited On",
        width: "130px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: editOrderLogColumnTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.editingRemarks}
                </Typography>
            </Stack>
        ),
        name: "Editing Remarks",
        width: "130px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
    {
        formatter: (row: editOrderLogColumnTypes): React.JSX.Element => (
            <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px" }}
                    marginLeft="5px"
                >
                    {row?.compare}
                </Typography>
            </Stack>
        ),
        name: "Compare",
        width: "130px",
        stylesHead: {
            backgroundColor: "rgb(246, 247, 249)",
            textAlign: "center",
            paddingLeft: 0
        }
    },
];

const editOrderLogRow = [
    {
        revision: "1",
        bookedOreditedBy: "ARCH Amit Singh",
        bookedOreditedOn: "17 June2024",
        editingRemarks: "Lorem Ipsum",
        compare: <Scales size={18} />
    },
    {
        revision: "2",
        bookedOreditedBy: "ARCH Amit Singh",
        bookedOreditedOn: "18 June2024",
        editingRemarks: "Lorem Ipsum",
        compare: <Scales size={18} />
    }
];

const editOrderListActionsButtons = (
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

const EditOrder: FC = () => {

    const [modal, setModal] = useState<boolean>(false);
    const [dateRange, setDateRange] = useState<DateRange>({});
    const [logDateRange, setLogDateRange] = useState<DateRange>({});

    const modalHandler = () => {
        setModal(prev => !prev);
    };

    const modalButton = (
        <Box
            sx={{ cursor: "pointer" }}
            onClick={() => {
                setModal(true);
            }}
        >
            <Notepad size={18} />
        </Box>
    );

    const EditOrderListRows = [
        {
            orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
            orderBillValue: "Rs 1000",
            newBillValue: "Rs 1200",
            billDifference: <Stack direction={"row"} alignItems={"center"}>Rs 200 <ArrowUp size={18} /></Stack>,
            service: "DC",
            totalGarments: "50",
            viewEditLog: modalButton
        },
        {
            orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
            orderBillValue: "Rs 500",
            newBillValue: "Rs 400",
            billDifference: <Stack direction={"row"} alignItems={"center"}>Rs 100 <ArrowDown size={18} /></Stack>,
            service: "Laundry",
            totalGarments: "10",
            viewEditLog: modalButton
        },
        {
            orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
            orderBillValue: "Rs 1200",
            newBillValue: "Rs 1000",
            billDifference: <Stack direction={"row"} alignItems={"center"}>Rs 200 <ArrowDown size={18} /></Stack>,
            service: "Steam Iron",
            totalGarments: "60",
            viewEditLog: modalButton
        },
        {
            orderNumber: <Typography sx={{ textDecoration: "underline", cursor: "pointer" }}>T13720</Typography>,
            orderBillValue: "Rs 1500",
            newBillValue: "Rs 1800",
            billDifference: <Stack direction={"row"} alignItems={"center"}>Rs 300 <ArrowUp size={18} /></Stack>,
            service: "Shoes",
            totalGarments: "0",
            viewEditLog: modalButton
        },
    ];

    const handleDateChange = (range: DateRange) => {
        setDateRange(range);
    };

    const handleLogDateChange = (range: DateRange) => {
        setLogDateRange(range);
    };

    const editOrderSummaryActionsButtons = (
        <>
            <DateRangeSelector dateRange={dateRange} handleDateChange={handleDateChange} />
        </>
    );

    const cancelOrderLogActionsButtons = (
        <>
            <DateRangeSelector dateRange={logDateRange} handleDateChange={handleLogDateChange} />
        </>
    );

    return (
        <>
            <SummaryContainer
                summaryHeading="Edit Order Summary"
                summaryRows={EditOrderSummaryRows}
                summaryColumns={columns}
                summaryActionButtons={editOrderSummaryActionsButtons}
                listHeading="Edit Order List"
                listRows={EditOrderListRows}
                listColumns={columns2}
                listActionButtons={editOrderListActionsButtons}
            />
            <LogModal modal={modal} modalHandler={modalHandler} title="View Edit Log" orderNumber={"T13720"} orderLogActionButtons={cancelOrderLogActionsButtons} orderLogColumns={editOrderLogColumns} orderLogRows={editOrderLogRow} />
        </>
    );
};

export default EditOrder;