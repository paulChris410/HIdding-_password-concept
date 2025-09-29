
//here we are telling the js part to go look the  id in the html identical and store it in the diffrent variables created
const passwordField = document.getElementById("password");
const toggleButton =document.getElementById("submit");
 //now let create a function (event listener) that will respond if some cliack on the button
 //We are telling the button:
// Hey button, when someone clicks you, run the code inside this function.”
//Example:
//Without this line, if you press the button, nothing happens.
//With this line, the button becomes interactive.
toggleButton.addEventListener("click",function(){
    //here down we are checking if the input type in the box is cyrrently a password bcs input type can have diffrent types like tex tna dpassword
    //so i  summary we are asking if it is hidden rn
if(passwordField.type==="password"){
    // we are changint the input typein the box  to text making the hidden pass =code visible
    passwordField.type="text";
    //We are changing the button text from "Show" to "Hide".
//This helps the user know what action will happen if they press again.
//Example:
//Before click → Button says "Show".
//After click → Button says "Hide".
    toggleButton.textContent="Hide";
}else{
    //here if the input type is not password but instead text do this instead
    passwordField.type="password";
    //We are changing the button text from "Hide" back to "Show".
//This helps the user know what action will happen if they press again.
//Example:
//Before click → Button says "Hide".
//After click → Button says "Show".
    toggleButton.textContent="show";
}
});
//In short:
//First click → password is shown → button says "Hide".
//Second click → password is hidden → button says "Show".
//Third click → shown again… and so on it toggles.
//Now, let's implement the light and dark mode again.
const darkBtn= document.getElementById("darkbtn");
//add an event listener when someone click
darkBtn.addEventListener("click",function(){
    document.body.classList.toggle("dark");
});