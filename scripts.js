const USD = 4.87
const EUR = 5.32
const GBP = 6.08

const form = document.querySelector('form')
const amount = document.querySelector('#amount')
const currency = document.querySelector('#currency')
const footer = document.querySelector('main footer')
const description = document.querySelector('#description')
const result = document.querySelector('#result')

// Manipulando o input para receber apenas números
amount.addEventListener("input", () => {
    hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")
})

// Capturando o evento de submit do formulário
form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value) {
        case "USD":
            convertCurrency(amount.value, USD, "U$")
            break
        case "EUR":
            convertCurrency(amount.value, EUR, "€")
            break
        case "GBP":
            convertCurrency(amount.value, GBP, "£")
            break
    }
}

// Função para converter a moeda
function convertCurrency(amount, price, symbol) {
    try {
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
        result.textContent = `${formatCurrencyBRL(amount * price)}`
        footer.classList.add('show-result')
        
    } catch (error) {
        console.log(error)
        footer.classList.remove('show-result')
        console.log("Ocorreu um erro. Tente novamente mais tarde")
        alert("Ocorreu um erro. Tente novamente mais tarde")

    }
}

// Formata a moeda em Real Brasileiro
function formatCurrencyBRL(value) {
    return Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    })
}