import React, { useState } from "react";
import { CarProfile } from "@phosphor-icons/react";
import { Stack, FormControl, FormControlLabel, FormLabel, RadioGroup, Radio, Grid, Typography, styled, Switch, Card, CardContent, Box, Divider, useTheme } from "@mui/material";
import { makeStyles } from "@material-ui/core";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomSelect from "@saleor/components/CustomSelect/CustomSelect";
import { fontOptions, qrTagConfigurationInitialValue, styleOptions } from "../constants";
import { findConfigItemById } from "../utils";
import LaundryLogo from "@saleor/_assets/svgIcons/LaundryLogo";

interface ConfigItem {
    fontSizes: string[];
    id: string;
    label: string;
    enabled: boolean;
    font: string;
    size: string;
    style: string;
    fontType: boolean;
    fontStyle: boolean;
    fontSize: boolean;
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
    { name: "QrTagConfigurations" }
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

const QrTagConfigurationPage = () => {
    const theme = useTheme();
    const classes = useStyles();
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [qrVisibility, setQrVisibility] = useState<boolean>(true);
    const [configItems, setConfigItems] = useState<ConfigItem[]>(qrTagConfigurationInitialValue);

    const handleToggle = (id: string) => {
        setConfigItems(items =>
            items.map(item =>
                item.id === id ? { ...item, enabled: !item.enabled } : item
            )
        );
    };

    const handleFontDropDown = (e: any, id: string) => {
        setConfigItems(items =>
            items.map(item =>
                item.id === id ? { ...item, font: e.target.value } : item
            )
        )
    };

    const handleSizeDropDown = (e: any, id: string) => {
        setConfigItems(items =>
            items.map(item =>
                item.id === id ? { ...item, size: e.target.value } : item
            )
        )
    };

    const handleStyleDropDown = (e: any, id: string) => {
        setConfigItems(items =>
            items.map(item =>
                item.id === id ? { ...item, style: e.target.value } : item
            )
        )
    };

    const expressServiceLogoConfig = findConfigItemById(configItems, "express");
    const storeNumberConfig = findConfigItemById(configItems, "storeNo");
    const customerConfig = findConfigItemById(configItems, "customerName");
    const orderNumberConfig = findConfigItemById(configItems, "orderNo");
    const dropOffNumberConfig = findConfigItemById(configItems, "dropoffNo");
    const dueDateConfig = findConfigItemById(configItems, "dueDate");
    const orderDateConfig = findConfigItemById(configItems, "orderDate");
    const serviceNameConfig = findConfigItemById(configItems, "serviceName");
    const packagingTypeConfig = findConfigItemById(configItems, "packaging");
    const garmentNameConfig = findConfigItemById(configItems, "garment");
    const tumbledryLogoConfig = findConfigItemById(configItems, "tumbledry");

    const handleResetClick = () => {
        setConfigItems(qrTagConfigurationInitialValue);
    };

    return (
        <Box>
            <Typography
                variant="h2"
                sx={{ fontSize: "32px", fontWeight: 700, marginBottom: 1 }}
            >
                QR Tag Configurations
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
                <Grid item xs={12} md={8} spacing={4}>
                    <Typography sx={{ fontSize: "14px", fontWeight: "700", marginBottom: 2 }}>QR Tag Configurations</Typography>

                    <Box>
                        <FormControl>
                            <FormLabel sx={{ color: "#000000" }} id="demo-row-radio-buttons-group-label" color="success">
                                Choose Template
                            </FormLabel>
                            <RadioGroup
                                row
                                aria-labelledby="demo-row-radio-buttons-group-label"
                                name="row-radio-buttons-group"
                                value={qrVisibility}
                                onChange={event => {
                                    setQrVisibility(event.target.value === "true");
                                }}
                            >
                                <FormControlLabel
                                    value="true"
                                    control={<Radio color="success" />}
                                    label="With QR Code"
                                />
                                <FormControlLabel
                                    value="false"
                                    control={<Radio color="success" />}
                                    label="Without QR Code"
                                />
                            </RadioGroup>
                        </FormControl>
                    </Box>

                    {configItems?.map((item) => (
                        <React.Fragment key={item.id}>
                            <Grid container sx={{ alignItems: "center", marginBottom: 2 }}>
                                {/* Left Section */}
                                <Grid item xs={12} md={5}>
                                    <Grid container justifyContent="space-between" alignItems="center">
                                        <Typography variant="body1">{item.label}</Typography>
                                        <FormControlLabel
                                            control={
                                                <AntSwitch
                                                    checked={item.enabled}
                                                    onChange={() => handleToggle(item.id)}
                                                />
                                            }
                                            label={item.enabled ? "Enabled" : "Disabled"}
                                        />
                                    </Grid>
                                </Grid>

                                {/* Right Section */}
                                <Grid item xs={12} md={7}>
                                    <Grid container spacing={2} direction={{ xs: "column", md: "row" }} justifyContent="flex-end">
                                        {item?.fontType ? <Grid item xs={3} md="auto">
                                            <Stack spacing={1}>
                                                <FormLabel sx={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>Font</FormLabel>
                                                <CustomSelect
                                                    type="text"
                                                    fullWidth={true}
                                                    options={fontOptions}
                                                    value={item.font}
                                                    onChange={(e) => handleFontDropDown(e, item.id)}
                                                />
                                            </Stack>
                                        </Grid> : <></>}
                                        {item.fontSize ? <Grid item xs={3} md="auto">
                                            <Stack spacing={1}>
                                                <FormLabel sx={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>Size</FormLabel>
                                                <CustomSelect
                                                    type="text"
                                                    fullWidth={true}
                                                    options={item?.fontSizes}
                                                    value={item.size}
                                                    onChange={(e) => handleSizeDropDown(e, item.id)}
                                                />
                                            </Stack>
                                        </Grid> : <></>}
                                        {item?.fontStyle ? <Grid item xs={3} md="auto">
                                            <Stack spacing={1}>
                                                <FormLabel sx={{ fontSize: "14px", fontWeight: 500, color: "#333" }}>Style</FormLabel>
                                                <CustomSelect
                                                    type="text"
                                                    fullWidth={true}
                                                    options={styleOptions}
                                                    value={item.style}
                                                    onChange={(e) => handleStyleDropDown(e, item.id)}
                                                />
                                            </Stack>
                                        </Grid> : <></>}
                                    </Grid>
                                </Grid>
                            </Grid>
                        </React.Fragment>
                    ))}

                    <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                        <ButtonMui buttonType="primary" sx={{ width: "100%" }}>Save</ButtonMui>
                        <ButtonMui buttonType="secondary" sx={{ width: "100%" }} onClick={handleResetClick}>Reset</ButtonMui>
                    </Box>
                </Grid>

                {/* Preview Section */}
                <Grid item xs={12} md={4}>
                    <Card sx={{
                        borderLeft: `1px solid ${theme.palette.divider}`,
                        height: '100%',
                        borderRight: 'none',
                        borderTop: 'none',
                        borderBottom: 'none',
                        boxShadow: theme.shadows[2],
                        textAlign: 'center',
                        position: "relative",
                        "@media (min-width: 1024px)": {
                            position: "sticky",
                            top: "5rem",
                            height: "fit-content",
                            zIndex: 10,
                          },
                    }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 6 }}>
                                QR Tag Preview
                            </Typography>

                            <Box sx={{
                                p: 2,
                                bgcolor: 'background.paper',
                                borderRadius: 1,
                                border: `1px solid ${theme.palette.divider}`,
                            }}>

                                {tumbledryLogoConfig?.enabled ? (
                                    <LaundryLogo height={parseFloat(tumbledryLogoConfig?.size) * 10} width={parseFloat(tumbledryLogoConfig?.size) * 2} />
                                ) : <></>}

                                {storeNumberConfig?.enabled ? (
                                    <Typography sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontFamily: storeNumberConfig?.font,
                                        fontSize: storeNumberConfig?.size,
                                        fontStyle: storeNumberConfig?.style === "italic" ? "italic" : "",
                                        fontWeight: storeNumberConfig?.style === "italic" ? "" : storeNumberConfig?.style
                                    }}>
                                        NFC
                                        <Box sx={{ borderLeft: "1px solid #ccc", height: "1em", mx: 1 }} />
                                        T118
                                    </Typography>
                                ) : <></>}

                                <Divider
                                    sx={{
                                        borderBottom: '2px dashed',
                                        borderColor: 'divider',
                                        my: 2,
                                        width: '100%'
                                    }}
                                />

                                {expressServiceLogoConfig?.enabled ? (
                                    <Box sx={{ position: "absolute" }}>
                                        <CarProfile size={parseFloat(expressServiceLogoConfig?.size)*2.5} />
                                    </Box>
                                ) : <></>}

                                {orderNumberConfig?.enabled ? (
                                    <Typography sx={{
                                        fontFamily: orderNumberConfig?.font,
                                        fontSize: orderNumberConfig?.size,
                                        fontStyle: orderNumberConfig?.style === "italic" ? "italic" : "",
                                        fontWeight: orderNumberConfig?.style === "italic" ? "" : orderNumberConfig?.style
                                    }}>
                                        T12454
                                    </Typography>
                                ) : <></>}

                                {customerConfig?.enabled ? (
                                    <Typography
                                        sx={{
                                            fontFamily: customerConfig?.font,
                                            fontSize: customerConfig?.size,
                                            fontStyle: customerConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: customerConfig?.style === "italic" ? "" : customerConfig?.style
                                        }}
                                    >
                                        Rahul Mehra
                                    </Typography>
                                ) : <></>}

                                {qrVisibility ? (
                                    <Box
                                        component="img"
                                        sx={{
                                            height: 233,
                                            width: 350,
                                            maxHeight: { xs: 233, md: 167 },
                                            maxWidth: { xs: 250, md: 180 },
                                        }}
                                        alt="qr code"
                                        src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
                                    />
                                ) : <></>}

                                {dropOffNumberConfig?.enabled ? (
                                    <Typography sx={{
                                        fontFamily: dropOffNumberConfig?.font,
                                        fontSize: dropOffNumberConfig?.size,
                                        fontStyle: dropOffNumberConfig?.style === "italic" ? "italic" : "",
                                        fontWeight: dropOffNumberConfig?.style === "italic" ? "" : dropOffNumberConfig?.style
                                    }}>T12454 - 6 / 10</Typography>
                                ) : <></>}

                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 0.5 }}>
                                    {orderDateConfig?.enabled ? (
                                        <Typography sx={{
                                            fontFamily: orderDateConfig?.font,
                                            fontSize: orderDateConfig?.size,
                                            fontStyle: orderDateConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: orderDateConfig?.style === "italic" ? "" : orderDateConfig?.style
                                        }}>06 Jun 24</Typography>
                                    ) : <></>}

                                    {orderDateConfig?.enabled && dueDateConfig?.enabled ? <Typography> / </Typography> : <></>}

                                    {dueDateConfig?.enabled ? (
                                        <Typography sx={{
                                            fontFamily: dueDateConfig?.font,
                                            fontSize: dueDateConfig?.size,
                                            fontStyle: dueDateConfig?.style === "italic" ? "italic" : "",
                                            fontWeight: dueDateConfig?.style === "italic" ? "" : dueDateConfig?.style
                                        }}>10 Jun 24</Typography>
                                    ) : <></>}
                                </Box>


                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 0.5 }}>
                                    {[
                                        serviceNameConfig?.enabled && { text: "DC", ...serviceNameConfig },
                                        packagingTypeConfig?.enabled && { text: "Fold", ...packagingTypeConfig },
                                        garmentNameConfig?.enabled && { text: "Shirt", ...garmentNameConfig }
                                    ]
                                        .filter(Boolean) // Remove falsy values
                                        .map((item, index, arr) => (
                                            item && (
                                                <React.Fragment key={index}>
                                                    <Typography
                                                        sx={{
                                                            fontFamily: item.font,
                                                            fontSize: item.size,
                                                            fontStyle: item.style === "italic" ? "italic" : "",
                                                            fontWeight: item.style === "italic" ? "" : item.style
                                                        }}
                                                    >
                                                        {item.text}
                                                    </Typography>
                                                    {index < arr.length - 1 && <Typography> / </Typography>}
                                                </React.Fragment>
                                            )
                                        ))}
                                </Box>

                                <Typography sx={{ fontSize: "0.75rem"}}>Lacoste / Black</Typography>
                                <Typography sx={{ fontSize: "0.75rem"}}>Coffee Stain, Button repair</Typography>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>

            </Grid>
        </Box >
    );
};

export default QrTagConfigurationPage;