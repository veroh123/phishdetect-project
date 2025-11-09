import axios from 'axios';

const scanWebsite = async (urlToCheck) => {
  try {
    const response = await axios.post('http://127.0.0.1:5000/predict', {
      url: urlToCheck,
    });

    const result = response.data.prediction;
    console.log("Prediction:", result);
    return result;
  } catch (error) {
    console.error('Error scanning site:', error);
    return "Error connecting to backend";
  }
};
