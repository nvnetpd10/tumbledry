import urlJoin from "url-join";
import {
  ActiveTab,
  BulkAction,
  Dialog,
  Filters,
  FiltersWithMultipleValues,
  Pagination,
  Sort,
  TabActionDialog
} from "../types";
import { stringifyQs } from "../utils/urls";

const templateSection = "/templates/";
const whatsappTemplateSection = "/templates/";
const smsTemplateSection = "/templates/";

export const templateAddPath = urlJoin(templateSection, "add");
export const whatsapTemplateAddPath = urlJoin(whatsappTemplateSection, "whatsapp/add");
export const smsTemplateAddPath = urlJoin(smsTemplateSection, "sms/add");
export const templateAddUrl = templateAddPath;
export const whatsappTemplateAddUrl = whatsapTemplateAddPath;
export const smsTemplateAddUrl = smsTemplateAddPath;

export const templateListPath = templateSection;
export const whatsappTemplateListPath = whatsappTemplateSection;
export const smsTemplateListPath = smsTemplateSection;

export enum TemplateListUrlFiltersEnum {
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  subject = "subject",
  sender = "sender",
  isEnabled = "isEnabled",
  query = "query"
}
export enum WhatsappTemplateListUrlFiltersEnum {
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  isEnabled = "isEnabled",
  query = "query"
}
export enum SmsTemplateListUrlFiltersEnum {
  createdFrom = "createdFrom",
  createdTo = "createdTo",
  isEnabled = "isEnabled",
  query = "query"
}

export enum TemplateListUrlFiltersWithMultipleValuesEnum {
  mailType = "mailType"
}
export enum WhatsappTemplateListUrlFiltersWithMultipleValuesEnum {
  templateType = "templateType"
}
export enum SmsTemplateListUrlFiltersWithMultipleValuesEnum {
  templateType = "templateType"
}

export type TemplateListUrlDialog =
  | "publish"
  | "unpublish"
  | "delete"
  | "export"
  | "syncInventory"
  | TabActionDialog;
  
export type WhatsappTemplateListUrlDialog =
  | "publish"
  | "unpublish"
  | "delete"
  | "export"
  | "syncInventory"
  | TabActionDialog;

export type SmsTemplateListUrlDialog =
  | "publish"
  | "unpublish"
  | "delete"
  | "export"
  | "syncInventory"
  | TabActionDialog;

export type TemplateListUrlFilters = Filters<TemplateListUrlFiltersEnum> &
  FiltersWithMultipleValues<TemplateListUrlFiltersWithMultipleValuesEnum>;

  export type WhatsappTemplateListUrlFilters = Filters<WhatsappTemplateListUrlFiltersEnum> &
  FiltersWithMultipleValues<WhatsappTemplateListUrlFiltersWithMultipleValuesEnum>;

export enum TemplateListUrlSortField {
  shop = "shop",
  createdDate = "createdDate",
  updatedDate = "updatedDate"
}
export enum WhatsappTemplateListUrlSortField {
  shop = "shop",
  createdDate = "createdDate",
  updatedDate = "updatedDate"
}
export enum SmsTemplateListUrlSortField {
  shop = "shop",
  createdDate = "createdDate",
  updatedDate = "updatedDate"
}
export type TemplateListUrlSort = Sort<TemplateListUrlSortField>;
export type WhatsappTemplateListUrlSort = Sort<WhatsappTemplateListUrlSortField>;
export type SmsTemplateListUrlSort = Sort<SmsTemplateListUrlSortField>;
export interface TemplateListUrlQueryParams
  extends BulkAction,
    Dialog<TemplateListUrlDialog>,
    TemplateListUrlFilters,
    TemplateListUrlSort,
    Pagination,
    ActiveTab {
  attributeId?: string;
}
export interface SmsListUrlQueryParams
  extends BulkAction,
    Dialog<TemplateListUrlDialog>,
    TemplateListUrlFilters,
    TemplateListUrlSort,
    Pagination,
    ActiveTab {
  attributeId?: string;
}
export const templateListUrl = (params?: TemplateListUrlQueryParams): string =>
  templateListPath + "?" + stringifyQs(params);
export const whatsapptemplateListUrl = (params?: WhatsappTemplateListUrlQueryParams): string =>
  whatsappTemplateListPath + "?" + stringifyQs(params);
export const smstemplateListUrl = (params?: SmsListUrlQueryParams): string =>
  smsTemplateListPath + "?" + stringifyQs(params);

export const templatePath = (id: string) => urlJoin(templateSection + id);
export const whatsapptemplatePath = (id: string) => urlJoin(whatsappTemplateSection + "whatsapp/" + id);
export const smstemplatePath = (id: string) => urlJoin(smsTemplateSection + "sms/"+ id);
export type TemplateUrlDialog =
  | "remove"
  | "remove-variants"
  | "assign-template"
  | "unassign"
  | "delete-reviews";
export type WhatsappTemplateUrlDialog =
  | "remove"
  | "remove-variants"
  | "assign-template"
  | "unassign"
  | "delete-reviews";
export type SmsTemplateUrlDialog =
  | "remove"
  | "remove-variants"
  | "assign-template"
  | "unassign"
  | "delete-reviews";

export type TemplateUrlQueryParams = BulkAction & Dialog<TemplateUrlDialog>;
export type WhatsappTemplateUrlQueryParams = BulkAction & Dialog<WhatsappTemplateUrlDialog>;
export type SmsTemplateUrlQueryParams = BulkAction & Dialog<SmsTemplateUrlDialog>;

export const templateUrl = (id: string, params?: TemplateUrlQueryParams) =>
  templatePath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export const whatsappTemplateUrl = (id: string, params?: WhatsappTemplateUrlQueryParams) =>
whatsapptemplatePath(encodeURIComponent(id)) + "?" + stringifyQs(params);

export const smsTemplateUrl = (id: string, params?: SmsTemplateUrlQueryParams) => 
smstemplatePath(encodeURIComponent(id)) + "?" + stringifyQs(params);

  export interface WhatsappTemplateListUrlQueryParams
  extends BulkAction,
    Dialog<TemplateListUrlDialog>,
    WhatsappTemplateListUrlFilters,
    WhatsappTemplateListUrlSort,
    Pagination,
    ActiveTab {
      attributeId?: string;
    }