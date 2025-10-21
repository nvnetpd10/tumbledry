import { useTheme } from "@material-ui/core";
import {
  Box,
  Drawer,
  InputAdornment,
  ListItemIcon,
  Radio,
  TextField,
  Typography
} from "@mui/material";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import OutlinedInput from "@mui/material/OutlinedInput";
import Select, { SelectChangeEvent, SelectProps } from "@mui/material/Select";
import { CaretDown, CaretUp, MagnifyingGlass } from "@phosphor-icons/react";
import { truncateString } from "@saleor/misc";
import * as React from "react";

const ITEM_HEIGHT = 55;
const ITEM_PADDING_TOP = 8;

interface CustomSelectProps {
  label: string;
  items: Record<string, string> | string[];
  searchable?: boolean;
  onSearchChange?: (value: string) => void;
  handleOnClose?: () => void;
  loading?: boolean;
  parentOnClose?: () => void;
}

type Props = CustomSelectProps & SelectProps;

const FilterSelectMui = ({
  label,
  items,
  onSearchChange,
  loading = false,
  parentOnClose,
  searchable,
  width,
  ...props
}: Props & { width?: string | number }) => {
  const [searchText, setSearchText] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const theme = useTheme();

  const MenuProps = {
    PaperProps: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: width ?? 240,
        maxWidth: "90vw",
        borderRadius: 8,
        padding: "0.25rem 0",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "anywhere",
        fontFamily: "Poppins, sans-serif"
      }
    }
  };

  const normalizedItems: Array<{
    label: string;
    value: string | null;
  }> = Array.isArray(items)
    ? items.map(item => ({
        label: item,
        value: item
      }))
    : Object.entries(items).map(([label, value]) => ({
        label,
        value: value || ""
      }));

  const rawValue = props.value ?? null;

  const selectedLabel =
    normalizedItems.find(item => item.value === rawValue)?.label || "";

  return (
    <FormControl sx={{ minWidth: 120, maxWidth: "100%" }}>
      <Select
        displayEmpty
        value={rawValue ?? ""}
        open={open}
        onClose={() => {
          setOpen(false);
          setSearchText("");
          parentOnClose?.();
        }}
        onOpen={() => setOpen(true)}
        onChange={event => {
          const selectedValue = event.target.value;
          props.onChange?.({
            ...event,
            target: {
              ...event.target,
              value: selectedValue === null ? undefined : selectedValue
            }
          } as SelectChangeEvent<any>);
        }}
        renderValue={() => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              fontFamily: "Poppins, sans-serif"
            }}
          >
            {label && (
              <Typography
                sx={{
                  color: "black",
                  fontSize: "1rem",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                {label}
              </Typography>
            )}
            {label && selectedLabel && (
              <Typography
                sx={{
                  color: "black",
                  fontSize: "1rem",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                :
              </Typography>
            )}
            {selectedLabel && (
              <Typography
                sx={{
                  color: "#E5733F",
                  fontSize: "1rem",
                  fontWeight: 500,
                  fontFamily: "Poppins, sans-serif"
                }}
              >
                {label
                  ? truncateString(selectedLabel, 8)
                  : truncateString(selectedLabel, 14)}
              </Typography>
            )}
          </Box>
        )}
        MenuProps={MenuProps}
        // IconComponent={() =>
        //   open ? (
        //     <CaretUp size={32} onClick={() => setOpen(false)} />
        //   ) : (
        //     <CaretDown size={32} onClick={() => setOpen(true)} />
        //   )
        // }
        IconComponent={() => null}
        endAdornment={
          <Box
            sx={{ cursor: "pointer", display: "flex" }}
            onClick={e => {
              e.stopPropagation(); // stop MUI default
              setOpen(prev => !prev);
            }}
          >
            {open ? (
              <CaretUp size={18} weight="bold" />
            ) : (
              <CaretDown size={18} weight="bold" />
            )}
          </Box>
        }
        sx={{
          height: "40px",
          borderRadius: "0.5rem",
          padding: "8px 12px",
          display: "flex",
          maxWidth: "15rem",
          alignItems: "center",
          justifyContent: "space-between",
          "&:hover": { borderColor: "black", boxShadow: "none" },
          "&.Mui-focused": { borderColor: "black" },
          "& .MuiOutlinedInput-notchedOutline": {
            border: "2px solid black"
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.primary.main
          },
          "& .MuiOutlinedInput-input": {
            padding: "0px 10px 0px 0px !important"
          }
        }}
        {...props}
      >
        {/* Search Box */}
        {searchable !== false && (
          <Box sx={{ padding: "8px 12px" }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search..."
              value={searchText}
              onChange={event => {
                const val = event.target.value;
                setSearchText(val);
                onSearchChange?.(val);
              }}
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
                "& .MuiOutlinedInput-input": { padding: "10px 14px 10px 0px" }
              }}
            />
          </Box>
        )}

        {/* Options */}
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

export default FilterSelectMui;
