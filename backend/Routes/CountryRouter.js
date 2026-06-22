import express from "express";
import {
  addCountry,
  getCountries,
  getCountryById,
  updateCountry,
  deleteCountry,
} from "../controller/countryController.js";

const router = express.Router();

router.post("/add-country", addCountry);
router.get("/all-country", getCountries);
router.get("/:id", getCountryById);
router.put("/update-country/:id", updateCountry);
router.delete("/delete-country/:id", deleteCountry);

export default router;