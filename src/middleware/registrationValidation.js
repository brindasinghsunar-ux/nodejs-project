const { body, param, query } = require("express-validator");

const validStatuses = ["pending", "confirmed", "cancelled", "attended"];

const createRegistrationValidation = [
  body("event")
    .notEmpty()
    .withMessage("Event ID is required")
    .bail()
    .isMongoId()
    .withMessage("Invalid event ID"),
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters"),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("Please provide a valid email"),
  body("phone")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 30 })
    .withMessage("Phone cannot exceed 30 characters")
    .matches(/^[\d\s+\-()]+$/)
    .withMessage("Phone must contain only digits, spaces, and valid characters"),
  body("numberOfAttendees")
    .optional()
    .isInt({ min: 1, max: 20 })
    .withMessage("Number of attendees must be between 1 and 20"),
  body("status")
    .optional({ checkFalsy: true })
    .isIn(validStatuses)
    .withMessage(`Status must be one of: ${validStatuses.join(", ")}`),
  body("notes")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Notes cannot exceed 500 characters"),
];

const updateRegistrationValidation = [
  param("id").isMongoId().withMessage("Invalid registration ID"),
  body("event")
    .optional({ checkFalsy: true })
    .isMongoId()
    .withMessage("Invalid event ID"),
  body("name")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters"),
  body("email")
    .optional({ checkFalsy: true })
    .trim()
    .bail()
    .isEmail()
    .withMessage("Please provide a valid email"),
  body("phone")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 30 })
    .withMessage("Phone cannot exceed 30 characters")
    .matches(/^[\d\s+\-()]+$/)
    .withMessage("Phone must contain only digits, spaces, and valid characters"),
  body("numberOfAttendees")
    .optional()
    .isInt({ min: 1, max: 20 })
    .withMessage("Number of attendees must be between 1 and 20"),
  body("status")
    .optional({ checkFalsy: true })
    .isIn(validStatuses)
    .withMessage(`Status must be one of: ${validStatuses.join(", ")}`),
  body("notes")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Notes cannot exceed 500 characters"),
];

const registrationIdValidation = [param("id").isMongoId().withMessage("Invalid registration ID")];

const eventIdValidation = [param("eventId").isMongoId().withMessage("Invalid event ID")];

const registrationQueryValidation = [
  query("event").optional().isMongoId().withMessage("Invalid event ID filter"),
  query("status").optional().isIn(validStatuses).withMessage("Invalid status filter"),
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be at least 1"),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100"),
];

module.exports = {
  createRegistrationValidation,
  updateRegistrationValidation,
  registrationIdValidation,
  eventIdValidation,
  registrationQueryValidation,
};