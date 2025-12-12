// ===MATERI CONDITION dan LOOPING
// //if dengan blok
// let belanja = 10000;
// if (belanja === 10000) {
//   console.log('Selamat anda dapat bonus');
// }
// //if tanpa blok
// let belanjaa = 10000;
// if (belanjaa === 10000) console.log('Selamat anda dapat bonus');

//Jawaban No 1 Pertanyaan no 1 IF
let nilai = 101;
if (nilai >= 100) {
  console.log('Angka Tidak Boleh Lebih Dari 100');
} else if (nilai >= 90) {
  console.log('Grade A');
} else if (nilai >= 80) {
  console.log('Grade B');
} else if (nilai >= 70) {
  console.log('Grade C');
} else {
  console.log('Grade D');
}

//Jawaban No 1 Pertanyaan no1 Switch
let nilaii = 101;
switch (true) {
  case nilaii >= 100:
    console.log('Angka Tidak Boleh Lebih Dari 100');
    break;
  case nilaii >= 90:
    console.log(' Grade A');
    break;
  case nilaii >= 80:
    console.log('Grade B');
    break;
  case nilaii >= 70:
    console.log('Grade C');
    break;
  default:
    console.log('D');
}

//Jawaban No 1 Pertanyaan 2
let nilaiii = 101;
if (nilaiii >= 90) {
  console.log('Grade A');
} else if (nilaiii >= 80) {
  console.log('Grade B');
} else if (nilaiii >= 100) {
  console.log('Angka Tidak Boleh Lebih Dari 100');
} else {
  console.log('Grade D');
}
/*jawaban dari "Setelah dijalankan dengan memasukkan angka misalkan 102 maka akan ditampilkan grade A di output.
Jelaskan kenapa terjadi kondisi seperti ini jika >100 dipindahkan ke bawah.*/
/* jadi karna nilai awal 101, dimana if yang pertama yaitu lebih dari 90(urutan if yang pertama, maka dia membaca if tersebut terlebih dahulu. 
 dimana hasil 101 emang lebih besar dari 90. kalo lebih besar dari 90 maka hasil outputnya adalah 'A'. Jadi karena itulah hasil yang ditampilkan 
 yaitu grade A */

//Jawaban No 2
let username = 'Abil';
let password = '12345';

let User = 'Abil';
let Pass = '12345';

if (User === username && Pass === password) {
  console.log('Login Berhasil! Selamat datang, ' + username);
} else {
  console.log('Login Gagal! Username atau password salah.');
}

//Jabwan No 3
for (let i = 1; i <= 30; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log('FizzBuzz');
  } else if (i % 3 === 0) {
    console.log('Fizz');
  } else if (i % 5 === 0) {
    console.log('Buzz');
  } else {
    console.log(i);
  }
}

//Jawaban No 4
let tinggi = 5;

for (let i = 1; i <= tinggi; i++) {
  let bintang = '';
  for (let j = 1; j <= i; j++) {
    bintang += '*';
  }
  console.log(bintang);
}
