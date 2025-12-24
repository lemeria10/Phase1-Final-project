const accounts = [
  { name: "Nick Lee", pin: 2376, accountNumber: 8390282, amount: 0 },
  { name: "Sinto Sha", pin: 8291, accountNumber: 982918, amount: 0 },
];

const newAccBtn = document.querySelector("#newAccBtn");
const logInBtn = document.querySelector("#logInBtn");
const depositBtn = document.querySelector("#depositBtn");
const withdrawBtn = document.querySelector("#withdrawBtn");
const balanceBtn = document.querySelector("#balanceBtn");
const logoutBtn = document.querySelector("#logoutBtn");

let loggedInAccount = null;

// Create Account
newAccBtn.addEventListener("click", createAccount);
function createAccount() {
  const name = prompt("Enter your name:");
  const pin = prompt("Enter 4 digit pin:");
  const accountNumber = prompt("Enter account number:");

  if (!name || !pin || !accountNumber) {
    alert("Sign up incomplete! Please enter all the details.");
    return;
  }

  if (accounts.find(acc => acc.accountNumber == accountNumber)) {
    alert(`Account number ${accountNumber} exists!`);
    return;
  }

  const newAccount = {
    name,
    pin: Number(pin),
    accountNumber,
    amount: 0,
  };
  accounts.push(newAccount);
  alert(`Account for ${name} created successfully!`);
}

// Login
logInBtn.addEventListener("click", login);
function login() {
  if (loggedInAccount) {
    alert(`Already logged in as ${loggedInAccount.name}`);
    return;
  }

  const accountNumber = prompt("Enter account number:");
  const pin = prompt("Enter 4 digit pin:");

  if (!accountNumber || !pin) {
    alert("Login cancelled or incomplete! Please enter all credentials.");
    return;
  }

  const account = accounts.find(
    acc => acc.accountNumber == accountNumber && acc.pin == pin
  );

  if (account) {
    loggedInAccount = account;
    alert(`Logged in successfully! Welcome ${account.name}`);
  } else {
    alert("Invalid account number or pin");
  }
}

// Deposit
depositBtn.addEventListener("click", deposit);
function deposit() {
  if (!loggedInAccount) {
    alert("Please log in first");
    return;
  }

  let amount = prompt("Enter amount to deposit:");
  if (!amount || isNaN(amount) || Number(amount) <= 0) {
    alert("Enter a valid amount greater than 0");
    return;
  }

  amount = Number(amount);
  storeLastTransaction(amount, "deposit", loggedInAccount.amount);
  loggedInAccount.amount += amount;

  alert(`Deposit successful! New balance is Ksh. ${loggedInAccount.amount}`);
}

// Withdraw
withdrawBtn.addEventListener("click", withdraw);
function withdraw() {
  if (!loggedInAccount) {
    alert("Please log in first");
    return;
  }

  let amount = prompt("Enter amount to withdraw:");
  if (!amount || isNaN(amount) || Number(amount) <= 0) {
    alert("Enter a valid amount greater than 0");
    return;
  }

  amount = Number(amount);
  if (loggedInAccount.amount < amount) {
    alert("Insufficient balance");
    return;
  }

  storeLastTransaction(amount, "withdraw", loggedInAccount.amount);
  loggedInAccount.amount -= amount;

  alert(`Withdrawal successful! New balance is Ksh. ${loggedInAccount.amount}`);
}

// Show Balance
balanceBtn.addEventListener("click", showBalance);
function showBalance() {
  if (!loggedInAccount) {
    alert("Please log in first");
    return;
  }

  if (loggedInAccount.lastTransaction) {
    const t = loggedInAccount.lastTransaction;
    alert(`Hi ${loggedInAccount.name},
Balance: ${loggedInAccount.amount}
Last Transaction: ${t.type}
Amount: ${t.amount}
Previous Balance: ${t.prevBalance}
Date: ${t.timeStamp}`);
  } else {
    alert(`Hi ${loggedInAccount.name}, Balance: ${loggedInAccount.amount}`);
  }
}

// Store last transaction
function storeLastTransaction(amount, type, prevBalance) {
  loggedInAccount.lastTransaction = {
    amount,
    type,
    prevBalance,
    timeStamp: new Date().toISOString(),
  };
}

// Logout
logoutBtn.addEventListener("click", logout);
function logout() {
  if (!loggedInAccount) {
    alert("No user is logged in");
    return;
  }

  alert(`User ${loggedInAccount.name} logged out successfully`);
  loggedInAccount = null;
}



