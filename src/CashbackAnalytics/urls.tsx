import urlJoin from "url-join";
import { stringifyQs } from "../utils/urls";
import { AnalyticsUrlQueryParams } from "../AnalyticsSection/url";

const cashbackAnalyticsSection = "/loyalty/cashbackanalytics";
export const cashbackAnalyticsPath = cashbackAnalyticsSection;
export const cashbackAnalyticsReportDetailsPage = (id: string) => urlJoin(cashbackAnalyticsPath, id);



export const cashbackanalyticsUrl = (params?: AnalyticsUrlQueryParams): string => {
    if(params === undefined){
      return cashbackAnalyticsPath;
    }else{
      return cashbackAnalyticsPath + "?" + stringifyQs(params);
  
    }
  };

export const cashbackanalyticsReportDetailsPageNew = (id: string, params?:AnalyticsUrlQueryParams) => { return cashbackAnalyticsPath + '/' +  id + "?" + stringifyQs(params);}
