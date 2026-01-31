Instruksi Menjalankan Aplikasi:
1. Buat database baru bernama perpustakaan_db di MySQL
2. Konfigurasi Database dengan file .env di VSCode. Sesuaikan DB_USER, DB_PASSWORD, DB_NAME, DB_HOST, DB_DIALECT, DB_PORT dengan MySQL
3. Jalankan perintah node server.js di terminal proyek, aplikasi akan berjalan di PORT 3000

Alur Aplikasi

- Test Endpoint API
  
  Role Admin
  <img width="1753" height="348" alt="image" src="https://github.com/user-attachments/assets/bff94dd9-5e82-4960-8bc8-fd5b9df6e1f6" />

1. Admin menambahkan buku
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/6417bcd0-6422-4d22-83da-d580467f4cfc" />
   Validasi (tidak boleh kosong)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/779b1327-71b9-42b9-b3ab-5cdc6db3576e" />
2. Admin mengupdate buku
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2dc2ef71-922d-4ef2-9e03-f8e3e270e1db" />
3. Admin menghapus buku
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/7b9b4a98-0cdb-471f-b74c-239b21c16ea3" />

   Role Pengguna
   <img width="1748" height="392" alt="image" src="https://github.com/user-attachments/assets/2183981c-20bb-4937-8bff-a5b57aafb7d9" />

4. Pengguna meminjam buku
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/1b56da20-4fc1-4a87-9153-5bad2c0a67e5" />
   Validasi (Pengguna tidak bisa menambahkan buku)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/a1d54d42-f27c-48c0-bac2-837b898fc436" />
5. Melihat semua buku (Admin & Pengguna)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/6db6cc1e-6093-44b3-9ebf-50046e32e67d" />
6. Melihat detail buku (Admin & Pengguna)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e587decd-8997-4739-9801-64ecf04c72e1" />

- Tampilan Web
  
1. Login dengan memilih role
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/f2d7cd5f-5d8e-422e-9d6a-bb51aa5bb62a" />
2. Dashboard Admin
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/d4bdf326-6d7d-4ce4-8fa4-50237e6cc513" />
3. Form Tambah Buku (Admin)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/51b0dfae-ec83-4aa0-890e-a306203c390d" />
4. Menghapus buku (Admin)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/f1c67f16-57e1-465f-8c77-db0e13f19b09" />
5. Mengedit buku (Admin)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/de700ec0-b01d-4462-ac36-f1f206df1bb4" />
6. Detail Buku (Admin & User)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/3129888b-70c7-41d0-b5f4-eedaf8bf077a" />
7. Dashboard Pengguna
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/42ed3cad-e2fc-49b6-8b7d-4abca4416337" />
8. Mengisi lokasi untuk meminjam buku (Pengguna)
   <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/f7a207ec-7f0c-460c-8c12-b7001c5d7227" />
9. Riwayat Pinjam Buku (Pengguna)
    <img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/0bb77fb8-ddd6-4672-981d-202905c7d5d2" />


Struktur Database

Database Buku
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/05717f93-56f6-4f98-b374-61f1205a2810" />
Database Peminjaman
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b65b8658-471b-42b5-9327-b77603025535" />
