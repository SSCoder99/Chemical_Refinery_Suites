/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";

const useDragRotation = (ref) => {
  const { gl } = useThree();
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [startPosition, setStartPosition] = useState({ x: 0 });
  const [rotationSpeed, setRotationSpeed] = useState(0);
  const lastMousePosition = useRef({ x: 0 });

  const onMouseDown = (e) => {
    setIsMouseDown(true);
    setIsDragging(true);
    setStartPosition({ x: e.clientX });
    lastMousePosition.current = { x: e.clientX };
  };

  const onMouseUp = () => {
    setIsMouseDown(false);
    setIsDragging(false);
  };

  const onMouseMove = (e) => {
    if (isMouseDown && ref.current) {
      const deltaMove = {
        x: e.clientX - startPosition.x,
      };

      ref.current.rotation.y += deltaMove.x * 0.005; // Inverted direction and halved speed
      setStartPosition({ x: e.clientX });

      const speed = e.clientX - lastMousePosition.current.x;
      setRotationSpeed(speed * 0.005); // Halved speed
      lastMousePosition.current = { x: e.clientX };
    }
  };

  // Decrement speed to simulate friction
  useFrame(() => {
    if (!isMouseDown) {
      setRotationSpeed((currentSpeed) => {
        const newSpeed = currentSpeed * 0.95; // adjust the multiplier to change the friction

        if (Math.abs(newSpeed) < 0.00001) {
          // if speed is near zero, stop rotation
          return 0;
        }

        ref.current.rotation.y += newSpeed;
        return newSpeed;
      });
    }
  });

  useEffect(() => {
    const canvas = gl.domElement;
    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseup", onMouseUp);

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("mouseup", onMouseUp);
    };
  }, [gl, onMouseDown, onMouseMove, onMouseUp]);

  return { ref, isDragging };
};

export default useDragRotation;
