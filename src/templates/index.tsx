import { sectionNames } from "@saleor/intl";
import { asSortParams } from "@saleor/utils/sort";
import { parse as parseQs } from "qs";
import React from "react";
import { useIntl } from "react-intl";
import { Route, RouteComponentProps, Switch } from "react-router-dom";

import { WindowTitle } from "../components/WindowTitle";
import {
  smsTemplateAddPath,
  smstemplatePath,
  templateAddPath,
  templateListPath,
  TemplateListUrlQueryParams,
  TemplateListUrlSortField,
  templatePath,
  TemplateUrlQueryParams,
  whatsapptemplatePath,
  WhatsappTemplateUrlQueryParams,
  whatsapTemplateAddPath,
  SmsTemplateUrlQueryParams
} from "./urls";
import TemplateCreate from "./views/TemplateCreate";
import TemplateListComponent from "./views/TemplateList";
import TemplateDetailsView from "./views/TemplateUpdate";
import WhatsappTemplateDetailsView from "./views/WhatsappTemplateUpdate";
import SmsTemplateDetailsView from "./views/SmsTemplateUpdate";
import Action from "./views/Action";
import WhatsappTemplateCreatePage from "./views/WhatsappTemplateCreate/WhatsappTemplateCreate";
import SmsTemplateCreate from "./views/SmsTemplateCreate/SmsTemplateCreate";

const TemplateList: React.FC<RouteComponentProps<any>> = ({ location }) => {
  const qs = parseQs(location.search.substr(1));
  const params: TemplateListUrlQueryParams = asSortParams(
    qs,
    TemplateListUrlSortField,
    TemplateListUrlSortField.createdDate,
    false
  );

  return <Action params={params} />;
};

interface TemplateDetailsRouteProps {
  id: string;
}
interface WhatsappTemplateDetailsRouteProps {
  id: string;
}
interface SmsTemplateDetailsRouteProps {
  id: string;
}
const TemplateDetails: React.FC<RouteComponentProps<
  TemplateDetailsRouteProps
>> = ({ location, match }) => {
  const qs = parseQs(location.search.substr(1));
  const params: TemplateUrlQueryParams = qs;
  return (
    <TemplateDetailsView
      id={decodeURIComponent(match.params.id)}
      params={params}
    />
  );
};
const WhatsappTemplateDetails: React.FC<RouteComponentProps<
  WhatsappTemplateDetailsRouteProps
>> = ({ location, match }) => {
  const qs = parseQs(location.search.substr(1));
  const params: WhatsappTemplateUrlQueryParams = qs;
  return (
    //isko change krna h
    <WhatsappTemplateDetailsView
      id={decodeURIComponent(match.params.id)}
      params={params}
    />
  );
};
const SmsTemplateDetails: React.FC<RouteComponentProps<
  SmsTemplateDetailsRouteProps
>> = ({ location, match }) => {
  const qs = parseQs(location.search.substr(1));
  const params: SmsTemplateUrlQueryParams = qs;
  return (
    <SmsTemplateDetailsView
      id={decodeURIComponent(match.params.id)}
      params={params}
    />
  );
};

const Component = () => {
  const intl = useIntl();

  return (
    <>
      <WindowTitle title={intl.formatMessage(sectionNames.templates)} />
      <Switch>
        <Route exact path={templateListPath} component={TemplateList} />
        <Route  path={whatsapTemplateAddPath} component={WhatsappTemplateCreatePage} />
        <Route  path={smsTemplateAddPath} component={SmsTemplateCreate} />
        <Route exact path={templateAddPath} component={TemplateCreate} />
        <Route path={whatsapptemplatePath(":id")} component={WhatsappTemplateDetails} />
        <Route path={smstemplatePath(":id")} component={SmsTemplateDetails} />
        <Route path={templatePath(":id")} component={TemplateDetails} />
      </Switch>
    </>
  );
};

export default Component;
