const Event = require("../models/eventModels")

const createEvent = async (eventData, userId) => {
  const event = await Event.create({ ...eventData, createdBy: userId });
  await event.populate("createdBy", "name email");
  return {
    status: "success",
    statusCode: 201,
    data: { event },
  };
};

const getAllEvents = async (filters) => {
  const { category, status, dateFrom, dateTo, search, page = 1, limit = 20 } = filters;

  const query = {};
  const options = {};

  if (category) query.category = category;
  if (status) query.status = status;

  if (dateFrom || dateTo) {
    query.date = {};
    if (dateFrom) query.date.$gte = new Date(dateFrom);
    if (dateTo) query.date.$lte = new Date(dateTo);
  }

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
      { organizer: { $regex: search, $options: "i" } },
    ];
  }

  options.page = parseInt(page, 10);
  options.limit = parseInt(limit, 10);

  const total = await Event.countDocuments(query);
  const events = await Event.find(query)
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 })
    .skip((options.page - 1) * options.limit)
    .limit(options.limit);

  const totalPages = Math.ceil(total / options.limit);

  return {
    status: "success",
    statusCode: 200,
    total,
    totalPages,
    page: options.page,
    limit: options.limit,
    data: { events },
  };
};

const getEventById = async (id) => {
  const event = await Event.findById(id).populate("createdBy", "name email");
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }
  return {
    status: "success",
    statusCode: 200,
    data: { event },
  };
};

const updateEvent = async (id, updateData) => {
  const event = await Event.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).populate("createdBy", "name email");
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }
  return {
    status: "success",
    statusCode: 200,
    data: { event },
  };
};

const deleteEvent = async (id) => {
  const Registration = require("../models/registrationModel");
  const event = await Event.findById(id);
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }

  await Registration.deleteMany({ event: id });
  await Event.findByIdAndDelete(id);

  return {
    status: "success",
    statusCode: 200,
    message: "Event deleted successfully",
  };
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
};