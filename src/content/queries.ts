import makeQuery from "@saleor/hooks/makeQuery";
import { TypedQuery } from "@saleor/queries";
import gql from "graphql-tag";
import { FileListingVariables } from "./types/FileListing";

const banners = gql`
  query Banners($first: Int, $after: String, $last: Int, $before: String) {
    banners(first: $first, after: $after, last: $last, before: $before) {
      edges {
        node {
          id
          text
          imageUrl
          imageMobileUrl
          position
          name
          slug
          link
          type
          isEnabled
        }
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

export const bannersDetailsQuery = gql`
  query Banners($first: Int, $id: ID) {
    banners(first: $first, id: $id) {
      edges {
        node {
          id
          text
          imageUrl
          imageMobileUrl
          position
          name
          slug
          link
          type
          isEnabled
        }
      }
    }
  }
`;

export const useBannersDetailsQuery = makeQuery(bannersDetailsQuery);

const headers = gql`
  query headers {
    headers(first: 10) {
      edges {
        node {
          text
          id
          name
        }
      }
    }
  }
`;
const filesListing = gql`
  query Hostings($first: Int, $after: String, $last: Int, $before: String) {
    hostings(first: $first, after: $after, last: $last, before: $before) {
      edges {
        node {
          id
          name
          image
          imageUrl
        }
        cursor
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

export const editBannerMutation = gql`
  mutation BannerUpdate($id: ID!, $input: BannerInput!) {
    bannerUpdate(id: $id, input: $input) {
      banner {
        id
        name
        text
        link
        imageUrl
        imageMobileUrl
      }
      bannerErrors {
        message
      }
    }
  }
`;

interface Banners {
  banners: BannersData_banners | null;
}

interface BannersData_banners {
  edges: BannersData_banners_edge[] | null;
}

interface BannersData_banners_edge {
  node: BannersData_banners_node | null;
}

interface BannersData_banners_node {
  id: string;
  text: string;
  imageUrl: string;
  imageMobileUrl: string;
  name: string;
  link: string;
  type: string;
  position: number;
  isEnabled: boolean;
}

interface Headers {
  headers: Headers_headers;
}

interface Headers_headers {
  edges: Headers_headers_edge[];
}

interface Headers_headers_edge {
  node: Headers_headers_edge_node;
}

interface Headers_headers_edge_node {
  text: string;
  name: string;
  id: string;
}

export const TypedBannersQuery = TypedQuery<Banners, {}>(banners);
export const useBannerListQuery = makeQuery<Banners, {}>(banners);
export const useFileListingQuery = makeQuery<FileListingVariables, {}>(
  filesListing
);
export const TypedHeadersQuery = TypedQuery<Headers, {}>(headers);
