// Ambil elemen
const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const daftar = document.getElementById("daftar");

// Ambil data dari localStorage
let tugas = JSON.parse(localStorage.getItem("tugas")) || [];

// Tampilkan daftar tugas
function renderList() {
  daftar.innerHTML = "";
  tugas.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.text;

    if (item.selesai) {
      li.classList.add("selesai");
    }

    // Klik item -> tandai selesai
    li.addEventListener("click", () => {
      item.selesai = !item.selesai;
      saveData();
      renderList();
    });

    // Tombol hapus
    const delBtn = document.createElement("button");
    delBtn.textContent = "Hapus";
    delBtn.classList.add("delete-btn");
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // agar klik hapus tidak menandai selesai
      tugas.splice(index, 1);
      saveData();
      renderList();
    });

    li.appendChild(delBtn);
    daftar.appendChild(li);
  });
}

// Simpan ke localStorage
function saveData() {
  localStorage.setItem("tugas", JSON.stringify(tugas));
}

// Tambah tugas baru
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = input.value.trim();

  if (text === "") {
    errorMessage.textContent = "Field tidak boleh kosong!";
    input.classList.remove("valid");
    input.classList.add("invalid");
    return;
  }

  errorMessage.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");

  tugas.push({ text: text, selesai: false });
  saveData();
  renderList();

  input.value = "";
});

// Tampilkan daftar saat halaman dibuka
renderList();
