exports.normalizePositions = (items) => {
  /**
   * Input:
   * [{ id, position }, ...]
   *
   * Output:
   * [{ id, position: 1 }, { id, position: 2 }]
   */
  return items.map((item, index) => ({
    ...item,
    position: index + 1
  }));
};
