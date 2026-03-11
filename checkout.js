const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let userName = PARAMS.get("name");
    document.getElementById("greetings").innerText = `Hello, ${userName}!`;

    let item1 = PARAMS.get("item1");
    let item2 = PARAMS.get("item2");
    let payment = PARAMS.get("money");
    
    let novelBook = 1500;
    let comicBook = 650;

    let total = ((item1)*(novelBook))+((item2)*(comicBook));
    if (payment === total) {
        document.getElementById("total").innerText = `The total cost is ${total}!`;
    }
    else if (payment < total) {
        document.getElementById("total").innerText = `The payment is not enough! Pay again.     `;
    }
    else {
        let change = payment-total;
        document.getElementById("total").innerText = `The total cost is ${total}!`;
        document.getElementById("change").innerText = `Your change is ${change}!`;
    }
    

    
}