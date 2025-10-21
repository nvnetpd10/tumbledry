import React, { FC, useState } from "react";
import { makeStyles } from "@material-ui/core";
import { Stack, FormControl, FormControlLabel, FormLabel, Grid, Typography, styled, Switch, Card, CardContent, Box, Divider, useTheme } from "@mui/material";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import DataTable from "@saleor/components/DataTable/DataTable";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import { challanConfigurationsInitialValue, challanConfigurationTableInitialValue, fontOptions, styleOptions } from "../constants";
import { findConfigItemById } from "../utils";

interface TableRow {
    [key: string]: any;
};

interface Column {
    name: string;
    formatter: (row: TableRow) => JSX.Element;
    width: string;
    stylesHead: React.CSSProperties;
};

interface ConfigItem {
    id: string;
    label: string;
    enabled: boolean;
    font: string;
    size: string;
    style: string;
    fontSizes: string[];
    isTable: boolean;
};

interface FormConfigItem {
    id: string;
    label: string;
    enabled: boolean;
    font: string;
    size: string;
    style: string;
    fontSizes: string[];
    isControllable: boolean;
    isTable: boolean;
};

const useStyles = makeStyles(
    theme => ({
        searchBar: {
            maxWidth: 500,
            marginBottom: 10,
            marginLeft: 0,
            "& input": {
                height: "0.8rem",
                [theme.breakpoints.down("sm")]: {
                    fontSize: "0.9rem !important"
                }
            },
            border: "2px solid rgba(220, 223, 228, 1)",
            color: "#000",
        },
        searchHeaders: {
            alignItems: "center",
            [theme.breakpoints.down("sm")]: {
                flexDirection: "column !important",
                marginBottom: "0.5rem"
            }
        },
        filterButton: {
            backgroundColor: "#FFF !important",
            border: "1px solid rgba(67, 74, 96, 0.5) !important",
            color: "rgba(67, 74, 96, 1) !important",
            [theme.breakpoints.down("sm")]: {
                marginLeft: "0px !important"
            }
        },
        selectedText: {
            color: theme.palette.primary.main,
            fontWeight: "bold"
        },
    }),
    { name: "ChallanConfigurations" }
);

const AntSwitch = styled(Switch)(({ theme }) => ({
    width: 28,
    height: 16,
    padding: 0,
    display: "flex",
    marginRight: 8,
    "&:active": {
        "& .MuiSwitch-thumb": {
            width: 15
        },
        "& .MuiSwitch-switchBase.Mui-checked": {
            transform: "translateX(9px)"
        }
    },
    "& .MuiSwitch-switchBase": {
        padding: 2,
        "&.Mui-checked": {
            transform: "translateX(12px)",
            color: "#fff",
            "& + .MuiSwitch-track": {
                opacity: 1,
                backgroundColor: "#A8C820",
                ...theme.applyStyles("dark", {
                    backgroundColor: "#177ddc"
                })
            }
        }
    },
    "& .MuiSwitch-thumb": {
        boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
        width: 12,
        height: 12,
        borderRadius: 6,
        transition: theme.transitions.create(["width"], {
            duration: 200
        })
    },
    "& .MuiSwitch-track": {
        borderRadius: 16 / 2,
        opacity: 1,
        backgroundColor: "rgba(0,0,0,.25)",
        boxSizing: "border-box",
        ...theme.applyStyles("dark", {
            backgroundColor: "rgba(255,255,255,.35)"
        })
    }
}));

const rows = [
    {
        orderNumber: "14720",
        orderDate: "01 Jul",
        dueDate: "04 Jul",
        urgentOrHome: "",
        workShopRemark: "",
        pcs: "2",
        garmentDetails: "2-T Shirt",
        services: "CL",
        defectsOrDescription: "",
        colors: "",
        brands: "",
    },
    {
        orderNumber: "14720",
        orderDate: "01 Jul",
        dueDate: "01 Jul",
        urgentOrHome: "",
        workShopRemark: "",
        pcs: "1",
        garmentDetails: "1-Jeans",
        services: "CL",
        defectsOrDescription: "",
        colors: "",
        brands: "",
    },
];

const ChallanConfigurations: FC = () => {
    const theme = useTheme();
    const classes = useStyles();

    const [searchQuery, setSearchQuery] = useState<string>("");
    const [challanTitle, setChallanTitle] = useState({
        id: "challanTitle",
        label: "Challan Title",
        value: "Workshop Note Summary Report",
        enabled: true,
        font: "Arial",
        size: "7px",
        style: "normal",
        fontSizes: ["5px", "6px", "7px", "8px", "9px", "10px", "11px", "12px", "13px", "14px"]
    });
    const [configItems, setConfigItems] = useState<ConfigItem[]>(challanConfigurationsInitialValue);
    const [tableConfigItems, setTableConfigItems] = useState<FormConfigItem[]>(challanConfigurationTableInitialValue);

    const handleToggle = (id: string, isTableConfig: boolean) => {
        if (isTableConfig) {
            setTableConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, enabled: !item.enabled } : item
                )
            )
        } else {
            setConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, enabled: !item.enabled } : item
                )
            )
        }
    };

    const handleFontDropDown = (e: any, id: string, isTableConfig: boolean) => {
        if (isTableConfig) {
            setTableConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, font: e.target.value } : item
                )
            )
        } else {
            setConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, font: e.target.value } : item
                )
            )
        }
    };

    const handleSizeDropDown = (e: any, id: string, isTableConfig: boolean) => {
        if (isTableConfig) {
            setTableConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, size: e.target.value } : item
                )
            )
        } else {
            setConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, size: e.target.value } : item
                )
            )
        }
    };

    const handleStyleDropDown = (e: any, id: string, isTableConfig: boolean) => {
        if (isTableConfig) {
            setTableConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, style: e.target.value } : item
                )
            )
        } else {
            setConfigItems(items =>
                items.map(item =>
                    item.id === id ? { ...item, style: e.target.value } : item
                )
            )
        }
    };

    const challanDateConfig = findConfigItemById(configItems, "challanDate");
    const challanNumberConfig = findConfigItemById(configItems, "challanNumber");
    const customerConfig = findConfigItemById(configItems, "customerName");
    const storeNumberConfig = findConfigItemById(configItems, "storeNumber");

    const handleResetClick = () => {
        setConfigItems(challanConfigurationsInitialValue);
        setTableConfigItems(challanConfigurationTableInitialValue);
    };

    const dynamicColumns: Column[] = tableConfigItems?.filter((item) => item?.enabled)?.map((item) => ({
        name: item.label,
        width: "100px",
        formatter: (row: TableRow) => (
            <div className="flex items-center">
                <span
                    className="ml-2 text-sm"
                    style={{
                        fontFamily: item.font,
                        fontSize: item.size,
                        fontStyle: item.style,
                    }}
                >
                    {row[item.id]}
                </span>
            </div>
        ),
        stylesHead: {
            backgroundColor: "#F6F7F9",
            textAlign: "center",
            paddingLeft: 0,
            fontFamily: item.font,
            fontSize: item.size,
            fontStyle: item.style,
        },
    }));

    return (
        <Box>
            <Typography
                variant="h2"
                sx={{
                    fontSize: { xs: "24px", md: "32px" },
                    fontWeight: 700,
                    mb: 1
                }}
            >
                Challan Configurations
            </Typography>

            <Stack
                direction={"row"}
                justifyContent={"space-between"}
                className={classes.searchHeaders}
            >
                <SearchBarMui
                    className={classes.searchBar}
                    values={searchQuery}
                    handleChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search store"
                />
            </Stack>

            <Grid container spacing={2}>
                {/* Configuration Section */}
                <Grid item lg={8} sx={{
                    '@media (max-width: 1300px)': {
                        gridColumn: 'span 12',
                    },
                }}>
                    <Grid container spacing={2}>
                        {/* Challan Title Section */}
                        <Grid item xs={12}>
                            <Grid container spacing={1} alignItems="center">
                                <Grid item xs={12} md={6}>
                                    <Grid container alignItems="center" spacing={1}>
                                        <Grid item xs={8}>
                                            <FormControl fullWidth>
                                                <FormLabel sx={{ color: "#333", mb: 0.5 }}>
                                                    Challan Title
                                                </FormLabel>
                                                <InputTextMui
                                                    // fullWidth
                                                    sx={{ width: "200px" }}
                                                    value={challanTitle?.value}
                                                    onChange={(e) => setChallanTitle({ ...challanTitle, value: e.target.value })}
                                                    placeholder="Enter Challan Print Name"
                                                    inputProps={{
                                                        style: {
                                                            textOverflow: "ellipsis"
                                                        }
                                                    }}
                                                />
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={4}>
                                            <FormControlLabel
                                                control={
                                                    <AntSwitch
                                                        checked={challanTitle?.enabled}
                                                        onChange={(e) =>
                                                            setChallanTitle({
                                                                ...challanTitle,
                                                                enabled: e.target.checked,
                                                            })
                                                        }
                                                    />
                                                }
                                                label={challanTitle?.enabled ? "Enabled" : "Disabled"}
                                                sx={{ ml: "auto" }}
                                            />
                                        </Grid>
                                    </Grid>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                    <Grid container justifyContent="flex-end">
                                        <Grid item xs={4} md={4}>
                                            <FormControl fullWidth>
                                                <FormLabel sx={{ fontSize: "0.875rem" }}>Font</FormLabel>
                                                <CustomSelect
                                                    options={fontOptions}
                                                    value={challanTitle?.font}
                                                    onChange={(e) => setChallanTitle({ ...challanTitle, font: e.target.value })}
                                                    sx={{ maxWidth: "100px" }}
                                                />
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={4} md={4}>
                                            <FormControl fullWidth>
                                                <FormLabel sx={{ fontSize: "0.875rem" }}>Size</FormLabel>
                                                <CustomSelect
                                                    options={challanTitle.fontSizes}
                                                    value={challanTitle?.size}
                                                    onChange={(e) => setChallanTitle({ ...challanTitle, size: e.target.value })}
                                                    sx={{ maxWidth: "100px" }}
                                                />
                                            </FormControl>
                                        </Grid>
                                        <Grid item xs={4} md={4}>
                                            <FormControl fullWidth>
                                                <FormLabel sx={{ fontSize: "0.875rem" }}>Style</FormLabel>
                                                <CustomSelect
                                                    options={styleOptions}
                                                    value={challanTitle?.style}
                                                    onChange={(e) => setChallanTitle({ ...challanTitle, style: e.target.value })}
                                                    sx={{ maxWidth: "100px" }}
                                                />
                                            </FormControl>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Grid>
                        </Grid>

                        {/* Configuration Items */}
                        {[...configItems, ...tableConfigItems.filter(item => item?.isControllable)].map((item) => (
                            <Grid item xs={12} key={item.id}>
                                <Grid container spacing={1} alignItems="center">
                                    <Grid item xs={12} md={6}>
                                        <Grid container alignItems="center" spacing={1}>
                                            <Grid item xs={8}>
                                                <Typography variant="body1">{item.label}</Typography>
                                            </Grid>
                                            <Grid item xs={4}>
                                                <FormControlLabel
                                                    control={
                                                        <AntSwitch
                                                            checked={item.enabled}
                                                            onChange={() => handleToggle(item.id, item?.isTable)}
                                                        />
                                                    }
                                                    label={item.enabled ? "Enabled" : "Disabled"}
                                                    sx={{ ml: "auto" }}
                                                />
                                            </Grid>
                                        </Grid>
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <Grid container justifyContent="flex-end">
                                            <Grid item xs={4} md={4}>
                                                <FormControl fullWidth>
                                                    <FormLabel sx={{ fontSize: "0.875rem" }}>Font</FormLabel>
                                                    <CustomSelect
                                                        options={fontOptions}
                                                        value={item.font}
                                                        onChange={(e) => handleFontDropDown(e, item.id, item.isTable)}
                                                        sx={{ maxWidth: "100px" }}
                                                    />
                                                </FormControl>
                                            </Grid>
                                            <Grid item xs={4} md={4}>
                                                <FormControl fullWidth>
                                                    <FormLabel sx={{ fontSize: "0.875rem" }}>Size</FormLabel>
                                                    <CustomSelect
                                                        options={item.fontSizes}
                                                        value={item.size}
                                                        onChange={(e) => handleSizeDropDown(e, item.id, item.isTable)}
                                                        sx={{ maxWidth: "100px" }}
                                                    />
                                                </FormControl>
                                            </Grid>
                                            <Grid item xs={4} md={4}>
                                                <FormControl fullWidth>
                                                    <FormLabel sx={{ fontSize: "0.875rem" }}>Style</FormLabel>
                                                    <CustomSelect
                                                        options={styleOptions}
                                                        value={item.style}
                                                        onChange={(e) => handleStyleDropDown(e, item.id, item.isTable)}
                                                        sx={{ maxWidth: "100px" }}
                                                    />
                                                </FormControl>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </Grid>
                        ))}


                        {/* Action Buttons */}
                        <Grid item xs={12}>
                            <Box sx={{
                                display: "flex",
                                gap: 2,
                                flexDirection: { xs: "column", md: "row" },
                                mt: 2
                            }}>
                                <ButtonMui
                                    buttonType="primary"
                                    fullWidth
                                >
                                    Save
                                </ButtonMui>
                                <ButtonMui
                                    buttonType="secondary"
                                    fullWidth
                                    onClick={handleResetClick}
                                >
                                    Reset
                                </ButtonMui>
                            </Box>
                        </Grid>
                    </Grid>
                </Grid>

                {/* Preview Section */}
                <Grid item lg={4} sx={{
                    '@media (max-width: 1300px)': {
                        gridColumn: 'span 12',
                        maxHeight: '80vh', // Adjust this value as needed
                        overflowY: 'auto',
                    },
                }}>
                    <Card sx={{
                        height: "100%",
                        borderLeft: { md: `1px solid ${theme.palette.divider}` },
                        boxShadow: theme.shadows[2],
                        "@media (min-width: 1024px)": {
                            position: "sticky",
                            top: "5rem",
                            height: "fit-content",
                            zIndex: 10,
                        },
                        top: { md: "1rem" },
                        overflow: "visible",
                        bgcolor: "background.paper",
                        textAlign: "center"
                    }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 6 }}>
                                Challan Preview
                            </Typography>

                            <Box sx={{
                                p: 2,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                border: `1px solid ${theme.palette.divider}`,
                                display: 'flex',       // Add these
                                flexDirection: 'column', // three lines
                                gap: 1,
                            }}>

                                {challanTitle?.enabled ? <Typography sx={{
                                    fontFamily: challanTitle?.font,
                                    fontSize: challanTitle?.size,
                                    fontStyle: challanTitle?.style === "italic" ? "italic" : "",
                                    fontWeight: challanTitle?.style === "italic" ? "" : challanTitle?.style
                                }}>
                                    {challanTitle?.value}
                                </Typography> : <></>}

                                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    {challanNumberConfig?.enabled ? (
                                        <Typography sx={{
                                            fontFamily: challanNumberConfig?.font,
                                            fontSize: challanNumberConfig?.size,
                                            fontStyle: challanNumberConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: challanNumberConfig?.style === "italic" ? "" : challanNumberConfig?.style
                                        }}>
                                            C No. 23-1026
                                        </Typography>
                                    ) : <></>}
                                    {challanDateConfig?.enabled ? (
                                        <Typography sx={{
                                            fontFamily: challanDateConfig?.font,
                                            fontSize: challanDateConfig?.size,
                                            fontStyle: challanDateConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: challanDateConfig?.style === "italic" ? "" : challanDateConfig?.style
                                        }}>
                                            Date 04 Jul 2024
                                        </Typography>
                                    ) : <></>}
                                    {customerConfig?.enabled ? (
                                        <Typography sx={{
                                            fontFamily: customerConfig?.font,
                                            fontSize: customerConfig?.size,
                                            fontStyle: customerConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: customerConfig?.style === "italic" ? "" : customerConfig?.style
                                        }}>
                                            Anurag Mishra
                                        </Typography>
                                    ) : <></>}
                                    {storeNumberConfig?.enabled ? (
                                        <Typography sx={{
                                            fontFamily: storeNumberConfig?.font,
                                            fontSize: storeNumberConfig?.size,
                                            fontStyle: storeNumberConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: storeNumberConfig?.style === "italic" ? "" : storeNumberConfig?.style
                                        }}>
                                            Testing Store 3
                                        </Typography>
                                    ) : <></>}
                                </Box>

                                <DataTable rows={rows} columns={dynamicColumns} />

                                <Typography sx={{ fontSize: "10px", textAlign: "right" }}>Summary</Typography>

                                <Divider
                                    sx={{
                                        borderBottom: '2px solid',
                                        borderColor: 'divider',
                                        my: 2,
                                        width: '100%'
                                    }}
                                />

                                <Typography sx={{ fontSize: "10px", fontWeight: 600 }}>Total Garments 3 1-Jeans, 2-T Shirt</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ChallanConfigurations;