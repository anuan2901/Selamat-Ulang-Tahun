document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const tabContents = document.querySelectorAll('.tab-content');
    const surpriseButton = document.getElementById('surprise-button');
    const surpriseMessage = document.getElementById('surprise-message');
    const musicVisualizer = document.querySelector('.music-visualizer');
    const audio = document.querySelector('audio');

    // Fungsi untuk menampilkan tab yang dipilih
    function showTab(targetId) {
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        const targetTab = document.querySelector(targetId);
        if (targetTab) {
            targetTab.classList.add('active');
        }
        // Scroll ke atas saat tab berpindah
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Mengatur event listener untuk link navigasi
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');
            const targetId = link.getAttribute('href');
            showTab(targetId);
        });
    });

    // Musik visualizer animasi
    if (musicVisualizer && audio) {
        let bars = musicVisualizer.querySelectorAll('.bar');
        let interval;
        audio.addEventListener('play', () => {
            interval = setInterval(() => {
                bars.forEach(bar => {
                    bar.style.height = (20 + Math.random() * 80) + 'px';
                });
            }, 200);
        });
        audio.addEventListener('pause', () => {
            clearInterval(interval);
            bars.forEach(bar => bar.style.height = '20px');
        });
        audio.addEventListener('ended', () => {
            clearInterval(interval);
            bars.forEach(bar => bar.style.height = '20px');
        });
    }

    // Mengatur event listener untuk tombol kejutan
    if (surpriseButton && surpriseMessage) {
        surpriseButton.addEventListener('click', () => {
            surpriseMessage.classList.remove('hidden');
            surpriseButton.style.display = 'none';
            // Trigger fireworks animation
            const fireworks = document.querySelectorAll('.firework');
            fireworks.forEach(fw => {
                fw.style.animation = 'none';
                // reflow trick
                void fw.offsetWidth;
                fw.style.animation = '';
            });
        });
    }

    // Tampilkan tab pertama (Home) secara default saat halaman dimuat
    showTab('#home');
});