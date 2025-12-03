// Sayfa yüklendiğinde kodların çalışmasını sağlar
document.addEventListener('DOMContentLoaded', () => {

    // --- BURAYI KENDİNİZE GÖRE DÜZENLEYİN ---
    // Tüm anılarınızı bu diziye birer obje olarak ekleyin.
    // 'image' kısmına images klasöründeki fotoğrafın adını yazın.
    const albumData = [
        {
            image: 'images/foto1.jpg',
            date: '15 Nisan 2024',
            description: 'Her şeyin başladığı o ilk kahve... Gözlerine ilk baktığım anı hiç unutmayacağım.'
        },
        {
            image: 'images/foto2.jpg',
            date: '22 Haziran 2024',
            description: 'Sahildeki ilk uzun yürüyüşümüz. Zamanın nasıl geçtiğini anlamamıştık.'
        },
        {
            image: 'images/foto3.jpg',
            date: '10 Ağustos 2024',
            description: 'Birlikte katıldığımız ilk konser. En sevdiğimiz şarkıda el eleydik.'
        },
        // Buraya istediğiniz kadar anı ekleyebilirsiniz.
        // {
        //     image: 'images/foto4.jpg',
        //     date: 'Yeni Tarih',
        //     description: 'Yeni Açıklama'
        // },
    ];
    // --- DÜZENLEME ALANI BİTTİ ---


    // HTML elemanlarını seçiyoruz
    const letterPage = document.getElementById('letter-page');
    const albumPage = document.getElementById('album-page');
    const startButton = document.getElementById('start-button');
    const backToLetterButton = document.getElementById('back-to-letter-button'); // Mektuba dön butonu
    
    const albumImage = document.getElementById('album-image');
    const albumDate = document.getElementById('album-date');
    const albumDescription = document.getElementById('album-description');
    
    const prevButton = document.getElementById('prev-button');
    const nextButton = document.getElementById('next-button');

    const timelineContainer = document.getElementById('timeline-container');
    
    const backgroundMusic = document.getElementById('background-music');
    const musicToggleButton = document.getElementById('music-toggle-button');

    let currentPageIndex = 0;

    // Belirtilen index'teki sayfayı gösteren fonksiyon
    function showPage(index) {
        currentPageIndex = index;

        const pageData = albumData[index];
        
        // Animasyon için içeriği geçici olarak gizleyip sonra göstermek daha iyi çalışır
        const pageContent = document.querySelector('.page-content');
        pageContent.style.animation = 'none'; // Animasyonu sıfırla
        
        // Verileri HTML'e aktar
        albumImage.src = pageData.image;
        albumDate.textContent = pageData.date;
        albumDescription.textContent = pageData.description;

        // Animasyonu yeniden tetikle
        // reflow/repaint tetiklemek için küçük bir gecikme
        setTimeout(() => {
            pageContent.style.animation = 'fadeIn 0.7s';
        }, 10);

        // Butonların durumunu kontrol et
        prevButton.disabled = (index === 0);
        nextButton.disabled = (index === albumData.length - 1);

        // Aktif zaman tüneli noktasını güncelle
        updateTimelineActiveState();
    }

    // Zaman tünelini oluşturan fonksiyon
    function createTimeline() {
        // Timeline'ı sadece bir kez oluşturmak için kontrol
        if (timelineContainer.childElementCount > 0) return;

        albumData.forEach((_, index) => {
            const timelineItem = document.createElement('div');
            timelineItem.classList.add('timeline-item');
            timelineItem.addEventListener('click', () => {
                showPage(index);
            });
            timelineContainer.appendChild(timelineItem);
        });
        updateTimelineActiveState();
    }

    // Aktif zaman tüneli noktasını vurgulayan fonksiyon
    function updateTimelineActiveState() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        timelineItems.forEach((item, index) => {
            if (index === currentPageIndex) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // Başla butonuna tıklanınca
    startButton.addEventListener('click', () => {
        letterPage.classList.add('hidden');
        albumPage.classList.remove('hidden');
        showPage(currentPageIndex);
        createTimeline();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mektuba Geri Dön butonuna tıklanınca
    backToLetterButton.addEventListener('click', () => {
        albumPage.classList.add('hidden');
        letterPage.classList.remove('hidden');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Sonraki sayfa butonuna tıklanınca
    nextButton.addEventListener('click', () => {
        if (currentPageIndex < albumData.length - 1) {
            currentPageIndex++;
            showPage(currentPageIndex);
        }
    });

    // Önceki sayfa butonuna tıklanınca
    prevButton.addEventListener('click', () => {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            showPage(currentPageIndex);
        }
    });

    // *** ARKA PLAN ANİMASYONU OLUŞTURMA ***
    function createAnimatedObjects() {
        const body = document.body;
        const objectCount = 15; // Oluşturulacak kalp sayısı

        for (let i = 0; i < objectCount; i++) {
            const object = document.createElement('div');
            object.classList.add('animated-object');
            
            // Kalp simgesi
            object.innerHTML = '❤️'; 

            // Rastgele boyut ve başlangıç konumu
            const size = Math.random() * 10 + 15; // 15px ile 25px arası boyut
            object.style.fontSize = `${size}px`;
            object.style.left = `${Math.random() * 100}%`; // %0 ile %100 arası yatay konum
            object.style.animationDelay = `${Math.random() * 10}s`; // 0 ile 10 saniye arası gecikme
            
            body.appendChild(object);
        }
    }

    // Arkaplan animasyonunu başlat
    createAnimatedObjects();

    // *** MÜZİK KONTROLÜ ***
    musicToggleButton.addEventListener('click', () => {
        if (backgroundMusic.paused) {
            backgroundMusic.play();
            musicToggleButton.textContent = '🎶';
        } else {
            backgroundMusic.pause();
            musicToggleButton.textContent = '🔇';
        }
    });
});