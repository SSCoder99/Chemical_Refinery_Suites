import * as THREE from "three";
// ...

export function GridLines({ lineColor, lineCount }) {
  const lines = [];
  const color = new THREE.Color(lineColor);
  const halfSize = lineCount / 2;

  for (let i = 0; i <= lineCount; i++) {
    const position = i - halfSize;

    // Vertical lines
    lines.push(
      <line position={[position, 0, -halfSize]} key={`v${i}`}>
        <bufferGeometry attach="geometry">
          <bufferAttribute
            attachObject={["attributes", "position"]}
            count={2}
            array={new Float32Array([0, 0, 2 * halfSize])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial attach="material" color={color} />
      </line>
    );

    // Horizontal lines
    lines.push(
      <line position={[-halfSize, 0, position]} key={`h${i}`}>
        <bufferGeometry attach="geometry">
          <bufferAttribute
            attachObject={["attributes", "position"]}
            count={2}
            array={new Float32Array([2 * halfSize, 0, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial attach="material" color={color} />
      </line>
    );
  }

  return <>{lines}</>;
}
