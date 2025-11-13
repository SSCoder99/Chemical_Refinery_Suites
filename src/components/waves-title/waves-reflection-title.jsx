/* eslint-disable no-unused-vars */
import React, { useEffect, useRef } from "react";
import { Application, Sprite, Container, Assets } from "pixi.js";
import { gsap } from "gsap";
import { AdvancedBloomFilter, ReflectionFilter } from "pixi-filters";

import "./waves-reflection-title.scss";

import image1 from "./images/reflection.png";

const images = [image1];

const WavesReflectionTitle = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const app = new Application({
      view: canvasRef.current,
      width: 1500 * window.devicePixelRatio,
      height: 750 * window.devicePixelRatio,
      resolution: window.devicePixelRatio,
      antialias: true,
      transparent: false,
      backgroundColor: 0xffffff,
    });

    const container = new Container();
    app.stage.addChild(container);

    const loadAssets = async () => {
      const tl = gsap.timeline({ repeat: -1 });

      for (let i = 0; i < images.length; i++) {
        const texture = await Assets.load(images[i]);
        const image = new Sprite(texture);
        image.anchor.set(0.5);
        image.position.set(app.screen.width / 2, app.screen.height / 2);
        const scale = Math.max(
          app.screen.width / image.width,
          app.screen.height / image.height
        );
        image.scale.set(scale);
        /////
        // const bloomFilter = new AdvancedBloomFilter();
        // bloomFilter.quality = 20;
        // bloomFilter.blur = 10;
        // bloomFilter.threshold = 0.35;
        // bloomFilter.bloomScale = 0;
        // const maxBloomScale = 1.0;
        // const duration = 2;
        // const delay = 0;

        // ...

        const reflectionFilter = new ReflectionFilter({
          boundary: 0,
          amplitudeStart: 20,
          amplitudeEnd: 0,
          waveLengthStart: 200,
          waveLengthEnd: 200,
          alphaStart: 1,
          alphaEnd: 1,
          mirror: false,
          time: 0,
        });

        image.filters = [reflectionFilter];

        container.addChildAt(image, 0);

        // if (i > 0) {
        //   tl.to(bloomFilter, {
        //     bloomScale: maxBloomScale,
        //     duration: duration,
        //     delay: delay,
        //     yoyo: true, // Make the animation play forwards and then backwards
        //     repeat: 1, // Add this
        //     ease: 'power1.inOut',
        //   });
        // }

        const animate = () => {
          reflectionFilter.time += 0.01; // Increment the time property
          // console.log("animate")
          // app.render(container);
          requestAnimationFrame(animate);
        };
        animate();
      }

      const animate = () => {
        requestAnimationFrame(animate);
      };

      animate();
    };

    loadAssets();

    return () => {
      app.destroy();
    };
  }, []);

  return (
    <div id="waves-reflection-title">
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
};

export default WavesReflectionTitle;
