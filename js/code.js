// 2 When pressing +, reset the font size to the original value (and also increase it if needed) for both the first and subsequent operations
// 3 The result, when pressing =, should adjust the font size based on the number of digits
// 4 Clear should restore the original font size

// Make the font smaller if more than 12 digits are entered
// OK, so limit the number of digits, and if the result is too large, display scientific notation (using scroll or “number too large” messages is not a good idea for a portfolio; according to ChatGPT it does not look intuitive or professional)

// In a calculator that only uses + - * / operators, the only invalid operation issue occurs with division, and within division there are only 2 problems:
// 1 When the second number is 0
// 2 When both numbers are 0

// Element selection
const selBtns= document.querySelectorAll("button"); // General buttons
const selTextScreen= document.querySelector(".screen-text"); 
const selNumbersBtns= document.querySelectorAll(".numbers");
const selDecimal= document.querySelector(".decimal");
const selOperatorsBtn= document.querySelectorAll(".operator");
const selEqualsBtn= document.querySelector(".equals-btn");

let num1= null; 
let num2= null;
let operator= null; 

// Click event listener for all buttons in general
selBtns.forEach((selBtn) => {
    selBtn.addEventListener("click", () => {renderToScreen(selBtn)}); 
    // Arrow function wrapper that passes the clicked button as a parameter to renderToScreen
    // because calling the function directly in addEventListener would execute it immediately
});

function renderToScreen(selBtn) {

// If C is pressed
    if (selBtn.textContent == "C") {
    
        selTextScreen.textContent= "";  // Clear screen

        num1 = null; // Reset the first number
        num2 = null; // Reset the second number
        operator = null; // Reset the operator
     
        // Disable operators at the start
        selOperatorsBtn.forEach((btn) => {
            btn.classList.add("disabled-btn"); 
        });

        selDecimal.classList.add("disabled-btn"); // Disable decimal

        // Unlock numbers (Remember that when = is pressed, they are locked to prevent concatenating the result)
        selNumbersBtns.forEach((btn) => {
            btn.classList.remove("disabled-btn"); // This class has pointer-events: none;
        });
        
// II If 0-9 is pressed
    } else if (Number (selBtn.textContent) <= 9) {

        // When a number is pressed, if there is no "." on the screen, enable "."; it works at the start since it is disabled by default
        if (!selTextScreen.textContent.includes(".")) {
            selDecimal.classList.remove("disabled-btn");
        }
        
        // When a number is pressed, if the operator has no value, enable operators
        if (operator == null) {
            selOperatorsBtn.forEach((btn) => {
            btn.classList.remove("disabled-btn"); 
            });
        
        // When a number is pressed, if the operator has a value, disable operators and enable "="
        // (this way, if there is an operator, it waits for a second number; once num2 exists,
        // it locks operators and enables "=")
        } else if (operator !== null)  {
            selOperatorsBtn.forEach((btn) => {
            btn.classList.add("disabled-btn");
            });
        
            // Disable equals button
            selEqualsBtn.classList.remove("disabled-btn");
            } 

        // If the screen is empty "" and 0 is pressed, it should be displayed and the decimal should be enabled
        if ((selTextScreen.textContent === "") && (selBtn.textContent === "0")) {
            
            selTextScreen.textContent= "0"; // Display 0
            selDecimal.classList.remove("disabled-btn"); // Enable decimal

        } 
        
        // If the screen shows "0", do not allow entering multiple zeros like 000...
        if ((selTextScreen.textContent === "0") && (selBtn.textContent === "0")) {
            selTextScreen.textContent= "0"; // Display 0
            
        // If there is "0" on the screen and a number 1-9 is pressed, replace it
        } else if ((selTextScreen.textContent === "0") && (Number (selBtn.textContent) > 0)) {

            selTextScreen.textContent= selBtn.textContent;
        
        // In all other cases, display (concatenate)

        }else {

            selTextScreen.textContent= selTextScreen.textContent + selBtn.textContent;
        }

        if (selTextScreen.textContent.length >= 14) {

        selNumbersBtns.forEach((btn) => {
            btn.classList.add("disabled-btn"); // This class has pointer-events: none;
        });

                // Disable immediately after typing it
                selDecimal.classList.add("disabled-btn");

        }

        // III If the decimal "." is pressed 
        } else if (selBtn.textContent == ".") {

        // Display it on the screen
        selTextScreen.textContent = selTextScreen.textContent + selBtn.textContent;

        // Disable it immediately after typing it
        selDecimal.classList.add("disabled-btn");

    // IV If an operator is pressed
    } else if (["+", "-", "*", "/"].includes(selBtn.textContent)) {

        // Remove the classes that change the font size if 13, 14, 15, or 16 digits were entered

        selTextScreen.classList.remove("thirteen-digits"); 
        selTextScreen.classList.remove("fourteen-digits"); 
        
        // When num1 has no value, assign it separately in this condition, because it is possible that an operator is pressed but num1 already exists, and in that case we do not want to replace it
        if (num1 == null) {
            num1= Number(selTextScreen.textContent); 
        } 
        // Assign the pressed operator to operator
        operator= selBtn.textContent;
        
        // Disable the operators
        selOperatorsBtn.forEach((btn) => {
            btn.classList.add("disabled-btn"); // This class has pointer-events: none;
        });

        // Disable the decimal "." because a number is needed first, then the decimal, even if it is 0
        selDecimal.classList.add("disabled-btn");

        // Clear the screen so num2 can be entered
        selTextScreen.textContent= "";

        // When an operator is pressed, unlock numbers that may have been locked if "=" was pressed,
        // so you can, for example, continue adding to the result
        selNumbersBtns.forEach((btn) => {
            btn.classList.remove("disabled-btn"); // This class has pointer-events: none;
        });


    // V If "=" is pressed and num1 already has a value
    } else if (selBtn.textContent == "=" && num1 !== null) {

            // Remove the classes that change the font size if 13, 14, 15, and 16 were entered

            selTextScreen.classList.remove("thirteen-digits"); 
            selTextScreen.classList.remove("fourteen-digits"); 

            // When "=" is pressed, the value is stored in num2
            num2= Number(selTextScreen.textContent); 

            // Cases of NaN and Infinity values (division by 0)
            if (operator == "/" && (num2 === 0 || (num1 ===0 && num2 === 0))) {

                // 1. Check if the divisor is 0

                // Check if both are 0 (case 0 / 0)
                if (num1 === 0 && num2 === 0) {
                    num1 = "Error";  // Normally it returns NaN; change it to "Error"

                // Check if num2 is equal to "0" (case 8/0)

                } else if (num2 === 0) {
                    num1 = "No result";  // Normally it returns Infinity; change it to "Error"
                }

                // Display error message in num1
                selTextScreen.textContent= num1;
            
                // Block everything, leaving only C so it can clear and restart

                // Disable operators
                selOperatorsBtn.forEach((btn) => {
                    btn.classList.add("disabled-btn"); 
                });

                // Disable decimal
                selDecimal.classList.add("disabled-btn"); 

                // Disable numbers
                selNumbersBtns.forEach((btn) => {
                    btn.classList.add("disabled-btn"); // This class has pointer-events: none;
                });

                // Disable =
                selEqualsBtn.classList.add("disabled-btn");
                    
                } else {

                    // When "=" is pressed, depending on the operator value, a different operation will be performed and stored in num1 (the one that will be displayed), so it can continue performing operations on num1
                    if (operator == "+") {
                        num1= num1 + num2;
                    } else if (operator == "-") {
                        num1= num1 - num2;               
                    } else if (operator == "*") {
                        num1= num1 * num2;               
                    } else if (operator == "/") {
                        num1 = num1 / num2;         
                    }
        
                    // length is only valid for strings, so it is converted:
                    if ((num1.toString().length) > 14) {

                        // num1 = "TooLarge";
                        selTextScreen.textContent= "Too Large";
                        
                    } else if ((num1.toString().length) <= 14) {

                        
                        if (num1.toString().length === 13) {
                            selTextScreen.classList.add("thirteen-digits"); 
                        } else if (num1.toString().length === 14) {
                            selTextScreen.classList.add("fourteen-digits"); 
                        } 

                        // Display the result on the screen (shown in num1) and allow a maximum of 3 decimal places
                        selTextScreen.textContent= Math.trunc(num1 * 1000) / 1000;
            
                        // Disable operators
                        selOperatorsBtn.forEach((btn) => {
                            btn.classList.remove("disabled-btn");
                        });
            
                        // Disable =
                        selEqualsBtn.classList.add("disabled-btn");
            
                        // Disable decimal
                        selDecimal.classList.add("disabled-btn"); 
            
                        // Reset num2 and operator, but not num1
                        num2= null;
                        operator= null;
            
                        // When "=" is pressed, block numbers to prevent concatenating digits to the result,
                        // so the user is forced to either, for example, add something to the result or press C (clear)
                        selNumbersBtns.forEach((btn) => {
                            btn.classList.add("disabled-btn"); // This class has pointer-events: none;
                        });

                    }
                }
    }

    if (selTextScreen.textContent.length === 13) {
        selTextScreen.classList.add("thirteen-digits"); 
    } else if (selTextScreen.textContent.length === 14) {
        selTextScreen.classList.add("fourteen-digits"); 
    }

}

