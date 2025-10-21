import { ComboListQuery_combos_edges_node } from "@saleor/combos/types/ComboListQuery";
import AppHeader from "@saleor/components/AppHeader";
import { CardSpacer } from "@saleor/components/CardSpacer";
import { ConfirmButtonTransitionState } from "@saleor/components/ConfirmButton";
import { Container } from "@saleor/components/Container";
import Form from "@saleor/components/Form";
import Grid from "@saleor/components/Grid";
import PageHeader from "@saleor/components/PageHeader";
import SaveButtonBar from "@saleor/components/SaveButtonBar";
import VisibilityCard from "@saleor/components/VisibilityCard";
import { ProductErrorFragment } from "@saleor/fragments/types/ProductErrorFragment";
import useDateLocalize from "@saleor/hooks/useDateLocalize";
import { sectionNames } from "@saleor/intl";
import React from "react";
import { useIntl } from "react-intl";

import { maybe } from "../../../misc";
import { ListActions, PageListProps } from "../../../types";
import ComboMainProduct from "../ComboMainProduct";
import ComboProducts from "../ComboProducts";

// export interface ComboDetailsPageFormData extends MetadataFormData {
//   backgroundImageAlt: string;
//   description: RawDraftContentState;
//   name: string;
//   slug: string;
//   publicationDate: string;
//   seoDescription: string;
//   seoTitle: string;
//   isFeatured: boolean;
//   isPublished: boolean;
// }

export interface ComboDetailsPageFormData {
  variantId: any;
  isPublished: boolean;
  publicationDate: string;
}

export interface ComboDetailsPageProps extends PageListProps, ListActions {
  combo: ComboListQuery_combos_edges_node;
  errors: ProductErrorFragment[];
  isFeatured: boolean;
  saveButtonBarState: ConfirmButtonTransitionState;
  onBack: () => void;
  onComboRemove: () => void;
  onProductUnassign: (id: string, event: React.MouseEvent<any>) => void;
  onSubmit: (data: ComboDetailsPageFormData) => void;
  onMainProductAdd: () => void;
}

const ComboDetailsPage: React.FC<ComboDetailsPageProps> = ({
  combo,
  disabled,
  errors,
  isFeatured,
  saveButtonBarState,
  onBack,
  onComboRemove,
  onSubmit,
  onMainProductAdd,
  ...comboProductsProps
}: ComboDetailsPageProps) => {
  const intl = useIntl();
  const localizeDate = useDateLocalize();
  // const {
  //   isMetadataModified,
  //   isPrivateMetadataModified,
  //   makeChangeHandler: makeMetadataChangeHandler
  // } = useMetadataChangeTrigger();

  // console.log(combo);

  const handleSubmit = (data: ComboDetailsPageFormData) =>
    onSubmit({
      ...data
    });

  return (
    <Form
      initial={{
        isPublished: maybe(() => combo.isPublished, false),
        publicationDate: maybe(() => combo.publicationDate, ""),
        variantId: maybe(() => combo.variant.id)
      }}
      onSubmit={handleSubmit}
      confirmLeave
    >
      {({ change, data, hasChanged, submit }) => (
        <Container>
          <AppHeader onBack={onBack}>
            {intl.formatMessage(sectionNames.combos)}
          </AppHeader>
          <PageHeader
            title={maybe(
              () => combo.variant.name || combo.variant.product.name
            )}
          />
          <Grid>
            <div>
              {/* <ComboDetails
                data={data}
                disabled={disabled}
                errors={errors}
                onChange={change}
              /> */}
              <CardSpacer />

              <ComboMainProduct
                onAdd={onMainProductAdd}
                variants={[combo.variant]}
                messageType="mainProduct"
              />
              <CardSpacer />

              <ComboProducts
                disabled={disabled}
                combo={combo}
                {...comboProductsProps}
              />
            </div>
            <div>
              <VisibilityCard
                data={data}
                errors={errors}
                messages={{
                  hiddenLabel: intl.formatMessage({
                    defaultMessage: "Hidden",
                    description: "collection label"
                  }),
                  hiddenSecondLabel: intl.formatMessage(
                    {
                      defaultMessage: "will be visible from {date}",
                      description: "collection"
                    },
                    {
                      date: localizeDate(data.publicationDate, "L")
                    }
                  ),
                  visibleLabel: intl.formatMessage({
                    defaultMessage: "Visible",
                    description: "collection label"
                  })
                }}
                onChange={change}
              />
            </div>
          </Grid>
          <SaveButtonBar
            state={saveButtonBarState}
            disabled={disabled || !hasChanged}
            onCancel={onBack}
            onDelete={onComboRemove}
            onSave={submit}
          />
        </Container>
      )}
    </Form>
  );
};
ComboDetailsPage.displayName = "ComboDetailsPage";
export default ComboDetailsPage;
