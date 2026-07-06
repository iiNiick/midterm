console.log(5+1);


document.getElementById("myForm").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById('cname').value.trim();
    const consumption = parseFloat(document.getElementById('consumption').value);
    const type = document.getElementById('ctype').value.trim();

    console.log(name, consumption, type);
    if (consumption <= 0){
        window.alert("Input a valid value of consumption");
        return;
    } 

    let rate=0.00, discount;

    if (consumption>60){
        rate = 60.00;
    } 
    else if (consumption>41){
        rate = 45.00;
    }
    else if (consumption>21){
        rate = 35.00;
    }
    else {rate = 25.00;}

    switch (type){
        case 'regular':
            discount = 0.00;
        case 'seniorcitizen':
            discount = 0.25;
        case 'soloparent':
            discount = 0.15;
    }
    let amount = consumption * rate;
    let total = amount - (amount * discount)
    

    console.log(name, type, consumption, rate, amount, discount, total);

    recordSubmission({name, type, consumption, rate, amount, discount, total})
    function recordSubmission(record) {
 fetch('YOUR_WEB_APP_URL', {
 method: 'POST',
 body: JSON.stringify(record)
 }).catch(err => console.error('Could not record submission:', err));
}

});