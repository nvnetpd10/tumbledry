import React from "react";
import { ListItem, ListItemText } from "@material-ui/core";
import {garmentlisting} from "@saleor/CreateOrder/types/garmentlisting";
import GarmentSearchListing from "./GarmentSearchListing";

const CreateOrderGarmentSearchList = ({
  listData,
  loading
}: {
  listData: garmentlisting;
  loading: boolean;
}) => {
  const garmentsList = listData?.garments?.edges;

  if (loading) {
    return (
      <ListItem>
        <ListItemText primary={"Loading..."} />
      </ListItem>
    );
  }
  if (garmentsList?.length) {
    return (
      <>
        {garmentsList?.map(item => (
          <GarmentSearchListing garmentData={item} />
        ))}
      </>
    );
  }
  return (
    <ListItem>
      <ListItemText primary={"No garments found"} />
    </ListItem>
  );
};

export default CreateOrderGarmentSearchList;