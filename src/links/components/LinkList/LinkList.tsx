import React from "react";
import { sectionNames } from "@saleor/intl";
import Button from "@material-ui/core/Button";
import { FormattedMessage } from "react-intl";

import PageHeader from "@saleor/components/PageHeader";
import { useIntl } from "react-intl";
import { Card, Typography } from "@material-ui/core";
import Container from "@saleor/components/Container";

// import chainIcon from "./assets/chain.png";
import { useShopMeta } from "@saleor/shopMeta/queries";
import { getMetaDataValue } from "@saleor/misc";

function LinkList() {
  const intl = useIntl();
  const headingTitle = {
    fontSize: "1rem",
    padding: "10px",

    fontWeight: "bold",
    textDecoration: "none"
  };
  const heading = {
    fontSize: "1rem",
    padding: "10px"
  };

  const secondaryCard = {
    margin: "10px"
  };
  const { data } = useShopMeta({
    displayLoader: true
  });

  let metaData: any = data?.shopmeta?.edges[0]?.node?.metadata;

  const result =
    getMetaDataValue(metaData, "bookmark") &&
    JSON.parse(getMetaDataValue(metaData, "bookmark"));

  return (
    <div>
      <Container>
        <PageHeader title={intl.formatMessage(sectionNames.links)}></PageHeader>

        <Card>
          <Typography
            style={{
              textAlign: "center",
              justifyContent: "center",
              color: "#3D3D3D",
              fontSize: "1.5rem",
              padding: "10px"
            }}
          >
            Important Links
          </Typography>

          <br />
          {result &&
            result?.map((item, index) => {
              return (
                <>
                  <Card key={index} style={secondaryCard}>
                    <a
                      style={{ textDecoration: "none" }}
                      href={item?.link}
                      target="_blank"
                    >
                      <Typography style={headingTitle}>
                        {item?.title}
                      </Typography>
                    </a>

                    <br />
                    <a href={item?.link} target="_blank">
                      <Button
                        color="primary"
                        data-test="addField"
                        style={{ float: "right" }}
                      >
                        <FormattedMessage
                          defaultMessage="Link"
                          description="Important Link,button"
                        />
                      </Button>
                    </a>
                    <br />
                    <Typography style={heading}>{item?.description}</Typography>
                  </Card>
                </>
              );
            })}
        </Card>
      </Container>
    </div>
  );
}

export default LinkList;
