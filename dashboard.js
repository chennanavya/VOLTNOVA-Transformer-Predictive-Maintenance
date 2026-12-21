
/* =====================================================
VOLTNOVA - TRANSFORMER PREDICTIVE MAINTENANCE
Dashboard JavaScript
NOTE: The records below are SAMPLE DEMO DATA.
They are not real transformer predictions.
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

// -----------------------------------------------
// 1. SAMPLE TRANSFORMER DATA
// -----------------------------------------------

let transformers = [
{
id: "TR-1001",
location: "Bhubaneswar",
riskScore: 87,
riskLevel: "High",
riskFactors: [
"Repeated fault reports",
"High loading indication",
"Previous maintenance alerts"
],
inspectionChecks: [
"Inspect transformer connections",
"Check oil leakage and oil condition",
"Review recent fault history",
"Verify load conditions"
],
consumerImpact: "High"
},
{
id: "TR-1002",
location: "Cuttack",
riskScore: 72,
riskLevel: "High",
riskFactors: [
"Repeated maintenance records",
"Abnormal operating observations"
],
inspectionChecks: [
"Inspect external connections",
"Review maintenance history",
"Check cooling system condition"
],
consumerImpact: "Medium"
},
{
id: "TR-1003",
location: "Puri",
riskScore: 58,
riskLevel: "Medium",
riskFactors: [
"Moderate fault history",
"Maintenance observation pending"
],
inspectionChecks: [
"Review previous fault reports",
"Inspect external condition",
"Check loading records"
],
consumerImpact: "Medium"
},
{
id: "TR-1004",
location: "Eluru",
riskScore: 34,
riskLevel: "Low",
riskFactors: [
"No major recent fault indication",
"Routine maintenance status"
],
inspectionChecks: [
"Continue routine inspection",
"Update maintenance records"
],
consumerImpact: "Low"
},
{
id: "TR-1005",
location: "Sambalpur",
riskScore: 91,
riskLevel: "High",
riskFactors: [
"Multiple fault observations",
"High-risk maintenance history",
"Operating condition concerns"
],
inspectionChecks: [
"Prioritize qualified field inspection",
"Review fault and load history",
"Inspect transformer condition"
],
consumerImpact: "High"
},
{
id: "TR-1006",
location: "Berhampur",
riskScore: 46,
riskLevel: "Medium",
riskFactors: [
"Moderate maintenance concerns",
"Previous service observations"
],
inspectionChecks: [
"Review service records",
"Check external connections",
"Monitor future observations"
],
consumerImpact: "Low"
},
{
id: "TR-1007",
location: "Rourkela",
riskScore: 25,
riskLevel: "Low",
riskFactors: [
"Limited recorded fault indicators"
],
inspectionChecks: [
"Continue scheduled maintenance",
"Keep records updated"
],
consumerImpact: "Medium"
},
{
id: "TR-1008",
location: "Angul",
riskScore: 79,
riskLevel: "High",
riskFactors: [
"Repeated service observations",
"Possible loading concerns"
],
inspectionChecks: [
"Review loading records",
"Inspect external connections",
"Check maintenance history"
],
consumerImpact: "High"
}
];

// -----------------------------------------------
// 2. GET HTML ELEMENTS
// -----------------------------------------------

const totalElement =
document.getElementById("totalTransformers");

const highElement =
document.getElementById("highRiskCount");

const mediumElement =
document.getElementById("mediumRiskCount");

const lowElement =
document.getElementById("lowRiskCount");

const tableBody =
document.getElementById("transformerTableBody");

const searchInput =
document.getElementById("searchInput");

const riskFilter =
document.getElementById("riskFilter");

const refreshButton =
document.getElementById("refreshButton");

const resultCount =
document.getElementById("tableResultCount");

const explanationBox =
document.getElementById("riskExplanation");

const csvFile =
document.getElementById("csvFile");

const uploadButton =
document.getElementById("uploadButton");

const uploadStatus =
document.getElementById("uploadStatus");

// -----------------------------------------------
// 3. RISK LEVEL CALCULATION
// -----------------------------------------------

function getRiskLevel(score) {
if (score >= 70) return "High";
if (score >= 40) return "Medium";
return "Low";
}

// -----------------------------------------------
// 4. UPDATE DASHBOARD SUMMARY
// -----------------------------------------------

function updateSummary() {
const high = transformers.filter(
item => item.riskLevel === "High"
).length;

const medium = transformers.filter(
item => item.riskLevel === "Medium"
).length;

const low = transformers.filter(
item => item.riskLevel === "Low"
).length;

if (totalElement) {
totalElement.textContent = transformers.length;
}

if (highElement) highElement.textContent = high;
if (mediumElement) mediumElement.textContent = medium;
if (lowElement) lowElement.textContent = low;
}

// -----------------------------------------------
// 5. DISPLAY TRANSFORMER TABLE
// -----------------------------------------------

function displayTransformers(data) {

if (!tableBody) return;

tableBody.replaceChildren();

data.forEach(transformer => {

const row = document.createElement("tr");

const values = [
transformer.id,
transformer.location,
transformer.riskScore + "%",
transformer.riskLevel,
transformer.consumerImpact
];

values.forEach((value, index) => {
const cell = document.createElement("td");

if (index === 3) {
const badge = document.createElement("span");

badge.className =
"risk-badge " +
transformer.riskLevel.toLowerCase();

badge.textContent = value;
cell.appendChild(badge);

} else {
cell.textContent = value;
}

row.appendChild(cell);
});

const actionCell = document.createElement("td");

const viewButton = document.createElement("button");

viewButton.type = "button";
viewButton.className = "btn btn-primary";
viewButton.textContent = "View Details";
viewButton.dataset.transformerId = transformer.id;

actionCell.appendChild(viewButton);
row.appendChild(actionCell);

tableBody.appendChild(row);
});

if (resultCount) {
resultCount.textContent =
`Showing ${data.length} of ${transformers.length} transformers`;
}

if (data.length === 0) {
const row = document.createElement("tr");
const cell = document.createElement("td");

cell.colSpan = 6;
cell.textContent = "No transformers found.";

row.appendChild(cell);
tableBody.appendChild(row);
}
}

// -----------------------------------------------
// 6. SEARCH AND FILTER
// -----------------------------------------------

function applyFilters() {

const searchText = searchInput
? searchInput.value.toLowerCase().trim()
: "";

const selectedRisk = riskFilter
? riskFilter.value
: "All";

const filteredData = transformers.filter(item => {

const matchesSearch =
item.id.toLowerCase().includes(searchText) ||
item.location.toLowerCase().includes(searchText);

const matchesRisk =
selectedRisk === "All" ||
item.riskLevel === selectedRisk;

return matchesSearch && matchesRisk;
});

displayTransformers(filteredData);
}

if (searchInput) {
searchInput.addEventListener("input", applyFilters);
}

if (riskFilter) {
riskFilter.addEventListener("change", applyFilters);
}

// -----------------------------------------------
// 7. SHOW TRANSFORMER DETAILS
// -----------------------------------------------

function showTransformerDetails(id) {

const item = transformers.find(
transformer => transformer.id === id
);

if (!item || !explanationBox) return;

explanationBox.replaceChildren();

const heading = document.createElement("h3");
heading.textContent = "Transformer Risk Analysis";

const info = document.createElement("p");
info.textContent =
`${item.id} | ${item.location} | ` +
`Risk Score: ${item.riskScore}% | ` +
`Risk Level: ${item.riskLevel}`;

const impact = document.createElement("p");
impact.textContent =
`Estimated Consumer Impact: ${item.consumerImpact}`;

const riskHeading = document.createElement("h4");
riskHeading.textContent = "Risk Factors";

const riskList = document.createElement("ul");

item.riskFactors.forEach(factor => {
const li = document.createElement("li");
li.textContent = factor;
riskList.appendChild(li);
});

const checkHeading = document.createElement("h4");
checkHeading.textContent = "Recommended Inspection Checklist";

const checkList = document.createElement("ul");

item.inspectionChecks.forEach(check => {
const li = document.createElement("li");
li.textContent = check;
checkList.appendChild(li);
});

const note = document.createElement("p");
note.textContent =
"Demo guidance only. A qualified field engineer " +
"must verify actual transformer conditions.";

explanationBox.append(
heading,
info,
impact,
riskHeading,
riskList,
checkHeading,
checkList,
note
);
}

// Handle View Details buttons
if (tableBody) {
tableBody.addEventListener("click", event => {

const button = event.target.closest(
"[data-transformer-id]"
);

if (!button) return;

showTransformerDetails(
button.dataset.transformerId
);
});
}

// -----------------------------------------------
// 8. REFRESH DASHBOARD
// -----------------------------------------------

if (refreshButton) {
refreshButton.addEventListener("click", () => {

if (searchInput) searchInput.value = "";

if (riskFilter) riskFilter.value = "All";

updateSummary();
displayTransformers(transformers);

if (explanationBox) {
explanationBox.textContent =
"Select a transformer to view its risk analysis.";
}
});
}

// -----------------------------------------------
// 9. CSV FILE UPLOAD AND VALIDATION
// Expected headers:
// transformer_id,location,risk_score
// -----------------------------------------------

function parseCSVLine(line) {
const result = [];
let value = "";
let insideQuotes = false;

for (let i = 0; i < line.length; i++) {
const char = line[i];

if (char === '"') {
if (insideQuotes && line[i + 1] === '"') {
value += '"';
i++;
} else {
insideQuotes = !insideQuotes;
}
} else if (char === "," && !insideQuotes) {
result.push(value.trim());
value = "";
} else {
value += char;
}
}

result.push(value.trim());
return result;
}

async function uploadCSV() {

if (!csvFile || !uploadStatus) return;

const file = csvFile.files[0];

if (!file) {
uploadStatus.textContent =
"Please select a CSV file first.";
return;
}

if (!file.name.toLowerCase().endsWith(".csv")) {
uploadStatus.textContent =
"Invalid file. Please upload a CSV file.";
return;
}

try {
const text = await file.text();

const lines = text
.replace(/^\uFEFF/, "")
.split(/\r?\n/)
.filter(line => line.trim() !== "");

if (lines.length < 2) {
throw new Error("The CSV file has no data rows.");
}

const headers = parseCSVLine(lines[0])
.map(header => header.toLowerCase().trim());

const idIndex = headers.indexOf("transformer_id");
const locationIndex = headers.indexOf("location");
const scoreIndex = headers.indexOf("risk_score");

if (idIndex === -1 ||
locationIndex === -1 ||
scoreIndex === -1) {

throw new Error(
"Required columns: transformer_id, location, risk_score."
);
}

const importedData = [];

for (let i = 1; i < lines.length; i++) {

const values = parseCSVLine(lines[i]);

const id = values[idIndex];
const location = values[locationIndex];
const scoreText = values[scoreIndex];

const score = Number(scoreText);

if (!id || !location ||
scoreText === "" ||
!Number.isFinite(score) ||
score < 0 || score > 100) {

throw new Error(
`Invalid data in CSV row ${i + 1}.`
);
}

const level = getRiskLevel(score);

importedData.push({
id: id,
location: location,
riskScore: score,
riskLevel: level,
consumerImpact: "Not provided",
riskFactors: [
"Requires verification using official records"
],
inspectionChecks: [
"Review transformer records",
"Arrange qualified field inspection"
]
});
}

transformers = importedData;

if (searchInput) searchInput.value = "";
if (riskFilter) riskFilter.value = "All";

updateSummary();
displayTransformers(transformers);

if (explanationBox) {
explanationBox.textContent =
"CSV data loaded. Select a transformer to view details.";
}

uploadStatus.textContent =
`Successfully loaded ${importedData.length} records. ` +
"These scores are displayed as supplied in the CSV.";

} catch (error) {
uploadStatus.textContent =
"CSV Error: " + error.message;
}
}

if (uploadButton) {
uploadButton.addEventListener("click", uploadCSV);
}

// -----------------------------------------------
// 10. INITIALIZE DASHBOARD
// -----------------------------------------------

updateSummary();
displayTransformers(transformers);

if (explanationBox) {
explanationBox.textContent =
"Select a transformer to view its risk analysis.";
}

});
