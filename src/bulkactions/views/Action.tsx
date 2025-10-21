import { Button, Card, CardContent, Container } from "@material-ui/core";
import CardSpacer from "@saleor/components/CardSpacer";
import PageHeader from "@saleor/components/PageHeader";
import { Tab, TabContainer } from "@saleor/components/Tab";
import { sectionNames } from "@saleor/intl";
import { SectionPageTab } from "@saleor/section/components/SectionUpdatePage";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { useHistory, useLocation } from "react-router";

import CreateImportSection from "../components/CreateImportSection";
import UpdateImportSection from "../components/UpdateImportSection";
import UploadTagSection from "../components/UploadTagSection";
import BulkLogsSection from "../views/BulkLogsList";

interface ActionProps {
  params: string;
}
export enum ActionPageTab {
  createImport = "createImport",
  updateImport = "updateImport",
  export = "export",
  history = "history",
  uploadTag = "uploadTag",
  bulkLogs = "bulkLogs"
}
const CreateImportTab = Tab(ActionPageTab.createImport);
const UpdateImportTab = Tab(ActionPageTab.updateImport);
const UploadTagTab = Tab(ActionPageTab.uploadTag);
const BulkLogs = Tab(ActionPageTab.bulkLogs);
// const ExportTab = Tab(ActionPageTab.export);
export const Action: React.FC<ActionProps> = ({ params }: { params: any }) => {
  const history = useHistory();

  const [currentTab, setCurrentTab] = useState(
    params.tab ? params.tab : ActionPageTab.createImport
  );
  const intl = useIntl();
  const changeTab = tabName => {
    setCurrentTab(tabName);
    history.push({
      search: `?tab=${tabName}`
    });
  };
  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.bulkActions)}>
        {/* <Button
          color="primary"
          variant="contained"
          data-test="add-product"
          // style={{ margin: "1rem 0 0 100%" }}
        >
          <FormattedMessage defaultMessage="Continue" description="button" />
        </Button> */}
      </PageHeader>
      <Card>
        <TabContainer>
          <CreateImportTab
            isActive={currentTab === ActionPageTab.createImport}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Create Catalogue"
              description="create import section"
              id="create_import"
            />
          </CreateImportTab>
          <UpdateImportTab
            isActive={currentTab === ActionPageTab.updateImport}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Update Catalogue"
              description="update import section"
              id="update_import"
            />
          </UpdateImportTab>
          <UploadTagTab
            isActive={currentTab === ActionPageTab.uploadTag}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Upload Tag"
              description="upload tag section"
              id="upload_tags"
            />
          </UploadTagTab>
          <BulkLogs
            isActive={currentTab === ActionPageTab.bulkLogs}
            changeTab={changeTab}
          >
            <FormattedMessage
              defaultMessage="Bulk Logs"
              description="bulk logs"
              id="bulk_logs"
            />
          </BulkLogs>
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
        {currentTab === ActionPageTab.createImport && <CreateImportSection />}
        {currentTab === ActionPageTab.updateImport && <UpdateImportSection />}
        {currentTab === ActionPageTab.uploadTag && <UploadTagSection />}
        {currentTab === ActionPageTab.bulkLogs && (
          <BulkLogsSection params={params} />
        )}
      </Card>
    </Container>
  );
};
export default Action;
