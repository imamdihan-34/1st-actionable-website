document.getElementById('send-money-btn').addEventListener("click", function() {
    //1.get the agent number & validate
    const cashOutNumber = getValueFromInput("send-money-number");
    if(cashOutNumber.length !== 11) {
        alert("Invalid number")
        return;
    }

    //2. get the amount, validate, convert to number
    const cashOutAmount = getValueFromInput("send-money-amount");

    //3.get the current Balance, validate, convert to number
    const currentBalance = getBalance();
     //4. calculate new balance
     const newBalance = currentBalance - Number(cashOutAmount);
     console.log(newBalance);
     
     if(newBalance < 0){
        alert("Invalid amount");
        return;
     }
     const pin = getValueFromInput("send-money-pin");
     if(pin === '2025'){
        alert("send money Successfull");
         setBalance(newBalance);
        //1.history container ke dore niye ashbo
    const history = document.getElementById("history-container");

    //2.new div create korbo
    const newHistory = document.createElement("div");
    //3. new div innerHtml add
    newHistory.innerHTML = `
     <div class="transition-card p-5 bg-base-100">
        Send money ${cashOutAmount} Tk Success to ${cashOutNumber} , at ${new Date()} 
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