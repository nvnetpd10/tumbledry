import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormLabel,
  TextField,
  Typography
} from "@material-ui/core";
import FormSpacer from "@saleor/components/FormSpacer";
import RadioGroupField from "@saleor/components/RadioGroupField";
import SingleSelectField from "@saleor/components/SingleSelectField";
import React, { useState } from "react";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
import useForm from "@saleor/hooks/useForm";
import ConfirmButton, {
  ConfirmButtonTransitionState
} from "../../../components/ConfirmButton";
import { FormattedMessage, useIntl } from "react-intl";
import { buttonMessages } from "../../../intl";
import { makeStyles } from "@material-ui/core/styles";
import { FetchMoreProps } from "@saleor/types";
import getExportErrorMessage from "@saleor/utils/errors/export";
import { ExportErrorFragment } from "@saleor/fragments/types/ExportErrorFragment";
import {
  CustomerFieldEnum,
  ExportScope,
  FileTypesEnum,
} from "../../../types/globalTypes";
import { RadioGroupFieldChoice } from "../../../components/RadioGroupField";
import useModalDialogOpen from "@saleor/hooks/useModalDialogOpen";
import { getFormErrors } from "@saleor/utils/errors";
import ControlledCheckbox from "@saleor/components/ControlledCheckbox";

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

export type CustomerQuantity = Record<"all", number>;

export interface CustomerExportFormData {
  exportInfo: { fields: [CustomerFieldEnum] };
  fileType: FileTypesEnum;
  scope: string;
  isDateJoined?: boolean;
  isTag?: boolean;
  dateChoice: String;
  tags?: String;
}

export interface CustomerExportDialogProps extends FetchMoreProps {
  open: boolean;
  onClose: () => void;
  errors: ExportErrorFragment[];
  confirmButtonState: ConfirmButtonTransitionState;
  onSubmit: (
    data: CustomerExportFormData,
    checkboxList: string[],
    gte: string,
    lte: string
  ) => void;
  selectedCustomers: number;
  customerQuantity: CustomerQuantity;
  customerFields: any;
}

const initialForm: CustomerExportFormData = {
  exportInfo: {
    fields: [CustomerFieldEnum.EMAIL]
  },
  isDateJoined: false,
  isTag: false,
  fileType: FileTypesEnum.CSV,
  scope: ExportScope.FILTER,
  dateChoice: "between",
  tags: ""
};

const formFields: Array<keyof CustomerExportFormData> = [
  "fileType",
  "scope",
  "dateChoice",
  "tags"
];

const CustomerExportDialog: React.FC<CustomerExportDialogProps> = props => {
  const {
    open,
    onClose,
    errors,
    confirmButtonState,
    selectedCustomers,
    customerQuantity,
    onSubmit,
    customerFields
  } = props;
  const classes = useStyles(props);
  const formErrors = getFormErrors(formFields, errors);
  const [checkboxList, setCheckboxList] = useState<string[]>([
    "PHONE",
    "DATE_JOINED",
    "EMAIL"
  ]);

  const [startDate, setStartDate] = useState(
    convertDate(new Date().toString())
  );
  const [endDate, setEndDate] = useState(
    convertDate(
      new Date(new Date().setDate(new Date().getDate() + 1)).toString()
    )
  );
  const { change, data, reset, submit } = useForm(initialForm, onSubmit);

  useModalDialogOpen(open, {
    onClose: () => {
      reset();
      setCheckboxList([
        "PHONE",
        "DATE_JOINED",
        "EMAIL"
      ])
    }
  });

  const dialogErrors = useModalDialogErrors(errors, open);
  const notFormErrors = dialogErrors.filter(err => !err.field);
  const intl = useIntl();
  function convertDate(inputFormat: string) {
    function pad(s) {
      return s < 10 ? "0" + s : s;
    }
    const d = new Date(inputFormat);
    return [pad(d.getFullYear()), pad(d.getMonth() + 1), pad(d.getDate())].join(
      "-"
    );
  }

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

  const filterTypeChoices: Array<RadioGroupFieldChoice> = [
    {
      label: intl.formatMessage(
        {
          defaultMessage: "All customers ({number})",
          description: "export all products to csv file",
          id: "all_customers"
        },
        {
          number: customerQuantity.all || "..."
        }
      ),
      value: ExportScope.ALL
    },
    {
      label: intl.formatMessage({
        defaultMessage: "Apply filter",
        description: "export customers by date to csv file",
        id: "customers_by_date"
      }),
      value: ExportScope.FILTER
    },
    {
      disabled: selectedCustomers === 0,
      label: intl.formatMessage(
        {
          defaultMessage: "Selected customers ({number})",
          description: "export selected customers to csv file",
          id: "selected_customers"
        },
        {
          number: selectedCustomers
        }
      ),
      value: ExportScope.IDS
    }
  ];

  const dateChoices = [
    { label: "equal to", value: "equalTo" },
    { label: "between", value: "between" }
  ];

  const fields = Array.isArray(customerFields) ? customerFields.map(field => field.value) : []

  const selectedCustomerFields = Array.isArray(checkboxList) ? checkboxList.filter(field =>
    fields.includes(field)
  ) : []

  const selectedAllCustomerFields =
    selectedCustomerFields.length === fields.length;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      classes={{ paper: classes.dialogPaper }}
    >
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Export Customers"
          description="export customers to csv file, dialog header"
          id="export_customers"
        />
      </DialogTitle>
      <DialogContent>
        <RadioGroupField
          choices={filterTypeChoices}
          value={data.scope}
          label={intl.formatMessage({
            defaultMessage: "Export information for:",
            description: "export customers to csv file, choice field label",
            id: "export_info"
          })}
          error={!!formErrors.scope}
          hint={getExportErrorMessage(formErrors.scope, intl)}
          name={"scope" as keyof CustomerExportFormData}
          onChange={change}
        />

        {data.scope === ExportScope.FILTER && (
          <div className={classes.filterType}>
            <ControlledCheckbox
              checked={data.isDateJoined}
              label={intl.formatMessage({
                defaultMessage: "Customers by date",
                description: "is default coupon rule",
                id: "date_joined"
              })}
              name={"isDateJoined" as keyof CustomerExportFormData}
              onChange={change}
            />
            <ControlledCheckbox
              checked={data.isTag}
              label={intl.formatMessage({
                defaultMessage: "Customers by tags",
                description: "is default coupon rule",
                id: "tags"
              })}
              name={"isTag" as keyof CustomerExportFormData}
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
              name={"dateChoice" as keyof CustomerExportFormData}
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
            name={"tags" as keyof CustomerExportFormData}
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
          checked={selectedAllCustomerFields}
          label={intl.formatMessage({
            defaultMessage: "Select All",
            description: "field type",
            id: "field_type"
          })}
          name="selectAll"
          value={selectedAllCustomerFields}
          onChange={() =>
            setCheckboxList(!selectedAllCustomerFields ? fields : [])
          }
        />

        {customerFields.map(field => {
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

CustomerExportDialog.displayName = "CustomerExportDialog";
export default CustomerExportDialog;
