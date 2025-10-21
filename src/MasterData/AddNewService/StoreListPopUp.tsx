import React, { useState, useMemo } from "react";
import {
  Box,
  Stack,
  Typography,
  TextField,
  ListItem,
  ListItemText,
  CircularProgress,
  FormControlLabel,
  Radio,
  RadioGroup,
  InputAdornment
} from "@mui/material";
import debounce from "lodash/debounce";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import { makeStyles } from "@material-ui/core";
import { useStoreListDetailedQuery } from "../../_CommonComponents/NavbarNewUi/queriesStoreList";
import { MagnifyingGlass as MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";

interface Store {
  id: string;
  clientCode: string;
  clientName: string;
  storeAddress?: {
    city?: string;
    postalCode?: string;
    streetAddress1?: string;
    streetAddress2?: string;
    countryArea?: string;
  };
}

interface OpenDialogProps {
  enable: boolean;
  title?: string | null;
  message?: string | null;
  dialog: string | null;
  submit?: () => void;
  closeDialog?: () => void;
  props?: Record<string, any>;
}

interface StoreListPopUpProps {
  openDialog: OpenDialogProps;
  setOpenDialog: React.Dispatch<React.SetStateAction<OpenDialogProps>>;
  handleClose: () => void;
  setSelectedStores: React.Dispatch<React.SetStateAction<Store[]>>;
  selectedStores: Store[];
}

const useStyles = makeStyles({
  buttonStyling: {
    padding: "0.5rem 0.1rem !important",
    borderRadius: "0.7rem !important",
    fontSize: "0.9rem !important"
  }
});

const StoreListPopUp: React.FC<StoreListPopUpProps> = ({
  openDialog,
  handleClose,
  setSelectedStores,
  selectedStores
}) => {
  const classes = useStyles();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStoreIds, setSelectedStoreIds] = useState<string[]>(
    selectedStores.map(s => s.id)
  );

  // ✅ Debounced search logic
  const debouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value);
      }, 500),
    []
  );

  const { data: storeListing, loading, error } = useStoreListDetailedQuery({
    displayLoader: true,
    variables: {
      first: 50,
      filter: searchTerm ? { search: searchTerm } : {}
    }
  });

  const stores: Store[] =
    storeListing?.clients?.edges?.map((e: any) => ({
      id: e.node.id,
      clientCode: e.node.clientCode,
      clientName: e.node.clientName,
      storeAddress: e.node.storeAddress
    })) || [];

  const filteredStores = useMemo(() => {
    // return all stores when nothing is searched
    if (!searchTerm || !searchTerm.trim()) return stores;

    const normalize = (s = "") =>
      s
        .toString()
        .toLowerCase()
        // replace any non-alphanumeric char (like '-') with a space
        .replace(/[^a-z0-9]+/g, " ")
        .trim();

    // split query into tokens and remove empty tokens
    const tokens = normalize(searchTerm)
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length === 0) return stores;

    return stores.filter(store => {
      const searchable = [
        `${store.clientCode} '-' ${store.clientName}`,
        store.storeAddress?.streetAddress1,
        store.storeAddress?.streetAddress2,
        store.storeAddress?.city,
        store.storeAddress?.postalCode,
        store.storeAddress?.countryArea
      ]
        .filter(Boolean)
        .join(" ");

      const normalizedSearchable = normalize(searchable);

      // require that every token exists somewhere in the normalized searchable string
      return tokens.every(t => normalizedSearchable.includes(t));
    });
  }, [searchTerm, stores]);

  const handleSubmit = () => {
    const selected = stores.filter(s => selectedStoreIds.includes(s.id));
    setSelectedStores(selected);
    handleClose();
  };

  return (
    <CustomDialogMui
      open={openDialog?.enable}
      title={
        <Typography fontSize={20} fontFamily="Poppins" fontWeight={600}>
          Select Store
        </Typography>
      }
      handleClose={handleClose}
      actions={
        <Stack direction="row" spacing={2} sx={{ mt: 2, mb: 1 }}>
          <ButtonMui
            variant="outlined"
            onClick={handleClose}
            className={classes.buttonStyling}
            sx={{
              backgroundColor: "white",
              color: "black",
              border: "1px solid black",
              minWidth: "90px",
              "&:hover": { backgroundColor: "#fff", border: "1px solid black" }
            }}
          >
            Cancel
          </ButtonMui>

          <ButtonMui
            variant="contained"
            onClick={handleSubmit}
            className={classes.buttonStyling}
            sx={{ minWidth: "90px" }}
          >
            Save
          </ButtonMui>
        </Stack>
      }
      sx={{
        "& .MuiPaper-root": {
          borderRadius: "20px",
          border: "2px solid #E7E7E7",
          minWidth: { md: "27rem" },
          maxWidth: "40rem",
          display: "flex",
          flexDirection: "column"
        },
        "& .MuiDialogTitle-root": { marginBottom: "0.25rem" },
        "& .MuiDialogContent-root": {
          paddingTop: "0.5rem",
          paddingBottom: "1rem"
        },
        "& .MuiListItem-root": { paddingLeft: 1, paddingRight: 0 }
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 0,
          pb: 2
        }}
      >
        <TextField
          placeholder="Search Store by Code, name, address"
          variant="outlined"
          fullWidth
          onChange={e => debouncedSearch(e.target.value)} // ✅ Debounced search call
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <MagnifyingGlassIcon width={20} height={20} />
              </InputAdornment>
            )
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "12px",
              height: 40,
              fontSize: "14px",
              fontWeight: 400,
              marginBottom: 1,
              "& fieldset": { borderColor: "black" },
              "&:hover fieldset": { borderColor: "#E77A50" },
              "&.Mui-focused fieldset": { borderColor: "black" }
            }
          }}
        />

        <Box
          sx={{
            flex: 1,
            width: "100%",
            overflowY: "auto",
            borderRadius: "8px"
          }}
        >
          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              minHeight="200px"
            >
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color="error" textAlign="center" p={3}>
              Error loading stores
            </Typography>
          ) : searchTerm.trim() && filteredStores.length === 0 ? (
            // 🔥 Only show this when searching AND no matches
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              minHeight="200px"
              py={4}
            >
              <Typography color="text.secondary">
                No stores available
              </Typography>
            </Box>
          ) : (
            <RadioGroup
              value={selectedStoreIds[0] || ""}
              onChange={e => {
                const selectedValue = e.target.value;
                setSelectedStoreIds(
                  selectedStoreIds[0] === selectedValue ? [] : [selectedValue]
                );
              }}
            >
              {filteredStores.map(store => {
                const address = store.storeAddress
                  ? `${store.storeAddress.streetAddress1 || ""} ${store
                      .storeAddress.streetAddress2 || ""}, ${store.storeAddress
                      .city || ""}, ${store.storeAddress.postalCode ||
                      ""}, ${store.storeAddress.countryArea || ""}`
                  : "No address available";

                return (
                  <ListItem
                    key={store.id}
                    onClick={() =>
                      setSelectedStoreIds(
                        selectedStoreIds[0] === store.id ? [] : [store.id]
                      )
                    }
                    sx={{
                      cursor: "pointer",
                      py: 0,
                      px: 0.5,
                      minHeight: "28px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingLeft: "1.4px !important"
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography
                          fontWeight={600}
                          fontSize="14px"
                          fontFamily="Poppins"
                        >
                          {store.clientCode} – {store.clientName}
                        </Typography>
                      }
                      secondary={
                        <Typography fontSize="12px" color="text.secondary">
                          {address}
                        </Typography>
                      }
                    />
                    <FormControlLabel
                      control={
                        <Radio
                          value={store.id}
                          checked={selectedStoreIds[0] === store.id}
                          sx={{
                            ml: "auto",
                            p: 0,
                            color: "#D9D9D9",
                            "&.Mui-checked": {
                              color: "rgba(231, 122, 80, 1)",
                              "& span > svg:first-of-type": {
                                fill: "#D9D9D9 !important"
                              }
                            }
                          }}
                        />
                      }
                      label={undefined}
                      sx={{ m: 0 }}
                    />
                  </ListItem>
                );
              })}
            </RadioGroup>
          )}
        </Box>
      </Box>
    </CustomDialogMui>
  );
};

export default StoreListPopUp;
