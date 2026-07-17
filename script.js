let canadaTarget = 25000000;
let ukTarget = 20000000;

function calculateSavings(){

    let currentSavings = Number(document.getElementById("currentSavings").value);

    let monthlySavings = Number(document.getElementById("monthlySavings").value);

    let country = document.getElementById("country").value;

    let output = document.getElementById("output");

    if(currentSavings==="" || monthlySavings<=0){

        output.innerHTML="Please enter valid values.";

        return;

    }

    let target;

    if(country==="Canada"){

        target=canadaTarget;

    }else{

        target=ukTarget;

    }

    let amountNeeded=target-currentSavings;

    if(amountNeeded<=0){

        output.innerHTML="<p class='success'>✅ You don ready! Japa don land.</p>";

        return;

    }

    let months=Math.ceil(amountNeeded/monthlySavings);

    let message="";

    if(months<=12){

        message="<p class='success'>✅ Feasible within a year!</p>";

    }else{

        message="<p class='warning'>⚠️ You need more time and more hustle.</p>";

    }

    output.innerHTML=`

    <h3>Result</h3>

    <p><strong>Country:</strong> ${country}</p>

    <p><strong>Target:</strong> ₦${target.toLocaleString()}</p>

    <p><strong>Amount Needed:</strong> ₦${amountNeeded.toLocaleString()}</p>

    <p><strong>Estimated Months:</strong> ${months}</p>

    ${message}

    `;

}

function trackSavings(){

    let currentSavings=Number(document.getElementById("currentSavings").value);

    let monthlySavings=Number(document.getElementById("monthlySavings").value);

    let country=document.getElementById("country").value;

    let output=document.getElementById("output");

    let target=(country==="Canada")?canadaTarget:ukTarget;

    output.innerHTML="<h3>Monthly Savings Tracker</h3>";

    let savings=currentSavings;

    let reached=false;

    for(let month=1; month<=60; month++){

        savings+=monthlySavings;

        output.innerHTML+=`

        Month ${month} : ₦${savings.toLocaleString()} <br>

        `;

        if(savings>=target){

            output.innerHTML+=`

            <br>

            <p class="success">

            🎉 Congratulations!

            Target reached in ${month} months.

            </p>

            `;

            reached=true;

            break;

        }

    }

    if(!reached){

        output.innerHTML+=`

        <br>

        <p class="danger">

        ❌ Target was not reached within 60 months.

        </p>

        `;

    }

}