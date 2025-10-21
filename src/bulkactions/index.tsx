import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { asSortParams } from "@saleor/utils/sort";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import { actionSectionUrl, BulkLogsListUrlSortField } from "./urls";
import { Action } from "./views/Action";

const BulkActions: React.FC<RouteComponentProps<{}>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params = asSortParams(
    qs,
    BulkLogsListUrlSortField, // Sort fields
    BulkLogsListUrlSortField.created, // apply sorting on date created on first time loading
    false // By default applying sorting in descending order
  );

  return <Action params={params} />;
};

// interface CollectionDetailsRouteProps {
//   id: string;
// }
// const CollectionDetails: React.FC<RouteComponentProps<
//   CollectionDetailsRouteProps
// >> = ({ location, match }) => {
//   const qs = parseQs(location.search.substr(1));
//   const params: CollectionUrlQueryParams = qs;
//   return (
//     <CollectionDetailsView
//       id={decodeURIComponent(match.params.id)}
//       params={params}
//     />
//   );
// };

const Component = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.bulkActions)} />
      <Switch>
        <Route exact path={actionSectionUrl} component={BulkActions} />
        {/* <Route path={collectionPath(":id")} component={CollectionDetails} />
        <Route exact path={collectionAddPath} component={CollectionCreate} /> */}
      </Switch>
    </>
  );
};
export default Component;
