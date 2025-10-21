import { MenuItem, MenuList, Paper } from "@material-ui/core";
import React from "react";
import { useProductListQuery } from "../../products/queries";

interface SuggestionListProps {
  suggestionValue: any;
  handleIdSelector: Function;
}

const SuggestionList: React.FC<SuggestionListProps> = props => {
  const { suggestionValue, handleIdSelector } = props;

  const { data } = useProductListQuery({
    displayLoader: true,
    variables: {
      filter: {
        search: suggestionValue
      },
      first: 100
    }
  });
  const suggestionList = data?.products?.edges.map(product => product.node);

  return (
    <>
      {suggestionList?.length ? (
        <Paper style={{ maxHeight: 200, overflow: "auto" }}>
          <MenuList>
            {suggestionList?.map(product => {
              return (
                <MenuItem
                  onClick={() => handleIdSelector(product.name)}
                  key={product.id}
                >
                  {product.name}
                </MenuItem>
              );
            })}
          </MenuList>
        </Paper>
      ) : (
        ""
      )}
    </>
  );
};

SuggestionList.displayName = "SuggestionList";
export default SuggestionList;
