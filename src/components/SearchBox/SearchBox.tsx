import { makeStyles } from "@material-ui/core/styles";
import classNames from "classnames";
import React from "react";
import SearchIcon from '@material-ui/icons/Search';
import { SearchPageProps } from "../../types";
import Debounce from "../Debounce";

export interface SearchBoxProps extends SearchPageProps {
  placeholder: string;
  className?: string;
}

const useStyles = makeStyles(
  theme => ({
    root: {
      padding: theme.spacing(1),
      outline: "none",
      borderRadius: 5,
      fontSize: "1rem",
      paddingLeft:"33px",
      border: `1px solid #bdbdbd`
    },
    searchIcon: {
      position: "absolute",
      top: "50%",
      left: "0.4rem",
      transform: "translateY(-50%)"
    }
  }),
  {
    name: "SearchBox"
  }
);

const SearchBox: React.FC<SearchBoxProps> = props => {
  const { initialSearch, onSearchChange, placeholder, className } = props;

  const classes = useStyles(props);
  const [search, setSearch] = React.useState(initialSearch);
  React.useEffect(() => setSearch(initialSearch), [initialSearch]);

  return (
    <Debounce debounceFn={onSearchChange}>
      {debounceSearchChange => {
        const handleSearchChange = (event: React.ChangeEvent<any>) => {
          const value = event.target.value;
          setSearch(value);
          debounceSearchChange(value);
        };

        return (
          <><input
            className={classNames(classes.root, className)}
            placeholder={placeholder}
            onChange={handleSearchChange}
            value={search}
            data-clarity-unmask="true" />
            <SearchIcon className={classes.searchIcon} /></>
        );
      }}
    </Debounce>
  );
};

SearchBox.displayName = "SearchBox";
export default SearchBox;
