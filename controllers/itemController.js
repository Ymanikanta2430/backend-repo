let items = [];

exports.getItems = (req, res) => {
  res.json(items);
};

exports.createItem = (req, res) => {
  const { name } = req.body;

  const newItem = {
    id: items.length + 1,
    name,
  };

  items.push(newItem);
  res.json(newItem);
};

exports.updateItem = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  const item = items.find((i) => i.id == id);

  if (item) {
    item.name = name;
    res.json(item);
  } else {
    res.status(404).json({ message: "Item not found" });
  }
};

exports.deleteItem = (req, res) => {
  const { id } = req.params;

  items = items.filter((i) => i.id != id);

  res.json({ message: "Item deleted" });
};
