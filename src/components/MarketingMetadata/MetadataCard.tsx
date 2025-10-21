import { FormChange } from "@saleor/hooks/useForm";
import { MetadataInput } from "@saleor/types/globalTypes";
import React from "react";
import { EventDataField } from "./types";
import { FacebookPixelIdContent, GAIdContent, GTMIdContent } from "@saleor/marketing/views/MarketingIdsPage/MarketingCardsContent";
import { DEFAULT_META_KEYS, MARKETING_META_KEYS } from "@saleor/marketing/views/MarketingIdsPage";
import MarketingMetaCard from "./MarketingMetaCard";
import { Plugin } from "@saleor/plugins/types/Plugin";
import { MarketingUrlQueryParams } from "@saleor/marketing/urls";

export interface MetadataCardProps {
  data: MetadataInput[];
  onChange: any;
  metaFromState: MetadataInput[];
  loading: boolean;
  params: MarketingUrlQueryParams;
  id: string;
  pluginData: Plugin
  pluginDataLoading: boolean;
}

export const nameSeparator = ":";
export const nameInputPrefix = EventDataField.name;
export const valueInputPrefix = EventDataField.value;

const MetadataCard: React.FC<MetadataCardProps> =( {
  id,
  params,
  data,
  onChange,
  metaFromState,
  loading,
  pluginData,
  pluginDataLoading
}) => {
  
  return (
    <>
    {metaFromState?.map((metadata, metaIndex) => {
      // if(Object?.values(MARKETING_META_KEYS)?.includes(metadata?.key)){
        return (<>
         <MarketingMetaCard
         key={metaIndex}
         data={metadata}
         onChange={onChange}
         isPrivate={false}
         metaIndex={metaIndex}
         shopMetaData={data}
         loading={loading}
         id={id}
         params={params}
         pluginData={pluginData}
         pluginDataLoading={pluginDataLoading}
         />
         </>)
      // }
  })}
   
    </>
  );
};

MetadataCard.displayName = "MetadataCard";
export default MetadataCard;
