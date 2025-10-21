import urlJoin from "url-join";
import { stringifyQs } from "@saleor/utils/urls";

const HomestatisticsSection = "/total-sales"
export const homestatisticsListPath = HomestatisticsSection;
export const HomeStatisticsReviewReportUrl =  "/total-sales";
export const HomeStatisticsEmailSentUrl =  "/email-sent";
export const HomeStatisticsQaReceivedUrl =  "/qa-received";
export const HomeStatisticsAverageRatingUrl =  "/average-rating";

export type HomeStatisticsUrlQueryParams = Partial<{
    startDate?: string;
    endDate?: string;
    comparisonStartDate?: string;
    comparisonEndDate?: string;
  }> & Partial<{
    id: string;
  }>;

  export type HomeStatisticsQueryParams = Partial<{
    startDate?: string;
    endDate?: string;
    comparisonStartDate?: string;
    comparisonEndDate?: string;
  }>;
  
  export const homestatisticsUrl = (params?: HomeStatisticsQueryParams): string => {
    if(params === undefined){
      return homestatisticsListPath;
    }else{
      return homestatisticsListPath + "?" + stringifyQs(params);
  
    }
  };
  export const HomeStatisticsReviewReportDetailsPageNew = ( params?:HomeStatisticsUrlQueryParams) => { return HomeStatisticsReviewReportUrl+"?" + stringifyQs(params);}
  export const HomeStatisticsEmailSentReportDetailsPageNew = ( params?:HomeStatisticsUrlQueryParams) => { return HomeStatisticsEmailSentUrl+ "?" + stringifyQs(params);}
  export const HomeStatisticsQaReceivedReportDetailsPageNew = ( params?:HomeStatisticsUrlQueryParams) => { return HomeStatisticsQaReceivedUrl+ "?" + stringifyQs(params);}
  export const HomeStatisticsAverageRatingReportDetailsPageNew = ( params?:HomeStatisticsUrlQueryParams) => { return HomeStatisticsAverageRatingUrl+ "?" + stringifyQs(params);}