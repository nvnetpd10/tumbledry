import { IconButton, TableCell, TableRow, TextField, Typography } from "@material-ui/core";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";
import Portal from "@material-ui/core/Portal";
import DeleteIcon from "@material-ui/icons/Delete";
import EditIcon from "@material-ui/icons/Edit";
import { FormChange } from "@saleor/hooks/useForm";
import ejs from "easy-json-schema";
import React, { useState } from "react";

import {
  nameInputPrefix,
  nameSeparator,
  valueInputPrefix
} from "./MetadataCard";
import Popup from "./Popup";
import useStyles from "./styles";
import { EventDataAction } from "./types";
import { MAREKTING_KEY_TITLE } from "./MarketingMetaCard";
import { getMetaDataValue, parseJson } from "@saleor/misc";
import { Metadata_metadata } from "@saleor/fragments/types/Metadata";
export interface IFormProps {
  field: any;
  fieldIndex: any;
  onChange: FormChange;
  shopMetaData: Metadata_metadata[]
  
}

export const MetaRow: React.FC<IFormProps> = ({
  field,
  fieldIndex,
  onChange,
  shopMetaData
}) => {



  const dataVal = field?.value;




  const [OpenPopup, setOpenPopup] = React.useState(false);
  const [showMore, setShowMore] = React.useState(false);
  const classes = useStyles({});
  const isJson = value => {
    try {
      JSON.parse(value);
    } catch {
      return false;
    }
    return true;
  };

  const schema = ejs(
    isJson(dataVal) ? JSON.parse(dataVal) : dataVal
  );

  const title = field.key;

  const formData = isJson(dataVal) ? JSON.parse(dataVal) : dataVal;
  const handleSubmit = e => {
    e.preventDefault();
    if (UpdatedData !== formData) {
      onChange({
        target: {
          name: `${valueInputPrefix}${nameSeparator}${fieldIndex}`,
          value: UpdatedData
        }
      });
    }

    setOpenPopup(false);
  };
  let UpdatedData = formData;
  const onFormChange = (e: any) => {
    UpdatedData = JSON.stringify(e.formData);
  };

  const handleShowOp = () => {
    setShowMore(prev => !prev);
  };
  const handleTextAreaClass = () => {
    const length = field.value.length;
    if (length > 400) {
      if (!showMore) {
        return classes.inputLess;
      }
      if (showMore) {
        return classes.input;
      }
    }
    return classes.input;
  };

  const isMarketingDataId = formData.hasOwnProperty('id') ? true : false;

  // console.log("isMarketingDataId", isMarketingDataId, formData);



  const [marketingId, setMarketingId] = useState(formData?.id);
  const onIDChange = async (e) => {
    // setMarketingId(e.target.value);
    const updatedValue = {
        id: e.target.value,
      enable: true,
    }
    e.target.value = JSON.stringify(updatedValue);
    onChange(e)
  };

  return (
    <>
      <TableRow data-test="field" key={fieldIndex}>
        <TableCell className={classes.colName}>
          <Typography className={classes.inputTitle} title={field.key}>
              {MAREKTING_KEY_TITLE[field?.key]}
            </Typography>
        </TableCell>
        <TableCell className={classes.colValue}>
            {isMarketingDataId ? <TextField
            InputProps={{
              classes: {
                root: handleTextAreaClass()
              }
            }}
            multiline
            name={`${valueInputPrefix}${nameSeparator}${fieldIndex}`}
            fullWidth
            onChange={(e) => {
              onChange(e, field?.key)}}
            // value={field.value}
            value={formData?.id}
            disabled={!field.key}
          /> : <TextField
          InputProps={{
            classes: {
              root: handleTextAreaClass()
            }
          }}
          multiline
          name={`${valueInputPrefix}${nameSeparator}${fieldIndex}`}
          fullWidth
          onChange={(e) =>onChange(e, field?.key)}
          // value={field.value}
          value={formData}
          disabled={!field.key}
        />}
          
        </TableCell>
        <TableCell className={classes.colAction}>
          {field.value.length > 400 && !showMore && (
            <IconButton
              className={classes.svgBtn}
              color="primary"
              onClick={handleShowOp}
            >
              <ArrowForwardIcon className={classes.more} />
            </IconButton>
          )}
          {field.value.length > 400 && showMore && (
            <IconButton
              className={classes.svgBtn}
              color="primary"
              onClick={handleShowOp}
            >
              <ArrowForwardIcon className={classes.less} />
            </IconButton>
          )}
          {/* <IconButton
            className={classes.svgBtn}
            color="primary"
            onClick={() => setOpenPopup(true)}
            disabled={!field.key}
          >
            <EditIcon />
          </IconButton> */}
          {/* <IconButton
            className={classes.svgBtn}
            color="primary"
            data-test="deleteField"
            data-test-id={fieldIndex}
            onClick={() =>
              onChange({
                target: {
                  name: EventDataAction.delete,
                  value: fieldIndex
                }
              })
            }
          >
            <DeleteIcon />
          </IconButton> */}
        </TableCell>
        <Portal>
          {OpenPopup && (
            <Popup
              title={title}
              schema={schema}
              formData={formData && formData}
              openPopup={OpenPopup}
              setOpenPopup={setOpenPopup}
              onChange={onFormChange}
              handleSubmit={handleSubmit}
            />
          )}
        </Portal>
      </TableRow>
    </>
  );
};
MetaRow.displayName = "MetaRow";
export default MetaRow;
