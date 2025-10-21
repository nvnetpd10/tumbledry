import { Box, Grid, Button, IconButton, Typography } from "@mui/material";
import { X, Plus } from "@phosphor-icons/react";
import CustomSelectNew from "@saleor/components/CustomSelect/CustomSelectNew";
import InputTextMui from "@saleor/components/InputTextMui";
import React, { useState } from "react";
import AddDetailFormData from "../components/AddDetailFormData";
import DeleteBin from "@assets/images/deleteBin.svg";

interface MachineRow {
  model: string;
  supplier: string;
  brand: string;
  type: string;
  serial: string;
  date: string;
  image: string;
}

interface SelectOption {
  key: string;
  value: string;
}

const MachineDetails = () => {
  const [rows, setRows] = useState<MachineRow[]>([
    {
      model: "",
      supplier: "",
      brand: "",
      type: "",
      serial: "",
      date: "",
      image: ""
    }
  ]);

  const machineTypeOptions: SelectOption[] = [
    { key: "Type A", value: "typeA" },
    { key: "Type B", value: "typeB" }
  ];

  const commonInputStyle = {
    sx: {
      backgroundColor: "#E9E9E9",
      color: "#000",
      borderRadius: "12px",
      "& .MuiInputBase-input::placeholder": {
        fontFamily: "Poppins",
        fontSize: "16px",
        color: "#666666 !important",
        fontWeight: 400
      }
    },
    labelProps: {
      color: "#000000",
      fontFamily: "Poppins",
      mb: "8px"
    }
  };

  const handleAddRow = () => {
    setRows([
      ...rows,
      {
        model: "",
        supplier: "",
        brand: "",
        type: "",
        serial: "",
        date: "",
        image: ""
      }
    ]);
  };

  const handleDeleteRow = (index: number) => {
    const updatedRows = [...rows];
    updatedRows.splice(index, 1);
    setRows(updatedRows);
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const updatedRows = [...rows];
    updatedRows[index].image = file.name;
    setRows(updatedRows);
  };

  const handleRemoveImage = (index: number) => {
    const updatedRows = [...rows];
    updatedRows[index].image = "";
    setRows(updatedRows);
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Typography
        variant="h6"
        fontFamily="Poppins"
        fontSize={16}
        fontWeight={500}
        mb={2}
      >
        Machine Details
      </Typography>

      {rows.map((row, index) => (
        <Grid
          container
          spacing={2}
          alignItems="center"
          key={index}
          sx={{
            flexWrap: { xs: "wrap", md: "nowrap" },
            mb: 2
          }}
        >
          {/* S.No (auto) */}
          <Grid item xs={12} md={0.7}>
            <Typography fontFamily="Poppins" mt={-2} mb={2} color={"#000000"}>
              Sno.
            </Typography>
            <Typography
              fontFamily="Poppins"
              color={"#000000"}
              textAlign="center"
            >
              {index + 1}
            </Typography>
          </Grid>

          {/* Model No. */}
          <Grid item xs={12} md={1.5}>
            <InputTextMui
              label="Model No."
              placeholder="Model No."
              value={row.model}
              {...commonInputStyle}
            />
          </Grid>

          {/* Supplier Name */}
          <Grid item xs={12} md={1.8}>
            <InputTextMui
              label="Supplier Name"
              placeholder="Name"
              value={row.supplier}
              {...commonInputStyle}
            />
          </Grid>

          {/* Brand Name */}
          <Grid item xs={12} md={1.5}>
            <InputTextMui
              label="Brand Name"
              placeholder="Enter"
              value={row.brand}
              {...commonInputStyle}
            />
          </Grid>

          {/* Machine Type (Select) */}
          <Grid item xs={12} md={2}>
            <CustomSelectNew
              label="Machine Type"
              fullWidth
              placeholder="Enter"
              isRadio
              options={machineTypeOptions}
              value={row.type}
              placeholderStyling={{
                color: "#666666",
                fontWeight: 400
              }}
              handleChange={(e: React.ChangeEvent<{ value: any }>) => {
                const updatedRows = [...rows];
                updatedRows[index].type = e.target.value as string;
                setRows(updatedRows);
              }}
              sx={{
                backgroundColor: "#E9E9E9",
                borderRadius: "8px"
              }}
            />
          </Grid>

          {/* Serial No. */}
          <Grid item xs={12} md={1.5}>
            <InputTextMui
              label="Serial No."
              placeholder="Serial No."
              value={row.serial}
              {...commonInputStyle}
            />
          </Grid>

          {/* Extra Field */}
          <Grid item xs={12} md={1.5}>
            <InputTextMui
              label="Extra Field"
              placeholder="Enter"
              {...commonInputStyle}
            />
          </Grid>

          {/* Image Upload */}
          <Grid item xs={12} md={2.2}>
            <Typography fontFamily="Poppins" mb={1} color={"#000000"}>
              Machine Image
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: row.image ? "space-between" : "center",
                background: "#E9E9E9",
                borderRadius: "12px",
                border: "1px solid #D1D1D1",
                height: "52px",
                py: "2px",
                px: 1,
                gap: 1,
                width: "100%"
              }}
            >
              {row.image ? (
                <>
                  <InputTextMui
                    value={row.image}
                    disabled
                    fullWidth
                    sx={{
                      background: "transparent",
                      "& .MuiOutlinedInput-root": {
                        border: "none",
                        boxShadow: "none"
                      },
                      "& input": {
                        padding: "12px 12px",
                        color: "#000"
                      }
                    }}
                  />
                  <IconButton
                    size="small"
                    onClick={() => handleRemoveImage(index)}
                  >
                    <X size={20} color="#E77A50" />
                  </IconButton>
                </>
              ) : (
                <Button
                  component="label"
                  sx={{
                    color: "#E77A50",
                    textTransform: "none",
                    height: "36px",
                    borderRadius: "8px",
                    fontSize: "16px",
                    fontWeight: 600,
                    minWidth: "85px",
                    px: 2,
                    boxShadow: "none",
                    fontFamily: "Poppins"
                  }}
                >
                  Upload
                  <input
                    hidden
                    accept="image/*"
                    type="file"
                    onChange={e => handleImageUpload(e, index)}
                  />
                </Button>
              )}
            </Box>
          </Grid>

          {/* Delete Button */}
          <Grid item xs={12} md={0.8}>
            <Typography fontFamily="Poppins" mb={1} color={"#000000"}>
              Action
            </Typography>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#E9E9E9",
                borderRadius: "8px",
                border: "1px solid #D1D1D1",
                height: "52px",
                width: "100%"
              }}
            >
              <IconButton onClick={() => handleDeleteRow(index)}>
                <img src={DeleteBin} alt="Delete" />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
      ))}

      {/* Add Row Button */}
      <Box display="flex" justifyContent="flex-end" mt={2}>
        <Button
          variant="contained"
          onClick={handleAddRow}
          startIcon={<Plus size={20} color="#E77A50" weight="bold" />}
          sx={{
            minWidth: "2rem",
            borderRadius: "12px",
            height: "45px",
            backgroundColor: "rgba(231,122,80,0.1)",
            border: "1px solid rgba(231,122,80,1)",
            color: "#E77A50",
            textTransform: "none",
            display: "flex",
            alignItems: "center",
            fontWeight: 600,
            fontFamily: "Poppins",
            justifyContent: "center",
            boxShadow: "none",
            gap: 1,
            "&:hover": {
              backgroundColor: "rgba(231,122,80,0.15)",
              boxShadow: "none"
            }
          }}
        >
          Add More
        </Button>
      </Box>

      {/* Extra details form */}
      <AddDetailFormData machineTypeOptions={machineTypeOptions} />
    </Box>
  );
};

export default MachineDetails;
