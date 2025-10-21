import { Button, Card, Typography } from "@material-ui/core";
import Container from "@saleor/components/Container";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import { PageListProps } from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import BannerList from "../BannerList/BannerList";

export interface BannerListPageProps extends PageListProps {
  bannerList: any;
  totalCount: number;
  onRowClick: (id: string) => void;
}

const BannerListPage: React.FC<BannerListPageProps> = props => {
  const {
    onAdd,
    onRowClick

    // currencySymbol,
    // currentTab,
    // initialSearch,
    // onAll,
    // onFilterChange,
    // onSearchChange,
    // onTabChange,
    // onTabDelete,
    // onTabSave,
    // tabs,
    // filterOpts,
    // showFilterTab
  } = props;
  const intl = useIntl();
  //   const filterStructure = createFilterStructure(intl, filterOpts);

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.banners)}>
        <Button
          color="primary"
          // disabled={disabled}
          variant="contained"
          onClick={onAdd}
        >
          <FormattedMessage
            defaultMessage="Create Banner"
            description="button"
            id="create_banner"
          />
        </Button>
      </PageHeader>
      <Card>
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
                defaultMessage="All Banners"
                id="all_banners"
              />
            </Typography>
          </div>
        </div>
        <BannerList onRowClick={onRowClick} {...props} />
      </Card>
    </Container>
  );
};

BannerListPage.displayName = "BannerListPage";
export default BannerListPage;
