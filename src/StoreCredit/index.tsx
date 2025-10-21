import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import { storeCreditPath, StoreCreditListUrlQueryParams } from "./urls";
import StoreCreditComponent from "./views/StoreCredit";


interface StoreCreditRouteParams {
  id: string;
}
const ShopMeta: React.FC<RouteComponentProps<StoreCreditRouteParams>> = ({ location, match }) => {
  const qs = parseQs(location.search.substr(1));
  const params: StoreCreditListUrlQueryParams = qs;
  console.log("out" , params.id)
  return <StoreCreditComponent 
  id={decodeURIComponent(match.params.id)}
  params={params} />;
};

const Component = () => {
    console.log("in")
  const intl = useIntl();

  return (
    <>
    
      {/* <WindowTitle title={intl.formatMessage(sectionNames.shopMeta)} /> */}
      <Switch>
        
        <Route exact path={storeCreditPath} component={ShopMeta} />
      </Switch>
    </>
  );
};

export default Component;
