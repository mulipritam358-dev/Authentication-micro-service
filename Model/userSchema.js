const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    applicationId: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true,
      trim: true
    },
    password: {
      type: String,
      require: true,
    },
 
    role: {
      type: String,
      enum: ["admin", "owner", "user"],
      default: "user",
    }, 
      isActive: {
    type: Boolean,
    default: true
  }

  },
  { timestamps: true },
);

userSchema.index(
    {applicationId: 1, email: 1}, 
    {unique: true}
)
const User = mongoose.model("User", userSchema);

module.exports = User;