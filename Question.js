// const mongoose = require("mongoose");

// const questionSchema = new mongoose.Schema({
//   question: String,
//   options: [String],
//   answer: Number, // index of the correct option
// });

// module.exports = mongoose.model("Question", questionSchema);
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    answer: { type: Number, required: true } // index of correct option
});

module.exports = mongoose.model("Question", questionSchema);
