import { useEffect, useState } from "react";
import { getCities } from "../Service/cityService";

const useCity = () => {
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCities = async () => {
    try {
      setLoading(true);
      const data = await getCities();
      setCities(data.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  return {
    cities,
    loading,
    error,
    fetchCities,
  };
};

export default useCity;