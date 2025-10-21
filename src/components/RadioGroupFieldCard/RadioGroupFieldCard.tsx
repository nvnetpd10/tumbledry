import React from "react";
import Card from "@material-ui/core/Card";
import CardTitle from "@saleor/components/CardTitle";
import CardContent from "@material-ui/core/CardContent";
import RadioGroupField from "@saleor/components/RadioGroupField";

export interface RadioGroupFieldChoice<
  T extends string | number = string | number
> {
  disabled?: boolean;
  value: T;
  label: React.ReactNode;
}

interface RadioGroupFieldCardProps {
  choices: RadioGroupFieldChoice[];
  label?: string;
  name?: string;
  radioCardTitle?: string;
  value: string | number;
  onChange: (event: React.ChangeEvent<any>) => void;
}

export const RadioGroupFieldCard: React.FC<RadioGroupFieldCardProps> = props => {
  const { label, choices, value, onChange, radioCardTitle, name } = props;

  return (
    <Card>
      <CardTitle title={radioCardTitle} />
      <CardContent>
        <RadioGroupField
          choices={choices}
          name={name}
          onChange={onChange}
          value={String(value)}
          label={label}
        />
      </CardContent>
    </Card>
  );
};
RadioGroupFieldCard.displayName = "RadioGroupFieldCard";
export default RadioGroupFieldCard;
