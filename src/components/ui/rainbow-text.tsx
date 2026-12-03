/** old rainbow text generator colours, no dark blue so it shows on black */
const COLORS = [
  "#ff0000",
  "#ff5a00",
  "#ffb400",
  "#a5ff00",
  "#4bff00",
  "#00ff00",
  "#00ff5a",
  "#00ffb4",
  "#00ffff",
  "#00b4ff",
  "#ff00ff",
  "#ff00b4",
];

/** every letter its own colour, the old <font color> trick */
export function RainbowText({ text }: { text: string }) {
  return (
    <span>
      {[...text].map((char, index) => (
        <span key={index} style={{ color: COLORS[index % COLORS.length] }}>
          {char}
        </span>
      ))}
    </span>
  );
}
