export const Layers = Object.freeze({
  FRONT:   { letter: "E", up: "B", down: "F", left: "C", right: "D", back: "A", name: "front"},
  LEFT:  { letter: "C", up: "B", down: "F", left: "A", right: "E", back: "D", name: "left"},
  RIGHT: { letter: "D", up: "B", down: "F", left: "E", right: "A", back: "C", name: "right"},
  TOP: { letter: "B", up: "A", down: "E", left: "C", right: "D", back: "F", name: "top"},
  BOTTOM: { letter: "F", up: "E", down: "A", left: "C", right: "D", back: "B", name: "bottom"},
  BACK: { letter: "A", up: "B", down: "F", left: "D", right: "C", back: "E", name: "back"}
});