/* eslint-disable no-unused-vars */
import * as THREE from "three";
// ...

export function Background({ texture }) {
  return (
    <mesh position={[0, 0, -1]}>
      <planeBufferGeometry attach="geometry" args={[1, 1]} />
      <meshBasicMaterial attach="material" map={texture} depthTest={false} />
    </mesh>
  );
}
