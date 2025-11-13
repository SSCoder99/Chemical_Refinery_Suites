/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useRef, useEffect } from "react";
import "./SpeechBubble.scss";
import arrow from "./arrow.png";
import jokeIcon from "./joke-icon.png";
const SpeechBubble = ({ text, delayPerCharacter, onClick, visible }) => {
  const cursorRef = useRef();
  const charRefs = text.split("").map(() => React.createRef());

  const fadeInOutClass = visible ? "fade-in" : "fade-out";

  delayPerCharacter = 1000 / Math.min(text.length, 40);
  let interval = null;

  useEffect(() => {
    if (visible) {
      interval = setInterval(() => {
        // TODO: OPTIMIZE THIS
        const visibleChars = charRefs.filter(
          (ref) =>
            ref.current && window.getComputedStyle(ref.current).opacity > 0
        );
        // const visibleChars = charRefs.filter(ref => +window.getComputedStyle(ref.current).opacity > 0);
        const lastVisibleChar = visibleChars[visibleChars.length - 1];
        if (lastVisibleChar) {
          cursorRef.current.style.left = `${
            lastVisibleChar.current.offsetLeft +
            lastVisibleChar.current.offsetWidth
          }px`;
          cursorRef.current.style.top = `${lastVisibleChar.current.offsetTop}px`;
        }
      }, delayPerCharacter);
      return () => clearInterval(interval);
    } else clearInterval(interval);
  }, [charRefs, delayPerCharacter, visible]);

  return (
    visible && (
      <div
        className={`speech-bubble ${fadeInOutClass}`}
        onClick={onClick} // Add this line
      >
        {text.split("").map((char, index) => (
          <span
            key={index}
            ref={charRefs[index]}
            className="animated-text"
            style={{ "--delay": `${index * delayPerCharacter}ms` }}
          >
            {char}
          </span>
        ))}
        <span ref={cursorRef} className="cursor" />
        <span
        // key={index}
        // ref={charRefs[index]}
        // className="animated-text"
        // style={{ '--delay': `${index * delayPerCharacter}ms` }}
        >
          &nbsp;
        </span>
        <img class="bubble-arrow" src={arrow} />
        <img class="joke-icon" src={jokeIcon} />
      </div>
    )
  );
};

export default SpeechBubble;
