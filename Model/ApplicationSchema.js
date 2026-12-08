const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    applicationId: {
      type: String,
      require: true,
      unique: true,
    },

    applicationName: {
      type: String,
      require: true,
    },

    allowedRoles: {
      type: [String],
      require: true,
    },
    defaultRole: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          return this.allowedRoles.includes(value);
        },
        message: "Invalid default role",
      },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Application", applicationSchema, "applications");
