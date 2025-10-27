const mongoose = require("mongoose");

const ScholarshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please add a title"],
      trim: true,
      maxlength: [200, "Title cannot be more than 200 characters"],
    },
    organization: {
      type: String,
      required: [true, "Please add an organization"],
      trim: true,
    },
    website_url: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
    },
    amount_awarded: {
      type: Number,
    },
    gpa_requirement: {
      type: Number,
    },
    location: {
      type: String,
      trim: true,
    },
    basis: {
      type: String,
      enum: [
        "Merit-Based",
        "Need-Based",
        "Merit and Need",
        "Athletic",
        "Field-Specific",
      ],
      default: "Merit-Based",
    },
    category: {
      type: String,
      enum: ["Scholarship", "Grant", "Fellowship"],
      default: "Scholarship",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Scholarship", ScholarshipSchema);
