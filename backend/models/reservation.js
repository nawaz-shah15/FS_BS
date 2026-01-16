// import mongoose from "mongoose";
// import validator from "validator";

// const reservationSchema = new mongoose.Schema({
//   firstName: {
//     type: String,
//     required: true,
//     minLength: [3, "First name must be of at least 3 Characters."],
//     maxLength: [30, "First name cannot exceed 30 Characters."],
//   },
//   lastName: {
//     type: String,
//     required: true,
//     minLength: [3, "Last name must be of at least 3 Characters."],
//     maxLength: [30, "Last name cannot exceed 30 Characters."],
//   },
//   date: {
//     type: String,
//     required: true,
//   },
//   time: {
//     type: String,
//     required: true,
//   },
//   email: {
//     type: String,
//     required: true,
//     validate: [validator.isEmail, "Provide a valid email"],
//   },
//   phone: {
//     type: String,
//     required: true,
//     minLength: [11, "Phone number must contain 11 Digits."],
//     maxLength: [11, "Phone number must contain 11 Digits."],
//   },
// });

// export const Reservation = mongoose.model("Reservation", reservationSchema);


import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
    },
    lastName: {
      type: String,
      required: [true, "Last name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
    },
    date: {
      type: String,
      required: [true, "Date is required"],
    },
    time: {
      type: String,
      required: [true, "Time is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
    },
  },
  { timestamps: true } // adds createdAt & updatedAt
);

export const Reservation = mongoose.model("Reservation", reservationSchema);
