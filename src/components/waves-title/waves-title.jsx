/* eslint-disable eqeqeq */
/* eslint-disable no-unused-vars */
import React, { useEffect, useRef } from "react";
import { Application, Sprite, Container, Assets, Graphics } from "pixi.js";
import { gsap } from "gsap";
import {
  AdvancedBloomFilter,
  ReflectionFilter,
  GrayscaleFilter,
  GodrayFilter,
  OldFilmFilter,
  RadialBlurFilter,
  ZoomBlurFilter,
  GlitchFilter,
  AsciiFilter,
  ShockwaveFilter,
} from "pixi-filters";
import { ColorMatrixFilter } from "pixi.js";

import { ReactComponent as Layers2 } from "./images/Layers2.svg";

import "./waves-title.scss";

import image1 from "./images/Layers1-50percent.png";
import image2 from "./images/Layers2-50percent.png";
import image3 from "./images/Layers3-50percent.png";
import image4 from "./images/Layers4-50percent.png";
import image5 from "./images/Layers5-50percent.png";
import image6 from "./images/Layers6-50percent.png";

const images = [image1, image2, image3, image4, image6, image5];

const WavesTitle = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const sizeFactor = 0.8;
    const margin = -3 * window.devicePixelRatio;
    const app = new Application({
      view: canvasRef.current,
      // 1920 × 1080
      width: 1920 * sizeFactor, // * window.devicePixelRatio,
      height: 1080 * 2 * sizeFactor, // * window.devicePixelRatio,
      resolution: window.devicePixelRatio,
      antialias: true,
      transparent: false,
      backgroundColor: 0xffffff,
    });

    // let lightSource = new Graphics();
    // lightSource.beginFill(0xFFFFFF);
    // lightSource.drawRect(0, 0, app.screen.width, app.screen.height);
    // lightSource.endFill();

    const container = new Container();
    app.stage.addChild(container);
    // 0xf4f5f7
    //#region
    let bg = new Graphics();
    bg.beginFill(0xf4f5f7); // Change this to the color you want
    bg.drawRect(0, 0, app.screen.width, app.screen.height / 2);
    bg.endFill();
    // Add the background to the container first, so it's drawn behind everything else
    app.stage.addChildAt(bg, 0);
    //#endregion

    const mirrorContainer = new Container();
    app.stage.addChild(mirrorContainer);

    // const reflectionFilter = new ReflectionFilter({
    //   boundary: 0,
    //   amplitudeStart: 0,
    //   amplitudeEnd: 100,
    //   waveLengthStart: 0.1,
    //   waveLengthEnd: 0,
    //   alphaStart: 1,
    //   alphaEnd: 1,
    //   mirror: false,
    //   time: 0
    // });

    const godrayFilter = new GodrayFilter();
    godrayFilter.alpha = 0.5;
    // container.filters = [godrayFilter];

    // const oldFilmFilter = new OldFilmFilter();
    // container.filters = [oldFilmFilter];

    const radialBlurFilter = new RadialBlurFilter();
    radialBlurFilter.angle = 3;
    radialBlurFilter.center.x = app.screen.width / 2;
    radialBlurFilter.center.y = app.screen.height / 2;
    radialBlurFilter.radius = 500;
    radialBlurFilter.kernelSize = 3;
    // container.filters = [radialBlurFilter];

    const glitchFilter = new GlitchFilter();
    const shockwaveFilter = new ShockwaveFilter();
    const loadAssets = async () => {
      const tl = gsap.timeline({ repeat: -1 });

      for (let i = 0; i < images.length; i++) {
        const texture = await Assets.load(images[i]);
        const image = new Sprite(texture);
        image.anchor.set(0.5);
        // Position the image in the upper half of the container
        image.position.set(
          app.screen.width / 2,
          app.screen.height / 4 - margin
        );

        // Adjust the scale factor calculation
        const scale = Math.max(
          app.screen.width / image.width,
          app.screen.height / 4 / image.height
        );
        image.scale.set(scale);
        /////
        const bloomFilter = new AdvancedBloomFilter();
        bloomFilter.quality = 10; // up to 20
        bloomFilter.blur = 15;
        // GOOD: bloomFilter.threshold = 0.35;
        bloomFilter.threshold = 0.34;
        bloomFilter.bloomScale = 0;
        // const maxBloomScale = 1.4;
        const maxBloomScale = 1.6;
        const duration = 2;
        const delay = 0;

        container.addChildAt(image, 0);

        window.addEventListener("scroll", () => {
          try {
            const scrollPos = window.scrollY || window.scrollTop || 0;
            let j = 0;
            container.children.forEach((sprite, i) => {
              // Reverse the index so that higher-indexed images move less
              if (i < container.children.length - 1) {
                const reverseIndex = container.children.length - 1 - j;
                j++;
                sprite.position.y =
                  app.screen.height / 4 -
                  margin +
                  (scrollPos * reverseIndex * 0.1) / 4;
              }
            });
          } catch {}
        });

        // #region MIRRORED
        // Create a mirrored image
        const mirrorImage = new Sprite(texture);
        mirrorImage.anchor.set(0.5);

        // Position the mirrored image in the lower half of the container
        mirrorImage.position.set(
          app.screen.width / 2,
          app.screen.height / 2 + app.screen.height / 4 + margin
        );

        // Flip the mirrored image upside down
        mirrorImage.scale.set(scale, -scale);

        // Add a grayscale filter to the mirrored image
        // const colorMatrix = new ColorMatrixFilter();
        // colorMatrix.brightness(0.5, false);  // Adjust to achieve the desired grayscale effect
        // colorMatrix.grayscale(0.5, false);  // Convert to full grayscale

        // Add the mirrored image to the mirrorContainer
        mirrorContainer.addChild(mirrorImage);
        // #endregion
        mirrorImage.filters = [new GrayscaleFilter()];

        if (i > 0) {
          image.filters = [bloomFilter];
          mirrorImage.filters = [new GrayscaleFilter(), bloomFilter];

          tl.to(bloomFilter, {
            bloomScale: maxBloomScale,
            duration: duration,
            delay: delay,
            yoyo: true, // Make the animation play forwards and then backwards
            repeat: 1, // Add this
            ease: "power1.inOut",
          });
        }

        // if (i == 2) {
        //   const zoomBlurFilter = new ZoomBlurFilter();
        //   zoomBlurFilter.strength = 0.1;
        //   zoomBlurFilter.center.x = app.screen.width / 2;
        //   zoomBlurFilter.center.y = app.screen.height / 2;
        //   zoomBlurFilter.innerRadius = 80;
        //   image.filters.push(zoomBlurFilter)
        // }
        // if (i == 2) {
        //   glitchFilter.seed = 0.6;
        //   glitchFilter.slices = 100;
        //   glitchFilter.offset = 40;
        //   glitchFilter.direction = 0;
        //   glitchFilter.fillMode = 0;
        //   // glitchFilter.red.x = 0;
        //   // glitchFilter.red.y = 0;
        //   // glitchFilter.blue.x = 0;
        //   // glitchFilter.blue.y = 0;
        //   // glitchFilter.green.x = 0;
        //   // glitchFilter.green.x = 0;
        //   image.filters.push(glitchFilter)
        // }

        // if (i == 5) {
        //   image.filters.push(new AsciiFilter(16))
        // }

        if (i == 2) {
          shockwaveFilter.amplitude = 10;
          shockwaveFilter.wavelength = 800;
          shockwaveFilter.brightness = 1;
          shockwaveFilter.radius = -1;
          shockwaveFilter.center.x = app.screen.width / 2;
          shockwaveFilter.center.y = 0; //app.screen.height / 2;
          mirrorContainer.filters = [shockwaveFilter];
          // container.filters = [(shockwaveFilter)];
        }
        const animate = () => {
          // console.log("animate")
          // app.render(container);
          // reflectionFilter.time += 0.01 / 4;
          godrayFilter.time += 0.01 / 8;
          radialBlurFilter.angle += 0.01 / 8;
          // glitchFilter.offset += 0.1;
          // glitchFilter.slices += 1;
          if (shockwaveFilter.time > 1.8) shockwaveFilter.time = 0;
          shockwaveFilter.time += 0.001 / 2;
          // console.log(shockwaveFilter.time)
          requestAnimationFrame(animate);
        };
        animate();
      }
      // container.addChildAt(lightSource, 0);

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
    <div id="waves-title" style={{ opacity: 1, "--factor": 0.65 }}>
      <div id="separator"></div>
      <canvas ref={canvasRef} />
      <Layers2 />
    </div>
  );
};

export default WavesTitle;
