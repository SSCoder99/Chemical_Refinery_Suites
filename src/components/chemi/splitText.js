export function splitText(text, maxLength) {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  while (words.length > 0) {
    let word = words.shift();

    // If adding the next word doesn't exceed the maxLength, add it to the line
    if ((line + word).length <= maxLength) {
      line += " " + word;
    } else {
      // Otherwise, add the line to the list of lines and start a new line
      lines.push(line);
      line = word;
    }
  }

  // Add the last line if it's not empty
  if (line !== "") {
    lines.push(line);
  }

  return lines;
}
