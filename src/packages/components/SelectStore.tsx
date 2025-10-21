import React, { useMemo, useState } from "react";
import {
  Button,
  Menu,
  MenuItem,
  Typography,
  CircularProgress
} from "@mui/material";
import { useStoreListQuery } from "../queries";
import useUser from "../../hooks/useUser";
import { globalFonts } from "@saleor/theme";

interface SelectStoreProps {
  label?: string;
  useGlobalStore?: boolean; 
  value?: any;            
  onChange?: (store: any) => void; 
  buttonVariant?: "outlined" | "contained" | "text";
  buttonSx?: object;        
  typographySx?: object;   
}

export const SelectStore: React.FC<SelectStoreProps> = ({
  label = "Select Store",
  useGlobalStore = false,
  value,
  onChange,
  buttonVariant = "outlined",
  buttonSx,
  typographySx
}) => {
  const { store: globalStore, updateStore } = useUser();
  const [localStore, setLocalStore] = useState<any>(null);
  const store = useGlobalStore ? globalStore : value || localStore;

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [searchStore, setSearchStore] = useState<string>("");

  const { data: storeListing, loading } = useStoreListQuery({
    displayLoader: true,
    variables: {
      first: 10,
      filter: searchStore ? { search: searchStore } : {}
    }
  });

  const storeList = useMemo(
    () =>
      storeListing?.clients?.edges?.map(
        (item) => `${item?.node?.clientCode} (${item?.node?.clientName})`
      ) || [],
    [storeListing]
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) =>
    setAnchorEl(event.currentTarget);

  const handleClose = () => {
    setAnchorEl(null);
    setSearchStore("");
  };

  const handleSelect = (value: string) => {
    const storeCode = value?.split(" (")[0];
    const selectedStoreNode =
      storeListing?.clients?.edges?.find(
        (item) => item?.node?.clientCode === storeCode
      )?.node;

    if (selectedStoreNode) {
      if (useGlobalStore) {
        updateStore(selectedStoreNode);
      } else {
        setLocalStore(selectedStoreNode);
        onChange?.(selectedStoreNode);
      }
    }
    handleClose();
  };

  const selectedStore = store
    ? `${store?.clientCode} (${store?.clientName})`
    : label;

  return (
    <>
      <Button
        variant={buttonVariant}
        onClick={handleClick}
        sx={{
          height: "30px",
          padding: "6px 12px",
          borderRadius: "20px",
          background: "#fff",
          borderColor: "#000",
          textTransform: "none",
          "&:hover": { background: "#f5f5f5" },
          ...buttonSx  
        }}
      >
        <Typography
          sx={{
            fontSize: "10px",
            fontWeight: 600,
            fontFamily: `${globalFonts.poppins} !important`,
            color: "#000 !important",
            ...typographySx 
          }}
        >
          {selectedStore}
        </Typography>
      </Button>

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        {loading ? (
          <MenuItem>
            <CircularProgress size={16} />
            <Typography sx={{ ml: 1 }}>Loading...</Typography>
          </MenuItem>
        ) : (
          storeList.map((storeName, idx) => (
            <MenuItem key={idx} onClick={() => handleSelect(storeName)}>
              {storeName}
            </MenuItem>
          ))
        )}
      </Menu>
    </>
  );
};
