const MenuItem = require("../models/MenuItem");
const AppError = require("../utils/AppError"); // adjust path if yours differs
const asyncHandler = require("../utils/asyncHandler"); // adjust path if yours differs

// GET /menu-items
const listMenuItems = asyncHandler(async (req, res) => {
  // Parse query params with defaults
  let page = parseInt(req.query.page) || 1;
  let limit = parseInt(req.query.limit) || 10;

  // Sanity checks
  if (page < 1) page = 1;
  if (limit < 1) limit = 10;
  if (limit > 100) limit = 100; // cap server-side as assignment requires

  const items = await MenuItem.find()
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit)
    .select("-__v")
    .lean();

  return res.status(200).json({
    data: items,
    page,
    limit,
  });
});

// GET /menu-items/:id
const getMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.id);
  if (!item) throw new AppError("Menu item not found", 404);
  return res.status(200).json({ data: item });
});

// POST /menu-items
const createMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.create(req.body);
  return res
    .status(201)
    .location(`/menu-items/${item._id}`)
    .json({ data: item });
});

// PUT /menu-items/:id  (full replace)
const replaceMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true, overwrite: true }, // overwrite makes it a true PUT
  );
  if (!item) throw new AppError("Menu item not found", 404);
  return res.status(200).json({ data: item });
});

// PATCH /menu-items/:id  (partial update)
const updateMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw new AppError("Menu item not found", 404);
  return res.status(200).json({ data: item });
});

// DELETE /menu-items/:id
const deleteMenuItem = asyncHandler(async (req, res) => {
  const item = await MenuItem.findByIdAndDelete(req.params.id);
  if (!item) throw new AppError("Menu item not found", 404);
  return res.status(204).end();
});

module.exports = {
  listMenuItems,
  getMenuItem,
  createMenuItem,
  replaceMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
