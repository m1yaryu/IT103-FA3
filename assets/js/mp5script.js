function detectValid() {
    let str2 = document.getElementById("txtInput2").value;
    console.log(str2);

    if(str2.includes("@")) {
        document.getElementById("validEmailResult").innerHTML = "Email is valid!";
    }
    else {
        document.getElementById("validEmailResult").innerHTML = "Email is invalid!";
    }
}