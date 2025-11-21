let balance = document.getElementById("balance");
let income = document.getElementById("inc-amt");
let expence = document.getElementById("exp-amt");
let descriptions = document.getElementById("desc");
let amounts = document.getElementById("amount");
let trans = document.querySelector("#trans");
let addBtn = document.querySelector("#form");

// let dommyData = [
//   { id: 1, description: "Salary", amount: 40000 },
//   { id: 2, description: "House", amount: -5000 },
//   { id: 3, description: "Food", amount: -3000 },
//   { id: 4, description: "Loan", amount: -10000 },
//   { id: 5, description: "Savings", amount: -5000 },
// ];

// let transaction = dommyData;

let localStorageTrans = JSON.parse(localStorage.getItem("trans"));

let transaction =
  localStorage.getItem("trans") !== null ? localStorageTrans : [];

function loadTransactionDetail(transaction) {
  let sing = transaction.amount < 0 ? "-" : "+";
  let list = document.createElement("li");
  list.classList.add(transaction.amount > 0 ? "inc" : "exp");
  list.innerHTML = `
  ${transaction.description} <span>${sing}${Math.abs(transaction.amount)}</spam>
  <button class="btn-del" onclick='remove(${transaction.id})'>x</button>
  `;
  trans.appendChild(list);
}

function remove(id) {
  if (confirm("Are you remove")) {
    transaction = transaction.filter((data) => {
      return data.id !== id;
    });
  } else {
    return;
  }
  config();
  localStorageVal();
}

function updateBal() {
  let amount = transaction.map((data) => data.amount);
  let displayBal = amount.reduce((acc, item) => (acc += item), 0).toFixed(2);
  balance.innerText = `₹ ${displayBal}`;

  let incVal = amount
    .filter((data) => data > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  income.innerText = `₹ ${incVal}`;

  let expVal = amount
    .filter((data) => data < 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);
  expence.innerText = `₹ ${Math.abs(expVal)}`;
}

addBtn.addEventListener("submit", addTransaction);

function addTransaction(eve) {
  eve.preventDefault();
  if (descriptions.value.trim() == "" || amounts.value.trim() == "") {
    alert("Please Enter the description and amount");
  } else {
    let transactions = {
      id: idFun(),
      description: descriptions.value,
      amount: +amounts.value,
    };

    transaction.push(transactions);
    loadTransactionDetail(transactions);
    descriptions.value = "";
    amounts.value = "";
    updateBal();
    localStorageVal();
  }
}

function idFun(){
    return Math.floor(Math.random()*100000000000)
}

function config() {
  trans.innerHTML = "";
  transaction.forEach(loadTransactionDetail);
  updateBal();
}

window.addEventListener("load", () => {
  config();
});

function localStorageVal() {
  localStorage.setItem("trans", JSON.stringify(transaction));
}
