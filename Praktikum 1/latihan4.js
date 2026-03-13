function jumlahkan(...angka) {
    let total = 0;

    for (let i = 0; i < angka.length; i++) {
        total += angka[i];
    }

    return total;
}

console.log(jumlahkan(1, 2, 3, 4, 5));


const mahasiswa = {
    nama: "Harun",
    umur: 19
};

const dataMahasiswa = {
    ...mahasiswa,
    jurusan: "Teknik Informatika"
};

console.log(dataMahasiswa);