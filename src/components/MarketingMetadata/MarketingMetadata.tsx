import { MetadataInput } from "@saleor/types/globalTypes";
import React from "react";

import CardSpacer from "../CardSpacer";
import MetadataCard, { MetadataCardProps } from "./MetadataCard";
import { useMetaChange } from "./useMetaChange";
import { MarketingUrlQueryParams } from "@saleor/marketing/urls";
import { Plugin } from "@saleor/plugins/types/Plugin";

export interface MarketingMetadataProps
  extends Omit<MetadataCardProps, "data" | "isPrivate"> {
  data: Record<"metadata" | "privateMetadata", MetadataInput[]>;
  metaFromState: MetadataInput[];
  loading: boolean;
  params: MarketingUrlQueryParams;
  id: string;
  pluginData: Plugin
  pluginDataLoading: boolean;
}

const MarketingMetadata: React.FC<MarketingMetadataProps> = ({id, params, data, onChange, metaFromState, loading, pluginData, pluginDataLoading}) => {
  const [change] = useMetaChange(data, onChange);

  return (
    <>
      <MetadataCard
        data={data?.metadata}
        onChange={onChange}
        metaFromState={metaFromState}
        loading={loading}
        id={id}
        params={params}
        pluginData={pluginData}
        pluginDataLoading={pluginDataLoading}
      />
      <CardSpacer />
    </>
  );
};

MarketingMetadata.displayName = "MarketingMetadata";
export default MarketingMetadata;
