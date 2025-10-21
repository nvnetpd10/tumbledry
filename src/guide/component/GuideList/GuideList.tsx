import { sectionNames } from "@saleor/intl";
import React from "react";
import PageHeader from "@saleor/components/PageHeader";
import { useIntl } from "react-intl";
import { Card } from "@material-ui/core";
import Container from "@saleor/components/Container";

import AccordionGuide from "@saleor/components/AccordionGuide";

const boxStyle = {
  Color: "#3D3D3D",
  fontSize: "1rem",
  fontFamily: "Inter",
  roboto: "sans-serif",
  fontWeight: 400,
  lineHeight: 1.5,
  margin: "auto"
};

function GuideList() {
  const intl = useIntl();
  return (
    <div style={boxStyle}>
      <Container>
        <PageHeader title={intl.formatMessage(sectionNames.guide)}></PageHeader>
        <Card>
          <AccordionGuide />
        </Card>
      </Container>
    </div>
  );
}

export default GuideList;
