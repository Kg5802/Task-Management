import countryModel from "../model/country.model.js";
import StateModel from "../model/state.model.js";

// Add State
export const addState = async (req, res) => {
  try {
    const { state, country } = req.body;

    if (!state || !country) {
      return res.status(400).json({
        success: false,
        message: "State and Country are required",
      });
    }

    const countryData = await countryModel.findById(country);

    if (!countryData) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    const existState = await StateModel.findOne({
      state,
      country,
    });

    if (existState) {
      return res.status(409).json({
        success: false,
        message: "State already exists",
      });
    }

    const newState = await StateModel.create({
      state,
      country,
    });

    return res.status(201).json({
      success: true,
      data: newState,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get All States
export const getStates = async (req, res) => {
  try {
    const states = await StateModel.find()
      .populate("country")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: states.length,
      data: states,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get State By Id
export const getStateById = async (req, res) => {
  try {
    const state = await StateModel.findById(req.params.id).populate("country");

    if (!state) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: state,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Update State
export const updateState = async (req, res) => {
  try {
    const { state, country } = req.body;

    const countryData = await countryModel.findById(country);

    if (!countryData) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    const updatedState = await StateModel.findByIdAndUpdate(
      req.params.id,
      {
        state,
        country,
      },
      {
        new: true,
      }
    ).populate("country");

    if (!updatedState) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "State updated successfully",
      data: updatedState,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Delete State
export const deleteState = async (req, res) => {
  try {
    const deletedState = await StateModel.findByIdAndDelete(req.params.id);

    if (!deletedState) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "State deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
