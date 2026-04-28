// Menambahkan efek transparansi pada navbar saat scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('shadow');
    } else {
        navbar.classList.remove('shadow');
    }
});

// Pesan sambutan saat tombol diklik
document.querySelector('.btn-outline-light').addEventListener('click', function() {
    console.log("User memulai penjelajahan sejarah.");
});