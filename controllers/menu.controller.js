const { v4: uuidv4 } = require("uuid");

let menuItems = [
  { id: "1", name: "Pizza", price: 12, category: "Mains" },
  { id: "2", name: "Salad", price: 8, category: "Starters" },
];

function listMenuItems(req, res) {
  return res.status(200).json({ data: menuItems });
}

function getMenuItem(req, res) {
  const id = req.params.id;
  const item = menuItems.find((i) => i.id === id);
  if (!item)
    return res.status(404).json({ error: { message: "menu item not found" } });
  return res.status(200).json({ data: item });
}

function createMenuItem(req, res) {
  const body = req.body;
  if (!body || !body.name)
    return res.status(400).json({ error: { message: "name is required" } });
  const newItem = { id: uuidv4(), ...body };
  menuItems.push(newItem);
  return res.status(201).json({ data: newItem });
}

function replaceMenuItem(req, res) {
  const id = req.params.id;
  const idx = menuItems.findIndex((i) => i.id === id);
  if (idx === -1)
    return res.status(404).json({ error: { message: "menu item not found" } });
  const newItem = { id, ...req.body };
  menuItems[idx] = newItem;
  return res.status(200).json({ data: newItem });
}

function updateMenuItem(req, res) {
  const id = req.params.id;
  const idx = menuItems.findIndex((i) => i.id === id);
  if (idx === -1)
    return res.status(404).json({ error: { message: "menu item not found" } });
  const merged = { ...menuItems[idx], ...req.body, id };
  menuItems[idx] = merged;
  return res.status(200).json({ data: merged });
}

function deleteMenuItem(req, res) {
  const id = req.params.id;
  const idx = menuItems.findIndex((i) => i.id === id);
  if (idx === -1)
    return res.status(404).json({ error: { message: "menu item not found" } });
  menuItems.splice(idx, 1);
  return res.status(204).end();
}

module.exports = {
  listMenuItems,
  getMenuItem,
  createMenuItem,
  replaceMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
