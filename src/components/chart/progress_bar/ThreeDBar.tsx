// /Users/mustafah/Projects/cs-july-9-v1/src/components/contributions/ThreeDBar.tsx
import React from "react";
import "./ThreeDBar.scss";

interface ThreeDBarProps {
  percentage?: number;
  className?: string;
  colors?: [string, string, string];
  animate?: boolean;
}

const ThreeDBar: React.FC<ThreeDBarProps> = ({
  percentage = 100,
  className = "",
  colors = ["#2c9d66", "#59b388", "#008947"],
  animate = false,
}) => {
  const [currentPercentage, setCurrentPercentage] = React.useState(0);

  React.useEffect(() => {
    if (animate) {
      const startTime = performance.now();
      const duration = 1000;

      const animatePercentage = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        setCurrentPercentage(progress * percentage);

        if (progress < 1) {
          requestAnimationFrame(animatePercentage);
        }
      };

      requestAnimationFrame(animatePercentage);
    } else {
      setCurrentPercentage(percentage);
    }
  }, [percentage, animate]);

  return (
    <div
      className={`threed-bar ${className} ${animate ? "animate" : ""}`}
      style={{
        width: `${currentPercentage}%`,
        opacity: `${animate ? currentPercentage / percentage : ""}`,
      }}
    >
      <div className="topHalf" style={{ background: colors[0] }}></div>
      <div className="bottomHalf" style={{ background: colors[1] }}></div>
      <svg
        className="rightEnd"
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="40"
        viewBox="0 0 16 40"
        fill="none"
      >
        <rect
          width="21.5407"
          height="21.5407"
          transform="matrix(-0.371391 0.928477 -0.371391 -0.928477 16 20)"
          fill={colors[2]}
        />
      </svg>
    </div>
  );
};

export default ThreeDBar;
