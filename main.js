const form = document.querySelector("#loginForm");

form.addEventListener("submit", function(e){
    e.preventDefault(); // Mencegah reload halaman saat form disubmit

    const username = document.querySelector("#username").value;
    const password = document.querySelector("#password").value;
    const message = document.querySelector("#message");

    // Validasi Sederhana
    if (username === "" || password === "") {
        message.textContent = "Username dan Password tidak boleh kosong!";
        message.className = 'text-red-500 text-center mt-4';
    } else if(username === "admin" && password === "12345") {
        message.innerText = "Login Berhasil!";
        message.className = 'text-green-500 text-center mt-4';
        alert("Selamat datang, admin!");
    } else {
        message.textContent = "Username atau Password salah!";
        message.className = 'text-red-500 text-center mt-4';
    }
})