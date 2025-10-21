import React, { useState } from "react";
import CustomDialogMui from "@saleor/components/CustomDialogMui/CustomDialogMui";
import SearchBarMui from "@saleor/components/SearchBarMui/SearchBarMui";
import ButtonMui from "@saleor/components/ButtonMui/ButtonMui";
import { Box, Checkbox, Stack, Typography } from "@mui/material";
import { useStores } from "../queries";

const SelectStoreModal = ({
  open,
  handleClose,
  saveButtonHandler,
  createPackageLoading,
  setPackageFormData
}) => {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const { data: stores, loading: storesLoading } = useStores({
    variables: {
      first: 50
    }
  });

  const filteredStores = stores?.clients?.edges?.filter(
    ({ node }) =>
      node?.clientName?.toLowerCase()?.includes(search.toLowerCase()) ||
      node?.clientCode?.toLowerCase()?.includes(search.toLowerCase())
  );

  const handleToggle = (id: string) => {
    setSelected(prev => {
      let updated: string[];

      if (prev.includes(id)) {
        updated = prev.filter(s => s !== id);
      } else {
        updated = [...prev, id];
      }

      // compute packageStatusUpdateInput
      let active = true;
      let inclusion: "ALL" | "INCLUDE" | null = null;
      let clientIds: string[] = [];

      if (updated.includes("no-store")) {
        // no store clicked
        active = false;
        inclusion = "ALL";
        clientIds = [];
      } else if (updated.includes("all-stores")) {
        // all stores clicked
        active = true;
        inclusion = "ALL";
        clientIds = []; // no need to send individual ids
      } else if (updated.length > 0) {
        // some specific stores selected
        active = true;
        inclusion = "INCLUDE";
        clientIds = updated;
      } else {
        // nothing selected
        active = true;
        inclusion = null;
        clientIds = [];
      }

      setPackageFormData(prev => ({
        ...prev,
        packageStatusUpdateInput: {
          active,
          clientIds,
          inclusion
        }
      }));

      return updated;
    });
  };

  return (
    <CustomDialogMui
      open={open}
      handleClose={handleClose}
      title="Select Store"
      actions={
        <>
          <ButtonMui buttonType="secondary" onClick={handleClose} disabled={createPackageLoading}>
            Cancel
          </ButtonMui>
          <ButtonMui
            buttonType="primary"
            onClick={saveButtonHandler}
            disabled={createPackageLoading}
          >
            Save
          </ButtonMui>
        </>
      }
    >
      <Stack spacing={2}>
        <SearchBarMui
          placeholder="Search Store by Code , name , address"
          endText={`${selected.length} store selected`}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {storesLoading ? (
          <>Loading</>
        ) : (
          <>
            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Box>
                <Typography fontWeight={600}>No Store</Typography>
                <Typography variant="body2" color="text.secondary">
                  No store will be selected
                </Typography>
              </Box>
              <Checkbox
                checked={selected.includes("no-store")}
                onChange={() => handleToggle("no-store")}
                sx={{
                  "&.Mui-checked": { color: "#E26A2C" }
                }}
              />
            </Stack>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="space-between"
            >
              <Box>
                <Typography fontWeight={600}>All Stores</Typography>
                <Typography variant="body2" color="text.secondary">
                  (Will be Applicable For All Stores)
                </Typography>
              </Box>
              <Checkbox
                checked={selected.includes("all-stores")}
                onChange={() => handleToggle("all-stores")}
                sx={{
                  "&.Mui-checked": { color: "#E26A2C" }
                }}
              />
            </Stack>

            {filteredStores?.map(store => (
              <Stack
                key={store?.node?.id}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
              >
                <Box>
                  <Typography fontWeight={600}>
                    {store?.node?.clientCode} - {store?.node?.clientName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {store?.node?.storeAddress?.streetAddress1}
                  </Typography>
                </Box>
                <Checkbox
                  checked={selected.includes(store?.node?.id)}
                  onChange={() => handleToggle(store?.node?.id)}
                  sx={{
                    "&.Mui-checked": { color: "#E26A2C" }
                  }}
                />
              </Stack>
            ))}
          </>
        )}
      </Stack>
    </CustomDialogMui>
  );
};

export default SelectStoreModal;
