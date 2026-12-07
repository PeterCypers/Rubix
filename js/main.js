// Map method 1: (will use this method)
// Map of Rubix-cell(key) -> neighbor-cells by player-movement(values)
const RubixConfig = new Map([
  ["E3", {"left": "D7", "right": "C1", "up": "F3", "down": "B3", "clock": "E7", "anti": "E1"}],
  ["E4", {"left": "D4", "right": "C4", "up": "F4", "down": "B4", "clock": null, "anti": null}],
  ["E5", {"left": "D1", "right": "C7", "up": "F5", "down": "B5", "clock": "E1", "anti": "E7"}]
]);

// Map method 2:
const RubixConfig2 = new Map();
RubixConfig2.set("E5", 
    {"left": "D1", "right": "C7", "clock": "E1", "anti": "E7"});
RubixConfig2.set("E4", 
    {"left": "D4", "right": "C4", "clock": null, "anti": null});