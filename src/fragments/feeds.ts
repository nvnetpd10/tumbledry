import gql from "graphql-tag";

import { metadataFragment } from "./metadata";

export const feedFragment = gql`
  fragment FeedFragment on FeedType {
    id
    status
    name
    url
  }
`;

export const feedDetailsFragment = gql`
  ${feedFragment}
  fragment FeedDetailsFragment on FeedType {
    ...FeedFragment
    createdAt
    updatedAt
    user {
      id
      firstName
      lastName
      email
    }
    additionalField
  }
`;
