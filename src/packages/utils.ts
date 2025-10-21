import moment from "moment";

type DefinedRange = {
  label: string;
  startDate: Date;
  endDate: Date;
};

const definedRanges: DefinedRange[] = [
  {
    label: "Today",
    startDate: moment()
      .startOf("day")
      .toDate(),
    endDate: moment()
      .endOf("day")
      .toDate()
  },
  {
    label: "Yesterday",
    startDate: moment()
      .subtract(1, "day")
      .startOf("day")
      .toDate(),
    endDate: moment()
      .subtract(1, "day")
      .endOf("day")
      .toDate()
  },
  {
    label: "Current Week",
    startDate: moment()
      .startOf("week")
      .toDate(),
    endDate: moment()
      .endOf("week")
      .toDate()
  },
  {
    label: "Previous Week",
    startDate: moment()
      .subtract(1, "week")
      .startOf("week")
      .toDate(),
    endDate: moment()
      .subtract(1, "week")
      .endOf("week")
      .toDate()
  },
  {
    label: "Current Month",
    startDate: moment()
      .startOf("month")
      .toDate(),
    endDate: moment()
      .endOf("month")
      .toDate()
  },
  {
    label: "Previous Month",
    startDate: moment()
      .subtract(1, "month")
      .startOf("month")
      .toDate(),
    endDate: moment()
      .subtract(1, "month")
      .endOf("month")
      .toDate()
  },
  {
    label: "Current Quarter",
    startDate: moment()
      .startOf("quarter")
      .toDate(),
    endDate: moment()
      .endOf("quarter")
      .toDate()
  },
  {
    label: "Previous Quarter",
    startDate: moment()
      .subtract(1, "quarter")
      .startOf("quarter")
      .toDate(),
    endDate: moment()
      .subtract(1, "quarter")
      .endOf("quarter")
      .toDate()
  },
  {
    label: "Current Year",
    startDate: moment()
      .startOf("year")
      .toDate(),
    endDate: moment()
      .endOf("year")
      .toDate()
  },
  {
    label: "Previous Year",
    startDate: moment()
      .subtract(1, "year")
      .startOf("year")
      .toDate(),
    endDate: moment()
      .subtract(1, "year")
      .endOf("year")
      .toDate()
  }
];

export default definedRanges;

export const getAllServiceIds = (data) => {
  const ids = [];
  
  data.serviceUnits.edges.forEach(edge => {
    // Add parent service ID
    ids.push(edge.node.id);
    
    // Add sub-service IDs if they exist
    if (edge.node.subServices?.edges?.length > 0) {
      edge.node.subServices.edges.forEach(subEdge => {
        ids.push(subEdge.node.id);
      });
    }
  });
  
  return ids;
};

export const flattenServices = serviceData => {
  const flattened = [];

  serviceData?.serviceUnits?.edges?.forEach(({ node }) => {
    flattened.push({
      id: node.id,
      name: node.name
    });
    node.subServices?.edges?.forEach(({ node: subNode }) => {
      flattened.push({
        id: subNode.id,
        name: subNode.name
      });
    });
  });

  return flattened;
};

export const packageTypeString = (packageType: string) => {
  switch (packageType) {
    case "FIX_DISCOUNT":
      return "FIX DISCOUNT";
    case "VARIABLE_DISCOUNT":
      return "VARIABLE DISCOUNT";
    case "COUNT":
      return "COUNT";
    default:
      return "";
  }
};
