import { sectionNames } from "@saleor/intl";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { asSortParams } from "@saleor/utils/sort";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import { getArrayQueryParam } from "../utils/urls";
import {
  archiveListPath,
  ArchiveListUrlQueryParams,
  ArchiveListUrlSortField,
  archivePath,
  ArchiveUrlQueryParams
} from "./urls";
import ArchiveDetailsComponent from "./views/ArchiveDetails";
import ArchiveListComponent from "./views/ArchiveList";

const ArchiveList: React.FC<RouteComponentProps<any>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: ArchiveListUrlQueryParams = asSortParams(
    qs,
    ArchiveListUrlSortField,
    ArchiveListUrlSortField.date,
    false
  );
  return <ArchiveListComponent params={params} />;
};

const ArchiveDetails: React.FC<RouteComponentProps<any>> = ({
  location,
  match
}) => {
  const qs = parseQs(location.search.substr(1));
  const params: ArchiveUrlQueryParams = qs;

  return (
    <ArchiveDetailsComponent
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
      <WindowTitle title={intl.formatMessage(sectionNames.archives)} />
      <Switch>
        <Route exact path={archiveListPath} component={ArchiveList} />
        <Route path={archivePath(":id")} component={ArchiveDetails} />
      </Switch>
    </>
  );
};

export default Component;
