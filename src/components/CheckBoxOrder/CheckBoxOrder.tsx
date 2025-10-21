import { makeStyles, TextField } from "@material-ui/core";
import { Task } from "@saleor/containers/BackgroundTasks/types";
import useBackgroundTask from "@saleor/hooks/useBackgroundTask";
import useNotifier from "@saleor/hooks/useNotifier";
import { useOrdersExport } from "@saleor/orders/mutations";
import React, { useState } from "react";
import { useIntl } from "react-intl";

import FormSpacer from "../FormSpacer";
import RadioGroupField from "../RadioGroupField";
import SingleSelectField from "../SingleSelectField";

const useStyles = makeStyles(
  theme => ({
    tags: {
      textAlign: "left"
    }
  }),
  { name: "CustomerExportDialog" }
);

const toppings = [
  {
    name: "CREATED"
  },
  {
    name: "STATUS"
  },
  {
    name: "USER"
  },
  {
    name: "SHIPPING_ADDRESS"
  },
  {
    name: "CURRENCY"
  },
  {
    name: "SHIPPING_METHOD"
  },
  {
    name: "TOTAL_NET_AMOUNT"
  },
  {
    name: "VOUCHER"
  },
  {
    name: "DISCOUNT_AMOUNT"
  },
  {
    name: "VARIANT"
  },
  {
    name: "PRODUCT"
  },
  {
    name: "VARIANT_NAME"
  },
  {
    name: "PRODUCT_SKU"
  },
  {
    name: "QUANTITY"
  },
  {
    name: "GROSS_PRICE"
  },
  {
    name: "TAX_RATE"
  },
  {
    name: "PAYMENT_ID"
  }
];

// interface CheckBoxOrderProps {
//   // open: boolean;
//   // handleClose: () => void;
//   downloadCsv: (
//     choice?: string,
//     filter?: OrderFilterInput,
//     orders?: OrderList_orders_edges_node[],
//     count?: number
//   ) => void;
//   // orders?: OrderList_orders_edges_node[];
// }

export default function CheckBoxOrder({ setOpen }) {
  // const CheckBoxOrder: React.FC<CheckBoxOrderProps> = (
  //   {
  //     // open,
  //     // handleClose,
  //     // downloadCsv,
  //     // orders
  //   }
  // ) => {
  const classes = useStyles();
  const [selected, setSelected] = useState("ordersByDate");
  const [byDateChoice, setByDateChoice] = useState("between");
  const [tags, setTags] = useState<string>("");
  const [filterScope, setFilterScope] = useState("FILTER");
  const [gte, setDate] = useState(convertDate(new Date().toString()));
  const [lte, setEndDate] = useState(
    convertDate(
      new Date(new Date().setDate(new Date().getDate() + 1)).toString()
    )
  );

  function convertDate(inputFormat: string) {
    function pad(s) {
      return s < 10 ? "0" + s : s;
    }
    const d = new Date(inputFormat);
    return [pad(d.getFullYear()), pad(d.getMonth() + 1), pad(d.getDate())].join(
      "-"
    );
  }
  const [checkboxList, setCheckboxList] = useState([
    "CREATED",
    "STATUS",
    "USER",
    "SHIPPING_ADDRESS"
  ]);
  const filterChoices = [
    {
      value: "selectAll",
      label: "All Orders"
    },
    {
      value: "ordersByDate",
      label: "Orders by date"
    },
    // {
    //   value: "ordersByTag",
    //   label: "Orders by Tag"
    // }
  ];
  // const createFiltersAndDownload = () => {
  //   let filter = {};
  //   if (selected === "ordersByDate") {
  //     filter = {
  //       created: {
  //         gte: date,
  //         lte: byDateChoice === "equalTo" ? date : endDate
  //       }
  //     };
  //   }
  //   const gte = new Date(filter?.created?.gte);
  // const lte = new Date(filter?.created?.lte);
  // if (filter?.created?.gte === filter?.created?.lte) {
  //   gte.setHours(0);
  //   lte.setHours(24);
  // }

  // } else if (selected === "ordersByStatus") {
  //   filter = {
  //     status: [status]
  //   };
  // }
  // if (first === 0) {
  //   setFirst(500);
  // }
  // downloadCsv(selected, filter, orders, first === 0 ? 500 : first);
  // }
  const handleAddRemoveItem = item => {
    if (checkboxList.some(checkItem => checkItem === item)) {
      setCheckboxList(prev => {
        const newCheckbox = prev.filter(checkItem => checkItem !== item);
        return [...newCheckbox];
      });
    } else {
      setCheckboxList(prev => [...prev, item]);
    }
  };
  const { queue } = useBackgroundTask();

  const intl = useIntl();
  const notify = useNotifier();
  const [exportOrders] = useOrdersExport({
    onCompleted: (data: any) => {
      const errors = data.exportOrders.errors;
      if (errors.length === 0) {
        notify({
          text: intl.formatMessage({
            defaultMessage:
              "We are currently exporting your requested CSV. As soon as it is available it will be sent to your email address",
            id: "export_order_in_progress"
          }),
          title: intl.formatMessage({
            defaultMessage: "Exporting CSV",
            description: "waiting for export to end, header",
            id: "exporting_csv"
          })
        });
        queue(Task.EXPORT, {
          id: data.exportOrders.exportFile.id
        });
      } else {
        notify({
          status: "error",
          text: intl.formatMessage({
            defaultMessage: errors[0].message,
            description: "export order failed",
            id: "order_export_error"
          })
        });
      }
    }
  });

  const handleOrdersCreate = (data: any, gte: any, lte: any) => {
    const tagList = tags ? tags?.split(",")?.map(tag => tag.trim()) : []
    exportOrders({
      variables: {
        input: {
          exportInfo: {
            fields: [...data]
          },
          filter: {
            created: selected === "ordersByDate" ? { gte, lte } : null,
            // tags: tagList?.length ? {
            //   tagsList: tagList,
            //   filterType: "AND"
            // } : null
          },
          fileType: "CSV",
          ids: [],
          scope: filterScope
        }
      }
    });
  };

  const fields = Array.isArray(toppings) ? toppings.map(field => field.name) : []

  const selectedOrderFields = Array.isArray(checkboxList) ? checkboxList.filter(field =>
    fields.includes(field)
  ) : []

  const selectedAllOrderFields =
    selectedOrderFields.length === fields.length;

  const CheckBox = ({ name, checkboxList, handleAddRemoveItem }) => (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <label
        style={{
          justifyContent: "space-between",
          // marginLeft: "0.5rem",
          margin: "0.6rem",
          fontSize: "1rem",
          font: "inherit",
          fontFamily: "Inter, roboto, sans-serif"
        }}
      >
        {name}
      </label>
      <input
        style={{
          justifyContent: "space-between",
          color: "#ffffff",
          margin: "0.9rem 0.7rem 0.7rem 0.7rem",
          backgroundColor: "#06847B",
          cursor: "pointer"
        }}
        type="checkbox"
        value={name}
        checked={checkboxList.includes(name)}
        onChange={e => handleAddRemoveItem(e.target.value)}
      />
    </div>
  );

  return (
    <div className="App">
      <RadioGroupField
        choices={filterChoices}
        value={selected}
        onChange={e => {
          setSelected(e.target.value);
          if (e.target.value === "selectAll") {
            setFilterScope("ALL");
          } else {
            setFilterScope("FILTER");
          }
        }}
      />

      {selected === "ordersByDate" && (
        <>
          <SingleSelectField
            value={byDateChoice}
            choices={[
              { label: "equal to", value: "equalTo" },
              { label: "between", value: "between" }
            ]}
            onChange={e => setByDateChoice(e.target.value)}
          />
          <FormSpacer />
          {byDateChoice === "equalTo" ? (
            <TextField
              fullWidth
              name="gte"
              InputProps={{
                type: "date"
              }}
              label={"Date"}
              value={gte}
              onChange={e => setDate(e.target.value)}
            />
          ) : (
            <>
              <TextField
                name="gte"
                InputProps={{
                  type: "date"
                }}
                label={"Start date"}
                value={gte}
                onChange={e => setDate(e.target.value)}
              />
              <FormSpacer />
              <TextField
                name="lte"
                InputProps={{
                  type: "date"
                }}
                label={"End date"}
                value={lte}
                onChange={e => setEndDate(e.target.value)}
              />
            </>
          )}
        </>
      )}

      {selected === "ordersByTag" && (
        <TextField
          name="tags"
          label={intl.formatMessage({
            defaultMessage: "Tags",
            id: "tags"
          })}
          type="text"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          className={classes.tags}
        />
      )}

      <br />
      <br />
      <h3
        style={{
          display: "flex",
          textAlign: "left",
          padding: "5px 0",
          margin: "0 0 15px 0"
        }}
      >
        Select the Columns:
      </h3>

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <label
          style={{
            justifyContent: "space-between",
            // marginLeft: "0.5rem",
            margin: "0.6rem",
            fontSize: "1rem",
            font: "inherit",
            fontFamily: "Inter, roboto, sans-serif"
          }}
        >
          Select All
        </label>
        <input
          style={{
            justifyContent: "space-between",
            color: "#ffffff",
            margin: "0.9rem 0.7rem 0.7rem 0.7rem",
            backgroundColor: "#06847B",
            cursor: "pointer"
          }}
          checked={selectedAllOrderFields}
          type="checkbox"
          value={selectedAllOrderFields}
          onChange={() => setCheckboxList(!selectedAllOrderFields ? fields : [])}
        />
      </div>

      {toppings.map((item, index) => (
        <CheckBox
          key={index}
          name={item.name}
          handleAddRemoveItem={handleAddRemoveItem}
          checkboxList={checkboxList}
        />
      ))}
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #c6c1c1",
          justifyContent: "flex-end"
        }}
      >
        <button
          style={{
            margin: "15px 0 5px 0",
            paddingBottom: "5px",
            float: "right",
            color: "#ffffff",
            backgroundColor: "#06847B",
            padding: "6px 16px",
            fontSize: "0.875rem",
            font: "inherit",
            minWidth: "64px",
            width: "90px",
            boxSizing: "border-box",

            fontFamily: "Inter, roboto, sans-serif",
            fontWeight: 500,
            lineHeight: "1.75",
            borderRadius: "4px",
            cursor: "pointer"
          }}
          onClick={() => {
            handleOrdersCreate(checkboxList, gte, lte);
            if (checkboxList && gte && lte) {
              notify({
                status: "success",
                text: " CSV Exported"
              });
            }
            setOpen(false);
          }}
        >
          EXPORT
        </button>
      </div>
    </div>
  );
}
