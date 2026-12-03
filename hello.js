console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];
plants.forEach((plant, i) => console.log(`${i + 1}. ${plant}`));

const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

//Changed ">" to "<" to filter out plants that need water instead of those that don't
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));