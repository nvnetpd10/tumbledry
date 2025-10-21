import { useState } from "react";

type ValidationErrors = Record<string, string>;
type GenericFormData = Record<string, any>;

interface ValidationType {
  type?: string;
  required?: boolean;
  regex?: string;
  message?: string;
}

interface FieldValidation {
  key: string;
  title?: string;
  validation?: ValidationType;
}

const defaultRegex: Record<string, RegExp> = {
  phone: /^\d{10}$/,
  email: /\S+@\S+\.\S+/,
  zip_code: /^\d{6}$/,
  gstin: /^([0-9]{2})([A-Z]{5})([0-9]{4})([A-Z]{1})([1-9A-Z]{1})(Z)([0-9A-Z]{1})$/,
  date: /^(19|20)\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/
};

const formatKey = (str: string): string =>
  str
    .replace(/([A-Z])/g, " $1")
    .replace(/[_\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^\w/, c => c.toUpperCase());

const getValueByPath = (obj: any, path: string) =>
  path
    .replace(/\[(\d+)\]/g, ".$1")
    .split(".")
    .reduce((acc, part) => acc?.[part], obj);

const parseValidationKey = (key: string) => {
  const arrayMatch = key.match(/^(\w+)\[\]\.?(.+)?$/);
  if (arrayMatch) {
    return { baseKey: arrayMatch[1], subKey: arrayMatch[2], isArray: true };
  }

  const dotIndex = key.indexOf(".");
  if (dotIndex > -1) {
    return {
      baseKey: key.substring(0, dotIndex),
      subKey: key.substring(dotIndex + 1),
      isArray: false
    };
  }

  return { baseKey: key, subKey: undefined, isArray: false };
};

const validateValue = (
  value: any,
  validation: ValidationType | undefined,
  fieldName: string
): string | undefined => {
  const isRequired = validation?.required !== false;

  const isFile = typeof File !== "undefined" && value instanceof File;
  const isFileList =
    typeof FileList !== "undefined" && value instanceof FileList;

  const isEmptyObject =
    typeof value === "object" &&
    value !== null &&
    !isFile &&
    !isFileList &&
    Object.keys(value).length === 0;

  const isEmpty =
    value === null ||
    value === undefined ||
    (typeof value === "string" && !value.trim()) ||
    (Array.isArray(value) && value.length === 0) ||
    isEmptyObject ||
    (value instanceof Date && isNaN(value.getTime())) ||
    (isFile && value.size === 0) ||
    (isFileList && value.length === 0);

  if (isRequired && isEmpty) {
    return `${fieldName} is required.`;
  }

  if (value && validation?.type && typeof value === "string") {
    const pattern = validation.regex
      ? new RegExp(validation.regex)
      : defaultRegex[validation.type];
    if (pattern && !pattern.test(value)) {
      return validation.message || `Invalid ${fieldName} format.`;
    }
  }

  return undefined;
};

const validateFormData = (
  data: GenericFormData,
  fieldsToValidate: FieldValidation[]
): ValidationErrors => {
  const errors: ValidationErrors = {};

  for (const { key, title, validation } of fieldsToValidate) {
    const { baseKey, subKey, isArray } = parseValidationKey(key);
    const baseValue = data[baseKey];

    const label = title || formatKey(subKey || baseKey);

    if (isArray) {
      if (!Array.isArray(baseValue)) {
        errors[baseKey] = `${label} should be an array.`;
        continue;
      }

      if (subKey) {
        baseValue.forEach((item: any, idx: number) => {
          const value = getValueByPath(item, subKey);
          const error = validateValue(value, validation, label);
          if (error) {
            errors[`${baseKey}[${idx}].${subKey}`] = error;
          }
        });
      } else {
        const error = validateValue(baseValue, validation, label);
        if (error) {
          errors[baseKey] = error;
        }
      }
    } else if (subKey) {
      const value = getValueByPath(baseValue, subKey);
      const error = validateValue(value, validation, label);
      if (error) {
        errors[`${baseKey}.${subKey}`] = error;
      }
    } else {
      const value = baseValue;
      const error = validateValue(value, validation, label);
      if (error) {
        errors[baseKey] = error;
      }
    }
  }

  return errors;
};

const useFormValidate = <T extends GenericFormData>(
  formData: T,
  fieldsToValidate?: FieldValidation[]
) => {
  const [errors, setErrors] = useState<ValidationErrors>({});

  const validate = () => {
    if (!fieldsToValidate) {
      throw new Error("fieldsToValidate is required");
    }
    const newErrors = validateFormData(formData, fieldsToValidate);
    setErrors(newErrors);
    return newErrors;
  };

  const validateCustomField = <T extends GenericFormData>(
    customData: T,
    customFieldsToValidate?: FieldValidation[]
  ): ValidationErrors => {
    if (!customFieldsToValidate) {
      throw new Error("customFieldsToValidate is required");
    }
    const newErrors = validateFormData(customData, customFieldsToValidate);
    setErrors(newErrors);
    return newErrors;
  };

  return { errors, validate, validateCustomField};
};

export default useFormValidate;
