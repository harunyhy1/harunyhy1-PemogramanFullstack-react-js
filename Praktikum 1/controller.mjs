import { mahasiswa } from "./data.mjs";

export function tampilkanMahasiswa() {
    mahasiswa.forEach((mhs) => {
        console.log("Nama:", mhs.nama);
        console.log("Umur:", mhs.umur);
        console.log("Jurusan:", mhs.jurusan);
        console.log("-------------------");
    });
}