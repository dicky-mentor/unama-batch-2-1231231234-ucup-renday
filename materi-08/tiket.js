// Struk Kantin
let barisStruk = [];
let pelangganAnggota = false;

const subTotal = barisStruk.reduce((jumlah, item) => {
  return jumlah + item.totalBaris;
}, 0);

const dapatDiskon = pelangganAnggota && subTotal >= 50_000;
