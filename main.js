const addGrade = require("./modules/add.grade");
const readGrades = require("./modules/read.grades");
const updateGrade = require("./modules/update.grade");
const deleteGrade = require("./modules/delete.grade");

addGrade("Zahraa", "English", 95);
addGrade("Sara", "Math", 80);
addGrade("Ahmed", "Physics", 75);

console.log("\nAll Grades:");
readGrades();

updateGrade(2, 90);

console.log("\nAfter Update:");
readGrades();

deleteGrade(1);

console.log("\nAfter Delete:");
readGrades();