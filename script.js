// Ambil semua tombol "Pesan Sekarang"
const buttons = document.querySelectorAll(".pesan");

buttons.forEach(button => {
  button.addEventListener("click", function() {
    const item = button.closest(".item");
    const nama = item.querySelector("h3").textContent;
    const pedas = item.querySelector(".pedas").value;
    const kuah = item.querySelector(".kuah").value;
    const harga = item.querySelector(".harga").textContent;

    // Munculkan ringkasan pesanan
    alert(
      `🍴 PESANAN ANDA 🍴\n\n` +
      `Menu: ${nama}\n` +
      `Pedas: ${pedas}\n` +
      `Kuah: ${kuah}\n` +
      `Harga: ${harga}\n\n` +
      `Terima kasih sudah pesan di Chikoomay! 😋`
    );
  });
});
