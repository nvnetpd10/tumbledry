import { TextField } from "@mui/material";
import React from "react";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { SearchPageProps } from "../../types";
import InputAdornment from "@mui/material/InputAdornment";
import { useTheme } from "@material-ui/core/styles";

export interface SearchInputProps extends SearchPageProps {
  placeholder: string;
}

const SearchInput: React.FC<SearchInputProps> = ({
  initialSearch,
  onSearchChange,
  placeholder,
  ...props
}) => {
  const theme = useTheme();
  const [search, setSearch] = React.useState(initialSearch);
  React.useEffect(() => setSearch(initialSearch), [initialSearch]);

  // Debounce function
  const debounce = (func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout;
    return (...args: any[]) => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  const handleSearchChange = (event: React.ChangeEvent<any>) => {
    const value = event.target.value;
    setSearch(value);
    debouncedSearchChange(value);
  };

  const debouncedSearchChange = React.useMemo(
    () => debounce(onSearchChange, 1000),
    [onSearchChange]
  );

  return (
    <TextField
      variant="outlined"
      fullWidth
      value={search}
      onChange={handleSearchChange}
      {...props}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "8px"
        },
        "& .MuiOutlinedInput-root.Mui-focused": {
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.primary.main
          }
        }
      }}
      InputProps={{
        placeholder,
        startAdornment: (
          <InputAdornment position="start">
            <MagnifyingGlass size={28} color="black" />
          </InputAdornment>
        ),
        sx: {
          "& .MuiInputBase-input": {
            padding: "9.5px 12px" // adjust the padding here
          }
        }
      }}
    />
  );
};

SearchInput.displayName = "SearchInput";
export default SearchInput;
