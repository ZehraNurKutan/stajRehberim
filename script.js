document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("deneyimForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const deneyim = {
        firma: document.getElementById("firma").value,
        sehir: document.getElementById("sehir").value,
        bolum: document.getElementById("bolum").value,
        yorum: document.getElementById("yorum").value,
        puan: document.getElementById("puan").value,
        tekrar: document.getElementById("tekrar").value
      };

      let deneyimler = JSON.parse(localStorage.getItem("deneyimler")) || [];
      deneyimler.push(deneyim);
      localStorage.setItem("deneyimler", JSON.stringify(deneyimler));

      alert("✅ Deneyimin kaydedildi!");
      form.reset();
      localStorage.removeItem("deneyim_taslak");

    });
  }
});
const liste = document.getElementById("deneyimListesi");

if (liste) {
  const deneyimler = JSON.parse(localStorage.getItem("deneyimler")) || [];

  if (deneyimler.length === 0) {
    liste.innerHTML = "<p>Henüz deneyim paylaşılmamış.</p>";
  }

  deneyimler.forEach((d) => {
    const kart = document.createElement("div");
    kart.className = "kart";

    kart.innerHTML = `
      <h3>${d.firma}</h3>
      <p><strong>Şehir:</strong> ${d.sehir}</p>
      <p><strong>Bölüm:</strong> ${d.bolum}</p>
      <p class="puan">⭐ ${"★".repeat(d.puan)}</p>

      <p><strong>Tekrar gider miydin?</strong> ${d.tekrar}</p>
      <p>${d.yorum}</p>
    `;

    liste.appendChild(kart);
  });
}
const aramaInput = document.getElementById("aramaInput");

if (aramaInput) {
  aramaInput.addEventListener("input", function () {
    const aranan = this.value.toLowerCase();
    const kartlar = document.querySelectorAll(".kart");

    kartlar.forEach(kart => {
      const firmaAdi = kart.querySelector("h3").textContent.toLowerCase();
     kart.style.display = firmaAdi.includes(aranan) ? "" : "none";

    });
  });
}
const yorumAlan = document.getElementById("yorum");
const sayac = document.getElementById("sayac");

if (yorumAlan && sayac) {
  yorumAlan.addEventListener("input", () => {
    const uzunluk = yorumAlan.value.length;
    sayac.textContent = `${uzunluk} karakter`;
  });
}
const TASLAK_KEY = "deneyim_taslak";

if (yorumAlan) {

  // Sayfa açılınca taslağı geri yükle
  const kayitliTaslak = localStorage.getItem(TASLAK_KEY);
  if (kayitliTaslak) {
    yorumAlan.value = kayitliTaslak;
    sayac.textContent = `${kayitliTaslak.length} karakter`;
  }

  // Yazarken otomatik kaydet
  yorumAlan.addEventListener("input", () => {
    localStorage.setItem(TASLAK_KEY, yorumAlan.value);
  });
}



