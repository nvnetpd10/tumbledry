import { useTheme } from "@material-ui/core";
import {
  Box,
  FormControl,
  InputAdornment,
  ListItemIcon,
  MenuItem,
  Radio,
  Select,
  SelectChangeEvent,
  TextField,
  Typography
} from "@mui/material";
import { CaretDown, MagnifyingGlass } from "@phosphor-icons/react";
import * as React from "react";

import { truncateString } from "../../misc";
import { globalFonts } from "../../theme";

interface CustomSelectProps {
  label: string;
  items: Record<string, string> | string[];
  tempValue: string | null;
  setTempValue: (value: string | null) => void;
  onSearchChange?: (value: string | null) => void;
  onChange?: (value: string | null) => void;
  loading?: boolean;
  parentOnClose?: () => void;
}

const ITEM_HEIGHT = 55;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 240,
      maxWidth: "90vw",
      borderRadius: 8,
      padding: "0.25rem 0",
      whiteSpace: "normal",
      wordBreak: "break-word",
      overflowWrap: "anywhere"
    }
  }
};

const MobileFilterSelectMui = ({
  label,
  items,
  tempValue,
  setTempValue,
  onSearchChange,
  parentOnClose,
  loading,
  onChange
}: CustomSelectProps) => {
  const [open, setOpen] = React.useState(false);
  const [searchText, setSearchText] = React.useState("");
  const theme = useTheme();

  const normalizedItems: Array<{
    label: string;
    value: string | null;
  }> = Array.isArray(items)
    ? items.map(item => ({
        label: item,
        value: item === "All" ? null : item
      }))
    : Object.entries(items).map(([label, value]) => ({
        label,
        value: label === "All" ? null : value
      }));

  const rawValue = tempValue === null ? "All" : tempValue;

  const selectedLabel =
    rawValue === null
      ? "All"
      : normalizedItems.find(item => item.value === rawValue)?.label || "";

  return (
    <FormControl fullWidth>
      <Select
        style={{ width: "100%" }}
        displayEmpty
        value={rawValue ?? ""}
        open={open}
        onClose={() => {
          setOpen(false);
          parentOnClose?.();
          setSearchText("");
        }}
        onOpen={() => setOpen(true)}
        onChange={(event: SelectChangeEvent<string>) => {
          const selectedValue =
            event.target.value === "" ? null : event.target.value;
          setTempValue?.(selectedValue);
          onChange?.(selectedValue);
        }}
        renderValue={() => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center"
            }}
          >
            <Typography
              sx={{ color: "#555E67", fontSize: "0.9rem", fontWeight: 500, fontFamily: `${globalFonts.geist} !important`,
               }}
            >
              {label}
              {selectedLabel ? ":" : ""}
            </Typography>
            {selectedLabel && (
              <Typography
                sx={{
                  color: "#555E67",
                  fontSize: "0.9rem",
                  fontWeight: 500,
                  fontFamily: `${globalFonts.geist} !important`,
                  ml: 1
                }}
              >
                {truncateString(selectedLabel, 12)}
              </Typography>
            )}
          </Box>
        )}
        sx={{
          backgroundColor: "#FAFAFA",
          borderRadius: "12px",
          height: "48px",
          padding: "0 0 0 16px",
          width: "95%",
          border: "1px solid #ECECEC",
          "& fieldset": { border: "none" },
          "&:hover": {
            backgroundColor: "#F5F5F5"
          },
          display: "flex",
          alignItems: "center"
        }}
        // IconComponent={() => (
        //   <Box
        //     sx={{
        //       height: "100%",
        //       width: "48px",
        //       backgroundColor: "#F4F4F4",
        //       display: "flex",
        //       alignItems: "center",
        //       justifyContent: "center",
        //       borderTopRightRadius: "12px",
        //       borderBottomRightRadius: "12px"
        //     }}
        //   >
        //     <CaretDown size={20} color="#71717A" />
        //   </Box>
        // )}
        MenuProps={MenuProps}
      >
        <Box sx={{ padding: "8px 12px" }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search..."
            value={searchText}
            onClick={e => e.stopPropagation()}
            onKeyDown={e => e.stopPropagation()}
            onChange={event => {
              const val = event.target.value;
              setSearchText(val);
              onSearchChange?.(val);
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <MagnifyingGlass size={20} />
                </InputAdornment>
              )
            }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "8px",
                "& fieldset": { border: "1px solid rgba(220, 223, 228, 1)" },
                "&:hover fieldset": { borderColor: theme.palette.primary.main },
                "&.Mui-focused fieldset": {
                  borderColor: theme.palette.primary.main
                }
              },
              "& .MuiOutlinedInput-input": { padding: "10px 14px 10px 0px" }
            }}
          ></TextField>
        </Box>
        {normalizedItems.length > 0 ? (
          normalizedItems.map(({ label, value }) => (
            <MenuItem key={label} value={value}>
              <ListItemIcon>
                <Radio
                  checked={value === rawValue}
                  sx={{
                    color: "#E5733F",
                    "&.Mui-checked": { color: "#E5733F" }
                  }}
                />
              </ListItemIcon>
              <Typography
                sx={{
                  color: rawValue === value ? "#E5733F" : "black",
                  wordBreak: "break-word"
                }}
              >
                {label}
              </Typography>
            </MenuItem>
          ))
        ) : (
          <MenuItem disabled>
            <Typography>No results found</Typography>
          </MenuItem>
        )}
      </Select>
    </FormControl>
  );
};

export default MobileFilterSelectMui;
