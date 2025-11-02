const interns = [
{ name: "Tobechukwu Aki", scores: [85, 90, 88, 92, 95] },
{ name: "Paul Nwodo", scores: [70, 75, 80, 68, 72] },
{ name: "Iniobong Uya", scores: [90, 85, 88, 91, 89] },
{ name: "Offordile Divine", scores: [60, 65, 70, 62, 68] },
{ name: "Boluwatife Taiwo", scores: [95, 92, 90, 96, 94] }
];

function calculateAverage(scores) {
const total = scores.reduce((sum, score) => sum + score, 0);
return (total / scores.length).toFixed(2);
}

console.log("Intern Gradebook Results");
let classTotal = 0;

interns.forEach(intern => {
const avg = parseFloat(calculateAverage(intern.scores));
classTotal += avg;
console.log(`${intern.name}'s average score: ${avg}`);
});

const classAverage = (classTotal / interns.length).toFixed(2);
console.log(`\nOverall Class Average: ${classAverage}`);
