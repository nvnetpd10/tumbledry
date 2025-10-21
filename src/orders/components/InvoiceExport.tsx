import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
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
import { InvoiceExportScope } from "../../types/globalTypes";
import useForm from "@saleor/hooks/useForm";
import useModalDialogOpen from "@saleor/hooks/useModalDialogOpen";
import { RadioGroupFieldChoice } from "../../components/RadioGroupField";
import { getFormErrors } from "@saleor/utils/errors";
import { ExportErrorFragment } from "@saleor/fragments/types/ExportErrorFragment";
import useModalDialogErrors from "@saleor/hooks/useModalDialogErrors";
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


export interface InvoiceExportFormData {
  scope: string;
  dateChoice: String;
}

interface InvoiceExportProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (
    data: InvoiceExportFormData,
    gte: string,
    lte: string
  ) => void;
  errors: ExportErrorFragment[];
  confirmButtonState: ConfirmButtonTransitionState;
  selectedOrders: number;
}

const initialForm: InvoiceExportFormData = {
  scope: InvoiceExportScope.FILTER,
  dateChoice: "between",
};

const formFields: Array<keyof InvoiceExportFormData> = [
  "scope",
  "dateChoice"
];

const InvoiceExport: React.FC<InvoiceExportProps> = (props) => {
  const {
    open,
    confirmButtonState,
    selectedOrders,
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
      label: intl.formatMessage({
        defaultMessage: "Invoice by date",
        description: "export invoice by date to pdf file",
        id: "orders_by_date"
      }),
      value: InvoiceExportScope.FILTER
    },
    {
      disabled: selectedOrders === 0,
      label: intl.formatMessage(
        {
          defaultMessage: "Selected orders ({number})",
          description: "export invoices for selected orders to pdf file",
          id: "selected_orders"
        },
        {
          number: selectedOrders
        }
      ),
      value: InvoiceExportScope.IDS
    }
  ];

  return (
    <Dialog open={open} onClose={onClose} classes={{ paper: classes.dialogPaper }}>
      <DialogTitle>
        <FormattedMessage
          defaultMessage="Invoice Export"
          description="export invoices to pdf file, dialog header"
          id="export_invoices"
        />
      </DialogTitle>
      <DialogContent>
        <RadioGroupField
          choices={filterTypeChoices}
          value={data.scope}
          label={intl.formatMessage({
            defaultMessage: "Export information for:",
            description: "export invoices to pdf file, choice field label",
            id: "export_info"
          })}
          hint={getExportErrorMessage(formErrors.scope, intl)}
          error={!!formErrors.scope}
          name={"scope" as keyof InvoiceExportFormData}
          onChange={change}
        />
        <FormSpacer />
        {data.scope === "FILTER" && (
          <>
            <SingleSelectField
              choices={dateChoices}
              label={intl.formatMessage({
                defaultMessage: "Select date type",
                id: "date_type"
              })}
              name={"dateChoice" as keyof InvoiceExportFormData}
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
          onClick={() => onSubmit(data, startDate, endDate)}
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

export default InvoiceExport;
