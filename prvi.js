function operacije(event) {

    event.preventDefault();

    var broj1 = Number(document.Forma.Sabirak1.value);
    var broj2 = Number(document.Forma.Sabirak2.value);

    var zbir = broj1 + broj2;
    var razlika = broj1 - broj2;
    var proizvod = broj1 * broj2;
    var kolicnik = broj1 / broj2;

    let brojOperacija = 0;

    if (document.Forma.Sabiranje.checked) brojOperacija++;
    if (document.Forma.Oduzimanje.checked) brojOperacija++;
    if (document.Forma.Mnozenje.checked) brojOperacija++;
    if (document.Forma.Dijeljenje.checked) brojOperacija++;

    if (brojOperacija === 0) {
        alert("Molimo vas da izaberete operaciju.");
    } else if (brojOperacija > 1) {
        alert("Molimo vas da izaberete samo jednu operaciju.");
    }
    else if (brojOperacija === 1) {
        if (document.Forma.Sabiranje.checked == true) {

            alert("Zbir dva broja " + broj1 + " i " + broj2 +
                " jeste broj " + zbir);

            console.log("zbir: " + zbir);

        }

        else if (document.Forma.Oduzimanje.checked == true) {

            alert("Razlika dva broja " + broj1 + " i " + broj2 +
                " jeste broj " + razlika);

            console.log("razlika: " + razlika);

        }

        else if (document.Forma.Mnozenje.checked == true) {

            alert("Proizvod dva broja " + broj1 + " i " + broj2 +
                " jeste broj " + proizvod);

            console.log("proizvod: " + proizvod);

        }

        else if (document.Forma.Dijeljenje.checked == true) {

            if (broj2 == 0) {
                alert("Dijeljenje nulom nije dozvoljeno!");
            }
            else {
                alert("Količnik dva broja " + broj1 + " i " + broj2 +
                    " jeste broj " + kolicnik);

                console.log("kolicnik: " + kolicnik);
            }

        }

        else {
            alert("Molimo izaberite računsku operaciju!");
        }
    }
    }