import { useEffect, useState } from "react";
import { getStates } from "../Service/stateService";

const useStates = () => {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStates = async () => {
    try {
      setLoading(true);

      const response = await getStates();

      setStates(response.data); // if service returns response.data
    } catch (error) {
      console.error(error);
      setStates([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStates();
  }, []);

  return {
    states,
    loading,
    fetchStates,
  };
};

export default useStates;