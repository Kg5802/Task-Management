import CityModel from "../model/cities.model.js";
import StateModel from "../model/state.model.js";

// Add City
export const addCity = async (req, res) => {
  try {
    const { city, state, zipCodes } = req.body;

    if (!city || !state ) {
      return res.status(400).json({
        success: false,
        message: "City and State are required",
      });
    }

    const stateData = await StateModel.findById(state);

    if (!stateData) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    const existCity = await CityModel.findOne({
      city,
      state,
    });

    if (existCity) {
      return res.status(409).json({
        success: false,
        message: "City already exists in this state",
      });
    }

    const newCity = await CityModel.create({
      city,
      state,
      zipCodes,
    });

    return res.status(201).json({
      success: true,
      message: "City added successfully",
      data: newCity,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get All Cities
export const getCities = async (req, res) => {
  try {
    const cities = await CityModel.find()
      .populate({
        path: "state",
        populate: {
          path: "country",
        },
      })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: cities.length,
      data: cities,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get City By Id
export const getCityById = async (req, res) => {
  try {
    const city = await CityModel.findById(req.params.id).populate({
      path: "state",
      populate: {
        path: "country",
      },
    });

    if (!city) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: city,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Update City
export const updateCity = async (req, res) => {
  try {
    const { city, state, zipCodes } = req.body;

    const stateData = await StateModel.findById(state);

    if (!stateData) {
      return res.status(404).json({
        success: false,
        message: "State not found",
      });
    }

    const updatedCity = await CityModel.findByIdAndUpdate(
      req.params.id,
      {
        city,
        state,
        zipCodes,
      },
      {
        returnDocument: "after",
      },
    ).populate({
      path: "state",
      populate: {
        path: "country",
      },
    });

    if (!updatedCity) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "City updated successfully",
      data: updatedCity,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Delete City
export const deleteCity = async (req, res) => {
  try {
    const deletedCity = await CityModel.findByIdAndDelete(req.params.id);

    if (!deletedCity) {
      return res.status(404).json({
        success: false,
        message: "City not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "City deleted successfully",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
