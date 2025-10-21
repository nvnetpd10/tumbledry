import { sectionNames } from "@saleor/intl";
// import { asSortParams } from "@saleor/utils/sort";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import { bannerAddPath, bannerListPath, BannerListUrlQueryParams, BannerDetailsUrlQueryParams, bannerDetailPath } from "./url";
import BannerListComponent from "./banner/views/BannerList";
import AddBanner from "./banner/views/AddBanner";
import BannerDetailsView from "./banner/views/EditBanner";
import { getArrayQueryParam } from "@saleor/utils/urls";

const BannerList: React.FC<RouteComponentProps<any>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: BannerListUrlQueryParams = qs
  return <BannerListComponent params={params} />;
};

interface BannerDetailsRouteProps {
  id: string;
}

export const BannerDetails: React.FC<RouteComponentProps<BannerDetailsRouteProps>> = ({
  match
}) => {
  const qs = parseQs(location.search.substr(1));
  const params: BannerDetailsUrlQueryParams = qs;
  return (
    <BannerDetailsView
      id={decodeURIComponent(match.params.id)}
      params={{
        ...params,
        ids: getArrayQueryParam(qs.ids)
      }}
    />
  );
};

const Component = () => {
  const intl = useIntl();
  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.banners)} />
      <Switch>
        <Route exact path={bannerListPath} component={BannerList} />
        <Route exact path={bannerAddPath} component={AddBanner} />
        <Route path={bannerDetailPath(":id")} component={BannerDetails} />
      </Switch>
    </>
  );
};

export default Component;
