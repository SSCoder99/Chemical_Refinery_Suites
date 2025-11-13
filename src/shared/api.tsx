import axios from "axios";

export const uploadCalibration = async (formData: any) => {
  const response = await axios.post("/api/calibration", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
