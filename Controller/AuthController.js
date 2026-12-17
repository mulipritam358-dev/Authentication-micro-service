const Application = require("../Model/ApplicationSchema");
const User = require("../Model/userSchema");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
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
    if (!application)
      return res
        .status(400)
        .json({ message: "Invalid or Inactive Aplication" });

    if (existingUser)
      return res.status(400).json({ message: "Email already exist" });

    const hasppassword = await bcrypt.hash(password, 12);
    const newuser = await User.create({
      applicationId,
      email,
      password: hasppassword,
      role: application.defaultRole,
    });

    return res
      .status(201)
      .json({ message: "User signup successfully", user: newuser });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "User already exist" });
    }

    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const handleLogoin = async (req, res) => {
  const email =
    typeof req.body.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";
  const { password, applicationId } = req.body;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(email) || !password)
    return res.status(400).json({ errorInfo: "Invalid Credentials" });

  const JWT_SECRET = "Pass@222";

  try {
    const Existingapplication = await Application.findOne({
      applicationId,
      //   isActive: true,
    });

    if (!Existingapplication) {
      return res.status(400).json({ message: "Application is not listed" });
    }

    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ errorInfo: "Invalid Credentials" });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!isPasswordValid) {
      return res.status(401).json({ errorInfo: "Invalid Credentials" });
    }

    if (!JWT_SECRET) {
      return res
        .status(500)
        .json({ error: "Authentication is not configured" });
    }

    const token = jwt.sign({ sub: existingUser._id.toString() }, JWT_SECRET, {
      expiresIn: "8h",
    });
    res.cookie("uid", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 8 * 60 * 60 * 1000,
    });
    return res.status(200).json({
      message: "Login success",
      token,
      user: {
        applicationId: applicationId,
        id: existingUser._id.toString(),
        email: existingUser.email,
        role: existingUser.role,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: "Unable to log in" });
  }
};

const handleUpdateUser = async (req, res) => {
  try {
    const { id, applicationId, useremail, userrole } = req.user;

    const { email, role } = req.body;

    const updateData = {};

    if (email !== undefined) {
      updateData.email = email;
    }

    if (role !== undefined) {
      updateData.role = role.toLowerCase();
    }

    if (Object.keys(updateData).length == 0) {
      return res.status(400).json({ message: "No fieldsprovided to update" });
    }

    const updateUser = await User.findOneAndUpdate(
      { applicationId, email: useremail },
      { $set: updateData },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!updateUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }
    return res
      .status(200)
      .json({ message: "User updated successfully", user: updateUser });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to update user",
    });
  }
};

const handleDeleteUser = async (req, res) => {
  try {
    const { applicationId, useremail, userrole } = req.user;

    const { email } = req.body;

    if (useremail == email) {
      return res
        .status(403)
        .json({ message: "Not allow  to deactivate own account" });
    }
    if (userrole !== "admin") {
      return res
        .status(403)
        .json({ message: "Not Authorised for this action" });
    }

    const deactivateUser = await User.findOneAndDelete({
      applicationId,
      email,
    });

    if (!deactivateUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res
      .status(200)
      .json({ message: "User deleted successfully", deactivateUser });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to delete user",
    });
  }
};

const handleForgotPassword = async (req, res) => {
  try {
    // const { applicationId, useremail } = req.user;

    const { applicationId, email, password } = req.body;

    const user = await User.findOne({
      applicationId,
      email,
    }).select("+password");

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (isPasswordValid) {
      return res.status(400).json({ message: "Password should be different" });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (
      typeof password !== "string" ||
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res.status(400).json({
        message: "Invalid password format",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const updateUser = await User.findOneAndUpdate(
      {
        _id: user._id,
        applicationId,
        email,
      },
      {
        $set: {
          password: hashPassword,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!updateUser) {
      return res.status(400).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
module.exports = {
  handleCreateUser,
  handleLogoin,
  handleUpdateUser,
  handleDeleteUser,
  handleForgotPassword
};