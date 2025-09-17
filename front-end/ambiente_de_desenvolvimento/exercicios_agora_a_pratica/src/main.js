import validator from 'validator';



const insertedText = document.querySelector("#account");
const button = document.querySelector("button");
const validationType = document.querySelector("#option");
const resultText = document.querySelector("#answer");

button.addEventListener("click", () => {

    const campos = {
        cpf: validator.isTaxID(insertedText.value, 'pt-BR'),
        hexColor: validator.isHexColor(insertedText.value),
        email: validator.isEmail(insertedText.value),
        uuid: validator.isUUID(insertedText.value, 4),
        url: validator.isURL(insertedText.value),
    };
 
    resultText.innerHTML = `A validação retornou ${campos[validationType.value]}`; 
});