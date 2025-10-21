import gql from "graphql-tag";

export const menuFragment = gql`
  fragment MenuFragment on MenuV2 {
    id
    name
    items {
      id
    }
  }
`;

export const menuItemFragment = gql`
  fragment MenuItemFragment on MenuItem {
    id
    name
    level
    category {
      id
      name
    }
    collection {
      id
      name
    }
    page {
      id
      title
    }
    url
  }
`;

// GraphQL does not support recurive fragments
export const menuItemNestedFragment = gql`
  ${menuItemFragment}
  fragment MenuItemNestedFragment on MenuItem {
    ...MenuItemFragment
    children {
      ...MenuItemFragment
      children {
        ...MenuItemFragment
        children {
          ...MenuItemFragment
          children {
            ...MenuItemFragment
            children {
              ...MenuItemFragment
              children {
                ...MenuItemFragment
              }
            }
          }
        }
      }
    }
  }
`;

export const menuDetailsFragment = gql`
  fragment MenuDetailsFragment on MenuV2 {
    id
    name
    items {
      id
      name
      level
      category {
        id
        name
      }
      collection {
        id
        name
      }
      page {
        id
        title
      }
      url
      children {
        id
        name
        level
        category {
          id
          name
        }
        collection {
          id
          name
        }
        page {
          id
          title
        }
        url
        children {
          id
          name
          level
          category {
            id
            name
          }
          collection {
            id
            name
          }
          page {
            id
            title
          }
          url
          children {
            id
            name
            level
            category {
              id
              name
            }
            collection {
              id
              name
            }
            page {
              id
              title
            }
            url
            children {
              id
              name
              level
              category {
                id
                name
              }
              collection {
                id
                name
              }
              page {
                id
                title
              }
              url
              children {
                id
                name
                level
                category {
                  id
                  name
                }
                collection {
                  id
                  name
                }
                page {
                  id
                  title
                }
                url
                children {
                  id
                  name
                  level
                  category {
                    id
                    name
                  }
                  collection {
                    id
                    name
                  }
                  page {
                    id
                    title
                  }
                  url
                }
              }
            }
          }
        }
      }
    }
  }
`;
