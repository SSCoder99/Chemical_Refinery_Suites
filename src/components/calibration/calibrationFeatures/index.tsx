/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState } from "react";
import productsData from "../../../shared/products.json";
import "./calibrationFeatures.scss";

interface Feature {
  id: string;
  name: string;
}
interface Props {
  selectedFeatures: string[];
  setSelectedFeatures: (selectedFeatures: string[]) => void;
}

const CalibrationFeatures: React.FC<Props> = ({
  selectedFeatures,
  setSelectedFeatures,
}) => {
  const handleClick = (id: string) => {
    const featureIndex = selectedFeatures.indexOf(id);
    if (featureIndex === -1) {
      setSelectedFeatures([...selectedFeatures, id]);
    } else {
      const updatedFeatures = [...selectedFeatures];
      updatedFeatures.splice(featureIndex, 1);
      setSelectedFeatures(updatedFeatures);
    }
  };
  return (
    <>
      <div className="retrain-features">
        Please select the drifting target features
      </div>
      <div className="retrain-features-check">
        {productsData.products.map((feature: Feature) => (
          <span
            key={feature.id}
            onClick={() => handleClick(feature.id)}
            className={`retrain-features-multicheck ${
              selectedFeatures.includes(feature.id) && "selected"
            }`}
          >
            {feature.name}
          </span>
        ))}
      </div>
    </>
  );
};

export default CalibrationFeatures;
