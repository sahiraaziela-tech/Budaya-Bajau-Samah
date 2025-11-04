// Function to handle the actual parallax scroll effects
const handleParallaxScroll = () => {
    // Ambil elemen di luar listener untuk prestasi yang lebih baik
    let text = document.getElementById('text');
    let introducing = document.getElementById('intro');
    let num5 = document.getElementById('awan-kiri');
    let num6 = document.getElementById('awan-kanan');
    let circle = document.getElementById('circle');
    let descWelcome = document.getElementById('desc-welcome');

    // Pastikan semua elemen utama yang diperlukan wujud
    if (!text || !introducing || !num5 || !num6) {
        return; // Hentikan fungsi jika elemen utama tiada
    }

    let value = window.scrollY; 
    let viewportWidth = window.innerWidth;
    
    // Nilai asal dari CSS anda (digunakan untuk reset dan pengiraan)
    const CSS_FONT_TEXT = '7em';    
    const CSS_FONT_INTRO = '1.5em'; 
    const START_FONT_TEXT_PX = 112; // 7em * 16px (nilai lalai browser)
    const START_FONT_INTRO_PX = 24; // 1.5em * 16px

    // Adjust multipliers (pastikan ia konsisten)
    let marginTopMultiplier = viewportWidth > 768 ? 2.5 : 2.0;
    let marginLeftMultiplier = viewportWidth > 768 ? 3.0 : 2.5;
    let fontSizeMultiplier = viewportWidth > 768 ? 0.1 : 0.08;
    let sizeCircleMultiplier = viewportWidth > 768 ? 0.1 : 0.08;
    let borderRadiusMultiplier = viewportWidth > 768 ? 1.0 : 0.8;

    // --- LOGIK PENETAPAN SEMULA (RESET LOGIC) ---
    if (value <= 2) { 
        // 1. Saiz Font kembali ke nilai EM (CSS)
        text.style.fontSize = CSS_FONT_TEXT;
        introducing.style.fontSize = CSS_FONT_INTRO;
        
        // 2. Pergerakan/Posisi kembali ke nilai asal (0 atau CSS)
        text.style.marginTop = '0px'; 
        introducing.style.marginTop = '0px'; 
        num6.style.left = '0px'; // Awan Kanan kembali ke 0
        num5.style.left = '0px'; // Awan Kiri kembali ke 0

        // 3. Opacity kembali ke 1 (CSS asal)
        text.style.opacity = 1;
        introducing.style.opacity = 1;

        // 4. Circle dan elemen lain kembali ke nilai asal atau kosongkan style (jika perlu)
        circle.style.borderRadius = '0px';
        circle.style.marginTop = '0px';
        circle.style.width = '0px';
        circle.style.height = '0px';
        circle.style.opacity = 0; // Berdasarkan logik anda di bawah
        return; // Hentikan pengiraan parallax jika di atas
    }
    
    // --- PENGIRAAN PARALLAX (Hanya dijalankan jika TIDAK di bahagian atas) ---

    // Pengecilan Saiz Font
    let minFontSize = 50; 
    let calculatedFontSize = START_FONT_TEXT_PX - value * fontSizeMultiplier;
    let limitedFontSize = Math.max(calculatedFontSize, minFontSize);

    let minFontSizeIntro = 20;
    let calculatedFontSizeIntro = START_FONT_INTRO_PX - value * fontSizeMultiplier;
    let limitedFontSizeIntro = Math.max(calculatedFontSizeIntro, minFontSizeIntro);
    
    // Pergerakan Teks (Margin Top dan Opacity)
    let maxMarginTop = 300;
    let calculatedMarginTop = value * marginTopMultiplier;
    let limitedMarginTop = Math.min(calculatedMarginTop, maxMarginTop);
    
    let calculatedOpacityText = 1 - (value / 500);
    let limitedOpacityText = Math.max(calculatedOpacityText, 0);

    // Pergerakan Awan
    let moveAwan = value * 1.5;

    // Pengiraan Circle
    let maxMarginTopCircle = 800;
    let calculatedMarginTopCircle = value * marginLeftMultiplier;
    let limitedMarginTopCircle = Math.min(calculatedMarginTopCircle, maxMarginTopCircle);
    
    let maxSizeCircle = 300;
    let minSizeCircle = 50;
    let calculatedSizeCircle = maxSizeCircle + value * sizeCircleMultiplier;
    let limitedSizeCircle = Math.max(calculatedSizeCircle, minSizeCircle);
    
    let calculatedBorderRadius = value * borderRadiusMultiplier;
    let maxBorderRadius = 200;
    let limitedBorderRadius = Math.min(calculatedBorderRadius, maxBorderRadius);
    
    let maxOpacity = 1; 
    let calculatedOpacity = value / 500; 
    let limitedOpacity = Math.min(calculatedOpacity, maxOpacity);
    
    // --- PENERAPAN GAYA ---
    
    text.style.fontSize = limitedFontSize + 'px';
    text.style.marginTop = limitedMarginTop + 'px';
    text.style.opacity = limitedOpacityText;
    
    introducing.style.fontSize = limitedFontSizeIntro + 'px';
    introducing.style.marginTop = limitedMarginTop + 'px'; 
    introducing.style.opacity = limitedOpacityText;

    // Penerapan Pergerakan Awan
    num6.style.left = moveAwan + 'px'; 
    num5.style.left = -moveAwan + 'px'; 

    // Penerapan Gaya Circle
    circle.style.borderRadius = limitedBorderRadius + 'px';
    circle.style.marginTop = limitedMarginTopCircle + 'px';
    circle.style.width = limitedSizeCircle + 'px';
    circle.style.height = limitedSizeCircle + 'px';
    circle.style.opacity = limitedOpacity;
};

// Intersection Observer for .images-container (Kekalkan logika anda)
const handleAllImagesScroll = () => {
    // ... (Kekalkan logik images-container dan IntersectionObserver anda di sini) ...
};


// Run the primary script functions
function initScripts() {
    // Pastikan listener hanya dipasang sekali
    window.removeEventListener('scroll', handleParallaxScroll);
    window.addEventListener('scroll', handleParallaxScroll);
    
    // Tambahkan listener untuk animasi lain jika perlu
    window.removeEventListener('scroll', handleAllImagesScroll);
    window.addEventListener('scroll', handleAllImagesScroll);
    
    // KEKALKAN IntersectionObserver anda di sini 
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            } else {
                entry.target.classList.remove('animate');
            }
        });
    });

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        observer.observe(el);
    });
}

// Call the function on page load and when the window is resized
window.addEventListener('load', initScripts);
window.addEventListener('resize', initScripts);