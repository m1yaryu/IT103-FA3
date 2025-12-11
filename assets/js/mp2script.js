function searchWord() {
    let searchText = document.getElementById("txtInput3").value;
    let searchValue = document.getElementById("txtInput4").value;
    console.log(searchText);
    console.log(searchValue);

    if(searchText.includes(searchValue)) {
        document.getElementById("searchResult").innerHTML = "Found!";
    }
    else {
        document.getElementById("searchResult").innerHTML = "Not Found!";
    }
}