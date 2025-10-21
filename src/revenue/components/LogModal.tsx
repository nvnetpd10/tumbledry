import React, { FC } from "react";
import { Box, Typography, Stack, useTheme } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import DataTable from "@saleor/components/DataTable/DataTable";

interface logModalProps {
    modal: boolean;
    modalHandler(): void;
    title: string;
    orderNumber: string;
    orderLogActionButtons?: React.ReactNode;
    orderLogColumns: any;
    orderLogRows: any;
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
            borderBottom: "1px solid rgba(220, 223, 228, 1)",
            [theme.breakpoints.down("sm")]: {
                padding: "0.5rem 10px"
            }
        },
        containerBox: {
            border: "1px solid rgba(67, 74, 96, 0.5)",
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
            }
        },
        filterButton: {
            backgroundColor: "#FFF !important",
            border: "1px solid rgba(67, 74, 96, 0.5) !important",
            color: "rgba(67, 74, 96, 1) !important"
        }
    }),
    { name: "LogModal" }
);

const LogModal: FC<logModalProps> = ({ modal, modalHandler, title, orderNumber, orderLogActionButtons, orderLogColumns, orderLogRows }) => {

    const classes = useStyles();
    const theme = useTheme();

    return (
        <DialogMui
            openDialog={modal}
            onClose={modalHandler}
            title={title}
            sx={{
                "& .MuiDialog-paper": {
                    minWidth: "50rem",
                    [theme.breakpoints.down("sm")]: {
                        minWidth: "fit-content !important"
                    }
                }
            }}
        >
            <Box>
                <Stack
                    className={classes.filterBox}
                    direction={"row"}
                    justifyContent={"space-between"}
                    alignItems={"center"}
                    sx={{
                        [theme.breakpoints.down("sm")]: {
                            flexDirection: "column",
                            alignItems: "start"
                        }
                    }}
                >
                    <Typography
                        variant="h2"
                        sx={{ fontSize: "28px", fontWeight: 700, marginBottom: 1 }}
                    >
                        Order No: {orderNumber}
                    </Typography>
                    <Box className={classes.filterButtonContainer}>
                        {orderLogActionButtons}
                    </Box>
                </Stack>
                <DataTable
                    sx={{ borderRadius: "0" }}
                    rows={orderLogRows}
                    columns={orderLogColumns}
                />
            </Box>
        </DialogMui>
    );
};

export default LogModal;