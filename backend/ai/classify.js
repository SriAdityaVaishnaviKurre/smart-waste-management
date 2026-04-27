module.exports = function classifyWaste() {
const categories = ['Recyclable', 'Organic', 'Hazardous', 'Non-recyclable'];
return categories[Math.floor(Math.random() * categories.length)];
};