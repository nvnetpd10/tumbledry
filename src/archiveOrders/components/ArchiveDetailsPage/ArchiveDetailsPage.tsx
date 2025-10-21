import { makeStyles, Typography } from "@material-ui/core";
import AppHeader from "@saleor/components/AppHeader";
import CardSpacer from "@saleor/components/CardSpacer";
import Container from "@saleor/components/Container";
import { DateTime } from "@saleor/components/Date";
import Grid from "@saleor/components/Grid";
import PageHeader from "@saleor/components/PageHeader";
import Skeleton from "@saleor/components/Skeleton";
import { sectionNames } from "@saleor/intl";
import { maybe } from "@saleor/misc";
import { UserPermissionProps } from "@saleor/types";
import React from "react";
import { useIntl } from "react-intl";
import ArchiveUnfulfilledItems from "../ArchiveUnfulfilledItems";
import OrderCustomer from "../../../orders/components/OrderCustomer";
import Metadata from "@saleor/components/Metadata";

export interface ArchiveDetailsPageProps extends UserPermissionProps {
  archive: any;
  params: any;
  disabled: boolean;
  onBack();
  onProfileView();
}

const useStyles = makeStyles(
  theme => ({
    date: {
      marginBottom: theme.spacing(3)
    },
    header: {
      display: "flex",
      marginBottom: 0
    }
  }),
  {
    name: "ArchiveDetailsPage"
  }
);

const ArchiveDetailsPage: React.FC<ArchiveDetailsPageProps> = props => {
  const intl = useIntl();
  const classes = useStyles(props);

  const { archive, userPermissions, onBack, onProfileView } = props;

  const unfulfilled = maybe(() => archive.lines, []);
  let hideOrderBtn = JSON.parse(localStorage.getItem("isCustomerCare"));
  hideOrderBtn =
    hideOrderBtn.length > 0 &&
    hideOrderBtn[0].name.toLowerCase() === "Customer Care".toLowerCase();

  return (
    <>
      <Container>
        <AppHeader onBack={onBack}>
          {intl.formatMessage(sectionNames.archives)}
        </AppHeader>
        <PageHeader
          className={classes.header}
          inline
          title={
            maybe(() => archive?.foreignOrderId)
              ? "#" + archive?.foreignOrderId
              : undefined
          }
        ></PageHeader>

        <div className={classes.date}>
          {archive && archive?.placedOn ? (
            <Typography variant="caption">
              <DateTime date={archive?.placedOn} />
            </Typography>
          ) : (
            <Skeleton style={{ width: "10em" }} />
          )}
        </div>
        <Grid>
          <div>
            <ArchiveUnfulfilledItems
              lines={unfulfilled}
              totalPrice={{
                __typename: "Money",
                amount: archive?.totalNetAmount,
                currency: "INR"
              }}
            />
            <CardSpacer />
            <Metadata data={archive} />
          </div>
          <div>
            <OrderCustomer
              canEditAddresses={false}
              canEditCustomer={false}
              order={archive}
              userPermissions={userPermissions}
              onProfileView={onProfileView}
            />
            <CardSpacer />
          </div>
        </Grid>
      </Container>
    </>
  );
};

ArchiveDetailsPage.displayName = "ArchiveDetailsPage";
export default ArchiveDetailsPage;
