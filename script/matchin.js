console.log("Machine connected")

//matchine id > input value
function getValueFromInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}
//machin ---> value
function getBalance(){
const balanceElement = document.getElementById("balance");
const balance = balanceElement.innerText;
console.log("current balance", Number(balance));
return Number(balance);
}

//machine value-->set value
function setBalance(value) {
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
}

//machine id> hide all> show id 
function showOnly(id){
    
    const addMoney = document.getElementById("add-money");
    const cashOut = document.getElementById("cashout");
    const sendMoney = document.getElementById("send-money")
    const history = document.getElementById("history")
    const payBill = document.getElementById("pay-bill")
    const bonus = document.getElementById("get-bonus")
    // console.log(`add money- ${addMoney} , Cashout - ${cashOut}`)
    addMoney.classList.add("hidden");
    cashOut.classList.add("hidden");
    sendMoney.classList.add("hidden");
    history.classList.add("hidden");
    payBill.classList.add("hidden");
    bonus.classList.add("hidden");

    //id wala element shoe koro
   const selected = document.getElementById(id);
   selected.classList.remove("hidden");
}