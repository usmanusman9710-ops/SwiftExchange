
/* =================================
   1. SAMPLE EXCHANGE RATES
================================= */

const rates = {
    NGN: 1,
    USD: 1500,
    GBP: 1900,
    EUR: 1650
};


/* =================================
   2. CURRENCY CONVERTER
================================= */

// Select the converter HTML elements

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");


// Check that the converter elements exist

if (amountInput && fromCurrency && toCurrency && convertBtn && result) {

    // Listen for button clicks

    convertBtn.addEventListener("click", function () {

        // Get the amount entered by the visitor

        const amount = Number(amountInput.value);

        // Get the selected currencies

        const from = fromCurrency.value;
        const to = toCurrency.value;

        // Validate the amount

        if (amount <= 0 || !Number.isFinite(amount)) {
            result.textContent = "Please enter a valid amount.";
            return;
        }

        // Convert the amount to Nigerian Naira first

        const amountInNGN = amount * rates[from];

        // Convert Nigerian Naira to the target currency

        const convertedAmount = amountInNGN / rates[to];

        // Format the conversion result

        const formattedResult = new Intl.NumberFormat("en-NG", {
            style: "currency",
            currency: to,
            maximumFractionDigits: 2
        }).format(convertedAmount);

        // Display the result

        result.textContent = formattedResult;

    });

}


/* =================================
   3. EXCHANGE REQUEST FORM
================================= */

// Select the request form elements

const exchangeForm = document.getElementById("exchangeForm");
const requestMessage = document.getElementById("requestMessage");


// Check that the request form exists

if (exchangeForm && requestMessage) {

    // Listen for form submission

    exchangeForm.addEventListener("submit", function (event) {

        // Prevent the browser from reloading the page

        event.preventDefault();

        // Collect information entered by the visitor

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();

        const from = document.getElementById("fromCurrency").value;
        const to = document.getElementById("toCurrency").value;

        const amount = Number(document.getElementById("amount").value);


        // Check that the amount is valid

        // Check that the amount is valid

if (amount <= 0 || !Number.isFinite(amount)) {

    alert("Please enter a valid amount.");

    return;
}


// Check that the visitor selected different currencies

if (from === to) {

    alert("Please select two different currencies.");

    return;
}

        // Display a pop-up confirmation message

        alert(
            `Thank you, ${fullName}! Your exchange request to exchange ${amount} ${from} for ${to} has been received as a demo. We would contact you through ${email} or ${phone}.`
        );
        


        // Clear the form after successful demonstration

        exchangeForm.reset();

    });

}
