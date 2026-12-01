const BASE_URL = "https://api.frankfurter.dev/v2/rate";

const dropdowns = document.querySelectorAll(".currency-row select");
const form = document.querySelector("form");
const amountInput = document.querySelector("#amount");
const fromCurr = document.querySelector("#from-currency");
const toCurr = document.querySelector("#to-currency");
const msg = document.querySelector(".msg");


for (const select of dropdowns) {
  for (const currcode of Object.keys(countryList)) {
    let newOption = document.createElement("option");
    newOption.innerText = currcode;
    newOption.value = currcode;
    if ((select.name === "from" && currcode === "USD") ||
        (select.name === "to" && currcode === "INR")) {
      newOption.selected = true;
    }
    select.append(newOption);

  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

const updateFlag = (element) => {
  const countryCode = countryList[element.value];
  const imgTag = element.parentElement.querySelector("img");
  if (countryCode && imgTag) {
    imgTag.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
  }
};

form.addEventListener("submit", async (evt) => {
  evt.preventDefault();

  const amount = Number(amountInput.value);
  if (!Number.isFinite(amount) || amount <= 0) {
    msg.innerText = "Enter an amount greater than 0.";
    amountInput.focus();
    return;
  }

  const from = fromCurr.value;
  const to = toCurr.value;
  if (from === to) {
    msg.innerText = `${amount} ${from} = ${amount} ${to}`;
    return;
  }

  const button = form.querySelector(".convert-button");
  button.disabled = true;
  msg.innerText = "Getting exchange rate...";

  try {
    const url = `${BASE_URL}/${encodeURIComponent(from)}/${encodeURIComponent(to)}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Exchange rate request failed (${response.status}).`);
    }

    const data = await response.json();
    if (!Number.isFinite(data.rate) || data.rate <= 0) {
      throw new Error("The exchange rate response was invalid.");
    }

    const total = amount * data.rate;
    msg.innerText = `${amount} ${from} = ${total} ${to}`;
  } catch (error) {
    console.error("Unable to get exchange rate:", error);
    msg.innerText = "Unable to get exchange rate. Please try again.";
  } finally {
    button.disabled = false;
  }
});

const swapButton = document.querySelector(".swap-button");
swapButton.addEventListener("click", () => {
  const previousFrom = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = previousFrom;
  updateFlag(fromCurr);
  updateFlag(toCurr);
  if (fromCurr.value !== toCurr.value) {
    form.requestSubmit();
  } else {
    msg.innerText = `${amountInput.value} ${fromCurr.value} = ${amountInput.value} ${toCurr.value}`;
  }
});

form.requestSubmit();