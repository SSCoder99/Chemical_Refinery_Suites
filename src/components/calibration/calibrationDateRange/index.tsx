import React, { useState } from "react";
import "./calibrationDateRange.scss";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CalibrationDateRange: React.FC = () => {
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const handleStartDateChange = (date: Date) => {
    setStartDate(date);
  };

  const handleEndDateChange = (date: Date) => {
    setEndDate(date);
  };
  return (
    <div className="calibrationDaterange">
      <span className="calibrationDaterangeOpt">
        Optional: Specify a custom date range for model calibration
      </span>
      <div className="calibrationStDate">
        <span className="calibrationDaterangeStLab">Start date</span>
        <div className="calibrationDaterangeStrCal">
          <DatePicker
            selected={startDate}
            onChange={handleStartDateChange}
            className="calibrationDaterangeStrCal"
            placeholderText="DD/MM/YY"
            dateFormat="dd/MM/yy"
          />
        </div>
      </div>
      <div className="calibrationStDate">
        <span className="calibrationDaterangeStLab">End date</span>
        <div className="calibrationDaterangeStrCal">
          <DatePicker
            selected={endDate}
            onChange={handleEndDateChange}
            className="calibrationDaterangeStrCal"
            placeholderText="DD/MM/YY"
            dateFormat="dd/MM/yy"
          />
        </div>
      </div>
    </div>
  );
};

export default CalibrationDateRange;
