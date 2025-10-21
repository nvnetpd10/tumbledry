import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import CardTitle from "@saleor/components/CardTitle";
import FormSpacer from "@saleor/components/FormSpacer";
import SingleAutocompleteSelectField, {
  SingleAutocompleteChoiceType
} from "@saleor/components/SingleAutocompleteSelectField";
import { FormChange } from "@saleor/hooks/useForm";
import { AccessTypes } from "@saleor/types/globalTypes";
import React from "react";

const departmentsList = [
  {
    label: "Sales",
    value: "sales"
  },
  {
    label: "Trading",
    value: "trading"
  }
];

const designationList = [
  {
    label: "Associate",
    value: "associate"
  }
];

const accessList = [
  {
    label: "Super Admin",
    value: AccessTypes.SUPER_ADMIN
  },
  {
    label: "Admin",
    value: AccessTypes.ADMIN
  },
  {
    label: "Associate",
    value: AccessTypes.ASSOCIATE
  }
];

export interface EmployeeDetailsProps {
  change: FormChange;
  data: any;
  companiesList: SingleAutocompleteChoiceType[];
}

const EmployeeDetails: React.FC<EmployeeDetailsProps> = props => {
  const { change, companiesList, data } = props;

  return (
    <Card>
      <CardTitle title="Employee Details" />
      <CardContent>
        <SingleAutocompleteSelectField
          displayValue={
            companiesList?.find(company => company.value === data.companyId)
              ?.label || ""
          }
          label="Assign Company"
          choices={companiesList}
          name="companyId"
          value={
            companiesList?.find(company => company.value === data.companyId)
              ?.value || ""
          }
          allowCustomValues={false}
          onChange={event =>
            change({
              target: {
                name: "companyId",
                value: event.target.value
              }
            })
          }
        />
        <FormSpacer />

        <SingleAutocompleteSelectField
          displayValue={
            departmentsList.find(item => item.value === data?.department)?.label
          }
          label="Department"
          choices={departmentsList}
          name="department"
          value={
            departmentsList?.find(item => item.value === data.department)?.label
          }
          allowCustomValues={false}
          onChange={event =>
            change({
              target: { name: event.target.name, value: event.target.value }
            })
          }
        />
        <FormSpacer />

        <SingleAutocompleteSelectField
          displayValue={
            designationList?.find(item => item.value === data.designation)
              ?.label
          }
          label="Designation"
          choices={designationList}
          name="designation"
          value={
            designationList?.find(item => item.value === data.designation)
              ?.label
          }
          allowCustomValues={false}
          onChange={event =>
            change({
              target: { name: event.target.name, value: event.target.value }
            })
          }
        />
        <FormSpacer />

        <SingleAutocompleteSelectField
          displayValue={
            accessList?.find(item => item.value === data.access)?.label
          }
          label="Access Level"
          choices={accessList}
          name="access"
          value={accessList?.find(item => item.value === data.access)?.label}
          allowCustomValues={false}
          onChange={event =>
            change({
              target: { name: event.target.name, value: event.target.value }
            })
          }
        />
      </CardContent>
    </Card>
  );
};

EmployeeDetails.displayName = "EmployeeDetails";
export default EmployeeDetails;
