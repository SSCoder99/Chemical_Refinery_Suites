/* eslint-disable react-hooks/exhaustive-deps */
// /Users/mustafah/Projects/cs-july-9-v1/src/components/contributions/ThreeDProgressBar.tsx
import React, { useRef, useEffect, useState } from "react";
import "./ThreeDProgressBar.scss";
import ThreeDBar from "./ThreeDBar";

interface ProgressBarProps {
  title?: string;
  percentage: number;
  colors?: [string, string, string];
}

const ThreeDProgressBar: React.FC<ProgressBarProps> = ({
  title,
  percentage,
  colors = ["#2c9d66", "#59b388", "#008947"],
}) => {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.5 } // Adjust threshold as needed
    );

    if (progressBarRef.current) {
      observer.observe(progressBarRef.current);
    }

    return () => {
      if (progressBarRef.current) {
        observer.unobserve(progressBarRef.current);
      }
    };
  }, []);

  return (
    <>
      <div ref={progressBarRef} className="progress-bar">
        <div className="title-container">
          <div className="label">{title}</div>
          <div className="label">{percentage}%</div>
        </div>
        <div className="threed-bars-container">
          <ThreeDBar className="background" colors={colors} />
          <ThreeDBar
            className="percentage"
            percentage={isVisible ? percentage : 0}
            colors={colors}
            animate={isVisible}
          />
        </div>
      </div>
    </>
  );
};

export default ThreeDProgressBar;
