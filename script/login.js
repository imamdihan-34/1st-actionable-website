console.log('login functionality come in')

document.getElementById('login-btn').addEventListener("click", function() {
   //1.get the mobile number
   const inputNumber = document.getElementById("input-number");
   const contactNumber = inputNumber.value;
   console.log(contactNumber)

   //2.get the pin
   const inputPin = document.getElementById("input-pin");
   const pinNumber = inputPin.value;
   console.log(pinNumber)

   //3.match pin and mobile
   if(contactNumber == "01813309755" && pinNumber == "2025"){
   //3-1: true: >> alert> home page
   alert("login Success");

//    window.location.replace("/home.html")
   window.location.assign("/home.html")
   }
    //3-1: false: >> alert> home return
   else{
    alert("login Failed");
    return;
   }
   
  

})