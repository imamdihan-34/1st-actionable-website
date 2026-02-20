document.getElementById("add-money-btn").addEventListener("click", function() {
    //1. add bank Account 
    const bankAccount =  getValueFromInput("add-money-bank");
   if(bankAccount == "Select a Bank"){
    alert('Please Select a bank')
    return;
   }
   //2.Get bank account Number
   const accountNumber = getValueFromInput("add-money-number");
   if(accountNumber.length !== 11){
    alert("Your account number is wrong")
   }

//3. Add amount 
   const amount = getValueFromInput("add-money-amount");
   const currentBalance = getBalance();
   const newBalance = currentBalance + Number(amount);

   const pin = getValueFromInput("add-money-pin");
   if( pin === '2025'){
    alert(`Add money Success form 
    ${bankAccount} at ${new Date()}`);
    setBalance(newBalance);

    //1.history container ke dore niye ashbo
    const history = document.getElementById("history-container");

    //2.new div create korbo
    const newHistory = document.createElement("div");
    //3. new div innerHtml add
    newHistory.innerHTML = `
     <div class="transition-card p-5 bg-base-100">
        Add money Success form ${bankAccount} ,account-no ${accountNumber} at ${new Date()} 
     </div>

     `;

    //4..history container newDiv append korbo

    history.append(newHistory);
   }
   else{
    alert("Invalid Pin");
    return;
   }
})