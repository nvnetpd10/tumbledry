// import { MenuItem, MenuList, Paper } from "@material-ui/core";
import React from "react";
// import { useGenericFormNameListQuery } from "../../genericform/queries";

interface FormNameListProps {
  handleFormSelector: Function;
}

const FormNameList: React.FC<FormNameListProps> = () => {
  // const { handleFormSelector } = props;

  // const { data }: any = useGenericFormNameListQuery({
  //   variables: {
  //     first: 100,
  //     skip: 1
  //   }
  // });
  // const formNameList = data?.genericFormName;
  // return (
  //   <>
  //     {formNameList?.length ? (
  //       <Paper style={{ maxHeight: 200, overflow: "auto" }}>
  //         <MenuList>
  //           {formNameList?.map((formData, i) => {
  //             return (
  //               <MenuItem
  //                 onClick={() => handleFormSelector(formData.formName)}
  //                 key={i}
  //               >
  //                 {formData.formName}
  //               </MenuItem>
  //             );
  //           })}
  //         </MenuList>
  //       </Paper>
  //     ) : (
  //       ""
  //     )}
  //   </>
  // );

  return <></>
};

FormNameList.displayName = "FormNameList";
export default FormNameList;
