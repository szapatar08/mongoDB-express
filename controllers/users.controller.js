const user = require("../models/users.model.js");

const getUsers = async (req, res) => {
  try {
    const users = await user.find({});
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const users = await user.findById(id);
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const postUsers = async (req, res) => {
  try {
    const users = await user.create(req.body);
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUsers = async (req, res) => {
  try {
    const { id } = req.params;
    const users = await user.findByIdAndUpdate(id, req.body);

    if (!users) return res.status(400).json({ message: "Product not found" });

    const userUpdated = await user.findById(id);
    res.status(200).json(userUpdated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteUsers = async (req, res) => {
  try {
    const { id } = req.params;
    const users = await user.findByIdAndDelete(id);

    if (!users) return res.status(400).json({ message: "Product not found" });

    res.status(200).json({ message: "Product deleted sucessfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getUsers,
  getUser,
  postUsers,
  updateUsers,
  deleteUsers,
};
