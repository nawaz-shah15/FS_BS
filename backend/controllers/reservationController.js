import ErrorHandler from "../middlewares/error.js";
import { Reservation } from "../models/reservation.js";

/* =========================
   CREATE RESERVATION (POST)
========================= */
export const createReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.create(req.body);

    res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================
   GET ALL RESERVATIONS
========================= */
export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find();

    res.status(200).json({
      success: true,
      count: reservations.length,
      data: reservations,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================
   GET SINGLE RESERVATION
========================= */
export const getReservationById = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return next(new ErrorHandler("Reservation not found", 404));
    }

    res.status(200).json({
      success: true,
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================
   UPDATE RESERVATION
========================= */
export const updateReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,        // return updated document
        runValidators: true,
      }
    );

    if (!reservation) {
      return next(new ErrorHandler("Reservation not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Reservation updated successfully",
      data: reservation,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================
   DELETE RESERVATION
========================= */
export const deleteReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);

    if (!reservation) {
      return next(new ErrorHandler("Reservation not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Reservation deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
