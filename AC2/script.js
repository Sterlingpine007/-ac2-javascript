// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
    const pes = Number(inT1Pes.value);
    const alcada = Number(inT1Alcada.value);

    if (!pes || !alcada || pes <= 0 || alcada <= 0) {
        outT1.textContent = "Introdueix un pes i una alçada vàlids.";
        outT1.classList.remove("alerta-activa");
        return;
    }

    const imc = pes / (alcada * alcada);
    outT1.textContent = `IMC: ${imc.toFixed(2)} kg/m²`;
    outT1.classList.toggle("alerta-activa", imc < 18.5 || imc > 25);
}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

function entrarTasca2() {
    if (aforament < 5) {
        aforament++;
    }
    actualitzarAforament();
}

function sortirTasca2() {
    if (aforament > 0) {
        aforament--;
    }
    actualitzarAforament();
}

let aforament = 0;

function actualitzarAforament() {
    if (aforament >= 5) {
        outT2.textContent = "AFORAMENT COMPLET";
        outT2.classList.add("alerta-activa");
    } else {
        outT2.textContent = `Persones dins: ${aforament} / 5`;
        outT2.classList.remove("alerta-activa");
    }
}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    const contrasenya = inT3Pass.value;
    outT3.classList.remove("alerta-activa");

    if (contrasenya.length < 6) {
        outT3.textContent = "Dèbil";
        outT3.style.backgroundColor = "#fee2e2";
    } else if (contrasenya.length <= 10) {
        outT3.textContent = "Mitjana";
        outT3.style.backgroundColor = "#fef08a";
    } else {
        outT3.textContent = "Forta";
        outT3.style.backgroundColor = "#dcfce7";
    }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    const preu = Number(inT4Preu.value);
    const codi = inT4Codi.value.trim().toUpperCase();

    if (!preu || preu <= 0) {
        outT4.textContent = "Introdueix un import vàlid.";
        return;
    }

    const teImportAlt = preu > 50;
    const teCodiValid = codi === "PROMO10";
    const descompte = teImportAlt && teCodiValid ? 20 : (teImportAlt || teCodiValid ? 10 : 0);
    const preuFinal = preu * (1 - descompte / 100);

    outT4.textContent = `Descompte: ${descompte}% - Preu final: ${preuFinal.toFixed(2)} €`;
}


// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    const max = Number(inT5Max.value);

    if (!Number.isInteger(max) || max < 1) {
        outT5.textContent = "Introdueix un número enter positiu.";
        return;
    }

    let suma = 0;
    for (let i = 1; i <= max; i++) {
        if (i % 2 === 0) {
            suma += i;
        }
    }
    outT5.textContent = `Suma dels parells: ${suma}`;
}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    const numero = Number(inT6Num.value);

    if (!inT6Num.value || !Number.isFinite(numero)) {
        outT6.textContent = "Introdueix un número vàlid.";
        return;
    }

    let taula = "";
    for (let i = 1; i <= 10; i++) {
        const resultat = numero * i;
        taula += `${numero} x ${i} = ${resultat}${resultat % 5 === 0 ? " ⭐" : ""}<br>`;
    }
    outT6.innerHTML = taula;
}


// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener('click', executarTasca7);

const numeroSecret = 7;
let intentsRestants = 3;

function executarTasca7() {
    if (btnT7.disabled) {
        return;
    }

    const intent = Number(inT7Intent.value);
    if (!Number.isInteger(intent) || intent < 1 || intent > 10) {
        outT7.textContent = "Introdueix un número enter de l'1 al 10.";
        return;
    }

    if (intent === numeroSecret) {
        outT7.textContent = "Has encertat! El número secret és el 7.";
        btnT7.disabled = true;
        return;
    }

    intentsRestants--;
    if (intentsRestants === 0) {
        outT7.textContent = "No queden intents. El número secret era el 7.";
        btnT7.disabled = true;
    } else if (intent < numeroSecret) {
        outT7.textContent = `El número secret és més alt. Et queden ${intentsRestants} intents.`;
    } else {
        outT7.textContent = `El número secret és més baix. Et queden ${intentsRestants} intents.`;
    }
}