import { ListItem, Stack, Typography } from "@mui/material";
import React from "react";
import ButtonMui from "../ButtonMui";
import { customerAddUrl } from "@saleor/customers/urls";
import { QuickSearchAction } from "./types";
import { useHistory } from "react-router";
import Skeleton from "@mui/material/Skeleton";

interface NavigatorDefaultProps {
  actions: QuickSearchAction[];
  query: string;
  loading: boolean;
  setVisibility: (state: boolean) => void;
}

const NavigatorDefault: React.FC<NavigatorDefaultProps> = props => {
  const { query, setVisibility } = props;
  
  if (props.loading) {
    return (
      <ListItem
        sx={{
          display: "block",
          borderTop: "1px solid lightgray"
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Skeleton variant="text" width={200} height={32} />
          <Skeleton
            variant="rectangular"
            width={90}
            height={36}
            sx={{ borderRadius: "12px" }}
          />
        </Stack>
      </ListItem>
    );
  }
  if (query.trim().length < 2) return <></>;
  return (
    <ListItem
      sx={{
        display: "block",
        background: "#FEF7ED",
        borderTop: "1px solid lightgray"
      }}
    >
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        <Typography sx={{ color: "#222", fontSize: "1rem" }}>
          Oops! No results found for <strong>{query}</strong>
        </Typography>
        {/* <ButtonMui
          sx={{
            fontWeight: "bold",
            fontSize: "0.9rem",
            borderRadius: "12px",
            padding: "8px 12px"
          }}
          onClick={() => {
            navigate.push(customerAddUrl({ customer_detail: query }));
            setVisibility(false);
          }}
          buttonType={"primary"}
        >
          Add Now
        </ButtonMui> */}
      </Stack>
    </ListItem>
  );
};

export default NavigatorDefault;
