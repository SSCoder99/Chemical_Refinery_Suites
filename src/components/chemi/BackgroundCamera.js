import { useEffect, useRef } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
// ...

export function BackgroundCamera({ makeDefault }) {
  const { setSize, setDefaultCamera } = useThree();
  const ref = useRef();

  useEffect(() => {
    if (makeDefault) {
      debugger;
      setDefaultCamera(ref.current);
      return () => setDefaultCamera(null);
    }
  }, [makeDefault, setDefaultCamera]);

  useFrame(({ gl, camera }) => {
    if (ref.current) {
      ref.current.position.copy(camera.position);
      ref.current.rotation.copy(camera.rotation);
      setSize(gl.domElement.clientWidth, gl.domElement.clientHeight, false);
    }
  });

  return (
    <OrthographicCamera
      ref={ref}
      position={[0, 0, 0]}
      left={-0.5}
      right={0.5}
      top={0.5}
      bottom={-0.5}
      near={-1000}
      far={1000}
    />
  );
}
