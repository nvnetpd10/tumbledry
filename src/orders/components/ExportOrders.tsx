import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormLabel,
  makeStyles,
  TextField,
  Typography
} from "@material-ui/core";
import FormSpacer from "@saleor/components/FormSpacer";
import RadioGroupField from "@saleor/components/RadioGroupField";
import SingleSelectField from "@saleor/components/SingleSelectField";
import React, { useState } from "react";
import { FormattedMessage, useIntl } from "react-intl";
import ConfirmButton, { ConfirmButtonTransitionState } from "../../components/ConfirmButton";
import { buttonMessages } from "../../intl";
import { ExportScope, FileTypesEnum, OrderFieldEnum } from "../../types/globalTypes";
import useForm from "@saleor/hooks/useForm";
import useModalDialogOpen from "@saleor/hooks/useModalDialogOpen";
import { RadioGroupFieldChoice } from "../../components/RadioGroupField";
import { getFormErrors } from "@saleor/utils/errors";
import { ExportErrorFragment } from "@saleor/fragments/types/ExportErrorFragment";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";
import getExportErrorMessage from "@saleor/utils/errors/export";

const useStyles = makeStyles(
  theme => ({
    dialogPaper: {
      width: 500
    },
    between: {
      display: "flex",
      justifyContent: "space-between"
    },
    formLabel: {
      marginBottom: theme.spacing(1)
    },
    dateType: {
      width: 250
    },
    dateTypeChoice: {
      width: 200
    },
    filterType: {
      display: "flex",
      justifyContent: "space-between"
    }
  }),
  { name: "CustomerExportDialog" }
);

export type OrderQuantity = Record<"all", number>;

export interface OrderExportFormData {
  exportInfo: { fields: [OrderFieldEnum] };
  fileType: FileTypesEnum;
  scope: string;
  isDateJoined?: boolean;
  isTag?: boolean;
  dateChoice: String;
  tags?: String;
}

interface ExportOrdersProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (
    data: OrderExportFormData,
    checkboxList: string[],
    gte: string,
    lte: string
  ) => void;
  errors: ExportErrorFragment[];
  confirmButtonState: ConfirmButtonTransitionState;
  orderQuantity: OrderQuantity;
  selectedOrders: number;
  orderFields: any;
}

const initialForm: OrderExportFormData = {
  exportInfo: {
    fields: [OrderFieldEnum.CREATED]
  },
  isDateJoined: false,
  isTag: false,
  fileType: FileTypesEnum.CSV,
  scope: ExportScope.FILTER,
  dateChoice: "between",
  tags: ""
};

const formFields: Array<keyof OrderExportFormData> = [
  "fileType",
  "scope",
  "dateChoice",
  "tags"
];

const ExportOrders: React.FC<ExportOrdersProps> = (props) => {
  const {
    open,
    confirmButtonState,
    orderQuantity,
    selectedOrders,
    orderFields,
    errors,
    onClose,
    onSubmit
  } = props

  const { change, data, reset, submit } = useForm(initialForm, onSubmit);

  const intl = useIntl();
  const formErrors = getFormErrors(formFields, errors);
  const dialogErrors = useModalDialogErrors(errors, open);
  const notFormErrors = dialogErrors.filter(err => !err.field);
  const classes = useStyles(props);
  const [checkboxList, setCheckboxList] = useState([
    "CREATED",
    "STATUS",
    "USER",
    "SHIPPING_ADDRESS"
  ]);
  const [endDate, setEndDate] = useState(
    convertDate(
      new Date(new Date().setDate(new Date().getDate() + 1)).toString()
    )
  );
  const [startDate, setStartDate] = useState(
    convertDate(new Date().toString())
  );

  useModalDialogOpen(open, {
    onClose: () => {
      reset();
      setCheckboxList([
        "CREATED",
        "STATUS",
        "USER",
        "SHIPPING_ADDRESS"
      ])
    }
  });

  function convertDate(inputFormat: string) {
    function pad(s) {
      return s < 10 ? "0" + s : s;
    }
    const d = new Date(inputFormat);
    return [pad(d.getFullYear()), pad(d.getMonth() + 1), pad(d.getDate())].join(
      "-"
    );
  }

  const dateChoices = [
    { label: "equal to", value: "equalTo" },
    { label: "between", value: "between" }
  ];

  const filterTypeChoices: Array<RadioGroupFieldChoice> = [
    {
      label: intl.formatMessage(
        {
          defaultMessage: "All orders ({number})",
          description: "export all orders to csv file",
          id: "all_orders"
        },
        {
          number: orderQuantity.all || "..."
        }
      ),
      value: ExportScope.ALL
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Apply filter",
        description: "export orders by date to csv file",
        id: "orders_by_date"
      }),
      value: ExportScope.FILTER
    },
    {
      disabled: selectedOrders === 0,
      label: intl.formatMessage(
        {
          defaultMessage: "Selected orders ({number})",
          description: "export selected orders to csv file",
          id: "selected_orders"
        },
        {
          number: selectedOrders
        }
      ),
      value: ExportScope.IDS
    }
  ];

  const handleAddRemoveItem = item => {
    if (checkboxList.some(checkItem => checkItem === item)) {
      setCheckboxList(prev => {
        const newCheckbox = prev.filter(checkItem => checkItem !== item);
        return [...newCheckbox];
      });
    } else {
      setCheckboxList(prev => [...prev, item]);
    }
  };

  const fields = Array.isArray(orderFields) ? orderFields.map(field => field.value) : []

  const selectedOrderFields = Array.isArray(checkboxList) ? checkboxList.filter(field =>
    fields.includes(field)
  ) : []

  const selectedAllOrderFields =
    selectedOrderFields.length === fields.length;

  return (
    <Dialog open={open} onClose={onClose} classes={{ paper: classes.dialogPaper }}>
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Export Orders"
          description="export orders to csv file, dialog header"
          id="export_orders"
        />
      </DialogTitle>
      <DialogContent>
        <RadioGroupField
          choices={filterTypeChoices}
          value={data.scope}
          label={intl.formatMessage({
            defaultMessage: "Export information for:",
            description: "export orders to csv file, choice field label",
            id: "export_info"
          })}
          hint={getExportErrorMessage(formErrors.scope, intl)}
          error={!!formErrors.scope}
          name={"scope" as keyof OrderExportFormData}
          onChange={change}
        />
        {data.scope === ExportScope.FILTER && (
          <div className={classes.filterType}>
            <ControlledCheckbox
              checked={data.isDateJoined}
              label={intl.formatMessage({
                defaultMessage: "Orders by date",
                description: "is default coupon rule",
                id: "date_joined"
              })}
              name={"isDateJoined" as keyof OrderExportFormData}
              onChange={change}
            />
            <ControlledCheckbox
              checked={data.isTag}
              label={intl.formatMessage({
                defaultMessage: "Orders by tags",
                description: "is default coupon rule",
                id: "tags"
              })}
              name={"isTag" as keyof OrderExportFormData}
              onChange={change}
            />
          </div>
        )}
        <FormSpacer />
        {data.isDateJoined && (
          <>
            <SingleSelectField
              choices={dateChoices}
              label={intl.formatMessage({
                defaultMessage: "Select date type",
                id: "date_type"
              })}
              name={"dateChoice" as keyof OrderExportFormData}
              value={data.dateChoice}
              onChange={change}
              className={classes.dateType}
            />

            <FormSpacer />

            {data.dateChoice === "equalTo" ? (
              <TextField
                className={classes.dateTypeChoice}
                name="startDate"
                InputProps={{
                  type: "date"
                }}
                label={"Date"}
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
              />
            ) : (
              <div className={classes.between}>
                <TextField
                  className={classes.dateTypeChoice}
                  name="startDate"
                  InputProps={{
                    type: "date"
                  }}
                  label={"Start date"}
                  value={startDate}
                  onChange={e => setStartDate(e.target.value)}
                />
                <TextField
                  className={classes.dateTypeChoice}
                  name="endDate"
                  InputProps={{
                    type: "date"
                  }}
                  label={"End date"}
                  value={endDate}
                  onChange={e => setEndDate(e.target.value)}
                />
              </div>
            )}
            <FormSpacer />
          </>
        )}
        <FormSpacer />
        {data.isTag && (
          <TextField
            error={!!formErrors.tags}
            fullWidth
            // style={{ marginTop: "8px" }}
            helperText={getExportErrorMessage(formErrors.tags, intl)}
            name={"tags" as keyof OrderExportFormData}
            label={intl.formatMessage({
              defaultMessage: "Tags",
              id: "tags"
            })}
            value={data.tags}
            onChange={change}
          />
        )}

        <FormSpacer />
        <FormLabel className={classes.formLabel}>
          {intl.formatMessage({
            defaultMessage: "Information exported: ",
            description: "type of information exported",
            id: "information_exported"
          })}
        </FormLabel>
        <FormSpacer />

        <ControlledCheckbox
          checked={selectedAllOrderFields}
          label={intl.formatMessage({
            defaultMessage: "Select All",
            description: "field type",
            id: "field_type"
          })}
          name="selectAll"
          value={selectedAllOrderFields}
          onChange={() =>
            setCheckboxList(!selectedAllOrderFields ? fields : [])
          }
        />

        {orderFields?.map(field => {
          return (
            <div>
              <ControlledCheckbox
                checked={checkboxList.includes(field.value)}
                label={intl.formatMessage({
                  defaultMessage: field.label,
                  description: "field type",
                  id: "field_type"
                })}
                name={field.value}
                value={field.value}
                onChange={e => handleAddRemoveItem(e.target.name)}
              />
            </div>
          );
        })}
      </DialogContent>
      {notFormErrors.length > 0 && (
        <DialogContent>
          {notFormErrors.map(err => (
            <Typography color="error" key={err.field + err.code}>
              {getExportErrorMessage(err, intl)}
            </Typography>
          ))}
        </DialogContent>
      )}
      <DialogActions>
        <Button onClick={onClose}>
          <FormattedMessage {...buttonMessages.back} />
        </Button>
        <ConfirmButton
          transitionState={confirmButtonState}
          color="primary"
          variant="contained"
          type="submit"
          onClick={() => onSubmit(data, checkboxList, startDate, endDate)}
        >
          <FormattedMessage
            defaultMessage="Export"
            description="button"
            id="button"
          />
        </ConfirmButton>
      </DialogActions>
    </Dialog>
  );
};

export default ExportOrders;
