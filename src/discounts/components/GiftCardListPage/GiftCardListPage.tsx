import { makeStyles, Typography } from "@material-ui/core";
import Button from "@material-ui/core/Button";
import Card from "@material-ui/core/Card";
import Container from "@saleor/components/Container";
import PageHeader from "@saleor/components/PageHeader";
import { sectionNames } from "@saleor/intl";
import {
  // FilterPageProps,
  ListActions,
  PageListProps,
  SortPage,
  TabPageProps
} from "@saleor/types";
import React from "react";
import { FormattedMessage, useIntl } from "react-intl";
import { GiftCardListUrlSortField } from "../../urls";
import GiftCardList from "../GiftCardList";

const useStyles = makeStyles(
  {
    root: {
      display: "flex",
      borderBottom: "1px solid #e2e2e2",
      paddingLeft: "2rem"
    },
    header: {
      borderBottom: "2px solid #06847B",
      padding: "10px"
    }
  },
  { name: "GiftCardListPage" }
);

export interface GiftCardListPageProps
  extends PageListProps,
    SortPage<GiftCardListUrlSortField>,
    ListActions,
    TabPageProps {
  defaultCurrency: string;
  giftCards: any;
  onRowClick: (id: string) => void;
}

const GiftCardListPage: React.FC<GiftCardListPageProps> = props => {
  const {
    currencySymbol,
    currentTab,
    filterOpts,
    initialSearch,
    onAdd,
    onAll,
    onFilterChange,
    onSearchChange,
    onTabChange,
    onTabDelete,
    onTabSave,
    tabs,
    ...listProps
  } = props;
  const intl = useIntl();
  const classes = useStyles(props);

  return (
    <Container>
      <PageHeader title={intl.formatMessage(sectionNames.giftCards)}>
        <Button onClick={onAdd} variant="contained" color="primary">
          <FormattedMessage
            defaultMessage="Create Gift Card"
            description="button"
            id="create_gift_card"
          />
        </Button>
      </PageHeader>
      <Card>
        <div className={classes.root}>
          <div className={classes.header}>
            <Typography variant="subtitle1">
              <FormattedMessage
                defaultMessage="All Gift Cards"
                id="all_templates"
              />
            </Typography>
          </div>
        </div>
        <GiftCardList {...listProps} />
      </Card>
    </Container>
  );
};
GiftCardListPage.displayName = "GiftCardListPage";
export default GiftCardListPage;
