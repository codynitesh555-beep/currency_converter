const PRIMARY_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const FALLBACK_URL = "https://latest.currency-api.pages.dev/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

//  dropdown
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let option = document.createElement("option");
    option.innerText = currCode;
    option.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      option.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      option.selected = true;
    }

    select.append(option);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
    updateExchangeRate();
  });
}

//   FETCH
const fetchRates = async (from) => {
  try {
    let res = await fetch(`${PRIMARY_URL}/${from}.json`);
    if (!res.ok) throw new Error("Primary failed");

    return await res.json();
  } catch {
    // fallback
    let res = await fetch(`${FALLBACK_URL}/${from}.json`);
    if (!res.ok) throw new Error("Fallback failed");

    return await res.json();
  }
};

// Exchange Rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal <= 0) {
    amtVal = 1;
    amount.value = "1";
  }

  msg.classList.remove("hide");
  msg.classList.add("show");
  msg.innerText = "Getting exchange rate...";


  try {
    const from = fromCurr.value.toLowerCase();
    const to = toCurr.value.toLowerCase();

    const data = await fetchRates(from);

    let rate = data[from][to];

    let finalAmount = (amtVal * rate).toFixed(2);

    msg.classList.remove("hide");
    msg.classList.add("show");

    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

  } catch (error) {
    console.log(error);
    msg.classList.remove("show");
    msg.classList.add("hide");

    msg.innerText = "Something went wrong. Try again.";

  }
};

// Flag update
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];

  let img = element.parentElement.querySelector("img");

  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
};

// Button
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Run on load
window.addEventListener("load", () => {
  msg.classList.add("hide");
  updateExchangeRate();
});


