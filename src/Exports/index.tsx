import { sectionNames } from "@saleor/intl";
import { asSortParams } from "@saleor/utils/sort";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
// import { getArrayQueryParam } from "../utils/urls";
import {
  exportListPath,
  ExportListUrlQueryParams,
  ExportListUrlSortField
} from "./urls";
// import ArchiveDetailsComponent from "./views/ArchiveDetails";
import ExportListComponent from "./views/ExportList";

const ExportList: React.FC<RouteComponentProps<any>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: ExportListUrlQueryParams = asSortParams(
    qs,
    ExportListUrlSortField,
    ExportListUrlSortField.createdAt,
    false
  );
  return <ExportListComponent params={params} />;
};

const Component = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.exports)} />
      <Switch>
        <Route exact path={exportListPath} component={ExportList} />
      </Switch>
    </>
  );
};

export default Component;
