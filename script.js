document.addEventListener('DOMContentLoaded', function() {
    // Mendapatkan elemen-elemen yang diperlukan
    const angkaPertama = document.getElementById('angka-pertama');
    const angkaKedua = document.getElementById('angka-kedua');
    const hasil = document.getElementById('hasil');
    const tambahBtn = document.getElementById('tambah');
    const kurangBtn = document.getElementById('kurang');
    const kaliBtn = document.getElementById('kali');
    const bagiBtn = document.getElementById('bagi');
    
    // Fungsi untuk melakukan perhitungan
    function hitung(operasi) {
        // Mendapatkan nilai dari input
        const num1 = angkaPertama.value.trim();
        const num2 = angkaKedua.value.trim();
        
        // Validasi input
        if (num1 === '' || num2 === '' || isNaN(num1) || isNaN(num2)) {
            // Menambahkan class error
            hasil.classList.add('error');
            hasil.textContent = 'input tidak valid. Harap masukkan angka yang benar';
            return;
        }
        
        // Konversi ke float
        const angka1 = parseFloat(num1);
        const angka2 = parseFloat(num2);
        
        // Melakukan perhitungan berdasarkan operasi
        let result;
        switch (operasi) {
            case 'tambah':
                result = angka1 + angka2;
                break;
            case 'kurang':
                result = angka1 - angka2;
                break;
            case 'kali':
                result = angka1 * angka2;
                break;
            case 'bagi':
                if (angka2 === 0) {
                    // Menambahkan class error
                    hasil.classList.add('error');
                    hasil.textContent = 'Tidak bisa dibagi 0';
                    return;
                }
                result = angka1 / angka2;
                break;
        }
        
        // Menghapus class error jika ada
        hasil.classList.remove('error');
        
        // Menampilkan hasil dengan format yang sesuai
        // Cek apakah hasilnya bilangan bulat
        if (Number.isInteger(result)) {
            hasil.textContent = result;
        } else {
            // Untuk bilangan desimal, tampilkan dengan maksimal 10 angka di belakang koma
            // dan hapus trailing zero (angka nol di belakang koma yang tidak perlu)
            hasil.textContent = parseFloat(result.toFixed(10)).toString();
        }
    }
    
    // Menambahkan event listener untuk tombol operasi
    tambahBtn.addEventListener('click', () => hitung('tambah'));
    kurangBtn.addEventListener('click', () => hitung('kurang'));
    kaliBtn.addEventListener('click', () => hitung('kali'));
    bagiBtn.addEventListener('click', () => hitung('bagi'));
    
    // Menambahkan event listener untuk input agar menghapus class error saat user mulai mengetik
    angkaPertama.addEventListener('input', function() {
        if (hasil.classList.contains('error')) {
            hasil.classList.remove('error');
            hasil.textContent = '0';
        }
    });
    
    angkaKedua.addEventListener('input', function() {
        if (hasil.classList.contains('error')) {
            hasil.classList.remove('error');
            hasil.textContent = '0';
        }
    });
});