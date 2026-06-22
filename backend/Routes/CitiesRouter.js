import express from "express";
import {
  addCity,
  getCities,
  getCityById,
  updateCity,
  deleteCity,
} from "../controller/cititesController.js";

const CitiesRouter = express.Router();

CitiesRouter.post("/add-city", addCity);
CitiesRouter.get("/all-cities", getCities);
CitiesRouter.put("/update-city/:id", updateCity);
CitiesRouter.get("/:id", getCityById);
CitiesRouter.delete("/delete-city/:id", deleteCity);

export default CitiesRouter;