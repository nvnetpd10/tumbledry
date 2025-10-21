import { Button,Card, Container } from "@material-ui/core";
import PageHeader from "@saleor/components/PageHeader";
import { Tab, TabContainer } from "@saleor/components/Tab";
import useNavigator from "@saleor/hooks/useNavigator";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useHistory } from "react-router";

// import React from "react";
// import CreateImportSection from "../../bulkactions/components/CreateImportSection";
// import UpdateImportSection from "../../bulkactions/components/UpdateImportSection";
import { sectionNames } from "../../intl";
import CreateAllEvents from "../components/CreateAllEvents/CreateAllEvents";
import CreateSMSTemplates from "../components/CreateSMSTemplates/CreateSMSTemplates";
// import CreateWhatsappTemplates from "../components/CreateWhatsappTemplates";
import WhatsappTemplateList from "./WhatsappTemplateList";
import SmsTemplateList from "./SmsTemplateList";
import { templateAddUrl, whatsappTemplateAddUrl, smsTemplateAddUrl } from "../urls";
import { TemplateList } from "./TemplateList";

interface ActionProps {
  params: string;
}
export enum ActionPageTab {
  allevents = "All Events",
  emailtemplates = "Email Templates",
  smstemplates = "SMS Templates",
  whatsapptemplates = "Whatsapp Templates"
}
const CreateAllEventsTab = Tab(ActionPageTab.allevents);
const CreateEmailTemplatesTab = Tab(ActionPageTab.emailtemplates);
const CreateSMSTemplatesTab = Tab(ActionPageTab.smstemplates);
const CreateWhatsappTemplatesTab = Tab(ActionPageTab.whatsapptemplates);

export const Action: React.FC<ActionProps> = ({ params }: { params: any })=>{
    const history = useHistory();
    const navigate = useNavigator();
  const [currentTab, setCurrentTab] = useState(
    params.tab ? params.tab : ActionPageTab.allevents
  );

  const intl = useIntl();
  const changeTab = tabName => {
    setCurrentTab(tabName);
    history.push({
      search: `?tab=${tabName}`
    });
  };
  const onAdd = () => { 
    if (currentTab==="Whatsapp Templates"){
      return navigate(whatsappTemplateAddUrl)
    }
    if (currentTab==="SMS Templates"){
      return navigate(smsTemplateAddUrl)
    }
     return navigate(templateAddUrl)
    }
    
  return (
<Container>
<PageHeader title={intl.formatMessage(sectionNames.templates)}>
        <Button
          color="primary"
          // disabled={disabled}
          variant="contained"
          onClick={onAdd}
        >
          <FormattedMessage
            defaultMessage="Create Template"
            description="button"
            id="create_template"
          />
        </Button>
      </PageHeader>
      <Card>
        <TabContainer>
          {/* <CreateAllEventsTab
            isActive={currentTab === ActionPageTab.allevents}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="All Events"
              description="all events"
              id="all_events"
            />
          </CreateAllEventsTab> */}
          <CreateWhatsappTemplatesTab
            isActive={currentTab === ActionPageTab.whatsapptemplates}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Whatsapp Templates"
              description="whatsapp templates"
              id="whatsapp_templates"
            />
          </CreateWhatsappTemplatesTab>
          <CreateEmailTemplatesTab
            isActive={currentTab === ActionPageTab.emailtemplates}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Email Templates"
              description="email templates"
              id="email_templates"
            />
          </CreateEmailTemplatesTab>
          <CreateSMSTemplatesTab
            isActive={currentTab === ActionPageTab.smstemplates}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="SMS Templates"
              description="sms templates"
              id="sms_templates"
            />
          </CreateSMSTemplatesTab>
          {/* <BulkLogs
            isActive={currentTab === ActionPageTab.bulkLogs}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Bulk Logs"
              description="bulk logs"
              id="bulk_logs"
            />
          </BulkLogs> */}
          {/* <ExportTab
            isActive={currentTab === ActionPageTab.export}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Export"
              description="export section"
            />
          </ExportTab> */}
        </TabContainer>
        {currentTab === ActionPageTab.allevents && <CreateAllEvents />}
        {currentTab === ActionPageTab.emailtemplates && (
          <TemplateList params={params} />
        )}
        {currentTab === ActionPageTab.smstemplates && <SmsTemplateList params={params}/>}
        {currentTab === ActionPageTab.whatsapptemplates && <WhatsappTemplateList params={params} />}
      </Card>
    </Container>
  );
};
export default Action;