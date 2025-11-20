const celsius = document.getElementById('celsius');
const fahrenheit = document.getElementById('fahrenheit');
const kelvin = document.getElementById('kelvin');


function calculateTemp(event) {
    const cuurentValue = Number(event.target.value);

    switch (event.target.name) {
        case 'celsius':
            kelvin.value = (cuurentValue + 273.32).toFixed(2);
            fahrenheit.value = (cuurentValue * 1.8 + 32).toFixed(2);
            break;
        case 'fahrenheit':
            celsius.value = ((cuurentValue - 32) / 1.8).toFixed(2);
            kelvin.value = ((cuurentValue - 32) / 1.8 + 273.32).toFixed(2);
            break;
        case 'kelvin':
            celsius.value = (cuurentValue - 273.32).toFixed(2);
            fahrenheit.value = ((cuurentValue - 273.32) * 1.8 + 32).toFixed(2);
            break;
        default:
            break;
    }
}