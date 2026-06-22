import CountryModel from "../model/country.model.js";

// Add Country
export const addCountry = async (req, res) => {
  try {
    const { country } = req.body;


    const existCountry = await CountryModel.findOne({ country });

    if (existCountry) {
      return res.status(409).json({
        success: false,
        message: "Country already exists",
      });
    }

    const newCountry = new CountryModel({
      country,
    });

    await newCountry.save();

    return res.status(201).json({
      success: true,
      message: "Country added successfully",
      data: newCountry,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get All Countries
export const getCountries = async (req, res) => {
  try {
    const countries = await CountryModel.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: countries.length,
      data: countries,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Get Single Country
export const getCountryById = async (req, res) => {
  try {
    const country = await CountryModel.findById(req.params.id);

    if (!country) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: country,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Update Country
export const updateCountry = async (req, res) => {
  try {
    const { country } = req.body;

    const updatedCountry = await CountryModel.findByIdAndUpdate(
      req.params.id,
      { country },
      { new: true }
    );

    if (!updatedCountry) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Country updated successfully",
      data: updatedCountry,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// Delete Country
export const deleteCountry = async (req, res) => {
  console.log(req.params);
  try {
    const deletedCountry = await CountryModel.findByIdAndDelete(
      req.params.id
    );

    if (!deletedCountry) {
      return res.status(404).json({
        success: false,
        message: "Country not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Country deleted successfully",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};