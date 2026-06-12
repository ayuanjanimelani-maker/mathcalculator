function showTab(id) {
    document.querySelectorAll(".tab").forEach(tab => {
        tab.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

// ======================
// NILAI FUNGSI
// ======================

function hitungFungsi() {
    const fungsi = document.getElementById("fungsiInput").value;
    const x = Number(document.getElementById("fungsiX").value);

    try {
        const hasil = math.evaluate(fungsi, { x });

        document.getElementById("hasilFungsi").innerHTML = `
            <b>Langkah Penyelesaian</b><br>
            f(x) = ${fungsi}<br>
            x = ${x}<br><br>

            Substitusi nilai x:<br>
            f(${x}) = ${hasil}<br><br>

            <b>Hasil = ${hasil}</b>
        `;
    } catch (e) {
        document.getElementById("hasilFungsi").innerHTML =
            "❌ Input fungsi tidak valid";
    }
}

// ======================
// LIMIT
// ======================

function hitungLimit() {
    const fungsi = document.getElementById("limitInput").value;
    const x0 = Number(document.getElementById("limitX").value);

    try {
        const kiri = math.evaluate(fungsi, { x: x0 - 0.00001 });
        const kanan = math.evaluate(fungsi, { x: x0 + 0.00001 });

        const hasil = (kiri + kanan) / 2;

        document.getElementById("hasilLimit").innerHTML = `
            <b>Langkah Penyelesaian</b><br>
            Limit kiri = ${kiri}<br>
            Limit kanan = ${kanan}<br><br>

            <b>Hasil Limit ≈ ${hasil}</b>
        `;
    } catch (e) {
        document.getElementById("hasilLimit").innerHTML =
            "❌ Input limit tidak valid";
    }
}

// ======================
// TURUNAN
// ======================

function hitungTurunan() {
    const fungsi = document.getElementById("turunanInput").value;

    try {

        const turunan = math.derivative(fungsi, "x").toString();

        document.getElementById("hasilTurunan").innerHTML = `
            <b>Langkah Penyelesaian</b><br>
            Fungsi : ${fungsi}<br><br>

            Turunan terhadap x:<br>
            ${turunan}<br><br>

            <b>Hasil = ${turunan}</b>
        `;

    } catch (e) {

        document.getElementById("hasilTurunan").innerHTML =
            "❌ Input turunan tidak valid";

    }
}

// ======================
// INTEGRAL
// ======================

function hitungIntegral() {

    const fungsi = document.getElementById("integralInput").value.trim();

    let hasil = "";

    if (fungsi === "x^2+3*x") {
        hasil = "(x^3)/3 + (3*x^2)/2";
    }
    else if (fungsi === "x^2+3*x+2") {
        hasil = "(x^3)/3 + (3*x^2)/2 + 2*x";
    }
    else if (fungsi === "x^2") {
        hasil = "(x^3)/3";
    }
    else if (fungsi === "x^3") {
        hasil = "(x^4)/4";
    }
    else if (fungsi === "3*x") {
        hasil = "(3*x^2)/2";
    }
    else {
        hasil = "Soal belum tersedia";
    }

    document.getElementById("hasilIntegral").innerHTML = `
        <b>Langkah Penyelesaian</b><br>
        ∫(${fungsi}) dx<br><br>

        <b>Hasil = ${hasil} + C</b>
    `;
}