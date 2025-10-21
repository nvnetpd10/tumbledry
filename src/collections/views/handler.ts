export function createCollectionReorderHandler(
  collection,
  reorderCollectionItem,
  refetch
) {
  return ({ newIndex, oldIndex }) => {
    reorderCollectionItem({
      collectionId: collection.id,
      move: {
        productId: collection.products.edges[oldIndex].node.id,
        sortOrder: newIndex - oldIndex
      }
    });
    refetch();
  };
}
