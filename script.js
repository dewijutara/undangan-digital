// Countdown
const countdown = () => {
    const target = new Date("Dec 12, 2026 09:00:00").getTime();
    const now = new Date().getTime();
    const gap = target - now;
    const second = 1000, minute = second * 60, hour = minute * 60, day = hour * 24;

    document.getElementById("days").innerText = Math.floor(gap / day);
    document.getElementById("hours").innerText = Math.floor((gap % day) / hour);
    document.getElementById("mins").innerText = Math.floor((gap % hour) / minute);
    document.getElementById("secs").innerText = Math.floor((gap % minute) / second);
};
setInterval(countdown, 1000);

// Music
const audio = document.getElementById('wedding-audio');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) { audio.pause(); musicBtn.classList.remove('rotating'); }
    else { audio.play(); musicBtn.classList.add('rotating'); }
    isPlaying = !isPlaying;
});

document.body.addEventListener('click', () => {
    if (!isPlaying) { audio.play(); isPlaying = true; musicBtn.classList.add('rotating'); }
}, { once: true });

// Reveal
window.addEventListener('scroll', () => {
    document.querySelectorAll('.reveal').forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
    });
});

// RSVP WA
function rsvpWhatsApp() {
    const namaTamu = prompt("Masukkan nama Anda:");
    if (namaTamu) {
        const phone = "628123456789"; // GANTI NOMOR WA DISINI
        const text = encodeURIComponent(`Halo Aditya & Sarah, saya *${namaTamu}* ingin konfirmasi kehadiran. Terima kasih!`);
        window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    }
}

// Guestbook
document.getElementById('wish-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('guest-name').value;
    const wish = document.getElementById('guest-wish').value;
    const item = document.createElement('div');
    item.className = 'wish-item';
    item.innerHTML = `<h4>${name}</h4><p>${wish}</p>`;
    document.getElementById('wish-display').prepend(item);
    this.reset();
});

// --- FITUR AUTO SCROLL TERPERCEPAT ---
let isAutoScrolling = false;
let scrollInterval;

function startAutoScroll() {
    if (!isAutoScrolling) {
        isAutoScrolling = true;
        scrollInterval = setInterval(() => {
            // Kita rubah langkahnya menjadi 2 pixel agar terasa lebih cepat
            window.scrollBy(0, 2);

            // Berhenti otomatis jika sudah sampai paling bawah
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
                stopAutoScroll();
            }
        }, 25); // Interval waktu dipersempit menjadi 25ms untuk gerakan yang lebih responsif
    }
}

function stopAutoScroll() {
    isAutoScrolling = false;
    clearInterval(scrollInterval);
}

// Menjalankan auto-scroll otomatis setelah klik pertama
document.body.addEventListener('click', () => {
    // Jeda diperpendek jadi 1 detik saja agar langsung jalan
    setTimeout(startAutoScroll, 1000);
}, { once: true });

// Berhenti scroll jika pengguna menyentuh layar secara manual (Penting!)
window.addEventListener("wheel", stopAutoScroll);
window.addEventListener("touchstart", stopAutoScroll);

// Mengambil Nama Tamu dari URL (Contoh: linkanda.com/?to=Budi)
const urlParams = new URLSearchParams(window.location.search);
const guestName = urlParams.get('to') || "Tamu Undangan";
document.getElementById("guest-name-display").innerText = guestName;

function openInvitation() {
    // 1. Sembunyikan Cover (Geser ke atas)
    document.getElementById("overlay").style.transform = "translateY(-100%)";

    // 2. Putar Musik
    const audio = document.getElementById('wedding-audio');
    audio.play();
    document.getElementById('music-btn').classList.add('rotating');

    // 3. Mulai Auto Scroll (Kecepatan 2)
    setTimeout(startAutoScroll, 2000);

    // Munculkan daun setiap 0.3 detik sekali
    setInterval(createLeaf, 300);
}



// Fungsi untuk memperbesar gambar denah saat diklik
document.querySelector('.manual-map-img').addEventListener('click', function () {
    const src = this.getAttribute('src');
    window.open(src, '_blank');
});

let currentSlide = 0;

function moveSlider(direction) {
    const slider = document.getElementById('slider');
    const items = document.querySelectorAll('.gallery-item');
    const totalSlides = items.length;

    // Hitung lebar satu item + gap
    const slideWidth = items[0].offsetWidth + 10;

    currentSlide += direction;

    // Supaya slider berputar (kembali ke awal jika habis)
    if (currentSlide >= totalSlides) {
        currentSlide = 0;
    } else if (currentSlide < 0) {
        currentSlide = totalSlides - 1;
    }

    slider.style.transform = `translateX(${-currentSlide * slideWidth}px)`;
}

// Tambahkan fitur geser manual (Touch) untuk HP
let touchStartX = 0;
document.getElementById('slider').addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.getElementById('slider').addEventListener('touchend', e => {
    let touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 50) moveSlider(1); // Geser kiri
    if (touchEndX - touchStartX > 50) moveSlider(-1); // Geser kanan
});

// --- FITUR AUTO-PLAY GALERI ---
let autoPlayInterval;

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        moveSlider(1); // Geser ke kanan otomatis
    }, 4000); // Waktu jeda 4 detik per foto
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Jalankan Auto-Play saat halaman dimuat
startAutoPlay();

// Opsional: Berhenti geser otomatis saat tamu menyentuh foto agar tidak bingung
const sliderContainer = document.querySelector('.gallery-wrapper');
sliderContainer.addEventListener('mouseenter', stopAutoPlay);
sliderContainer.addEventListener('mouseleave', startAutoPlay);
sliderContainer.addEventListener('touchstart', stopAutoPlay);

function rsvpWhatsApp() {
    const namaTamu = document.getElementById('guest-name-display').innerText;
    const nomorWA = "6285881601103"; // Ganti dengan nomor WhatsApp kamu (awali dengan 62)
    const pesan = `Halo Aditya & Sarah, saya ${namaTamu} ingin mengonfirmasi bahwa saya akan hadir di acara pernikahan kalian. Terima kasih!`;

    window.open(`https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`, '_blank');
}

function createLeaf() {
    const leaf = document.createElement('div');
    leaf.classList.add('leaf');

    // Posisi acak kiri-kanan
    leaf.style.left = Math.random() * 100 + "vw";

    // Kecepatan jatuh acak (2-5 detik)
    leaf.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(leaf);

    // Hapus daun setelah sampai bawah agar laptop tidak lemot
    setTimeout(() => {
        leaf.remove();
    }, 5000);
}
function createLeaf() {
    const leaf = document.createElement('div');
    leaf.classList.add('leaf');

    // Posisi acak kiri-kanan
    leaf.style.left = Math.random() * 100 + "vw";

    // Kecepatan jatuh acak (2-5 detik)
    leaf.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.body.appendChild(leaf);

    // Hapus daun setelah sampai bawah agar laptop tidak lemot
    setTimeout(() => {
        leaf.remove();
    }, 5000);
}

