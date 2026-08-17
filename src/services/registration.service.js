const Registration = require("../models/registrationModel");
const Event = require("../models/eventModels")

const checkEventCapacity = async (eventId, attendeesToAdd) => {
  const event = await Event.findById(eventId);
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }

  if (event.capacity != null) {
    const currentRegistrations = await Registration.aggregate([
      { $match: { event: event._id, status: { $in: ["pending", "confirmed"] } } },
      {
        $group: {
          _id: null,
          total: { $sum: "$numberOfAttendees" },
        },
      },
    ]);

    const totalRegistered = currentRegistrations[0]?.total || 0;
    if (totalRegistered + attendeesToAdd > event.capacity) {
      const err = new Error(
        `Event capacity (${event.capacity}) would be exceeded. Only ${Math.max(
          0,
          event.capacity - totalRegistered
        )} spots remaining`
      );
      err.status = 400;
      throw err;
    }
  }

  return event;
};

const createRegistration = async (registrationData) => {
  const { event: eventId, numberOfAttendees = 1 } = registrationData;

  const event = await Event.findById(eventId);
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }

  if (event.status === "cancelled") {
    const err = new Error("Cannot register for a cancelled event");
    err.status = 400;
    throw err;
  }

  await checkEventCapacity(eventId, numberOfAttendees);

  const registration = await Registration.create(registrationData);

  return {
    status: "success",
    statusCode: 201,
    data: { registration },
  };
};

const getAllRegistrations = async (filters) => {
  const { event, status, page = 1, limit = 20 } = filters;

  const query = {};
  const options = {};

  if (event) query.event = event;
  if (status) query.status = status;

  options.page = parseInt(page, 10);
  options.limit = parseInt(limit, 10);

  const total = await Registration.countDocuments(query);
  const registrations = await Registration.find(query)
    .populate("event", "title date location")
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
    data: { registrations },
  };
};

const getRegistrationById = async (id) => {
  const registration = await Registration.findById(id).populate("event", "title date location");
  if (!registration) {
    const err = new Error("Registration not found");
    err.status = 404;
    throw err;
  }
  return {
    status: "success",
    statusCode: 200,
    data: { registration },
  };
};

const updateRegistration = async (id, updateData) => {
  const registration = await Registration.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  }).populate("event", "title date location");

  if (!registration) {
    const err = new Error("Registration not found");
    err.status = 404;
    throw err;
  }
  return {
    status: "success",
    statusCode: 200,
    data: { registration },
  };
};

const deleteRegistration = async (id) => {
  const registration = await Registration.findByIdAndDelete(id);
  if (!registration) {
    const err = new Error("Registration not found");
    err.status = 404;
    throw err;
  }
  return {
    status: "success",
    statusCode: 200,
    message: "Registration cancelled successfully",
  };
};

const getRegistrationsByEvent = async (eventId, filters) => {
  const { status, page = 1, limit = 20 } = filters;

  const event = await Event.findById(eventId);
  if (!event) {
    const err = new Error("Event not found");
    err.status = 404;
    throw err;
  }

  const query = { event: eventId };
  if (status) query.status = status;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);

  const total = await Registration.countDocuments(query);
  const registrations = await Registration.find(query)
    .sort({ createdAt: -1 })
    .skip((pageNum - 1) * limitNum)
    .limit(limitNum);

  const totalPages = Math.ceil(total / limitNum);

  return {
    status: "success",
    statusCode: 200,
    total,
    totalPages,
    page: pageNum,
    limit: limitNum,
    data: { event: { title: event.title, date: event.date, location: event.location }, registrations },
  };
};

module.exports = {
  createRegistration,
  getAllRegistrations,
  getRegistrationById,
  updateRegistration,
  deleteRegistration,
  getRegistrationsByEvent,
};