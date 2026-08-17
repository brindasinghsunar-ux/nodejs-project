const { body, param, query } = require("express-validator");

const validCategories = ["technology", "business", "music", "sports", "food", "other"];
const validStatuses = ["draft", "published", "cancelled", "completed"];

const buildEventBodyRules = ({ required }) => {
  const rules = [];

  rules.push(
    body("title")
      .trim()
      .notEmpty()
      .withMessage("Title is required")
      .isLength({ max: 200 })
      .withMessage("Title cannot exceed 200 characters")
  );

  rules.push(
    body("description")
      .trim()
      .notEmpty()
      .withMessage("Description is required")
      .isLength({ max: 5000 })
      .withMessage("Description cannot exceed 5000 characters")
  );

  rules.push(
    body("date")
      .notEmpty()
      .withMessage("Date is required")
      .custom((value) => {
        const inputDate = new Date(value);
        if (inputDate <= new Date()) {
          throw new Error("Event date must be in the future");
        }
        return true;
      })
  );

  rules.push(
    body("location")
      .trim()
      .notEmpty()
      .withMessage("Location is required")
      .isLength({ max: 300 })
      .withMessage("Location cannot exceed 300 characters")
  );

  rules.push(
    body("category")
      .optional({ checkFalsy: true })
      .trim()
      .isIn(validCategories)
      .withMessage(`Category must be one of: ${validCategories.join(", ")}`)
  );

  rules.push(
    body("capacity")
      .optional({ nullable: true })
      .isInt({ min: 1 })
      .withMessage("Capacity must be an integer of at least 1")
  );

  rules.push(
    body("organizer")
      .trim()
      .notEmpty()
      .withMessage("Organizer name is required")
      .isLength({ max: 100 })
      .withMessage("Organizer name cannot exceed 100 characters")
  );

  rules.push(
    body("organizerEmail")
      .optional({ checkFalsy: true })
      .trim()
      .isEmail()
      .withMessage("Please provide a valid organizer email")
  );

  rules.push(
    body("organizerPhone")
      .optional({ checkFalsy: true })
      .trim()
      .isLength({ max: 30 })
      .withMessage("Phone cannot exceed 30 characters")
      .matches(/^[\d\s+\-()]+$/)
      .withMessage("Phone must contain only digits, spaces, and valid characters")
  );

  rules.push(
    body("status")
      .optional({ checkFalsy: true })
      .isIn(validStatuses)
      .withMessage(`Status must be one of: ${validStatuses.join(", ")}`)
  );

  rules.push(
    body("isFeatured")
      .optional({ checkFalsy: true })
      .isBoolean()
      .withMessage("isFeatured must be a boolean")
  );

  return rules;
};

const createEventValidation = [
  ...buildEventBodyRules({ required: true }),
];

const updateEventValidation = [
  param("id").isMongoId().withMessage("Invalid event ID"),
  body("title").optional().trim().isLength({ max: 200 }).withMessage("Title cannot exceed 200 characters"),
  body("description").optional().trim().isLength({ max: 5000 }).withMessage("Description cannot exceed 5000 characters"),
  body("date")
    .optional()
    .custom((value) => {
      const inputDate = new Date(value);
      if (inputDate <= new Date()) {
        throw new Error("Event date must be in the future");
      }
      return true;
    }),
  body("location").optional().trim().isLength({ max: 300 }).withMessage("Location cannot exceed 300 characters"),
  body("category")
    .optional({ checkFalsy: true })
    .trim()
    .isIn(validCategories)
    .withMessage(`Category must be one of: ${validCategories.join(", ")}`),
  body("capacity").optional({ nullable: true }).isInt({ min: 1 }).withMessage("Capacity must be an integer of at least 1"),
  body("organizer").optional().trim().isLength({ max: 100 }).withMessage("Organizer name cannot exceed 100 characters"),
  body("organizerEmail")
    .optional({ checkFalsy: true })
    .trim()
    .isEmail()
    .withMessage("Please provide a valid organizer email"),
  body("organizerPhone")
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 30 })
    .withMessage("Phone cannot exceed 30 characters")
    .matches(/^[\d\s+\-()]+$/)
    .withMessage("Phone must contain only digits, spaces, and valid characters"),
  body("status")
    .optional({ checkFalsy: true })
    .isIn(validStatuses)
    .withMessage(`Status must be one of: ${validStatuses.join(", ")}`),
  body("isFeatured").optional({ checkFalsy: true }).isBoolean().withMessage("isFeatured must be a boolean"),
];

const eventIdValidation = [param("id").isMongoId().withMessage("Invalid event ID")];

const eventQueryValidation = [
  query("category").optional().isIn(validCategories).withMessage("Invalid category filter"),
  query("status").optional().isIn(validStatuses).withMessage("Invalid status filter"),
  query("dateFrom").optional().isISO8601().withMessage("dateFrom must be a valid date"),
  query("dateTo").optional().isISO8601().withMessage("dateTo must be a valid date"),
  query("search").optional().isLength({ min: 1 }).withMessage("Search term is required"),
  query("page").optional().isInt({ min: 1 }).withMessage("Page must be at least 1"),
  query("limit").optional().isInt({ min: 1, max: 100 }).withMessage("Limit must be between 1 and 100"),
];

module.exports = {
  createEventValidation,
  updateEventValidation,
  eventIdValidation,
  eventQueryValidation,
};