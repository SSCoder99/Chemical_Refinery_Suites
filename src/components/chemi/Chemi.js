/* eslint-disable eqeqeq */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable no-unused-vars */
// https://codesandbox.io/s/pbwi6i?file=/src/App.js

// /Users/mustafah/Projects/cs-drone/src/App.js
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import {
  useGLTF,
  Stage,
  OrbitControls,
  Environment,
  PerspectiveCamera,
} from "@react-three/drei";
import { useLoader } from "@react-three/fiber";
// import { useRef, useEffect } from 'react'
import React, { useRef, useEffect } from "react";
import idot from "./i-dot2.png";

import * as THREE from "three";
// import CustomControls from './useDragRotation'
import useDragRotation from "./useDragRotation";
import SpeechBubble from "./SpeechBubble";
import { messages } from "./messages";
import { radiansToReach } from "./radiansToReach";
import { Sparkles } from "@react-three/drei";

function Background() {
  const { scene } = useThree();
  const texture = useLoader(THREE.TextureLoader, "/background3.png");

  useEffect(() => {
    texture.encoding = THREE.sRGBEncoding; // Ensure the texture uses correct color space
    scene.background = texture;
  }, [scene, texture]);

  return null;
}

function easeInOutQuad(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

function KamdoGroup(props) {
  const group = useRef();
  // useDragRotation(group)
  const { ref, isDragging } = useDragRotation(group);

  // useFrame((state)=>{
  //   const elapsed = state.clock.getElapsedTime()
  //   const totalTime = 10
  //   const t = (elapsed % totalTime) / totalTime
  //   const easedT = easeInOutQuad(t)
  //   const deltaRotation = easedT * 2 * Math.PI * state.clock.getDelta() // Use frame delta time
  //   if(!isDragging){
  //     group.current.rotation.y += deltaRotation // Adds delta rotation to current rotation
  //   }
  // });

  useFrame((state) => {
    const rotationSpeed = 0.1; // Adjust this value to get the desired rotation speed
    const deltaRotation = rotationSpeed / 100; // * state.clock.getDelta() * 50;  // The actual rotation for this frame
    if (!props.isForced && !isDragging) {
      group.current.rotation.y += deltaRotation;
    }
  });
  let lastIsForced = null;
  let forcedAngle = 0;
  useFrame((state) => {
    // Interpolate rotation.y towards the target rotation
    if (props.isForced) {
      if (lastIsForced != props.isForced) {
        forcedAngle = group.current.rotation.y;
        if (group.current.rotation.y % (2 * Math.PI) < Math.PI)
          forcedAngle += Math.PI * 1.5;
        forcedAngle += (10 * Math.PI) / 180; // radiansToReach(group.current.rotation.y);
      }
      const difference = (forcedAngle - group.current.rotation.y) * 0.05;
      group.current.rotation.y += difference;
      // console.log(difference);
      if (difference < 0.001) props.resetForce();
    }
    lastIsForced = props.isForced;
  });

  return (
    <group ref={group} position={[15, 15, 15]}>
      <Kamdo rotation={[0, Math.PI, 0]} {...props} />
    </group>
  );
}

function Kamdo(props) {
  const head = useRef();
  const stripe = useRef();
  const light = useRef();
  const { nodes, materials } = useGLTF(
    "/s2wt_kamdo_industrial_divinities-transformed.glb"
  );

  // Original
  useFrame((state, delta) => {
    const t = (1.5 + Math.sin(state.clock.elapsedTime * 2)) / 2;
    // stripe.current.color.setRGB(1 + t * 10, 2, 20 + t * 50)
    const c = new THREE.Color(10 / 255, 175 / 255, 60 / 255);
    stripe.current.color.setRGB(c.r + t, c.g + t * 20, c.b + t);
    easing.dampE(
      head.current.rotation,
      [0, state.pointer.x * (state.camera.position.z > 1 ? 1 : -1), 0],
      0.4,
      delta
    );
    light.current.intensity = 1 + t * 2;
  });

  return (
    <group {...props}>
      {/* <Sparkles count={1000} scale={5} size={16} speed={0.1} color={'green'} /> */}
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.body001.geometry}
        material={materials.Body}
      />
      <group ref={head}>
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.head001.geometry}
          material={materials.Head}
        />
        <mesh castShadow receiveShadow geometry={nodes.stripe001.geometry}>
          <meshBasicMaterial ref={stripe} toneMapped={false} />
          {/* <pointLight ref={light} intensity={1} color={[93, 255, 36]} distance={2.5} /> */}
          <pointLight
            ref={light}
            intensity={1}
            color={[10, 2, 5]}
            distance={2.5}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function Chemi({ onBubbleChange }) {
  const [currentMessageIndex, setCurrentMessageIndex] = React.useState(0);

  const [forcedAngle, setForcedAngle] = React.useState(
    360 + 45 * (Math.PI / 180)
  );
  const [isForced, setIsForced] = React.useState(false);

  const handleSpeechBubbleClick = () => {
    setForcedAngle(45);
    setIsForced(true);
    setCurrentMessageIndex((prevIndex) => {
      const nextIndex = (prevIndex + 1) % messages.length;
      onBubbleChange?.(nextIndex);
      return nextIndex;
    });
  };

  const resetForce = () => {
    setIsForced(false);
  };

  const controlsRef = useRef();
  return (
    <div class="chemi">
      {/* <img id="static-background" src="/background2.png"/> */}
      {/*  */}
      <div id="robo-container">
        <Canvas
          gl={{ logarithmicDepthBuffer: true }}
          shadows
          camera={{ fov: 25 }}
        >
          <Background />
          <CustomCamera />
          <fog attach="fog" args={["black", 15, 61.5]} />
          <Stage intensity={0.5} environment="city" adjustCamera={false}>
            {/* shadows={{ type: 'accumulative', bias: -0.001 }} */}
            <KamdoGroup
              resetForce={resetForce}
              forcedAngle={forcedAngle}
              isForced={isForced}
            />
          </Stage>
          {/* <OrbitControls enableZoom={false} makeDefault minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2} target={new THREE.Vector3(-7, 0, 0)} /> */}
          <OrbitControls
            ref={controlsRef}
            enableRotate={false}
            enableZoom={false}
            makeDefault
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
          />
          {/* <CustomControls/> */}
          {/* target={new THREE.Vector3(0, 0, 0)} */}
          {/* autoRotate */}
          <EffectComposer disableNormalPass>
            <Bloom luminanceThreshold={1} mipmapBlur />
          </EffectComposer>
          <Environment background preset="sunset" blur={0.8} />
        </Canvas>
        <h1 id="chemi-title">
          Meet{" "}
          <span id="chemi-name">
            Chemi
            <img
              style={{
                position: "absolute",
                top: "3px",
                right: "13px",
                width: "18px",
              }}
              src={idot}
            />
            ,
          </span>
        </h1>
        <h2 id="chemi-sub-title">Our little chemical friend and resident!</h2>
        {/* <SpeechBubble text="Hello there, I’m Chemi! "></SpeechBubble> */}
        {messages.map((message, index) => (
          <SpeechBubble
            visible={index == currentMessageIndex}
            text={message}
            onClick={handleSpeechBubbleClick}
          ></SpeechBubble>
        ))}
      </div>

      {/* <div id="green-halo-container">
            <div id="green-halo"></div>
            </div> */}
    </div>
  );
}

const CustomCamera = () => {
  const camRef = useRef();
  useFrame(() => {
    if (camRef.current) {
      camRef.current.lookAt(-7, 3, 0);
    }
  });
  return (
    <PerspectiveCamera
      ref={camRef}
      makeDefault
      position={[-15, 10, 30]}
      fov={22}
    />
  );
};
