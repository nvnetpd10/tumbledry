import classNames from 'classnames';
import React from 'react'
import { useStyles } from './ProductVariantCreatorSummary';
import { Button, IconButton, TextField } from '@material-ui/core';
import DeleteIcon from "@material-ui/icons/Delete";
import Hr from '../../../components/Hr';
import { getBulkProductErrorMessage } from "@saleor/utils/errors/product";
import { FormattedMessage, useIntl } from 'react-intl';
import { useApolloClient } from 'react-apollo';
// import { usePluginDetailQuery } from '../../../plugins/queries';
import { generateSku } from '../../queries';
import { ProductDetails_product_productType_variantAttributes } from '../../types/ProductDetails';
import { ProductVariantCreateFormData } from './form';
import { ProductVariantBulkCreate_productVariantBulkCreate_errors } from '../../types/ProductVariantBulkCreate';
// import { WarehouseFragment } from "@saleor/fragments/types/WarehouseFragment";
import { VariantField } from './reducer';
import { getFormErrors } from "@saleor/utils/errors";
import { ProductVariantBulkCreateInput } from '../../../types/globalTypes';
import SingleSelectField from '../../../components/SingleSelectField';
import FormSpacer from '../../../components/FormSpacer';

export interface VariantCreateSummaryLineProps {
  attributes: ProductDetails_product_productType_variantAttributes[];
  currencySymbol: string;
  data: ProductVariantCreateFormData;
  errors: ProductVariantBulkCreate_productVariantBulkCreate_errors[];
  onVariantDataChange: (
    variantIndex: number,
    field: VariantField,
    value: string
  ) => void;
  onVariantStockDataChange: (
    variantIndex: number,
    warehouseId: string,
    value: string
  ) => void;
  onVariantDelete: (variantIndex: number) => void;
  variant: ProductVariantBulkCreateInput;
  variantIndex: number;
  colors: any;
  isDeliveryTags: any;
}

function getVariantName(
  variant: ProductVariantBulkCreateInput,
  attributes: ProductDetails_product_productType_variantAttributes[]
): string[] {
  return attributes.reduce(
    (acc, attribute) => [
      ...acc,
      attribute.values.find(
        value =>
          value.slug ===
          variant.attributes.find(
            variantAttribute => variantAttribute.id === attribute.id
          ).values[0]
      ).name
    ],
    []
  );
}

const VariantCreateSummaryLine: React.FC<VariantCreateSummaryLineProps> = (props) => {

  const {
    data,
    variant,
    variantIndex,
    attributes,
    colors,
    currencySymbol,
    onVariantDataChange,
    onVariantStockDataChange,
    onVariantDelete,
    isDeliveryTags,
    errors,
  } = props

  const classes = useStyles(props);
  const intl = useIntl();
  const apolloClient = useApolloClient();
  const [skuPrefix, setSkuPrefix] = React.useState<any>("")

  const skuPrefixes = [
    { label: "Hyderabad", value: "HYD" },
    { label: "Banglore", value: "BLR" },
    { label: "Mumbai", value: "MUM" },
    { label: "Chennai", value: "CHN" }
  ];

  const onGenerateSku = async () => {
    const skuResponse = await apolloClient.query({
      query: generateSku,
      fetchPolicy: "no-cache",
      variables: {
        skuPrefix: variantIndex + skuPrefix
      }
    });
    onVariantDataChange(variantIndex, "sku", (skuPrefix + skuResponse?.data?.getVariantSku?.skuId))
  }

  const variantErrors = errors.filter(
    error => error.index === variantIndex
  );
  const variantFormErrors = getFormErrors(
    ["price", "quantity", "sku"],
    variantErrors
  );

  return (
    <React.Fragment
      key={variant.attributes
        .map(attribute => attribute?.values[0])
        .join(":")}
    >
      <div className={classNames(classes.col, classes.colName)}>
        {getVariantName(variant, attributes).map(
          (value, valueIndex) => (
            <span
              className={classes.attributeValue}
              style={{
                color: colors[valueIndex % colors.length]
              }}
              key={`${value}:${valueIndex}`}
            >
              {value}
            </span>
          )
        )}
      </div>
      <div className={classNames(classes.col, classes.colPrice)}>
        <TextField
          InputProps={{
            endAdornment: currencySymbol
          }}
          className={classes.input}
          error={!!variantFormErrors.price}
          helperText={getBulkProductErrorMessage(
            variantFormErrors.price,
            intl
          )}
          inputProps={{
            min: 0,
            type: "number"
          }}
          fullWidth
          value={variant.price}
          onChange={event =>
            onVariantDataChange(
              variantIndex,
              "price",
              event.target.value
            )
          }
        />
      </div>
      {variant?.stocks?.map(stock => (
        <div
          className={classNames(classes.col, classes.colStock)}
          key={stock.warehouse}
        >
          <TextField
            className={classes.input}
            error={!!variantFormErrors.quantity}
            helperText={getBulkProductErrorMessage(
              variantFormErrors.quantity,
              intl
            )}
            inputProps={{
              min: 0,
              type: "number"
            }}
            fullWidth
            value={stock.quantity}
            onChange={event =>
              onVariantStockDataChange(
                variantIndex,
                stock.warehouse,
                event.target.value
              )
            }
          />
        </div>
      ))}
      <div className={classNames(classes.col, classes.colSku)}>
        <TextField
          className={classes.input}
          error={!!variantFormErrors.sku}
          helperText={getBulkProductErrorMessage(
            variantFormErrors.sku,
            intl
          )}
          fullWidth
          value={variant.sku}
          onChange={event =>
            onVariantDataChange(variantIndex, "sku", event.target.value)
          }
        />
        {isDeliveryTags && (
          <>
            <FormSpacer />
            <SingleSelectField
              choices={skuPrefixes}
              label={intl.formatMessage({
                defaultMessage: "Select Location",
                id: "location"
              })}
              name="skuPrefix"
              value={skuPrefix}
              onChange={(e) => setSkuPrefix(e.target.value)}
              className={classes.skuPrefixes}
            />
          </>
        )}
      </div>
      <div className={classes.colAction}>
        <Button variant="text" color="primary" onClick={onGenerateSku}>
          <FormattedMessage
            defaultMessage="get sku"
            description="button"
            id="sku"
          />
        </Button>
        <IconButton
          className={classes.delete}
          color="primary"
          onClick={() => onVariantDelete(variantIndex)}
        >
          <DeleteIcon />
        </IconButton>
      </div>
      {variantIndex !== data.variants.length - 1 && (
        <Hr className={classes.hr} />
      )}
    </React.Fragment>
  );
}

VariantCreateSummaryLine.displayName = "VariantCreateSummaryLine";
export default VariantCreateSummaryLine;