import { VoucherDetailsPageFormData } from "@saleor/discounts/components/VoucherDetailsPage";
import { AssignedProductsList_products_edges_node } from "@saleor/discounts/types/AssignedProductsList";
import { maybe } from "@saleor/misc";

export const getSkusFromCondition = (formData: VoucherDetailsPageFormData) => {
  let initSkus;
  const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
  try {
    initSkus = maybe(
      () => conditionJson?.condition?.[0]?.condition?.valid_on_skus,
      []
    );
  } catch (error) {
    console.error(error);
  }
  return initSkus;
};

export const clearCheckedProducts = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  checkedProducts: AssignedProductsList_products_edges_node[]
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const assignedSkuArray: string[] =
      conditionJson.condition[0].condition.valid_on_skus;
    const updatedConditionJson = conditionJson;
    const conditionObject = updatedConditionJson.condition[0].condition;
    // Get array of sku which are not checked
    const filteredSkuArray = [];
    const clearedSkuArray = [];
    const clearedProductsArray = [];

    assignedSkuArray.forEach(assignedSku => {
      const assignedCheckedProduct = checkedProducts.find(product =>
        product.variants.find(variant => variant.sku === assignedSku)
      );
      if (assignedCheckedProduct) {
        clearedSkuArray.push(assignedSku);
        clearedProductsArray.push(assignedCheckedProduct);
      } else {
        filteredSkuArray.push(assignedSku);
      }
    });

    if (filteredSkuArray.length) {
      updatedConditionJson.condition[0].condition.valid_on_skus = filteredSkuArray;
    } else {
      delete conditionObject.valid_on_skus;
      updatedConditionJson.condition[0].condition = conditionObject;
    }

    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("clearCheckedSku::", error);
  }
};

export const removeSkuBySku = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  sku: string[]
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignments =
      conditionJson.condition[0].condition.valid_on_skus;
    const updatedConditionJson = conditionJson;
    const conditionObject = updatedConditionJson.condition[0].condition;
    if (currentAssignments?.length === sku.length) {
      delete conditionObject.valid_on_skus;
      updatedConditionJson.condition[0].condition = conditionObject;
    } else {
      updatedConditionJson.condition[0].condition.valid_on_skus = currentAssignments.filter(
        assignmentSku => !sku.includes(assignmentSku)
      );
    }
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("removeSkuBySku::", error);
  }
};

export const clearCheckedCollections = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  checkedCollections: any
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignmentsIds: string[] =
      conditionJson.condition[0].condition.valid_on_collections;
    const assignedCollectionIdArray = currentAssignmentsIds.map(item => {
      let x = "Collection:" + item;
      x = btoa(x);
      return x;
    });
    const updatedConditionJson = conditionJson;
    const conditionObject = updatedConditionJson.condition[0].condition;
    if (currentAssignmentsIds?.length === checkedCollections?.length) {
      delete conditionObject.valid_on_collections;
      updatedConditionJson.condition[0].condition = conditionObject;
    } else {
      // Get array of ids which are not checked
      const filteredCollectionArray = [];
      const clearedCollectionIdsArray = [];
      const clearedCollectionsArray = [];
      assignedCollectionIdArray.forEach(assignedId => {
        const assignedCheckedCollection = checkedCollections.find(
          collection => collection.id === assignedId
        );
        if (assignedCheckedCollection) {
          clearedCollectionIdsArray.push(assignedId);
          clearedCollectionsArray.push(assignedCheckedCollection);
        } else {
          filteredCollectionArray.push(assignedId);
        }
      });

      updatedConditionJson.condition[0].condition.valid_on_collections = filteredCollectionArray.map(
        id => {
          let x = atob(id);
          if (x.includes(":")) {
            x = x.slice(x.indexOf(":") + 1);
          }
          return Number(x);
        }
      );
    }
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("clearCheckedCollections::", error);
  }
};

export const removeCollectionById = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  id: string[]
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignments =
      conditionJson.condition[0].condition.valid_on_collections;
    const currentAssignmentsIds = currentAssignments.map(item => {
      let x = "Collection:" + item;
      x = btoa(x);
      return x;
    });
    const updatedConditionJson = conditionJson;
    const conditionObject = updatedConditionJson.condition[0].condition;
    if (currentAssignments?.length === 1) {
      delete conditionObject.valid_on_collections;
      updatedConditionJson.condition[0].condition = conditionObject;
    } else {
      updatedConditionJson.condition[0].condition.valid_on_collections = currentAssignmentsIds.filter(
        assignmentId => !id.includes(assignmentId)
      );
      updatedConditionJson.condition[0].condition.valid_on_collections = updatedConditionJson.condition[0].condition.valid_on_collections.map(
        id => {
          let x = atob(id);
          if (x.includes(":")) {
            x = x.slice(x.indexOf(":") + 1);
          }
          return Number(x);
        }
      );
    }
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("removeCollectionById::", error);
  }
};

export const clearCheckedCategories = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  checkedCategories: any
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignmentsIds: string[] =
      conditionJson.condition[0].condition.valid_on_categories;
    const assignedCategoryIdArray = currentAssignmentsIds.map(item => {
      let x = "Category:" + item;
      x = btoa(x);
      return x;
    });
    const updatedConditionJson = conditionJson;
    // Get array of ids which are not checked
    const filteredCategoryArray = [];
    const clearedCategoryIdsArray = [];
    const clearedCategoriesArray = [];
    assignedCategoryIdArray.forEach(assignedId => {
      const assignedCheckedCategory = checkedCategories.find(
        category => category.id === assignedId
      );
      if (assignedCheckedCategory) {
        clearedCategoryIdsArray.push(assignedId);
        clearedCategoriesArray.push(assignedCheckedCategory);
      } else {
        filteredCategoryArray.push(assignedId);
      }
    });

    updatedConditionJson.condition[0].condition.valid_on_categories = filteredCategoryArray.map(
      id => {
        let x = atob(id);
        if (x.includes(":")) {
          x = x.slice(x.indexOf(":") + 1);
        }
        return Number(x);
      }
    );
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("clearCheckedCategories::", error);
  }
};

export const removeCategoryById = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  id: string[]
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignments =
      conditionJson.condition[0].condition.valid_on_categories;
    const currentAssignmentsIds = currentAssignments.map(item => {
      let x = "Category:" + item;
      x = btoa(x);
      return x;
    });
    const updatedConditionJson = conditionJson;
    updatedConditionJson.condition[0].condition.valid_on_categories = currentAssignmentsIds.filter(
      assignmentId => !id.includes(assignmentId)
    );
    updatedConditionJson.condition[0].condition.valid_on_categories = updatedConditionJson.condition[0].condition.valid_on_categories.map(
      id => {
        let x = atob(id);
        if (x.includes(":")) {
          x = x.slice(x.indexOf(":") + 1);
        }
        return Number(x);
      }
    );
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("removeCategoryById::", error);
  }
};

export const clearCheckedCustomers = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  checkedCustomers: any
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const assignedEmailsArray: string[] =
      conditionJson.condition[0].condition.valid_on_customers;
    const updatedConditionJson = conditionJson;
    // Get array of ids which are not checked
    const filteredEmailArray = [];
    const clearedEmailArray = [];
    const clearedCustomersArray = [];
    assignedEmailsArray.forEach(assignedEmail => {
      const assignedCheckedCustomer = checkedCustomers.find(
        customer => customer === assignedEmail
      );
      if (assignedCheckedCustomer) {
        clearedEmailArray.push(assignedEmail);
        clearedCustomersArray.push(assignedCheckedCustomer);
      } else {
        filteredEmailArray.push(assignedEmail);
      }
    });

    updatedConditionJson.condition[0].condition.valid_on_customers = filteredEmailArray;
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("clearCheckedCustomers::", error);
  }
};

export const removeCustomerByEmail = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  email: string
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignments =
      conditionJson.condition[0].condition.valid_on_customers;
    const updatedConditionJson = conditionJson;
    updatedConditionJson.condition[0].condition.valid_on_customers = currentAssignments.filter(
      assignmentEmail => !email.includes(assignmentEmail)
    );
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("removeCustomerByEmail::", error);
  }
};

export const clearCheckedBundles = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  checkedBundles: AssignedProductsList_products_edges_node[]
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const assignedSkuObject =
      conditionJson?.condition[0]?.condition?.valid_on_bundles;
    const updatedConditionJson = conditionJson;

    checkedBundles.forEach(e => delete assignedSkuObject[e]);

    updatedConditionJson.condition[0].condition.valid_on_bundles = assignedSkuObject;
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("clearCheckedSku::", error);
  }
};

export const removeBundleBySku = (
  formData: VoucherDetailsPageFormData,
  set: (data: VoucherDetailsPageFormData) => void,
  triggerChange: () => void,
  sku: string
) => {
  try {
    const conditionJson = maybe(() => JSON.parse(formData.conditionJson), {});
    const currentAssignments =
      conditionJson.condition[0].condition.valid_on_bundles;
    const updatedConditionJson = conditionJson;
    delete currentAssignments[sku];
    updatedConditionJson.condition[0].condition.valid_on_bundles = currentAssignments;
    set({
      ...formData,
      conditionJson: JSON.stringify(updatedConditionJson)
    });
    triggerChange();
  } catch (error) {
    console.error("removeSkuBySku::", error);
  }
};
