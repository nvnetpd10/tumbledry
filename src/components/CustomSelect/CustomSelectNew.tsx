import { useTheme } from "@material-ui/core";
import {
  Box,
  Checkbox,
  debounce,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  MenuList,
  Radio,
  Select,
  SelectProps,
  styled,
  TextField,
  Typography
} from "@mui/material";
import { MagnifyingGlass } from "@phosphor-icons/react";
import CustomLoader from "@saleor/components/CustomLoader/CustomLoader";
import { UseQueryResult } from "@saleor/hooks/makeQuery";
import useScrollableDialogStyle from "@saleor/styles/useScrollableDialogStyle";
import { isEqual } from "lodash";
import React, { useCallback, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroller";
import { CaretDown } from "@phosphor-icons/react";

// Styled FormControl
const StyledFormControl = styled(FormControl)({
  minWidth: 20,
  "& .MuiInputLabel-root": {
    color: "#000",
    fontSize: "16px",
    fontWeight: 500
  },
  "& .MuiOutlinedInput-root": {
    borderRadius: "8px"
  }
});

// Styled Select Component
const StyledSelect = styled(Select)<{
  isValueBackendValueSame?: boolean;
}>(({ isValueBackendValueSame }) => {
  const theme = useTheme();
  return {
    "& .MuiSelect-icon": {
      color: "#000000",
      right: "20px"
    },
    "& .MuiSelect-select": {
      boxShadow: "none",
      textTransform: "none",
      fontSize: "16px",
      lineHeight: 1.5,
      fontWeight: 500,
      borderRadius: "8px",
      padding: "14px 12px",
      color: "black",
      "&:active": {
        boxShadow: "none",
        borderColor: "#000"
      },
      "&:focus": {
        boxShadow: "unset"
      }
    },
    "& .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${
        isValueBackendValueSame ? theme.palette.primary.main : "#D1D1D1"
      } !important`
    },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      border: `1px solid ${theme.palette.primary.main} !important`
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      border: `2px solid ${theme.palette.primary.main} !important`
    },
    "&.MuiOutlinedInput-root": {
      borderRadius: "12px"
    },
    "&.Mui-disabled": {
      backgroundColor: "#E9E9E9"
    },
    "& .MuiSelect-select.Mui-disabled": {
      WebkitTextFillColor: "black"
    }
  };
});

// Styled component for nested menu items
const NestedMenuItem = styled(MenuItem)<{ level?: number }>(
  ({ theme, level = 0 }) => ({
    paddingLeft: level === 0 ? theme.spacing(2) : theme.spacing(6),
    position: "relative",
    minHeight: "48px",
    display: "flex",
    alignItems: "center",
    fontFamily: "Poppins",
    fontSize: "16px",
    fontWeight: 400,
    color: "#3E3E3E",
    "& .MuiTypography-root": {
      fontWeight: level === 0 ? 400 : 400,
      fontFamily: "Poppins",
      fontSize: "16px",
      color: "#3E3E3E"
    },
    "&:not(:first-of-type)":
      level > 0
        ? {
            "&::before": {
              content: '""',
              position: "absolute",
              left: "33px",
              top: "0",
              bottom: "0",
              width: "2px",
              backgroundColor: "#E77A50"
            }
          }
        : {},
    "&:first-of-type":
      level > 0
        ? {
            "&::before": {
              content: '""',
              position: "absolute",
              left: "33px",
              top: "50%",
              bottom: "0",
              width: "2px",
              backgroundColor: "#E77A50"
            }
          }
        : {},
    "&:last-of-type":
      level > 0
        ? {
            "&::before": {
              content: '""',
              position: "absolute",
              left: "33px",
              top: "0",
              bottom: "50%",
              width: "2px",
              backgroundColor: "#E77A50"
            }
          }
        : {}
  })
);

interface CommonProps<TData = any, TVariables = any> {
  inputLabel?: string;
  options: string[] | Array<{ key: string; value: string; children?: any[] }>;
  borderRadius?: string;
  onSearchChange?: (value: string) => void;
  handleOnClose?: () => void;
  isCheckbox?: boolean;
  isRadio?: boolean;
  multiSelect?: boolean;
  infiniteScroll?: boolean;
  value: string[] | Array<{ key: string; value: string }>;
  queryFilter?: {};
  placeholder?: string;
  placeholderInMenu?: boolean;
  backendValue?: any;
  error?: object | null | string;
}

type SearchableSelectProps<TData = any, TVariables = any> = {
  searchable: true;
  queryObject: UseQueryResult<TData, TVariables>;
} & CommonProps<TData, TVariables>;

type NonSearchableSelectProps<TData = any, TVariables = any> = {
  searchable?: false;
  queryObject?: undefined;
} & CommonProps<TData, TVariables>;

export type CustomSelectProps<TData = any, TVariables = any> =
  | SearchableSelectProps<TData, TVariables>
  | NonSearchableSelectProps<TData, TVariables>;

type Props = CustomSelectProps & SelectProps;

type Option = string | { key: string; value: string; children?: any[] };

// Helper functions to get the label and value from an option
const getOptionLabel = (option: Option): string =>
  typeof option === "object" ? option?.key ?? "" : option;

const getOptionValue = (option: Option): string =>
  typeof option === "object" ? option?.value ?? "" : option;

// Helper function to check if a value exists anywhere in the options tree
const valueExistsInOptionsTree = (
  options: Option[],
  valueToFind: string
): boolean => {
  for (const option of options) {
    if (getOptionValue(option) === valueToFind) {
      return true;
    }
    if (typeof option === "object" && option.children && option.children.length > 0) {
      if (valueExistsInOptionsTree(option.children, valueToFind)) {
        return true;
      }
    }
  }
  return false;
};

const CustomSelectNew = ({
  inputLabel,
  options,
  value,
  borderRadius,
  queryObject,
  searchable = false,
  onSearchChange,
  handleOnClose,
  isCheckbox = false,
  isRadio = false,
  multiSelect = false,
  infiniteScroll = false,
  queryFilter,
  placeholder,
  placeholderInMenu,
  error,
  label,
  backendValue,
  ...props
}: Props) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const { loading } = queryObject || { loading: false };
  const theme = useTheme();
  const scrollableDialogClasses = useScrollableDialogStyle({});
  const scrollableRef = useRef(null);
  const rootQueryKey =
    !loading && queryObject?.data && typeof queryObject.data === "object"
      ? Object.keys(queryObject.data)[0] || null
      : null;
  const loadMore = queryObject?.loadMore;
  const pageInfo = queryObject?.data?.[rootQueryKey]?.pageInfo;
  const hasNextPage = pageInfo?.hasNextPage;
  let isBackendValuePresent =
    (backendValue === "" ? false : Boolean(backendValue)) ?? false;

  let isValueBackendValueSame = React.useMemo(() => {
    if (!isBackendValuePresent) {
      return false;
    }

    if (value == null && backendValue == null) {
      return true;
    }
    if (value == null || backendValue == null) {
      return false;
    }

    return isEqual(value, backendValue);
  }, [backendValue, value, isBackendValuePresent]);

  const processedOptions = useCallback(() => {
    if (value && Array.isArray(options) && searchable && Array.isArray(value)) {
      const isValidKeyValueArray = value.every(
        item =>
          item &&
          typeof item === "object" &&
          !Array.isArray(item) &&
          "key" in item &&
          "value" in item
      );

      if (!isValidKeyValueArray) {
        throw new Error(
          "Each item must be an object with 'key' and 'value' properties on searchable select"
        );
      }
      const updatedOptions = [...options];
      value.forEach(val => {
        const valValue = getOptionValue(val);
        // Only add if it doesn't exist anywhere in the options tree (including children)
        if (!valueExistsInOptionsTree(updatedOptions, valValue)) {
          updatedOptions.push(val);
        }
      });
      return updatedOptions;
    } else if (value && Array.isArray(options)) {
      const valueArray = Array.isArray(value) ? value : [value];
      const updatedOptions = [...options];
      valueArray.forEach(val => {
        const valValue = getOptionValue(val);
        // Only add if it doesn't exist anywhere in the options tree (including children)
        if (!valueExistsInOptionsTree(updatedOptions, valValue)) {
          updatedOptions.push(val);
        }
      });
      return updatedOptions;
    }
    return options;
  }, [value, options]);

  const finalOptions = processedOptions();
  const first = 10;

  const debouncedFetch = useCallback(
    debounce((searchValue: string) => {
      if (loadMore) {
        loadMore(
          (prevResult: any, nextResult: any) => ({
            ...nextResult
          }),
          {
            first,
            ...(searchValue?.length > 0 || queryFilter
              ? {
                  filter: {
                    ...(searchValue?.length > 0 && { search: searchValue }),
                    ...queryFilter
                  }
                }
              : {})
          }
        );
      }
    }, 300),
    [loadMore, queryFilter]
  );

  const handleSearchChange = (inputValue: string) => {
    debouncedFetch(inputValue);
  };

  const handleLoadMore = () => {
    if (loading) {
      return;
    }
    const endCursor = queryObject?.data?.[rootQueryKey]?.pageInfo?.endCursor;
    if (queryObject && queryObject.loadMore && endCursor && hasNextPage) {
      queryObject.loadMore(
        (prevResult: any, nextResult: any) => ({
          [rootQueryKey]: {
            ...nextResult?.[rootQueryKey],
            edges: [
              ...(prevResult?.[rootQueryKey]?.edges || []),
              ...(nextResult?.[rootQueryKey]?.edges || [])
            ]
          }
        }),
        {
          after: endCursor,
          ...(searchTerm?.length > 0 || queryFilter
            ? {
                filter: {
                  ...(searchTerm?.length > 0 && { search: searchTerm }),
                  ...queryFilter
                }
              }
            : {})
        }
      );
    }
  };

  // Function to render menu items recursively for nested structure
  const renderMenuItems = (options: Option[], level = 0) => {
    return options.map((option, index) => {
      const optionLabel = getOptionLabel(option);
      const optionValue = getOptionValue(option);
      const hasChildren =
        typeof option === "object" &&
        (option as any).children &&
        (option as any).children.length > 0;

      if (isCheckbox) {
        return (
          <React.Fragment key={optionValue}>
            <NestedMenuItem
              value={optionValue}
              level={level}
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
                px: 2,
                fontFamily: "Poppins",
                fontWeight: level === 0 ? 600 : 400
              }}
              onClick={e => {
                e.stopPropagation();
                const currentValue = value;
                let newValue;
                if (multiSelect) {
                  const currentValues = Array.isArray(currentValue)
                    ? [...currentValue.map(getOptionValue)]
                    : [];
                  const alreadySelected = currentValues.includes(optionValue);

                  newValue = alreadySelected
                    ? currentValues.filter(val => val !== optionValue)
                    : [...currentValues, optionValue];
                } else {
                  newValue = optionValue;
                }

                props.handleChange?.(
                  {
                    target: { value: newValue },
                    options: finalOptions
                  } as any,
                  null as any
                );
              }}
            >
              <Checkbox
                checked={
                  multiSelect || searchable
                    ? value?.some(val =>
                        typeof val === "object"
                          ? getOptionValue(val) === optionValue
                          : val === optionValue
                      )
                    : typeof value === "object"
                    ? getOptionValue(value) === optionValue
                    : value === optionValue
                }
                sx={{
                  ml: level > 0 ? 3 : 0,
                  color: theme.palette.primary.main,
                  "&.Mui-checked": {
                    color: theme.palette.primary.main
                  }
                }}
              />
              <Typography
                sx={{
                  fontFamily: "Poppins",
                  fontWeight: level === 0 ? 600 : 400
                }}
              >
                {optionLabel}
              </Typography>
            </NestedMenuItem>
            {hasChildren &&
              renderMenuItems((option as any).children, level + 1)}
          </React.Fragment>
        );
      }

      if (isRadio) {
        return (
          <React.Fragment key={optionValue}>
            <NestedMenuItem
              value={optionValue}
              level={level}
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
                py: 0,
                px: 2,
                fontFamily: "Poppins",
                fontWeight: level === 0 ? 600 : 400
              }}
              onClick={() => {
                const currentValue = value;
                let newValue;
                if (multiSelect) {
                  const currentValues = Array.isArray(currentValue)
                    ? [...currentValue.map(getOptionValue)]
                    : [];
                  const alreadySelected = currentValues.includes(optionValue);

                  newValue = alreadySelected
                    ? currentValues.filter(val => val !== optionValue)
                    : [...currentValues, optionValue];
                } else {
                  newValue = optionValue;
                }

                props.handleChange?.(
                  {
                    target: { value: newValue },
                    options: finalOptions
                  } as any,
                  null as any
                );
              }}
            >
              <Radio
                checked={
                  multiSelect || searchable
                    ? value?.some(val =>
                        typeof val === "object"
                          ? getOptionValue(val) === optionValue
                          : val === optionValue
                      )
                    : typeof value === "object"
                    ? getOptionValue(value) === optionValue
                    : value === optionValue
                }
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
              <Box
                sx={{
                  width: optionLabel.length > 15 ? "12rem" : "100%",
                  textOverflow: "ellipsis",
                  overflow: "hidden",
                  whiteSpace: "nowrap"
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Poppins",
                    fontWeight: level === 0 ? 600 : 400
                  }}
                >
                  {optionLabel}
                </Typography>
              </Box>
            </NestedMenuItem>
            {hasChildren &&
              renderMenuItems((option as any).children, level + 1)}
          </React.Fragment>
        );
      }

      // Default menu item (no checkbox or radio)
      return (
        <React.Fragment key={optionValue}>
          <NestedMenuItem
            value={optionValue}
            level={level}
            sx={{
              fontFamily: "Poppins",
              fontWeight: level === 0 ? 600 : 400
            }}
          >
            {optionLabel}
          </NestedMenuItem>
          {hasChildren && renderMenuItems((option as any).children, level + 1)}
        </React.Fragment>
      );
    });
  };

  return (
    <>
      {label ? (
        <Typography
          sx={{
            color: "black",
            mb: "0.3rem",
            fontSize: "16px",
            fontFamily: "Poppins",
            ...props.labelProps
          }}
        >
          {label}
          {props.isRequired && <span style={{ color: "#ED3939" }}> *</span>}
        </Typography>
      ) : (
        <></>
      )}
      <StyledFormControl variant="outlined" fullWidth>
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
            {inputLabel}
          </InputLabel>
        )}

        <StyledSelect
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          label={inputLabel}
          value={
            (multiSelect && Array.isArray(value) && searchable) ||
            (searchable && Array.isArray(value))
              ? value.map(opt => opt.value)
              : value
          }
          multiple={multiSelect}
          IconComponent={props => (
            <CaretDown {...props} size={18} weight="bold" />
          )}
          renderValue={selected => {
            if (!selected) {
              if (placeholder) {
                return (
                  <span
                    style={{
                      fontFamily: "Poppins",
                      ...props.placeholderStyling
                    }}
                  >
                    {placeholder}
                  </span>
                );
              }
              return null;
            }
            if (selected?.length === 0 && placeholder) {
              return <span>{placeholder}</span>;
            }
            if (multiSelect && Array.isArray(selected)) {
              return selected
                .map(value => {
                  // Flatten all options including children to find the match
                  const findAllOptions = (opts: Option[]): Option[] => {
                    let all: Option[] = [];
                    opts.forEach(opt => {
                      all.push(opt);
                      if (typeof opt === "object" && (opt as any).children) {
                        all = all.concat(findAllOptions((opt as any).children));
                      }
                    });
                    return all;
                  };

                  const allOptions = findAllOptions(finalOptions);
                  const match = allOptions.find(
                    option => getOptionValue(option) === value
                  );
                  return match ? getOptionLabel(match) : value;
                })
                .join(", ");
            } else if (finalOptions) {
              if (searchable) {
                return selected
                  .map(value => {
                    const findAllOptions = (opts: Option[]): Option[] => {
                      let all: Option[] = [];
                      opts.forEach(opt => {
                        all.push(opt);
                        if (typeof opt === "object" && (opt as any).children) {
                          all = all.concat(
                            findAllOptions((opt as any).children)
                          );
                        }
                      });
                      return all;
                    };

                    const allOptions = findAllOptions(finalOptions);
                    const match = allOptions.find(
                      option => getOptionValue(option) === value
                    );
                    return match ? getOptionLabel(match) : value;
                  })
                  .join(", ");
              } else {
                const match = finalOptions?.find(
                  option => getOptionValue(option) === selected
                );
                return match ? getOptionLabel(match) : selected;
              }
            }
            return selected;
          }}
          onClose={() => {
            setSearchTerm("");
            if (handleOnClose) {
              handleOnClose();
            }
            if (searchable && loadMore) {
              handleSearchChange("");
            }
          }}
          displayEmpty={searchable || Boolean(placeholder)}
          MenuProps={{
            PaperProps: {
              sx: {
                fontFamily: "Poppins",
                fontSize: "16px",
                fontWeight: 400,
                color: "#3E3E3E",
                borderRadius: "12px",
                bgcolor: "rgba(244, 244, 244, 1)",
                boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                border: "2px solid rgba(231, 231, 231, 1)",
                mt: 1,
                "&::-webkit-scrollbar": {
                  width: "8px"
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "rgba(244, 244, 244, 1)",
                  borderRadius: "4px"
                },
                maxWidth: { xs: "72% !important", sm: "auto" },
                maxHeight: { xs: "60% !important", sm: "auto" }
              }
            },
            anchorOrigin: { vertical: "bottom", horizontal: "left" },
            transformOrigin: { vertical: "top", horizontal: "left" }
          }}
          isValueBackendValueSame={isValueBackendValueSame}
          {...props}
        >
          {searchable && (
            <Box sx={{ padding: "8px 12px" }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search..."
                value={searchTerm}
                onChange={event => {
                  const value = event.target.value;
                  if (value.trim() !== "" || value === "") {
                    setSearchTerm(value);
                    if (loadMore) {
                      handleSearchChange(value);
                    }
                  }
                }}
                onClick={e => e.stopPropagation()}
                onKeyDown={e => e.stopPropagation()}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <MagnifyingGlass size={20} />
                    </InputAdornment>
                  )
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",
                    "& fieldset": {
                      border: "1.6px solid rgba(220, 223, 228, 1)"
                    },
                    "&:hover fieldset": {
                      borderColor: theme.palette.primary.main
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: theme.palette.primary.main
                    }
                  },
                  "& .MuiOutlinedInput-input": {
                    padding: "10px 14px"
                  }
                }}
              />
            </Box>
          )}
          {infiniteScroll ? (
            <Box
              ref={scrollableRef}
              sx={{ overflowY: "auto", maxHeight: "10rem" }}
            >
              <InfiniteScroll
                pageStart={0}
                loadMore={handleLoadMore}
                hasMore={hasNextPage}
                useWindow={false}
                threshold={10}
                getScrollParent={() => scrollableRef.current}
                loader={
                  <Box
                    className={scrollableDialogClasses.loadMoreLoaderContainer}
                  >
                    <CustomLoader size={20} />
                  </Box>
                }
              >
                {placeholder && placeholderInMenu && (
                  <MenuItem value="" disabled>
                    {placeholder}
                  </MenuItem>
                )}
                {renderMenuItems(finalOptions)}
                {finalOptions?.length > 0 ? (
                  <Box></Box>
                ) : (
                  <MenuItem disabled>No results found</MenuItem>
                )}
              </InfiniteScroll>
            </Box>
          ) : (
            <Box>
              {placeholder && placeholderInMenu && (
                <MenuItem value="" disabled>
                  {placeholder}
                </MenuItem>
              )}
              {renderMenuItems(finalOptions)}
              {finalOptions?.length > 0 ? (
                <Box></Box>
              ) : (
                <MenuItem disabled>No results found</MenuItem>
              )}
            </Box>
          )}
        </StyledSelect>
      </StyledFormControl>
      {error && <Typography color="error">{error}</Typography>}
    </>
  );
};

export default CustomSelectNew;
