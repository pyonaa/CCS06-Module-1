
const course = "CCS06";

let count = 0;

function greet(name) {
    return `Hello, ${name}!`;
}

console.log(greet("Ana"));

count += 1;

console.log(count);

const nameInput = document.querySelector("#name");
const button = document.querySelector("#greet");
const message = document.querySelector("#message");

message.textContent = "Enter your name to begin.";

button.addEventListener("click", () => {
    const name = nameInput.value.trim();

    if (name === "") {
        message.textContent = "Please enter your name.";
        return;
    }

    message.textContent = `Hello, ${name}!`;
});
