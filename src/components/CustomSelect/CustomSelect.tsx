import { useTheme } from "@material-ui/core";
import {
  Box,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  SelectProps,
  styled,
  TextField,
  Typography,
  Radio
} from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import React, { useState } from "react";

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
  },
  
});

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
      height: "48px",
      borderRadius: "8px",
      boxSizing: "border-box",
      padding: "14px 12px",
      color: "#737373",
      "&:active": {
        boxShadow: "none",
        borderColor: "#000"
      },
      "&:focus": {
        boxShadow: "unset"
      }
    },
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(220, 223, 228, 1)" // Default border color
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.main // Hover border color
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.main // Focused border color
    },
    "&.MuiOutlinedInput-root": {
      boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
      borderRadius: "8px" // Subtle shadow
    },
    "&:hover": {
      boxShadow: "0px 2px 6px rgba(0, 0, 0, 0.15)" // Slightly stronger shadow on hover
    },
    "&.Mui-focused": {
      boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.2)" // Stronger shadow when focused
    }
  };
});

interface CustomSelectProps {
  inputLabel: string;
  options: string[] | Array<{ key: string; value: string }>;
  borderRadius: string;
  searchable?: boolean;
  onSearchChange?: (value: string) => void;
  handleOnClose?: () => void;
  loading: boolean;
  dropdownIcon?: React.ReactNode;
}

type Props = CustomSelectProps & SelectProps;
type Option = string | { key: string; value: string };

const  getOptionLabel = (option: Option): string =>
  typeof option === "object" ? option.key : option;
const getOptionValue = (option: Option): string =>
  typeof option === "object" ? option?.value ?? "" : option;

const CustomSelect = ({
  inputLabel,
  options,
  borderRadius,
  searchable = false,
  onSearchChange,
  handleOnClose,
  loading = false,
  ...props
}: Props) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const theme = useTheme();
  const defaultValue =
    typeof props.value === "object" && props.value !== null
      ? (props.value as any).value
      : (props.value as string);
  return (
    <StyledFormControl variant="outlined" fullWidth>
      {inputLabel && (
        <InputLabel
          style={{ fontSize: "0.9rem" }}
          sx={{ color: "inherit", "&.Mui-focused": { color: "inherit" }}}
          id="demo-simple-select-label"
        >
          <Typography color="#949494">{inputLabel}</Typography>
        </InputLabel>
      )}

      <StyledSelect
        value={defaultValue}
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        label={inputLabel}
        renderValue={selected => {
          if (!selected) return null;
          const match = options.find(o => getOptionValue(o) === selected);
          return match ? getOptionLabel(match) : selected;
        }}
        inputProps={{ shrink: false }}
        onClose={() => {
          setSearchTerm("");
          onSearchChange?.("");
          handleOnClose?.();
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              borderRadius: "12px",
              bgcolor: "rgba(244, 244, 244, 1)",
              boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
              border: "2px solid rgba(231, 231, 231, 1)",
              p: 1,
              mt: 1,
              maxWidth: { xs: "75% !important", sm: "auto" }, // Set min-width to 75% for mobile devices
              maxHeight: { xs: "65% !important", sm: "auto" } 
            }
          },
          anchorOrigin: { vertical: "bottom", horizontal: "left" },
          transformOrigin: { vertical: "top", horizontal: "left" }
        }}
        {...props}

         IconComponent={
          props.dropdownIcon
            ? (iconProps) => {
                const Icon = props.dropdownIcon!;
                return <Icon {...iconProps} size={20} weight={"bold"} color={'#000'} style={{ marginRight: "10px", cursor: "pointer" }} />;
              }
            : undefined // fallback to default MUI arrow
        }
      >
        {searchable && (
          <Box sx={{ padding: "8px 12px" }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search..."
              value={searchTerm}
              onChange={e => {
                const v = e.target.value;
                setSearchTerm(v);
                onSearchChange?.(v);
              }}
              InputLabelProps={{ shrink: false }}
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
                  "& fieldset": { border: "1px solid rgba(220, 223, 228, 1)" },
                  "&:hover fieldset": {
                    borderColor: theme.palette.primary.main
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: theme.palette.primary.main
                  }
                },
                "& .MuiOutlinedInput-input": {
                  padding: "10px 14px 10px 0px"
                }
              }}
            />
          </Box>
        )}

        {options.map((option: Option, idx: number) => {
          const val = getOptionValue(option);
          const label = getOptionLabel(option);
          const selected = val === defaultValue;
          return (
            <MenuItem
              key={idx}
              value={val}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: "rgba(244, 244, 244, 1)"
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "rgba(244, 244, 244, 1)"
                },
                "&:hover": {
                  backgroundColor: "rgba(244, 244, 244, 1)"
                },
                alignItems: "center",
                borderRadius: "8px",
                color: "rgba(108, 117, 125, 1)",
                display: "flex",
                mb: idx < options.length - 1 ? 1 : 0,
                px: 2,
                py: 1
              }}
            >
              <Radio
                checked={selected}
                sx={{
                  mr: 1,
                  color: "#D9D9D9",
                  "&.Mui-checked": {
                    color: theme.palette.primary.main,  
                    "& span > svg:first-of-type": {
                      fill: "#D9D9D9 !important"
                    }
                  }
                }}
              />
              {label}
            </MenuItem>
          );
        })}

        {!options.length && <MenuItem disabled>No results found</MenuItem>}
      </StyledSelect>
    </StyledFormControl>
  );
};

export default CustomSelect;
