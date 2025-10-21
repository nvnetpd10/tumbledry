import React from "react";
import { Box, Stack, Typography, Divider, TextField } from "@mui/material";
import { useTheme } from "@material-ui/core";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import ExclamationMarkSvg from "@saleor/_assets/svgIcons/ExclamationMarkSvg";

const CreatePackageConfirmationModal = ({
  handleClose,
  open,
  handleSaveAndAddStore,
  saveButtonHandler,
  createPackageLoading,
  setPackageFormData,
  packageFormData
}) => {
  const theme = useTheme();
  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      actions={
        <Stack direction="row" spacing={2} width="100%">
          <ButtonMui
            buttonType="secondary"
            onClick={handleClose}
            sx={{ flex: 1 }}
            disabled={createPackageLoading}
          >
            Cancel
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            onClick={saveButtonHandler}
            sx={{ flex: 1 }}
            disabled={createPackageLoading}
          >
            Save
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            onClick={handleSaveAndAddStore}
            sx={{ flex: 1 }}
            disabled={createPackageLoading}
          >
            Save & Add Store
          </ButtonMui>
        </Stack>
      }
    >
      <Stack spacing={3} alignItems="center" textAlign="center" px={1}>
        <Box
          sx={{
            height: "5rem",
            width: "5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2
          }}
        >
          <ExclamationMarkSvg />
        </Box>

        <Typography
          sx={{ fontWeight: 600, fontSize: "1.25rem", color: "#000" }}
        >
          Are You sure You Want to Create This Package ?
        </Typography>

        <Typography
          sx={{
            fontSize: "0.95rem",
            color: "#555",
            maxWidth: "500px",
            lineHeight: 1.6
          }}
        >
          Lorem Ipsum Set Amut humus tapum bum loren judas knok kok &nbsp; Set
          Amut humus tapum bum loren judas knok kok
        </Typography>

        <Box
          sx={{
            border: "1px solid #E0E0E0",
            borderRadius: "12px",
            width: "100%",
            maxWidth: 520,
            p: 2,
            backgroundColor: "#fff",
            textAlign: "left"
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontSize: "1rem",
              color: "#000",
              mb: 1
            }}
          >
            {packageFormData.name}
          </Typography>

          <Divider sx={{ my: 1 }} />

          <Stack spacing={1}>
            {Object.entries(packageFormData).map(([key, value]) => {
              // Skip empty values
              if (
                value === "" ||
                value === null ||
                (Array.isArray(value) && value.length === 0)
              ) {
                return null;
              }

              // Format label (camelCase -> Normal Case)
              const label = key
                .replace(/([A-Z])/g, " $1")
                .replace(/^./, str => str.toUpperCase());

              // Format value for special cases
              let displayValue: string | JSX.Element = "";
              if (typeof value === "boolean") {
                displayValue = value ? "Yes" : "No";
              } else if (Array.isArray(value)) {
                displayValue =
                  value.length > 0 ? (
                    <Stack spacing={0.5}>
                      {value.map((v, i) => (
                        <Typography
                          key={i}
                          variant="body2"
                          sx={{ fontWeight: 400, ml: 1 }}
                        >
                          • {JSON.stringify(v)}
                        </Typography>
                      ))}
                    </Stack>
                  ) : (
                    "-"
                  );
              } else {
                displayValue = String(value);
              }

              return (
                <Typography
                  key={key}
                  variant="body2"
                  sx={{
                    fontWeight: 500,
                    wordBreak: "break-word",
                    display: "flex",
                    flexWrap: "wrap"
                  }}
                >
                  <Box component="span" sx={{ fontWeight: 600, mr: 0.5 }}>
                    {label}:
                  </Box>
                  <Box component="span" sx={{ fontWeight: 400 }}>
                    {displayValue}
                  </Box>
                </Typography>
              );
            })}
          </Stack>
        </Box>

        <TextField
          placeholder="Add Description Summary"
          value={packageFormData.description}
          multiline
          rows={4}
          fullWidth
          variant="outlined"
          sx={{
            mt: 2,
            borderRadius: "12px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              backgroundColor: "#F9F9F9",
              "& fieldset": {
                borderColor: "#ddd" // default gray
              },
              "&:hover fieldset": {
                borderColor: "#bbb" // darker gray on hover
              },
              "&.Mui-focused fieldset": {
                borderColor: theme.palette.primary.main, // ✅ theme primary
                borderWidth: "1.5px"
              }
            }
          }}
          onChange={(e: any) => {
            setPackageFormData(prev => ({
              ...prev,
              description: e.target.value
            }));
          }}
        />
      </Stack>
    </CustomDialogMui>
  );
};

export default CreatePackageConfirmationModal;
