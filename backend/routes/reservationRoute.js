// import express from "express";
// import send_reservation from "../controller/reservation.js";

// const router = express.Router();

// router.post("/send", send_reservation);

// export default router;



import express from "express";
import {
  createReservation,
  getAllReservations,
  getReservationById,
  updateReservation,
  deleteReservation,
} from "../controllers/reservationController.js";

const router = express.Router();

// CREATE
router.post("/", createReservation);

// READ
router.get("/", getAllReservations);
router.get("/:id", getReservationById);

// UPDATE
router.put("/:id", updateReservation);

// DELETE
router.delete("/:id", deleteReservation);

export default router;
