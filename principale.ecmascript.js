import promptSync from "prompt-sync";
import { add, sub, molt, div } from "./Libreria.ecma.js";

const prompt = promptSync();

console.log("CALCOLATRICE - ESM");

let a = parseFloat(prompt("Inserisci il primo numero: "));
let b = parseFloat(prompt("Inserisci il secondo numero: "));

while (true) {
    console.log("\nOperazioni:");
    console.log("+) Addizione");
    console.log("-) Sottrazione");
    console.log("*) Moltiplicazione");
    console.log("/) Divisione");

    let s = prompt("0) Esci\n");

    switch (s) {
        case "+":
            console.log(`${a} + ${b} = ${add(a, b)}`);
            break;
        case "-":
            console.log(`${a} - ${b} = ${sub(a, b)}`);
            break;
        case "*":
            console.log(`${a} * ${b} = ${molt(a, b)}`);
            break;
        case "/":
            console.log(`${a} / ${b} = ${div(a, b)}`);
            break;
        case "0":
            console.log("Uscita...");
            process.exit(0);
        default:
            console.log("Operazione non valida");
    }
}
