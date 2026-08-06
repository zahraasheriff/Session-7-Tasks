const fs = require("fs");

function readGrades() {

    const data = fs.readFileSync("./data/grades.json", "utf8");

    const grades = JSON.parse(data);

    console.log(grades);

    return grades;
}

module.exports = readGrades;