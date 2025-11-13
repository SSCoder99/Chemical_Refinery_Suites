import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

const DisableZoomComponent = () => {
  const { gl } = useThree();

  useEffect(() => {
    const preventWheel = (event) => event.preventDefault();
    gl.domElement.addEventListener("wheel", preventWheel);

    // Cleanup on unmount
    return () => {
      gl.domElement.removeEventListener("wheel", preventWheel);
    };
  }, [gl]);

  return null;
};

export default DisableZoomComponent;
