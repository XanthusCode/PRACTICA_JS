function esPalindromo(str) { 
let texto = str.toLowerCase().replace(/[^a-z0-9]/g, ''); 
let textoInvertido = texto.split('').reverse().join(''); 
return texto === textoInvertido ? `"${str}" Es un palíndromo.` : `"${str}" No es un palíndromo.`; 
} 

function mayorNumero(num1, num2) { 
    if (isNaN(num1) || isNaN(num2)) { 
        return 'Por favor, ingrese números válidos.'; 
    }
    num1 = parseFloat(num1); 
    num2 = parseFloat(num2); 
    if (num1 > num2) { 
        return `${num1} Es mayor que ${num2}.`; 
    } else if (num2 > num1) { 
        return `${num2} Es mayor que ${num1}.`; 
    } else { 
        return `${num1} y ${num2} son iguales.`; 
    } 
} 
 

function extraerVocales(str) { 
    let vocales = ['a', 'e', 'i', 'o', 'u']; 
    let resultado = []; 
    str = str.toLowerCase(); 
    for (let char of str) { 
        if (vocales.includes(char) && !resultado.includes(char)) { 
            resultado.push(char); 
        } 
    } 
    return resultado.length > 0 ? `Vocales: ${resultado.join(', ')}` : 'No se encontraron vocales.'; 
}

function contarVocales(str) { 
    let conteo = { a: 0, e: 0, i: 0, o: 0, u: 0 }; 
    str = str.toLowerCase(); 
    for (let char of str) { 
        if (char in conteo) { 
            conteo[char]++; 
        } 
    } 
    let resultado = ''; 
    for (let vocal in conteo) { 
        if (conteo[vocal] > 0) { 
            resultado += `${vocal}: ${conteo[vocal]}\n`; 
        } 
    } 
    return resultado || 'No se encontraron vocales.'; 
} 

async function fetchData() {
    const url = document.getElementById("fetchUrl").value;
    const statusEl = document.getElementById("fetchStatus");
    const codeEl = document.getElementById("fetchCode");
    const headersEl = document.getElementById("fetchHeaders");
    const contentEl = document.getElementById("fetchContent");

    statusEl.textContent = "No iniciada";
    statusEl.textContent = "Cargando...";
    codeEl.textContent = "";
    headersEl.textContent = "";
    contentEl.textContent = "";

    try {
        statusEl.textContent = "Conectando...";

        const response = await fetch(url);
        await new Promise(resolve => setTimeout(resolve, 250));
        statusEl.textContent = "Completado";

        codeEl.textContent = `${response.status} ${response.statusText}`;
        response.headers.forEach((value, key) => {
            const p = document.createElement("p");
            p.innerHTML = `<strong>${key}:</strong> ${value}`;
            headersEl.appendChild(p);
        });

        // Contenido
        const data = await response.text();
        contentEl.textContent = data;

    } catch (error) {
        // Estado 5: Error
        statusEl.textContent = "Error";
        contentEl.textContent = error.message;
    }
}

function mostrarEjercicio(ejercicio) {
    const formularios = [
        'palindromoForm', 
        'mayorForm', 
        'vocalesForm', 
        'contarVocalesForm',
        'fetchForm'
    ];

    formularios.forEach(id => {
        document.getElementById(id).style.display = 'none';
    });

    if (ejercicio === 'fetch') {
        document.getElementById("fetchUrl").value = window.location.href;
    }

    document.getElementById(ejercicio + 'Form').style.display = 'block';
}

// Configurar eventos de los formularios 
document.getElementById('palindromoForm').addEventListener('submit', 
function(event) { 
event.preventDefault(); 
let cadena = document.getElementById('cadena').value; 
alert(esPalindromo(cadena)); 
}); 

document.getElementById('mayorForm').addEventListener('submit', 
function(event) { 
event.preventDefault(); 
let num1 = document.getElementById('num1').value; 
let num2 = document.getElementById('num2').value; 
alert(mayorNumero(num1, num2)); 
}); 

document.getElementById('vocalesForm').addEventListener('submit', 
function(event) { 
event.preventDefault(); 
let frase = document.getElementById('fraseVocales').value; 
alert(extraerVocales(frase)); 
}); 

document.getElementById('contarVocalesForm').addEventListener('submit', 
function(event) { 
event.preventDefault(); 
let frase = document.getElementById('fraseContar').value; 
alert(contarVocales(frase)); 
}); 

// Mostrar el formulario del palíndromo por defecto 
mostrarEjercicio('palindromo'); 