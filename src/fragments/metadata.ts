import gql from "graphql-tag";

export const metadataFragment = gql`
  fragment MetadataItem on MetadataItem {
    key
    value
  }
  fragment MetadataFragment on ObjectWithMetadata {
    metadata {
      ...MetadataItem
    }
    privateMetadata {
      ...MetadataItem
    }
  }
`;

export const metadataFragmentV2 = gql`
  fragment MetadataItemV2 on MetadataItemV2 {
    key
    value
  }
  fragment MetadataFragmentV2 on ObjectWithMetadataV2 {
    metadata {
      ...MetadataItemV2
    }
    privateMetadata {
      ...MetadataItemV2
    }
  }
`;
