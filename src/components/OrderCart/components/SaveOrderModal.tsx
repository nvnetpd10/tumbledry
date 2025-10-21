import React, { FC, useState } from "react";
import {
    DialogContent,
    Typography,
    Box,
    Stack,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableRow,
} from "@mui/material";
import InputTextMui from "@saleor/components/InputTextMui/InputTextMui";
import DialogMui from "@saleor/components/DialogMui/DialogMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomTimePicker from "@saleor/components/CustomTimePicker/CustomTimePicker";
import CustomDatePicker from "@saleor/components/CustomDatePicker/CustomDatePicker";

// Due date will be after the 3 days from today.

interface SaveOrderModalTypes {
    handleCloseSaveOrderModal: () => void;
    saveOrderModalVisibility: boolean;
    handleSaveOrder: () => void;
};

const SaveOrderModal: FC<SaveOrderModalTypes> = ({ handleCloseSaveOrderModal, saveOrderModalVisibility, handleSaveOrder }) => {

    const today = new Date();
    const threeDaysLater = new Date();
    threeDaysLater.setDate(today.getDate() + 3);
    const formattedDate = threeDaysLater.toISOString().split('T')[0];

    const [date, setDate] = useState<Date | string>(formattedDate);
    const [time, setTime] = useState<string>("2025-01-20T13:30:00.981Z");

    const billValueArray = [
        { label: 'Total', value: 850 },
        { label: 'Discount (%)', value: 'INR 0.00    0' },
        { label: 'Tax (18.00%)', value: 0 },
        { label: 'Grand Total', value: 850 },
        { label: 'Advance', value: 0 },
        { label: 'Current Due', value: 850 },
    ];

    return (
        <DialogMui onClose={handleCloseSaveOrderModal} openDialog={saveOrderModalVisibility}>
            <DialogContent sx={{ backgroundColor: '#F7F7F7', padding: '20px' }}>
                <Box>
                    <Typography variant="subtitle2" gutterBottom>
                        04 Jul 2024
                    </Typography>
                    <Box
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '10px',
                            mb: 2,
                            backgroundColor: "white",
                        }}
                    >
                        <Box>
                            <Typography variant="h6" fontWeight="bold">
                                Ananya Sharma
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Pune
                            </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary">
                            8137564462
                        </Typography>
                    </Box>
                </Box>


                <Box sx={{ px: "1.875rem" }}>
                <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                            Due Date:
                        </Typography>
                    </Grid>
                    <Grid item xs={4}>
                        <CustomDatePicker 
                            value={date} 
                            onChange={newValue => setDate(newValue)} 
                            inputFormat="DD-MM-YYYY" 
                        />
                    </Grid>
                    <Grid item xs={4}>
                        <CustomTimePicker
                            // inputLabel={"Time"}
                            onChange={newValue => {
                                setTime(newValue);
                            }}
                            value={time}
                        />
                    </Grid>
                </Grid>

                <Table sx={{ backgroundColor: 'white' }}>
                    <TableBody>
                        {billValueArray?.map((row, index) => (
                            <TableRow
                                key={index}
                                sx={{
                                    '& td': {
                                        padding: '4px',
                                        borderBottom: '1px solid #E0E0E0',
                                    },
                                    '&:nth-of-type(4)': {
                                        backgroundColor: '#F8FCE5',
                                    },
                                    '&:nth-of-type(6)': {
                                        backgroundColor: '#F8FCE5',
                                    },
                                }}
                            >
                                <TableCell>
                                    <Typography variant="body2">{row.label}</Typography>
                                </TableCell>
                                <TableCell align="right">
                                    <Typography variant="body2" fontWeight="bold">
                                        {row.value}
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                </Box>


                <Box sx={{ backgroundColor: 'white', padding: '5px', my: 2 }}>
                    {/* Notes Section */}
                    <Box sx={{ mb: 2 }}>
                        <InputTextMui placeholder="Order notes to be printed on the ticket" />
                    </Box>

                    <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                        <ButtonMui buttonType="secondary">Print Tags</ButtonMui>
                        <ButtonMui buttonType="secondary" onClick={handleSaveOrder}>Print Receipt</ButtonMui>
                    </Stack>
                </Box>

                <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
                    <ButtonMui buttonType="primary" onClick={handleSaveOrder}>Save Order</ButtonMui>
                    <ButtonMui buttonType="secondary" onClick={handleCloseSaveOrderModal}>Cancel</ButtonMui>
                </Stack>
            </DialogContent>
        </DialogMui>
    );
};

export default SaveOrderModal;