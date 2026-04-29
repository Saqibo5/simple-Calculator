let input = document.querySelector("input")
let buttons = document.querySelectorAll("button")

let string = "";

let arr = Array.from(buttons)
arr.forEach(button => {
    button.addEventListener("click", (e) => {
        if (e.target.innerText === "=") {
            if (string === "") return;
            try {
                string = eval(string).toString();
                input.value = string;
            }
            catch{
                input.value = "Error";
                string = "";
            }
        }
        else if (e.target.innerText === "AC") {
            string = "";
            input.value = string;
        }
        else if (e.target.innerText === "DEL") {
            string = string.slice(0, -1);
            input.value = string;
        }
    else if(e.target.innerText === "%"){
        string = (parseFloat(string)/100).toString();
        input.value = string;
    }
    else{
        string += e.target.innerText;
        input.value = string;
    }
    })
})