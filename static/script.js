
let length = document.getElementById("length");
let value = document.getElementById("value");

let generate = document.getElementById("generate");
let copy = document.getElementById("copy");

let result = document.getElementById("result");
let message = document.getElementById("message");

// Show selected password length
length.addEventListener("input", function() {
    value.innerText = length.value;
});

// Generate password
generate.addEventListener("click", async function() {

    let options = {
        length: Number(length.value),
        lowercase: document.getElementById("lowercase").checked,
        uppercase: document.getElementById("uppercase").checked,
        numbers: document.getElementById("numbers").checked,
        symbols: document.getElementById("symbols").checked
    };

    try {
        let response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(options)
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        result.value = data.password;
        message.innerText = "Password generated successfully!";

    } catch (error) {
        result.value = "";
        message.innerText = error.message;
    }
});

// Copy password
copy.addEventListener("click", async function() {

    if (result.value === "") {
        message.innerText = "Generate a password first!";
        return;
    }

    try {
        await navigator.clipboard.writeText(result.value);
        message.innerText = "Password copied!";
    } catch (error) {
        message.innerText = "Could not copy password.";
    }
});

// Generate password
generate.addEventListener("click", async function() {

    let options = {
        length: Number(length.value),
        lowercase: document.getElementById("lowercase").checked,
        uppercase: document.getElementById("uppercase").checked,
        numbers: document.getElementById("numbers").checked,
        symbols: document.getElementById("symbols").checked
    };

    try {
        let response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(options)
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        result.value = data.password;

        generate.innerText = "Regenerate Password";

        message.innerText = "Password generated successfully!";

    } catch (error) {
        result.value = "";
        message.innerText = error.message;
    }
});
