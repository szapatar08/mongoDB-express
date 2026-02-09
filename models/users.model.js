const mongoose = require("mongoose");

const usersSchema = mongoose.Schema({
  fullName: {
    type: String,
    required: [true, "Please enter your full name."],
  },
  role: {
    type: String,
    required: true,
    default: "user",
  },
  abilities: {
    type: Array,
    required: true,
    default: [],
  },
  salaryExpected: {
    type: Number,
    required: true,
    default: 0,
  },
});

const users = mongoose.model("user", usersSchema);

module.export = users;
