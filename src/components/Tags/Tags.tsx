import { fade, IconButton, makeStyles, TextField } from "@material-ui/core";
import Card from "@material-ui/core/Card";
import CardContent from "@material-ui/core/CardContent";
import Typography from "@material-ui/core/Typography";
import CloseIcon from "@material-ui/icons/Close";
import CardTitle from "@saleor/components/CardTitle";
import useNotifier from "@saleor/hooks/useNotifier";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import { useAddTags, useRemoveTags } from "./mutation";

interface TagsProps {
  tagList?: string[];
  id: string;
  onRefetch?: any;
}

const useStyles = makeStyles(
  theme => ({
    inputField: {
      width: "100%",
      borderWidth: "1px",
      borderRadius: "0.5rem"
    },
    tagContainer: {
      display: "flex",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "0.5rem",
      padding: "0 !important",
      marginTop: "0.5rem !important"
    },
    chip: {
      minWidth: "30%"
    },
    chipClose: {
      height: 32,
      padding: 0,
      width: 32
    },
    chipInner: {
      "& svg": {
        color: theme.palette.primary.contrastText
      },
      alignItems: "center",
      background: theme.palette.primary.main,
      borderRadius: 18,
      color: theme.palette.primary.contrastText,
      display: "flex",
      justifyContent: "space-between",
      // margin: theme.spacing(1, 0),
      paddingLeft: theme.spacing(2),
      paddingRight: theme.spacing(1)
    },
    chipLabel: {
      color: theme.palette.primary.contrastText,
      maxWidth: "201px",
      overflowWrap: "break-word"
    }
  }),
  { name: "Tags" }
);
export const Tags: React.FC<TagsProps> = props => {
  const intl = useIntl();
  const classes = useStyles(props);
  const notify = useNotifier();
  const [tag, setTag] = useState("");
  const [error, setError] = useState("");
  const [addTags] = useAddTags({
    onCompleted: (data: any) => {
      const message = data.addTags.message;
      if (data.addTags.tagErrors.length) {
        notify({
          status: "error",
          text: message
        });
      } else {
        props.onRefetch();
        notify({
          status: "success",
          text: message
        });
        setTag("");
      }
    }
  });

  const [removeTags] = useRemoveTags({
    onCompleted: (data: any) => {
      const message = data.removeTags.message;
      if (data.removeTags.tagErrors.length) {
        notify({
          status: "error",
          text: message
        });
      } else {
        props.onRefetch();
        notify({
          status: "success",
          text: message
        });
      }
    }
  });

  const handleTagSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (tag.trim().length < 2) {
      setError("Tag length atleast 2");
    } else {
      addTags({
        variables: {
          id: props.id,
          tags: [tag]
        }
      });
      setError("");
    }
  };
  const handleChange = (e: any) => {
    setTag(e.target.value);
  };
  const handleTagDelete = (tagSelected: string) => {
    removeTags({
      variables: {
        id: props.id,
        tags: [tagSelected]
      }
    });
  };
  return (
    <Card>
      <CardTitle
        title={intl.formatMessage({
          defaultMessage: "Tags",
          description: "tags listing heading",
          id: "tags-title"
        })}
      />
      <CardContent>
        <form
          noValidate
          autoComplete="off"
          onSubmit={handleTagSubmit}
          className={classes.inputField}
        >
          <TextField
            id="standard-secondary"
            label="Create Tags"
            color="secondary"
            fullWidth
            type="search"
            value={tag}
            onChange={handleChange}
            helperText={error}
          />
        </form>

        <CardContent className={classes.tagContainer}>
          {props?.tagList &&
            props.tagList.length > 0 &&
            props.tagList.map(item => (
              <div className={classes.chip} key={item}>
                <div className={classes.chipInner}>
                  <Typography className={classes.chipLabel}>{item}</Typography>

                  <IconButton
                    className={classes.chipClose}
                    onClick={() => handleTagDelete(item)}
                  >
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </div>
              </div>
            ))}
        </CardContent>
      </CardContent>
    </Card>
  );
};
export default Tags;
