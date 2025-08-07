const convertButton = document.querySelector("#convert")
const currencySelect = document.querySelector(".currency-select")
const currencySelectToCovert = document.querySelector(".currency-select-to-covert")




function convertValue() {
    const inputcurrencyValue = document.querySelector("#input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValue = document.querySelector(".currency-value")

    let dolarToday = 5.42
    let euroToday = 6.32
    let bitcoinToday = 634907.61
    let libraToday = 7.28
    let realToday = 1

    if (currencySelectToCovert.value == "real") {
        dolarToday = 5.42
        euroToday = 6.32
        bitcoinToday = 634907.61
        libraToday = 7.28
        realToday = 1
    }

    if (currencySelectToCovert.value == "dolar") {
        dolarToday = 1
        euroToday = 0.86
        bitcoinToday = 117.443, 10
        libraToday = 0.74
        realToday = 5.42
    }
    if (currencySelectToCovert.value == "euro") {
        dolarToday = 1.17
        euroToday = 1
        bitcoinToday = 100677.52
        libraToday = 0.87
        realToday = 6.33
    }

    if (currencySelectToCovert.value == "libra") {
        dolarToday = 1.34
        euroToday = 1.15
        bitcoinToday = 87402.03
        libraToday = 1
        realToday = 7.28
    }

    if (currencySelectToCovert.value == "bitcoin") {
        dolarToday = 117563.00
        euroToday = 100724.83
        bitcoinToday = 1
        libraToday = 87447.67
        realToday = 636650.67
    }

    formatDolar = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
    formatEuro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" })
    formatBitcoin = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'BTC', minimumFractionDigits: 8 })
    formatLibra = new Intl.NumberFormat("de-DE", { style: "currency", currency: "GBP" })
    formatReal = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" })

    if (currencySelect.value == "dolar") {
        currencyValue.innerHTML =
            formatDolar.format(inputcurrencyValue / dolarToday)
    }

    if (currencySelect.value == "euro") {
        currencyValue.innerHTML =
            formatEuro.format(inputcurrencyValue / euroToday)
    }
    if (currencySelect.value == "libra") {
        currencyValue.innerHTML =
            formatLibra.format(inputcurrencyValue / libraToday)
    }
    if (currencySelect.value == "bitcoin") {
        currencyValue.innerHTML =
            formatBitcoin.format(inputcurrencyValue / bitcoinToday)

    }
    if (currencySelect.value == "real") {
        currencyValue.innerHTML =
            formatReal.format(inputcurrencyValue / realToday)
    }
    // formatando as moedas
    currencyValueToConvert.innerHTML =
        formatReal.format(inputcurrencyValue)

}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImg = document.querySelector(".currency-img")
    const currencyNameToConvert = document.querySelector(".currency-name-to-convert")
    const currencyImgToConvert = document.querySelector(".currency-img-to-convert")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar Americano"
        currencyImg.src = "./assets/estados-unidos.png"
    }
    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImg.src = "./assets/euro.png"
    }
    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra"
        currencyImg.src = "./assets/libra.png"
    }
    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImg.src = "./assets/bitcoin.png"
    }
    if (currencySelect.value == "real") {
        currencyName.innerHTML = "Real Brasileiro"
        currencyImg.src = "./assets/brasil.png"
    }
    if (currencySelectToCovert.value == "real") {
        currencyNameToConvert.innerHTML = "Real Brasileiro"
        currencyImgToConvert.src = "./assets/brasil.png"
    }
    if (currencySelectToCovert.value == "euro") {
        currencyNameToConvert.innerHTML = "Euro"
        currencyImgToConvert.src = "./assets/libra.png"
    }
    if (currencySelectToCovert.value == "libra") {
        currencyNameToConvert.innerHTML = "Libra"
        currencyImgToConvert.src = "./assets/libra.png"
    }
    if (currencySelectToCovert.value == "bitcoin") {
        currencyNameToConvert.innerHTML = "Bitcoin"
        currencyImgToConvert.src = "./assets/bitcoin.png"
    }
    if (currencySelectToCovert.value == "dolar") {
        currencyNameToConvert.innerHTML = "Dólar Americano"
        currencyImgToConvert.src = "./assets/estados-unidos.png"
    }

    convertValue()
}

currencySelectToCovert.addEventListener("change", changeCurrency)
currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValue)