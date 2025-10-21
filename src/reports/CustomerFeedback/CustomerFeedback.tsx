import React, { FC, useState } from "react";
import { Box, Typography, Stack } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import { useTheme } from "@material-ui/core/styles";
import DataTable from "@saleor/components/DataTable/DataTable";
import ButtonMui from '@saleor/components/ButtonMui/ButtonMui';
import DateRangeSelector from "@saleor/components/DateRangeSelector/DateRangeSelector";
import FilterSelectButton from "@saleor/components/FilterSelectButton/FilterSelectButton";
import TablePagination from "@mui/material/TablePagination";
import { DateRange } from "materialui-daterange-picker";
import { PlusCircle, Paperclip } from '@phosphor-icons/react';

interface customerFeedbackHeadersTypes {
    issueType: string;
    feedback: string;
    name: string;
    address: string;
    mobile: number;
    dateAndTime: string;
    attachment: string;
};

const useStyles = makeStyles(
    theme => ({
        searchHeaders: {
            alignItems: "center",
            [theme.breakpoints.down("sm")]: {
                flexDirection: "column !important",
                marginBottom: "0.5rem"
            }
        },
        tablePagination: {
            "& .MuiTablePagination-selectLabel": {
                fontSize: "13.33px !important",
                color: "rgba(102, 112, 133, 1) !important"
            }
        },
        searchBar: {
            maxWidth: 500,
            marginBottom: 10,
            marginLeft: 0,
            "& input": {
                height: "0.8rem"
            }
        },
        Buttons: {
            [theme.breakpoints.down("sm")]: {
                display: "flex"
            }
        },
        filterBox: {
            padding: "0.5rem 25px",
            borderTop: `1.11px solid ${theme.palette.divider}`,
            [theme.breakpoints.down("sm")]: {
                padding: "0.5rem 10px"
            }
        },
        container: {
            marginTop: "1rem",
            border: `1.11px solid ${theme.palette.divider}`,
            borderRadius: "1rem !important",
        },
        containerBox: {
            padding: "0 1rem",
            [theme.breakpoints.down("sm")]: {
                padding: "0 0.5rem"
            }
        },
        filterButtonContainer: {
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            [theme.breakpoints.down("sm")]: {
                position: "relative",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "start"
            }
        },
        filterButton: {
            backgroundColor: ` ${theme.palette.primary.contrastText} !important`,
            border: `1.11px solid ${theme.palette.text.secondary} !important`,
            color: `1.11px solid ${theme.palette.text.secondary} !important`
        }
    }),
    { name: "CustomerFeedback" }
);

const columns = [
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >

                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%", lineHeight: 3 }}
                    marginLeft="0px !important"

                >
                    {rowData?.issueType}
                </Typography>
            </Stack>
        ),
        name: "Issue Type",
        width: "100px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            // padding: "5px !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",
        }
    },
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%" }}
                    marginLeft="5px"
                >
                    {rowData?.feedback}
                </Typography>
            </Stack>
        ),
        name: "Feedback",
        width: "180px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            // padding: "0 !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",
        }
    },
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%" }}
                    marginLeft="5px"
                >
                    {rowData?.name}
                </Typography>
            </Stack>
        ),
        name: "Name",
        width: "100px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            // padding: "5px !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",
        }
    },
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%" }}
                    marginLeft="5px"
                >
                    {rowData?.address}
                </Typography>
            </Stack>
        ),
        name: "Address",
        width: "154px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            //   padding: "5px !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",

        }
    },
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%" }}
                    marginLeft="5px"
                >
                    {rowData?.mobile}
                </Typography>
            </Stack>
        ),
        name: "Mobile",
        width: "120px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            //   padding: "5px !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",

        }
    },
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%" }}
                    marginLeft="5px"
                >
                    {rowData?.dateAndTime}
                </Typography>
            </Stack>
        ),
        name: "Date and Time",
        width: "154px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            //   padding: "5px !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",

        }
    },
    {
        formatter: (rowData: customerFeedbackHeadersTypes): React.JSX.Element => (
            <Stack
                direction="row"
                spacing={2}
                sx={{ alignItems: "center", justifyContent: "center" }}
            >
                <Typography
                    variant="body2"
                    sx={{ fontSize: "15.5px", width: "100%" }}
                    marginLeft="5px"
                >
                    {rowData?.attachment}
                </Typography>
            </Stack>
        ),
        name: "Attachments",
        width: "120px",
        align: "center",
        paddingLeft: "0",
        stylesHead: {
            borderBottom: "1.5px solid rgba(220, 223, 228, 1)",
            paddingTop: "20px !important",
            paddingBottom: "20px !important",
            borderTop: "1.5px solid rgba(220, 223, 228, 1)",
            backgroundColor: "rgba(220, 223, 228, 0.2) !important"
        },
        stylesBody: {
            border: "1.5px solid rgba(220, 223, 228, 1)",
            //   padding: "5px !important"
            paddingTop: "0px !important",
            paddingBottom: "0px !important",

        }
    }
];

const rows = [
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    },
    {
        issueType: "SRN842",
        feedback: "My Jeans was not washed properly and had curry marks",
        name: "James",
        address: "135 Ashoka Enclave",
        mobile: 9876554321,
        dateAndTime: "27 Apr 2024,3:00PM",
        attachment: <Paperclip size={18} />
    }
];

const CustomerFeedback: FC = () => {

    const [dateRange, setDateRange] = useState<DateRange>({});
    const [rowsPerPage, setRowsPerPage] = useState<number>(10);
    const [page, setPage] = useState<number>(0);

    const handleDateRangeChange = (range: DateRange) => {
        setDateRange(range);
    };

    const handleChangePage = (event: unknown, newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const visibleRows = React.useMemo(
        () => [...rows].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
        [page, rowsPerPage]
    );

    const classes = useStyles();
    const theme = useTheme();

    return (
        <Box>
            <Typography
                variant="h2"
                sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
            >
                Customer Feedback
            </Typography>
            <Box className={classes.container}>
                <Stack
                    direction="row"
                    justifyContent={"space-between"}
                    alignItems={"center"}
                    className={classes.containerBox}
                >
                    <Box
                        sx={{
                            borderBottom: "4px solid #A8C820",
                            lineHeight: "1.563rem",
                            minHeight: "4rem",
                            display: "flex",
                            alignItems: "end"
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: "0.973rem",
                                fontFamily: 500,
                                color: theme.palette.primary.main,
                                marginBottom: "0.8rem"
                            }}
                            variant="body1"
                        >
                            All
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: "0.903rem",
                                fontWeight: 500,
                                padding: "2px 10px",
                                textOverflow: "ellipsis",
                                background: "#F1F1F4",
                                borderRadius: "8px",
                                marginLeft: "8px",
                                marginBottom: "0.8rem",
                                fontFamily: "inter"
                            }}
                            variant="body1"
                        >
                            {rows?.length}
                        </Typography>
                    </Box>
                </Stack>
                <Stack
                    className={classes.filterBox}
                    direction={"row"}
                    justifyContent={"space-between"}
                    alignItems={"center"}
                    sx={{
                        [theme.breakpoints.down("sm")]: {
                            flexDirection: "column",
                            alignItems: "start",
                            gap: "0.5rem"
                        }
                    }}
                >
                    <Box className={classes.filterButtonContainer}>
                        <DateRangeSelector
                            dateRange={dateRange}
                            handleDateChange={handleDateRangeChange}
                        />
                    </Box>
                    <Box className={classes.filterButtonContainer}>
                        <FilterSelectButton
                            filterKey={"filters"}
                            label={"Filters"}
                            menuItems={[
                                "All",
                                "Query",
                                "Feedbacks",
                                "Complaints"
                            ]}
                            setFilterObject={() => { }}
                            handleApply={() => { }}
                        />
                        <ButtonMui buttonType={"primary"}>
                            <PlusCircle size={22} />
                            <Typography variant="subtitle2" sx={{ pl: "0.5rem" }}>
                                Export
                            </Typography>
                        </ButtonMui>
                    </Box>
                </Stack>
                <DataTable columns={columns} rows={visibleRows} />
                <TablePagination
                    rowsPerPageOptions={[5, 10, 20, 50]}
                    component="div"
                    className={classes.tablePagination}
                    count={rows?.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Box>
        </Box>
    );
};

export default CustomerFeedback;