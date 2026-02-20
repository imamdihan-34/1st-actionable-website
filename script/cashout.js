document.getElementById('cashout-btn').addEventListener("click", function() {
    //1.get the agent number & validate
    const cashOutNumber = getValueFromInput("cashout-number");
    if(cashOutNumber.length !== 11) {
        alert("Invalid number")
        return;
    }

    //2. get the amount, validate, convert to number
    const cashOutAmount = getValueFromInput("cashout-amount");

    //3.get the current Balance, validate, convert to number
    const currentBalance = getBalance();
     //4. calculate new balance
     const newBalance = currentBalance - Number(cashOutAmount);
     console.log(newBalance);
     
     if(newBalance < 0){
        alert("Invalid amount");
        return;
     }
     const pin = getValueFromInput("cashout-pin");
     if(pin === '2025'){
        alert("Cashout Successfull");
         setBalance(newBalance);

          //1.history container ke dore niye ashbo
    const history = document.getElementById("history-container");

    //2.new div create korbo
    const newHistory = document.createElement("div");
    //3. new div innerHtml add
    newHistory.innerHTML = `
     <div class="transition-card p-5 bg-base-100">
        Cashout ${cashOutAmount} Tk Success to ${cashOutNumber} , at ${new Date()} 
     </div>

     `;

    //4..history container newDiv append korbo

    history.append(newHistory);


     }
     else{
        alert("Invalid Pin")
        return;
     }
});


// document.getElementById("cashout-btn").addEventListener("click", function() {
//     //1.get the agent number & validate
//   const cashOutNumberInput = document.getElementById("cashout-number");
//   const cashOutNumber = cashOutNumberInput.value;
//     console.log(cashOutNumber);
//     if(cashOutNumber.length !== 11){
//         alert("Invalid Agent Number")
//     }

//     //2. get the amount, validate, convert to number
//     const cashOutAmountInput = document.getElementById("cashout-amount");
//     const cashOutAmount = cashOutAmountInput.value;
//     console.log(cashOutAmount)


//     //3.get the current Balance, validate, convert to number

//     const balanceElement =  document.getElementById("balance");
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     //4. calculate new balance 
//     const newBalance = Number(balance) - Number(cashOutAmount)

//     if(newBalance < 0){
//         alert("Invalid Amount");
//         return;
//     }
    
//     //5. get the pin and verify
//     const cashOutPinInput = document.getElementById("cashout-pin");
//     const pin = cashOutPinInput.value;
//     if(pin === '2025'){
//  //5.1> true : show an alert > set balance
//         alert('cashout successfull');
//          console.log("new balance:", newBalance);
//          balanceElement.innerText = newBalance;
//     }
//    else{
//     //5.2> false: show an error alert > return
//     alert("Invalid Pin");
//     return;

//    }
    
// })
