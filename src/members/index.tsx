import { sectionNames } from "@saleor/intl";
import { asSortParams } from "@saleor/utils/sort";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import {
  memberListPath,
  CustomerListUrlQueryParams,
  CustomerListUrlSortField,
  memberAddPath
} from "./urls";
import MemberCreateView from "./views/MemberCreate";
import MemberListViewComponent from "./views/MemberList";

const MemberListView: React.FC<RouteComponentProps<{}>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: CustomerListUrlQueryParams = asSortParams(
    qs,
    CustomerListUrlSortField
  );

  return <MemberListViewComponent params={params} />;
};

export const MemberSection: React.FC<{}> = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.members)} />
      <Switch>
        <Route exact path={memberListPath} component={MemberListView} />
        <Route exact path={memberAddPath} component={MemberCreateView} />
      </Switch>
    </>
  );
};
