
import express from "express";
import {
  addState,
  getStates,
  getStateById,
  updateState,
  deleteState,
} from "../controller/stateController.js";

const StateRouter = express.Router();

StateRouter.post("/add-state", addState);
StateRouter.get("/all-states", getStates);
StateRouter.get("/:id", getStateById);
StateRouter.put("/update-state/:id", updateState);
StateRouter.delete("/delete-state/:id", deleteState);

export default StateRouter;