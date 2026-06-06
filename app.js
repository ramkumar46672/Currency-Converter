const BASE_URL = "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");


for(let select of dropdowns){
  for(currcode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currcode;
    newOption.value = currcode;
    if(select.name == "from" && currcode == "USD"){
      newOption.selected = "selected";

    }
    else if(select.name == "to" && currcode == "INR"){
      newOption.selected = "selected";
    }
    select.append(newOption);

  } 
  select.addEventListener("change", (evt)=>{
    updateFlag(evt.target);
  });
}   

const updateFlag = (element)=>{
  let currcode = element.value;
  let countryCode = countryList[currcode];
  let newScr = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let imgTag = element.parentElement.querySelector("img");
  imgTag.src = newScr;
  };

  btn.addEventListener("click", async(evt) => {
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal == "" || amtVal < 1){
      amtVal = 1;
      amount.value = 1;
    }


  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}/${toCurr.value.toLowerCase()}.json`;
  let response = await fetch(URL);
  console.log(response.status)
  let data = await response.json();
  let rate = data[toCurr.value.toLowerCase()];
  let total = amtVal * rate;
  msg.innerText = `${amtVal} ${fromCurr.value} = ${total} ${toCurr.value}`;
    });