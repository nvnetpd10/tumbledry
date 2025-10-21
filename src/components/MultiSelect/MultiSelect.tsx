import { useTheme } from "@material-ui/core";
import {
  Box,
  Checkbox,
  FormControl,
  FormLabel,
  InputAdornment,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  styled,
  TextField,
  Typography
} from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import React, { FC, useState } from "react";

// Define the Option type
type Option = string | { key: string; value: string };

// Helper functions to get the label and value from an option
const getOptionLabel = (option: Option): string =>
  typeof option === "object" ? option?.key ?? "" : option;

const getOptionValue = (option: Option): string =>
  typeof option === "object" ? option?.value ?? "" : option;

// Styled Select Component
const StyledSelect = styled(Select)(() => {
  const theme = useTheme();
  return {
    "& .MuiSelect-select": {
      boxShadow: "none",
      textTransform: "none",
      fontSize: "16px",
      lineHeight: 1.5,
      fontWeight: 500,
      borderRadius: "8px",
      padding: "14px 12px",
      color: "#000",
      "&:active": {
        boxShadow: "none",
        borderColor: "#000"
      },
      "&:focus": {
        boxShadow: "unset"
      }
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(220, 223, 228, 1)"
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.main
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.main
    },
    "&.MuiOutlinedInput-root": {
      boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      borderRadius: "8px"
    },
    "&:hover": {
      boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)"
    },
    "&.Mui-focused": {
      boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)"
    }
  };
});

// Styled FormControl
const StyledFormControl = styled(FormControl)({
  minWidth: 120,
  "& .MuiInputLabel-root": {
    color: "#000",
    fontSize: "16px",
    fontWeight: 500
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px"
  }
});

// MultiSelect Component
interface MultiSelectProps {
  options: Option[];
  placeholder?: string;
  selectedValues?: string[]; // For object options, these are the option.value(s)
  onChange: (values: string[]) => void;
  searchable?: boolean; // Toggle for search box
  fullWidth?: boolean;
  label?: string;
  inputLabel?: string;
}

const MultiSelect: FC<MultiSelectProps> = ({
  options = [],
  selectedValues = [],
  onChange,
  searchable = false,
  fullWidth = false,
  label,
  inputLabel,
  ...props
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const theme = useTheme();
  // Determine if we are dealing with objects or strings
  const isObjectOptions =
    (options?.length ?? 0) > 0 && typeof options?.[0] === "object";

  // Filter options based on the search term using the label
  const filteredOptions =
    options?.filter(option =>
      getOptionLabel(option)
        ?.toLowerCase()
        ?.includes(searchTerm?.toLowerCase())
    ) || [];

  const handleChange = (event: SelectChangeEvent<unknown>) => {
    const values = (event.target.value as string[]) || [];
    onChange(values);
  };

  return (
    <Stack spacing={1}>
      {label && <FormLabel>{label}</FormLabel>}
      <StyledFormControl fullWidth={fullWidth} variant="outlined">
        {inputLabel && (
          <InputLabel
            style={{ fontSize: "0.9rem" }}
            sx={{
              color: "inherit",
              "&.Mui-focused": {
                color: "inherit"
              }
            }}
            id="demo-simple-select-label"
          >
            <Typography color="#949494">{inputLabel}</Typography>
          </InputLabel>
        )}
        <StyledSelect
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          label={inputLabel}
          multiple
          value={selectedValues ?? []}
          onChange={handleChange}
          renderValue={selected =>
            (selected as string[])?.length > 0
              ? isObjectOptions
                ? (selected as string[])
                    ?.map(value => {
                      // Find the matching option and use its key as label
                      const match = options?.find(
                        option => getOptionValue(option) === value
                      );
                      return match ? getOptionLabel(match) : value;
                    })
                    ?.join(", ")
                : (selected as string[])?.join(", ")
              : null
          }
          {...props}
        >
          {/* Search Box */}
          {searchable && (
            <Box sx={{ padding: "8px 12px" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                onClick={e => e.stopPropagation()}
                onKeyDown={e => e.stopPropagation()}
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
                    "& fieldset": {
                      border: "1px solid rgba(220, 223, 228, 1)"
                    },
                    "&:hover fieldset": {
                      borderColor: "#A5C700"
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#8CBF00"
                    }
                  }
                }}
              />
            </Box>
          )}
          {/* Options */}
          {filteredOptions?.map((option, index) => {
            const optionLabel = getOptionLabel(option);
            const optionValue = getOptionValue(option);
            return (
              <MenuItem key={index} value={optionValue}>
                <Checkbox
                  checked={selectedValues?.includes(optionValue)}
                  sx={{
                    color: theme.palette.primary.main, // Border color when unchecked
                    "&.Mui-checked": {
                      color: theme.palette.primary.main // Color when checked
                    }
                  }}
                />
                <ListItemText primary={optionLabel} />
              </MenuItem>
            );
          })}
        </StyledSelect>
      </StyledFormControl>
    </Stack>
  );
};

export default MultiSelect;
