const Application = require("../Model/ApplicationSchema");
const User = require("../Model/userSchema");
const bcrypt = require("bcryptjs");
const handleCreateUser = async (req, res) => {
  try {
    const { applicationId, email, password } = req.body;

    if (!applicationId) {
      return res.status(400).json({ message: "Application not Recognise" });
    }

    if (!email || !password) {
      return res.status(400).json({ message: "All fields are require" });
    }

    const normaliseEmail = email.trim().toLowerCase();
    const application = await Application.findOne({
      applicationId,
    //   isActive: true,
    });

    const existingUser = await User.findOne({
      applicationId,
      email: normaliseEmail,
    });
    console.log("Appl", existingUser, application);
    if (!application)
      return res
        .status(400)
        .json({ message: "Invalid or Inactive Aplication" });

    if (existingUser)
      return res.status(400).json({ message: "Email already exist" });

    const hasppassword = await bcrypt.hash(password, 12);

    console.log("hasppassword", hasppassword)
    const newuser = await User.create({
      applicationId,
      email,
    //   email: normaliseEmail,
      password: hasppassword,
      role: application.defaultRole
    });


    console.log("newUser", newuser)

    return res
      .status(201)
      .message({ message: "User signup successfully", newuser });
  } catch (error) {
    console.log(error)
    if (error.code === 11000) {
      return res.status(409).json({ message: "User already exist" });
    }

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = { handleCreateUser };
