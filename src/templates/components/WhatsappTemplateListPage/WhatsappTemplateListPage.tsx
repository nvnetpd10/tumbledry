import { PageListProps } from "@saleor/types";
import { useIntl } from "react-intl";
import { createFilterStructure } from "./filters";
import { Button, Card, Typography } from "@material-ui/core";
import Container from "@saleor/components/Container";
import PageHeader from "@saleor/components/PageHeader";
import React from "react";
import WhatsappTemplateList from "../WhatsappTemplateList";
import FilterBar from "@saleor/components/FilterBar";
export interface WhatsappTemplateListPageProps extends PageListProps {
    templateList: any;
    totalCount: number;
    // onRowClick: (id: string) => void;
  }

const WhatsappTemplateListPage: React.FC<WhatsappTemplateListPageProps> = props => {
    const {
      onAdd,
      // onRowClick,
      currencySymbol,
      currentTab,
      initialSearch,
      onAll,
      onFilterChange,
      onSearchChange,
      onTabChange,
      onTabDelete,
      onTabSave,
      tabs,
      filterOpts,
      onUpdateListSettings,
      showFilterTab,
      settings,
      loading,
      ...listProps
    } = props;
    const intl = useIntl();
    const filterStructure = createFilterStructure(intl, filterOpts);    
return (
    <Container style={{padding:"0"}}>
      {/* <PageHeader title={intl.formatMessage(sectionNames.templates)}>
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
      </PageHeader> */}
      {/* <Card>
        <div
          style={{
            display: "flex",
            borderBottom: "1px solid #e2e2e2",
            paddingLeft: "2rem"
          }}
        >
          <div style={{ borderBottom: "2px solid #06847B", padding: "10px" }}>
            <Typography variant="subtitle1">
              <FormattedMessage
                defaultMessage="All Templates"
                id="all_templates"
              />
            </Typography>
          </div>
        </div>
        <TemplateList onRowClick={onRowClick} {...props} />
      </Card> */}
      <Card>
        <FilterBar
          currencySymbol={currencySymbol}
          currentTab={currentTab}
          initialSearch={initialSearch}
          onAll={onAll}
          onFilterChange={onFilterChange}
          onSearchChange={onSearchChange}
          onTabChange={onTabChange}
          onTabDelete={onTabDelete}
          onTabSave={onTabSave}
          tabs={tabs}
          allTabLabel={intl.formatMessage({
            defaultMessage: "All Templates",
            description: "tab name",
            id: "tab_name"
          })}
          filterStructure={filterStructure}
          searchPlaceholder={intl.formatMessage({
            defaultMessage: "Search Templates...",
            id: "Search Contacts"
          })}
        />
        <WhatsappTemplateList
          {...listProps}
          loading={loading}
          // gridAttributes={gridAttributes}
          settings={settings}
          onUpdateListSettings={onUpdateListSettings}
          isRoot={true}
        />
      </Card>
    </Container>
  );
}

WhatsappTemplateListPage.displayName = "WhatsappTemplateListPage";
export default WhatsappTemplateListPage;
