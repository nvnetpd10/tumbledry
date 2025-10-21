import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import { ProductErrorFragment } from "@saleor/fragments/types/ProductErrorFragment";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";

import ComboMainProduct from "../ComboMainProduct";

export interface ComboCreatePageFormData {
  variantId: any;
}

export interface ComboCreatePageProps {
  disabled: boolean;
  errors: ProductErrorFragment[];
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onSubmit: (data: ComboCreatePageFormData) => void;
  onMainProductAdd: () => void;
  onProductsAdd: () => void;
  mainProduct: any[];
  childrenProducts: any[];
}

const initialForm: ComboCreatePageFormData = {
  variantId: ""
};

const ComboCreatePage: React.FC<ComboCreatePageProps> = ({
  disabled,
  saveButtonBarState,
  onBack,
  onSubmit,
  onMainProductAdd,
  // onProductsAdd,
  mainProduct
}: // childrenProducts
ComboCreatePageProps) => {
  // console.log(mainProduct);
  const intl = useIntl();
  // const localizeDate = useDateLocalize();
  // const {
  //   makeChangeHandler: makeMetadataChangeHandler
  // } = useMetadataChangeTrigger();

  return (
    <Form initial={initialForm} onSubmit={onSubmit}>
      {({ submit }) => (
        <Container>
          <AppHeader onBack={onBack}>
            {intl.formatMessage(sectionNames.combos)}
          </AppHeader>
          <PageHeader
            title={intl.formatMessage({
              defaultMessage: "Add Combo",
              description: "page header"
            })}
          />
          <Grid>
            <div>
              <ComboMainProduct
                onAdd={onMainProductAdd}
                variants={mainProduct}
                messageType="mainProduct"
              />
              <CardSpacer />

              {/* <ComboMainProduct
          onAdd={onProductsAdd}
          products={childrenProducts}
          messageType="childrenProducts"
        /> */}
            </div>
          </Grid>
          <SaveButtonBar
            state={saveButtonBarState}
            disabled={disabled || mainProduct.length === 0}
            onCancel={onBack}
            onSave={submit}
          />
        </Container>
      )}
    </Form>
  );
};
ComboCreatePage.displayName = "ComboCreatePage";
export default ComboCreatePage;
