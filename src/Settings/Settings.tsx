import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import { IconProps } from "@material-ui/core/Icon";
import { makeStyles } from "@material-ui/core/styles";
import Typography from "@material-ui/core/Typography";
import { User } from "@saleor/fragments/types/User";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";
import TextField from "@material-ui/core/TextField";
import { hasPermission } from "../auth/misc";
import Container from "../components/Container";
import PageHeader from "../components/PageHeader";
import { PermissionEnum } from "../types/globalTypes";
import { parseJwt } from "../auth";
import { WindowTitle } from "../components/WindowTitle";

export interface MenuItem {
  description: string;
  icon: React.ReactElement<IconProps>;
  permission: PermissionEnum;
  title: string;
  url?: string;
}

export interface MenuSection {
  label: string;
  menuItems: MenuItem[];
}

const useStyles = makeStyles(
  theme => ({
    card: {
      "&:hover": {
        boxShadow: "0px 5px 15px rgba(0, 0, 0, 0.15);"
      },
      cursor: "pointer",
      marginBottom: theme.spacing(3),
      transition: theme.transitions.duration.standard + "ms"
    },
    cardContent: {
      // Overrides Material-UI default theme
      "&:last-child": {
        paddingBottom: 16
      },
      display: "grid",
      gridColumnGap: theme.spacing(4),
      gridTemplateColumns: "48px 1fr"
    },
    cardDisabled: {
      "& $icon, & $sectionTitle, & $sectionDescription": {
        color: theme.palette.text.disabled
      },
      marginBottom: theme.spacing(3)
    },
    configurationCategory: {
      [theme.breakpoints.down("md")]: {
        gridTemplateColumns: "1fr"
      },
      borderTop: `solid 1px ${theme.palette.divider}`,
      display: "grid",
      gridColumnGap: theme.spacing(4) + "px",
      gridTemplateColumns: "1fr 3fr",
      paddingTop: theme.spacing(3)
    },
    configurationItem: {
      [theme.breakpoints.down("md")]: {
        gridTemplateColumns: "1fr"
      },
      display: "grid",
      gridColumnGap: theme.spacing(4),
      gridTemplateColumns: "1fr 1fr"
    },
    configurationLabel: {
      paddingBottom: 20
    },
    configurationLabel2: {
      borderTop: `solid 1px ${theme.palette.divider}`,
      display: "grid",
      gridColumnGap: theme.spacing(4) + "px",
      gridTemplateColumns: "1fr 3fr",
      paddingTop: theme.spacing(3),
      paddingBottom: 20
    },
    header: {
      margin: 0
    },
    icon: {
      "& path": {
        fill: theme.palette.primary.main
      },
      fontSize: 48
    },
    sectionDescription: {},
    sectionTitle: {
      fontSize: 20,
      fontWeight: 600 as 600
    },
    sectionTitle2: {
      fontSize: 20,
      fontWeight: 600 as 600
    }
  }),
  { name: "SettingsPage" }
);

export interface SettingsPageProps {
  menu: MenuSection[];
  user: User;
  onSectionClick: (sectionName: string) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = props => {
  const { menu: menus, user, onSectionClick } = props;
  const classes = useStyles(props);
  const token = localStorage.getItem("auth");
  const CLIENT_ID = parseJwt(token)?.client_id;
  const encoded_user_id = parseJwt(token)?.user_id;
  const encodedClientId = btoa(`Client:${CLIENT_ID}`);

  const intl = useIntl();
  return (
    <>
    <WindowTitle title={intl.formatMessage(sectionNames.settings)} />
    <Container>
      <PageHeader
        className={classes.header}
        title={intl.formatMessage(sectionNames.settings)}
      />

      {menus
        .filter(menu =>
          menu.menuItems.some(menuItem =>
            hasPermission(menuItem.permission, user)
          )
        )
        .map((menu, menuIndex) => (
          <div className={classes.configurationCategory} key={menuIndex}>
            <div className={classes.configurationLabel}>
              <Typography>{menu.label}</Typography>
            </div>
            <div className={classes.configurationItem}>
              {menu.menuItems
                .filter(menuItem => hasPermission(menuItem.permission, user))
                .map((item, itemIndex) => (
                  <Card
                    className={classes.card}
                    onClick={() => onSectionClick(item.url)}
                    key={itemIndex}
                    data-test="settingsSubsection"
                    data-testid={item.title.toLowerCase()}
                  >
                    <CardContent className={classes.cardContent}>
                      <div className={classes.icon}>{item.icon}</div>
                      <div>
                        <Typography
                          className={classes.sectionTitle}
                          color="primary"
                        >
                          {item.title}
                        </Typography>
                        <Typography className={classes.sectionDescription}>
                          {item.description}
                        </Typography>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}

      <div className={classes.configurationLabel2}>
        <Typography>{"Api Settings"}</Typography>
        <div className={classes.configurationItem}>
          <Card className={classes.card}>
            <CardContent>
              <div>
                <Typography className={classes.sectionTitle2} color="primary">
                  {"Client ID"}
                </Typography>
                <Typography className={classes.sectionDescription}>
                  {"Base64 encoded client id"}
                </Typography>
              </div>

              <TextField
                // label={intl.formatMessage({
                //   defaultMessage: "Client ID",
                //   description: "id of client",
                //   id: "client_id"
                // })}
                name="clientId"
                // disabled={disabled}
                value={encodedClientId}
                // onChange={onChange}
                // error={!!formErrors.actionPerformed}
                // helperText={getProductErrorMessage(formErrors.actionPerformed, intl)}
                fullWidth
                disabled
                // required
              />
            </CardContent>
          </Card>
          <Card className={classes.card}>
            <CardContent>
              <div>
                <Typography className={classes.sectionTitle2} color="primary">
                  {"User ID"}
                </Typography>
                <Typography className={classes.sectionDescription}>
                  {"Base64 encoded user id"}
                </Typography>
              </div>

              <TextField
                // label={intl.formatMessage({
                //   defaultMessage: "Client ID",
                //   description: "id of client",
                //   id: "client_id"
                // })}
                name="userId"
                // disabled={disabled}
                value={encoded_user_id}
                // onChange={onChange}
                // error={!!formErrors.actionPerformed}
                // helperText={getProductErrorMessage(formErrors.actionPerformed, intl)}
                fullWidth
                disabled
                // required
              />
            </CardContent>
          </Card>

          <Card className={classes.card}>
            <CardContent>
              <div>
                <Typography className={classes.sectionTitle2} color="primary">
                  {"Endpoint"}
                </Typography>
                <Typography className={classes.sectionDescription}>
                  <ul>
                    <li>
                      Url: https://farzionehapi.farziengineer.co/?source=website{" "}
                    </li>
                    <li>Method: POST,GET</li>
                  </ul>
                </Typography>
              </div>
            </CardContent>
          </Card>
          <Card className={classes.card}>
            <CardContent>
              <div>
                <Typography className={classes.sectionTitle2} color="primary">
                  {"Authentication"}
                </Typography>
                <Typography className={classes.sectionDescription}>
                  <ul>
                    <li>Content-Type: application/json </li>
                    <li>Authorization: JWT KEY</li>
                  </ul>
                </Typography>
              </div>

              <TextField
                label={intl.formatMessage({
                  defaultMessage: "Key",
                  description: "id of client",
                  id: "client_id"
                })}
                name="Key"
                // disabled={disabled}
                value={token}
                // onChange={onChange}
                // error={!!formErrors.actionPerformed}
                // helperText={getProductErrorMessage(formErrors.actionPerformed, intl)}
                fullWidth
                disabled
                // required
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </Container>
    </>
  );
};
SettingsPage.displayName = "SettingsPage";
export default SettingsPage;
