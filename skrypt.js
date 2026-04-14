// 1. WYŚWIETLANIE CIEKAWOSTEK
const przyciskCiekawostki = document.getElementById('przycisk-ciekawostki');
const wyswietlaczCiekawostek = document.getElementById('wyswietlacz-ciekawostek');

if (przyciskCiekawostki && wyswietlaczCiekawostek) {
    const ciekawostki = [
        "W Kioto znajduje się ponad 1600 świątyń buddyjskich i 400 chramów shinto.",
        "Dzielnica Gion to najsłynniejsza dzielnica, w której wciąż pracują gejsze (nazywane tu geiko).",
        "Złoty Pawilon (Kinkaku-ji) jest w całości pokryty prawdziwymi płatkami złota.",
        "Las Bambusowy Arashiyama to jedno z najczęściej fotografowanych miejsc w Japonii.",
        "Słowo 'Kioto' oznacza dosłownie 'Stolica Główna'."
    ];

    przyciskCiekawostki.addEventListener('click', () => {
        const losowyIndeks = Math.floor(Math.random() * ciekawostki.length);
        wyswietlaczCiekawostek.innerHTML = `<strong>Ciekawostka:</strong> ${ciekawostki[losowyIndeks]}`;
    });
}



// SLIDER ZDJĘĆ

const zdjecieSlidera = document.getElementById('zdjecie-slidera');
const przyciskWstecz = document.getElementById('przycisk-wstecz');
const przyciskDalej = document.getElementById('przycisk-dalej');
const podpisZdjecia = document.getElementById('podpis-zdjecia');

if (zdjecieSlidera) {
    const zdjecia = [
        "img/foto4.jpg",
        "img/foto5.jpg",
        "img/foto6.jpg",
        "img/foto7.jpg",
        "img/foto8.jpg",
        "img/foto9.jpg",
        "img/foto10.jpg"
    ];
    let aktualnyIndeks = 0;

    const aktualizujZdjecie = () => {
        zdjecieSlidera.src = zdjecia[aktualnyIndeks];
        podpisZdjecia.innerText = `Zdjęcie ${aktualnyIndeks + 1} z ${zdjecia.length}`;
    };

    przyciskDalej.addEventListener('click', () => {
        aktualnyIndeks = (aktualnyIndeks + 1) % zdjecia.length; 
        aktualizujZdjecie();
    });

    przyciskWstecz.addEventListener('click', () => {
        aktualnyIndeks = (aktualnyIndeks - 1 + zdjecia.length) % zdjecia.length; 
        aktualizujZdjecie();
    });
}



//   QUIZ Z PUNKTACJĄ

const formularzQuizu = document.getElementById('formularz-quizu');
const wynikQuizu = document.getElementById('wynik-quizu');

if (formularzQuizu) {
    formularzQuizu.addEventListener('submit', (e) => {
        e.preventDefault(); 

        let punkty = 0;
        const pyt1 = document.querySelector('input[name="pyt1"]:checked');
        const pyt2 = document.querySelector('input[name="pyt2"]:checked');
        const pyt3 = document.querySelector('input[name="pyt3"]:checked');

        if (!pyt1 || !pyt2 || !pyt3) {
            wynikQuizu.style.color = "red";
            wynikQuizu.innerText = "Proszę zaznaczyć odpowiedzi na wszystkie pytania!";
            return;
        }

        // Poprawne odpowiedzi: 1-b, 2-a, 3-b
        if (pyt1.value === 'b') punkty++;
        if (pyt2.value === 'a') punkty++;
        if (pyt3.value === 'b') punkty++;

        wynikQuizu.style.color = "var(--kolor-glowny)";
        if (punkty === 3) {
            wynikQuizu.innerText = `Twój wynik: ${punkty}/3. Gratulacje! Jesteś ekspertem od Kioto.`;
        } else {
            wynikQuizu.innerText = `Twój wynik: ${punkty}/3. Przeczytaj uważnie stronę główną i spróbuj ponownie.`;
        }
    });
}