
const tombol = document.getElementById("tombolMulai");
const output = document.getElementById("output");


tombol.addEventListener("click", function() {
   
    const angkaRahasia = Math.floor(Math.random() * 10) + 1;
    
 
    let tebakan = prompt("Tebak angka 1 sampai 10:");
    
    
    if (tebakan === null) {
        output.innerHTML = "Permainan dibatalkan.";
        output.style.color = "black";
    } else if (parseInt(tebakan) === angkaRahasia) {
        output.innerHTML = "Selamat! Tebakan Anda benar, angkanya adalah " + angkaRahasia + ".";
        output.style.color = "green";
    } else {
        output.innerHTML = "Yah, salah! Angka yang benar adalah " + angkaRahasia + ".";
        output.style.color = "red";
    }
});
// Commit ketiga: Integrasi DOM selesai