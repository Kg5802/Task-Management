import { useEffect, useState } from "react";
import { getCountries } from "../Service/countryService";

const useCountry = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCountries = async () => {
    try {
      setLoading(true);
      const response = await getCountries();
      setCountries(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return {
    countries,
    loading,
    error,
    fetchCountries,
  };
};

export default useCountry;
