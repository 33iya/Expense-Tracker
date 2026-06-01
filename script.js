const desc =
document.getElementById("desc");

const amount =
document.getElementById("amount");

const category =
document.getElementById("category");

const date =
document.getElementById("date");

const addBtn =
document.getElementById("addBtn");

const list =
document.getElementById("list");

const balance =
document.getElementById("balance");

const income =
document.getElementById("income");

const expense =
document.getElementById("expense");

const score =
document.getElementById("score");

const scoreText =
document.getElementById("scoreText");

const goalFill =
document.getElementById("goalFill");

const goalPercent =
document.getElementById("goalPercent");

const insight =
document.getElementById("insight");

const topCategory =
document.getElementById("topCategory");

let transactions =
JSON.parse(
localStorage.getItem("transactions")
) || [];

const GOAL = 100000;

/* --------------------------
SAVE DATA
-------------------------- */

function saveData(){

localStorage.setItem(
"transactions",
JSON.stringify(transactions)
);

}

/* --------------------------
ADD TRANSACTION
-------------------------- */

addBtn.addEventListener(
"click",
addTransaction
);

function addTransaction(){

if(
desc.value === "" ||
amount.value === "" ||
category.value === ""
){

showToast(
"Please fill all fields"
);

return;
}

const transaction = {

id: Date.now(),

description:
desc.value,

amount:
Number(amount.value),

category:
category.value,

date:
date.value

};

transactions.push(
transaction
);

saveData();

renderTransactions();

showToast(
"Transaction Added"
);

desc.value = "";

amount.value = "";

category.value = "";

date.value = "";

}

/* --------------------------
RENDER TRANSACTIONS
-------------------------- */

function renderTransactions(){

list.innerHTML = "";

transactions.forEach((t)=>{

const li =
document.createElement("li");

li.innerHTML = `

<div>

<strong>
${t.description}
</strong>

<br>

${t.category}

<br>

${t.date}

</div>

<div>

₹${t.amount}

<button
class="delete-btn"
onclick="deleteTransaction(${t.id})">

🗑

</button>

<button
class="delete-btn"
onclick="editTransaction(${t.id})">

✏

</button>

</div>

`;

list.appendChild(li);

});

updateDashboard();

}

/* --------------------------
DELETE
-------------------------- */

function deleteTransaction(id){

transactions =
transactions.filter(
(t)=> t.id !== id
);

saveData();

renderTransactions();

showToast(
"Transaction Deleted"
);

}

/* --------------------------
EDIT
-------------------------- */

function editTransaction(id){

const item =
transactions.find(
(t)=> t.id === id
);

if(!item)
return;

desc.value =
item.description;

amount.value =
item.amount;

category.value =
item.category;

date.value =
item.date;

transactions =
transactions.filter(
(t)=> t.id !== id
);

saveData();

renderTransactions();

showToast(
"Edit Mode Enabled"
);

}

/* --------------------------
UPDATE DASHBOARD
-------------------------- */

function updateDashboard(){

let totalIncome = 0;

let totalExpense = 0;

const categoryTotals = {};

transactions.forEach((t)=>{

if(t.amount > 0){

totalIncome +=
t.amount;

}
else{

totalExpense +=
Math.abs(t.amount);

if(
t.category !== "Salary"
){

categoryTotals[
t.category
] =

(
categoryTotals[
t.category
] || 0
)

+

Math.abs(
t.amount
);

}

}

});

income.textContent =
"₹" + totalIncome;

expense.textContent =
"₹" + totalExpense;

const currentBalance =

totalIncome -
totalExpense;

balance.textContent =
"₹" + currentBalance;

updateGoal(
currentBalance
);

updateScore(
totalIncome,
totalExpense
);

updateInsight(
totalIncome,
totalExpense
);

updateTopCategory(
categoryTotals
);

}

/* --------------------------
GOAL TRACKER
-------------------------- */

function updateGoal(
currentBalance
){

let percent =

(
currentBalance /
GOAL
)

* 100;

if(percent > 100)
percent = 100;

if(percent < 0)
percent = 0;

goalFill.style.width =

percent + "%";

goalPercent.textContent =

Math.floor(percent)
+ "%";

}

/* --------------------------
HEALTH SCORE
-------------------------- */

function updateScore(
incomeValue,
expenseValue
){

let health = 100;

if(
expenseValue >
incomeValue
){

health = 40;

}
else if(
expenseValue >
incomeValue * 0.8
){

health = 60;

}
else if(
expenseValue >
incomeValue * 0.5
){

health = 80;

}

score.textContent =
health;

if(health >= 80){

scoreText.textContent =
"Excellent";

}
else if(health >= 60){

scoreText.textContent =
"Good";

}
else{

scoreText.textContent =
"Needs Improvement";

}

}

/* --------------------------
INSIGHTS
-------------------------- */

function updateInsight(
incomeValue,
expenseValue
){

if(
transactions.length === 0
){

insight.textContent =

"Add transactions to view insights.";

return;

}

if(
expenseValue >
incomeValue
){

insight.textContent =

"⚠ Your expenses are higher than your income.";

}
else{

insight.textContent =

"✅ Great! You are saving money.";

}

}

/* --------------------------
TOP CATEGORY
-------------------------- */

function updateTopCategory(
categoryTotals
){

let max = 0;

let top = "No Data";

for(
let cat in categoryTotals
){

if(
categoryTotals[cat]
> max
){

max =
categoryTotals[cat];

top = cat;

}

}

topCategory.textContent =
top;

}

/* --------------------------
INITIAL LOAD
-------------------------- */

renderTransactions();
/* ==========================
SEARCH
========================== */

const searchInput =
document.getElementById(
"searchInput"
);

searchInput.addEventListener(
"keyup",
function(){

const value =

searchInput.value
.toLowerCase();

const items =

document.querySelectorAll(
"#list li"
);

items.forEach((item)=>{

if(

item.innerText
.toLowerCase()
.includes(value)

){

item.style.display =
"flex";

}
else{

item.style.display =
"none";

}

});

}
);

/* ==========================
CSV EXPORT
========================== */

const downloadBtn =
document.getElementById(
"downloadBtn"
);

downloadBtn.addEventListener(
"click",
exportCSV
);

function exportCSV(){

if(
transactions.length === 0
){

showToast(
"No Data Found"
);

return;

}

let csv =

"Description,Amount,Category,Date\n";

transactions.forEach((t)=>{

csv +=

`${t.description},
${t.amount},
${t.category},
${t.date}\n`;

});

const blob =

new Blob(
[csv],
{
type:"text/csv"
}
);

const url =

URL.createObjectURL(
blob
);

const a =

document.createElement(
"a"
);

a.href = url;

a.download =
"finance-report.csv";

a.click();

URL.revokeObjectURL(
url
);

showToast(
"CSV Downloaded"
);

}

/* ==========================
CLEAR ALL
========================== */

const clearBtn =
document.getElementById(
"clearBtn"
);

clearBtn.addEventListener(
"click",
()=>{

if(
confirm(
"Delete all transactions?"
)
){

transactions = [];

saveData();

renderTransactions();

updateMonthlySummary();

updateChart();

showToast(
"All Data Deleted"
);

}

}
);

/* ==========================
LIVE DATE
========================== */

const currentDate =

document.getElementById(
"currentDate"
);

const today =

new Date();

currentDate.textContent =

today.toDateString();

/* ==========================
TOAST
========================== */

const toast =

document.getElementById(
"toast"
);

function showToast(message){

toast.textContent =
message;

toast.classList.add(
"show-toast"
);

setTimeout(()=>{

toast.classList.remove(
"show-toast"
);

},2500);

}

/* ==========================
MONTHLY SUMMARY
========================== */

function updateMonthlySummary(){

const monthlySummary =

document.getElementById(
"monthlySummary"
);

if(
transactions.length === 0
){

monthlySummary.innerHTML =
"No Data";

return;

}

const monthData = {};

transactions.forEach((t)=>{

if(!t.date)
return;

const month =

new Date(t.date)
.toLocaleString(
"default",
{
month:"long"
}
);

monthData[month] =

(
monthData[month]
|| 0
)

+

t.amount;

});

let html = "";

for(
let month in monthData
){

html +=

`<p>

${month}

:
₹${monthData[month]}

</p>`;

}

monthlySummary.innerHTML =
html;

}

/* ==========================
PIE CHART
========================== */

let chart;

function updateChart(){

const categoryTotals = {};

transactions.forEach((t)=>{

if(
t.amount < 0
){

categoryTotals[
t.category
] =

(
categoryTotals[
t.category
] || 0
)

+

Math.abs(
t.amount
);

}

});

const labels =

Object.keys(
categoryTotals
);

const data =

Object.values(
categoryTotals
);

const ctx =

document
.getElementById(
"expenseChart"
)
.getContext("2d");

if(chart){

chart.destroy();

}

chart =

new Chart(
ctx,
{

type:"pie",

data:{

labels:labels,

datasets:[{

data:data,

backgroundColor:[

"#3b82f6",
"#22c55e",
"#f59e0b",
"#ef4444",
"#8b5cf6",
"#06b6d4",
"#ec4899"

]

}]

},

options:{

responsive:true,

plugins:{

legend:{

labels:{

color:"white"

}

}

}

}

}

);

}

/* ==========================
OVERRIDE RENDER
========================== */

const oldRender =
renderTransactions;

renderTransactions =
function(){

oldRender();

updateMonthlySummary();

updateChart();

};

/* ==========================
INITIALIZE
========================== */

updateMonthlySummary();

updateChart();