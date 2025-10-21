import React from "react";
import { parse as parseQs } from "qs";
import AllPickupDropOff from "./AllPickupDropOff";
import Pickup from "./Pickup";
import DropOff from "./DropOff";

const OrderDetailsRunner = ({ location }) => {
 
  const qs = parseQs(location.search.substr(1));
  const orderDetails = qs["order-details"] ;
  switch (orderDetails) {
    case "all":
      return <AllPickupDropOff location={location}/>;
    case "pickup":
      return <Pickup location={location} />;
    case "dropoff":
      return <DropOff location={location} />;

    default:
      return <AllPickupDropOff location={location}/>;
  }
};

export default OrderDetailsRunner;
