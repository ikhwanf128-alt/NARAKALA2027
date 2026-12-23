const NARAKALA_DATA = {
    contacts: {
        waPrimary: '6285742231496',
        waSecondary: '6281903560950'
    },
    services: [
        { num: '01', name: 'Wedding', desc: 'Your love story, cinematic — dokumentasi hari pernikahan.' },
        { num: '02', name: 'Prewedding', desc: 'Beyond the poses, into the real you.' },
        { num: '03', name: 'Engagement prewedding', desc: 'A new chapter, beautifully captured.' },
        { num: '04', name: 'Video wedding engagement & prewedding', desc: 'A single moment, a million stories.' },
       
    ],
    packages: [
        // WEDDING
        {
            id: 'wedding-basic',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Basic',
            price: 'IDR 650.000',
            features: [
                '1 Fotografer',
                'Unlimited Shoot',
                'One shirts',
                '80 edited high-resolution photos',
                'Upload G-Drive'
            ]
        },
        {
            id: 'wedding-minimalist',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Minimalist',
            price: 'IDR 850.000',
            features: [
                '1 Fotografer',
                'Unlimited Shoot',
                '2 shirts / 3 shirts',
                '150 edited high-resolution photos',
                'Album simple 2 roll',
                'Upload G-Drive',
                '1 print photo size 10 R'
            ]
        },
        {
            id: 'wedding-simple',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Simple',
            price: 'IDR 1.300.000',
            features: [
                '1 Fotografer',
                'Unlimited Shoot',
                'Two shirts',
                'All edited high-resolution photos',
                'Album simple magnetik 80',
                'Flashdisk',
                'Upload G-Drive',
                '1 print photo size 10 R'
            ]
        },
        {
            id: 'wedding-silver',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Silver',
            price: 'IDR 2.300.000',
            features: [
                '2 Fotografer',
                'Unlimited Shoot',
                '2 shirts / 3 shirts',
                'All edited high-resolution photos',
                'Album premium magnetik 80',
                'Flashdisk',
                'Upload G-Drive',
                '2 print photo size 16 R',
                'WCC session'
            ]
        },
        {
            id: 'wedding-simple-pv',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Simple Package Photo & Video',
            price: 'IDR 2.500.000',
            features: [
                '1 Fotografer',
                '1 Videografer',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Album magnetik 120',
                'Flashdisk',
                'print photo size 10 R',
                'Upload G-Drive',
                'Cinematik 1 mnt - 2 mnt'
            ]
        },
        {
            id: 'wedding-silver-pv',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Silver Package Photo & Video',
            price: 'IDR 4.500.000',
            features: [
                '2 Fotografer',
                '1 videografer',
                'Unlimited Shoot',
                '8 jam kerja',
                'All edited high-resolution photos',
                'Album premium magnetik 120',
                'Flashdisk',
                'Upload G-Drive',
                'Cinematik 1 mnt - 2 mnt',
                'print photo size 10 R',
                'WCC session'
            ]
        },
        {
            id: 'wedding-gold-photobooth',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Gold Package | Free Photobooth',
            price: 'IDR 5.600.000',
            features: [
                '1 Fotografer Utama (Liputan Formal / Acara)',
                '1 Fotografer Candid (Momen detail & reaksi tamu) ',
                '1 Videografer (Dokumentasi Cinematic / Liputan) ',
                '1 Asisten / Lighting Crew',
                'Unlimited Shoot',
                '8 jam kerja',
                'All edited high-resolution photos (sesuai tercantum di pricelist)',
                'Album Kolase Eksklusif: 1 Album Magnetic / Kolase 20x30 cm',
                'Flashdisk',
                'Upload G-Drive',
                'Video Cinematic Teaser / Highlight',
                '3 print photo size 16 RP (60 x 54 cm)',
                'WCC session',
                'Free Photobooth',
                '2 hours service',
                'unlimeted photo & cetak',
                'property'
            ]
        },
        {
            id: 'wedding-gold-prewed',
            category: 'wedding',
            categoryLabel: 'Wedding',
            name: 'Gold Package | Free Prewedding',
            price: 'IDR 7.500.000',
            features: [
                '1 Fotografer Utama (Liputan Formal / Acara)',
                '1 Fotografer Candid (Momen detail & reaksi tamu)',
                '2 Videografer (Dokumentasi Cinematic / Liputan) ',
                '1 Asisten / Lighting Crew',
                'Unlimited Shoot',
                '8 jam kerja',
                'all edited high-resolution photos',
                'Album kolase eksklusif: 1 album magnetic/kolase ukuran 20x30 cm',
                'flasdisk',
                'upload g.drivie',
                'Video Cinematic Teaser / Highlight',
                '3 print photo size 16 rp-60 x 54 cm',
                'WCC - session',
                'Free Photobooth',
                '3 hours service',
                'unlimeted photo & cetak',
                'property Photobooth',
                'Free Prewedding',
                '5 hourse Photoshoot',
                '1 photograper ',
                '100 photo edited ',
                'file on g drive'
            ]
        },

        // ENGAGEMENT & PREWEDDING
        {
            id: 'eng-basic',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Basic',
            price: 'IDR 650.000',
            features: [
                '1 Fotografe',
                '6 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Upload G-Drive'
            ]
        },
        {
            id: 'eng-minimalist',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Minimalist',
            price: 'IDR 800.000',
            features: [
                '1 Fotografer',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Upload G-Drive'
            ]
        },
        {
            id: 'eng-simple',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Simple',
            price: 'IDR 1.000.000',
            features: [
                '1 Fotografer',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Album Magnetik',
                'Flashdisk',
                'Upload G-Drive'
            ]
        },
        {
            id: 'eng-silver',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Silver',
            price: 'IDR 1.300.000',
            features: [
                '1 Fotografer',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Album magnetik',
                'Flashdisk',
                'Upload G-Drive',
                'WCC session'
            ]
        },
        {
            id: 'eng-simple-mua',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Simple Package x MUA',
            price: 'IDR 2.300.000',
            features: [
                '1 Fotografer',
                '1 videografer',
                'make up artist',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Album simple',
                'Flashdisk',
                'Upload G-Drive',
                'Cinematik 1 mnt',
                'WCC session'
            ]
        },
        {
            id: 'eng-silver-mua-deco',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Silver Package x MUA x Decoration',
            price: 'IDR 3.800.000',
            features: [
                '1 Fotografer',
                '1 videografer',
                '8 jam kerja',
                'Unlimited Shoot',
                'All edited high-resolution photos',
                'Album magnetik',
                'Flashdisk',
                'Upload G-Drive',
                'Cinematik 1 mnt - 2 mnt',
                'Decoration',
                'WCC session'
            ]
        },
        {
            id: 'eng-gold-mua',
            category: 'engagement',
            categoryLabel: 'Engagement & Prewedding',
            name: 'Gold Engagement & Prewedding - MUA',
            price: 'IDR 5.200.000',
            features: [
                '1 Fotografer',
                '1 fotografer candid',
                '1 videografer',
                'Unlimited Shoot',
                '8 jam kerja',
                'All edited high-resolution photos Prewedding',
                'Album magnetik',
                'Flashdisk',
                'Upload G-Drive',
                'Cinematik 1 mnt - 2 mnt',
                'Decoration',
                'WCC session',
                'MUA'
        
            ]
        },

                // Video wedding engagement & prewedding
        {
            id: 'video-cinematic-1',
            category: 'video',
            categoryLabel: 'Video Wedding, Engagement & Prewedding',
            name: 'Package Cinematic 1',
            price: 'IDR 1.000.000',
            features: [
                'Video Teaser 1 Menit Instagram',
                'Soft File Google Drive',
                '8 jam kerja',
                '1 Videographer',
                'Revisi 1'
            ]
        },
        {
            id: 'video-cinematic-2',
            category: 'video',
            categoryLabel: 'Video Wedding, Engagement & Prewedding',
            name: 'Package Cinematic 2',
            price: 'IDR 2.000.000',
            features: [
                'Video Teaser 1 Menit Instagram',
                'Video Full Cinematic 3-5 menit',
                '8 Jam Kerja',
                '1 Videographer',
                'Soft File Google Drive',
                'Flashdisk dan Box Flashdisk',
                'Revisi'
            ]
        }
  
    ]
};

function buildWaUrl(number, message) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

document.addEventListener('DOMContentLoaded', () => {
        // Filter & Lightbox Portofolio Foto/Video
    const filterButtons = document.querySelectorAll('.portfolio-filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const mediaLightbox = document.getElementById('media-lightbox');
    const mediaStage = document.getElementById('media-lightbox-stage');
    const mediaCaption = document.getElementById('media-lightbox-caption');
    const closeMediaLightbox = document.getElementById('close-media-lightbox');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            filterButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            portfolioItems.forEach((item) => {
                const match = filter === 'all' || item.dataset.type === filter;
                item.classList.toggle('hidden', !match);
            });
        });
    });

    function openMediaLightbox(item) {
        if (!mediaLightbox || !mediaStage) return;
        const type = item.dataset.type;
        const category = item.dataset.category || '';
        const title = item.dataset.title || '';
        const videoSrc = item.dataset.videoSrc;
        const embedSrc = item.dataset.embedSrc;
        const imgEl = item.querySelector('img');

        mediaStage.innerHTML = '';

        if (type === 'video' && embedSrc) {
            const iframe = document.createElement('iframe');
            iframe.src = embedSrc;
            iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            iframe.allowFullscreen = true;
            mediaStage.appendChild(iframe);
        } else if (type === 'video' && videoSrc) {
            const video = document.createElement('video');
            video.src = videoSrc;
            video.controls = true;
            video.autoplay = true;
            video.playsInline = true;
            mediaStage.appendChild(video);
        } else if (imgEl) {
            const img = document.createElement('img');
            img.src = imgEl.src;
            img.alt = imgEl.alt;
            mediaStage.appendChild(img);
        }

        mediaCaption.textContent = category ? `${category} — ${title}` : title;
        mediaLightbox.classList.add('open');
        mediaLightbox.setAttribute('aria-hidden', 'false');
    }

    function closeMediaLightboxFn() {
        if (!mediaLightbox || !mediaStage) return;
        mediaStage.innerHTML = '';
        mediaLightbox.classList.remove('open');
        mediaLightbox.setAttribute('aria-hidden', 'true');
    }

    portfolioItems.forEach((item) => {
        item.addEventListener('click', () => openMediaLightbox(item));
    });

    if (closeMediaLightbox) {
        closeMediaLightbox.addEventListener('click', closeMediaLightboxFn);
    }

    if (mediaLightbox) {
        mediaLightbox.addEventListener('click', (e) => {
            if (e.target === mediaLightbox) closeMediaLightboxFn();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mediaLightbox && mediaLightbox.classList.contains('open')) {
            closeMediaLightboxFn();
        }
    });

    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const servicesGrid = document.getElementById('services-grid');
    const pricelistGrid = document.getElementById('pricelist-grid');
    const tabButtons = document.querySelectorAll('.tab-btn');

    const modal = document.getElementById('booking-modal');
    const closeModalBtn = document.getElementById('close-modal');

    // Set link WhatsApp umum
    const defaultMsg = 'Halo NARAKALA, saya ingin konsultasi paket dokumentasi 2026–2027.';
    document.getElementById('wa-link-1').href = buildWaUrl(NARAKALA_DATA.contacts.waPrimary, defaultMsg);
    document.getElementById('wa-link-2').href = buildWaUrl(NARAKALA_DATA.contacts.waSecondary, defaultMsg);

    // Header scroll
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    });

    // Mobile menu
    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.textContent = isOpen ? '✕' : '☰';
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });

    // Render layanan
    servicesGrid.innerHTML = NARAKALA_DATA.services.map(item => `
        <article class="service-card">
            <div class="service-num">${item.num}</div>
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
        </article>
    `).join('');

    // Render paket pricelist
    function renderPackages(filter = 'wedding') {
        const filtered = filter === 'all'
            ? NARAKALA_DATA.packages
            : NARAKALA_DATA.packages.filter(pkg => pkg.category === filter);

        pricelistGrid.innerHTML = filtered.map(pkg => `
            <article class="package-card">
                <div>
                    <div class="package-tag">${pkg.categoryLabel}</div>
                    <h3>${pkg.name}</h3>
                    <div class="package-price">${pkg.price}</div>
                    <ul class="package-features">
                        ${pkg.features.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                </div>
                <button class="select-btn" data-id="${pkg.id}">Pilih / Diskusi Paket</button>
            </article>
        `).join('');

        pricelistGrid.querySelectorAll('.select-btn').forEach(btn => {
            btn.addEventListener('click', () => openPackageModal(btn.dataset.id));
        });
    }

    function openPackageModal(pkgId) {
        const pkg = NARAKALA_DATA.packages.find(item => item.id === pkgId);
        if (!pkg) return;

        document.getElementById('modal-category').textContent = pkg.categoryLabel;
        document.getElementById('modal-title').textContent = pkg.name;
        document.getElementById('modal-price').textContent = pkg.price;
        document.getElementById('modal-features').innerHTML = pkg.features.map(f => `<li>${f}</li>`).join('');

        const msg = `Halo NARAKALA, saya tertarik berdiskusi tentang paket ${pkg.categoryLabel} - ${pkg.name} (${pkg.price}).`;
        document.getElementById('modal-wa-1').href = buildWaUrl(NARAKALA_DATA.contacts.waPrimary, msg);
        document.getElementById('modal-wa-2').href = buildWaUrl(NARAKALA_DATA.contacts.waSecondary, msg);

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
    }

    function closePackageModal() {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
    }

    closeModalBtn.addEventListener('click', closePackageModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closePackageModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) closePackageModal();
    });

    // Tab filter
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            renderPackages(btn.dataset.category);
        });
    });


        // Portofolio Foto: Filter & Lightbox
    const fotoFilterBtns = document.querySelectorAll('.foto-filter-btn');
    const fotoCards = document.querySelectorAll('.foto-card');
    const fotoLightbox = document.getElementById('foto-lightbox');
    const fotoLightboxImg = document.getElementById('foto-lightbox-img');
    const fotoLightboxCaption = document.getElementById('foto-lightbox-caption');
    const closeFotoLightbox = document.getElementById('close-foto-lightbox');

    fotoFilterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            fotoFilterBtns.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            fotoCards.forEach((card) => {
                const show = filter === 'all' || card.dataset.category === filter;
                card.classList.toggle('hidden', !show);
            });
        });
    });
        const fotoCardsClickable = document.querySelectorAll('.foto-card');
    const fotoLightboxEl = document.getElementById('foto-lightbox');
    const fotoLightboxInner = fotoLightboxEl ? fotoLightboxEl.querySelector('.foto-lightbox-inner') : null;
    const fotoLightboxCaptionEl = document.getElementById('foto-lightbox-caption');
    const closeFotoLightboxBtn = document.getElementById('close-foto-lightbox');
    const bgMusicAudio = document.getElementById('bg-music');

    let fotoLightboxStageEl = document.getElementById('foto-lightbox-stage');
    if (fotoLightboxInner && !fotoLightboxStageEl) {
        fotoLightboxStageEl = document.createElement('div');
        fotoLightboxStageEl.id = 'foto-lightbox-stage';
        fotoLightboxStageEl.className = 'foto-lightbox-stage';
        const existingImg = document.getElementById('foto-lightbox-img');
        if (existingImg) {
            existingImg.replaceWith(fotoLightboxStageEl);
        } else {
            fotoLightboxInner.insertBefore(fotoLightboxStageEl, fotoLightboxCaptionEl || null);
        }
    }

    const closeFotoModal = () => {
        if (!fotoLightboxEl || !fotoLightboxStageEl) return;
        fotoLightboxStageEl.innerHTML = '';
        fotoLightboxEl.classList.remove('open');
        fotoLightboxEl.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    fotoCardsClickable.forEach((card) => {
        card.addEventListener('click', () => {
            if (!fotoLightboxEl || !fotoLightboxStageEl) return;

            const videoEl = card.querySelector('video');
            const imgEl = card.querySelector('img');
            const videoSrc = card.dataset.videoSrc || (videoEl ? (videoEl.currentSrc || videoEl.getAttribute('src')) : '');

            fotoLightboxStageEl.innerHTML = '';

            if (videoEl && videoSrc) {
                const player = document.createElement('video');
                player.src = videoSrc;
                player.controls = true;
                player.autoplay = true;
                player.playsInline = true;
                fotoLightboxStageEl.appendChild(player);

                if (bgMusicAudio && !bgMusicAudio.paused) {
                    bgMusicAudio.pause();
                }
            } else if (imgEl) {
                const preview = document.createElement('img');
                preview.src = imgEl.src;
                preview.alt = imgEl.alt;
                fotoLightboxStageEl.appendChild(preview);
            }

            if (fotoLightboxCaptionEl) {
                fotoLightboxCaptionEl.textContent = card.dataset.caption || (imgEl ? imgEl.alt : 'Video NARAKALA');
            }

            fotoLightboxEl.classList.add('open');
            fotoLightboxEl.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });

    if (closeFotoLightboxBtn) {
        closeFotoLightboxBtn.addEventListener('click', closeFotoModal);
    }

    if (fotoLightboxEl) {
        fotoLightboxEl.addEventListener('click', (e) => {
            if (e.target === fotoLightboxEl) closeFotoModal();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && fotoLightboxEl && fotoLightboxEl.classList.contains('open')) {
            closeFotoModal();
        }
    });

    fotoCards.forEach((card) => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');
            if (!img || !fotoLightbox) return;
            fotoLightboxImg.src = img.src;
            fotoLightboxImg.alt = img.alt;
            fotoLightboxCaption.textContent = card.dataset.caption || img.alt;
            fotoLightbox.classList.add('open');
            fotoLightbox.setAttribute('aria-hidden', 'false');
        });
    });

    const hideFotoLightbox = () => {
        if (!fotoLightbox) return;
        fotoLightbox.classList.remove('open');
        fotoLightbox.setAttribute('aria-hidden', 'true');
        fotoLightboxImg.src = '';
    };

    if (closeFotoLightbox) closeFotoLightbox.addEventListener('click', hideFotoLightbox);
    if (fotoLightbox) {
        fotoLightbox.addEventListener('click', (e) => {
            if (e.target === fotoLightbox) hideFotoLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && fotoLightbox && fotoLightbox.classList.contains('open')) {
            hideFotoLightbox();
        }
    });
    
    const videoLightbox = document.getElementById('video-lightbox');
    const videoStage = document.getElementById('video-stage');
    const videoCaption = document.getElementById('video-caption');
    const closeVideoLightbox = document.getElementById('close-video-lightbox');
    const bgMusic = document.getElementById('bg-music');

    function openVideoLightbox(src, caption = 'Video NARAKALA', poster = '') {
        if (!videoLightbox || !videoStage || !src) return;

        videoStage.innerHTML = '';
        const player = document.createElement('video');
        player.src = src;
        if (poster) player.poster = poster;
        player.controls = true;
        player.autoplay = true;
        player.playsInline = true;
        player.style.width = '100%';
        player.style.maxHeight = '75vh';
        videoStage.appendChild(player);

        if (videoCaption) videoCaption.textContent = caption;
        if (bgMusic && !bgMusic.paused) bgMusic.pause();

        videoLightbox.classList.add('open');
        videoLightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        if (!videoLightbox || !videoStage) return;
        videoStage.innerHTML = '';
        videoLightbox.classList.remove('open');
        videoLightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    // Hubungkan ke kartu video di portofolio
    document.querySelectorAll('.foto-card[data-video-src], .foto-card[data-type="video"]').forEach((card) => {
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            const videoEl = card.querySelector('video');
            const src = card.dataset.videoSrc || (videoEl ? (videoEl.currentSrc || videoEl.getAttribute('src')) : '');
            const poster = videoEl ? (videoEl.getAttribute('poster') || '') : '';
            const caption = card.dataset.caption || 'Video NARAKALA';
            openVideoLightbox(src, caption, poster);
        });
    });

    if (closeVideoLightbox) closeVideoLightbox.addEventListener('click', closeVideoModal);
    if (videoLightbox) {
        videoLightbox.addEventListener('click', (e) => {
            if (e.target === videoLightbox) closeVideoModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && videoLightbox && videoLightbox.classList.contains('open')) {
            closeVideoModal();
        }
    });

    // Kalender Jadwal NARAKALA
    const calGrid = document.getElementById('calendar-grid');
    const calLabel = document.getElementById('cal-month-label');
    const calPrev = document.getElementById('cal-prev');
    const calNext = document.getElementById('cal-next');
    const calInfo = document.getElementById('calendar-selected-info');

    if (calGrid && calLabel && calPrev && calNext && calInfo) {
        // Isi tanggal yang sudah terisi/pending sesuai jadwal aktual tim NARAKALA (format YYYY-MM-DD)
                let scheduleStatus = {};

        async function loadSchedule() {
            try {
                const res = await fetch('./jadwal.json', { cache: 'no-store' });
                if (res.ok) {
                    scheduleStatus = await res.json();
                }
            } catch (err) {
                console.warn('jadwal.json belum dimuat, memakai status default.', err);
            }
            renderCalendar();
        }

        // Ganti pemanggilan renderCalendar() di bagian bawah blok kalender menjadi:
        loadSchedule();

        const monthNames = [
            'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
            'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
        ];

        let viewYear = 2027;
        let viewMonth = 0; // 0 = Januari 2027
        let selectedIso = '';

        function formatIso(y, m, d) {
            return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        }

        function updateSelectedInfo(iso, status) {
            const statusText =
                status === 'booked' ? 'Terisi (Booked)' :
                status === 'pending' ? 'Menunggu Konfirmasi' : 'Tersedia';

            const waMsg = encodeURIComponent(
                `Halo NARAKALA, saya ingin cek ketersediaan tanggal ${iso} (status di kalender: ${statusText}).`
            );

            const tanggalInput = document.getElementById('tanggal');
            if (tanggalInput && status === 'available') {
                tanggalInput.value = iso;
            }

            calInfo.innerHTML = `
                <span>Tanggal <strong>${iso}</strong> — Status: <strong>${statusText}</strong></span>
                <a class="btn" href="https://wa.me/6285742231496?text=${waMsg}" target="_blank" rel="noopener noreferrer">
                    Tanya Tanggal Ini
                </a>
            `;
        }

        function renderCalendar() {
            calLabel.textContent = `${monthNames[viewMonth]} ${viewYear}`;
            calGrid.innerHTML = '';

            const firstDay = new Date(viewYear, viewMonth, 1).getDay();
            const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

            for (let i = 0; i < firstDay; i++) {
                const emptyCell = document.createElement('div');
                emptyCell.className = 'cal-day empty';
                calGrid.appendChild(emptyCell);
            }

            for (let day = 1; day <= daysInMonth; day++) {
                const iso = formatIso(viewYear, viewMonth, day);
                const status = scheduleStatus[iso] || 'available';
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `cal-day is-${status}${selectedIso === iso ? ' is-selected' : ''}`;
                btn.textContent = String(day);
                btn.setAttribute('aria-label', `${iso}, ${status}`);

                btn.addEventListener('click', () => {
                    selectedIso = iso;
                    renderCalendar();
                    updateSelectedInfo(iso, status);
                });

                calGrid.appendChild(btn);
            }
        }

        calPrev.addEventListener('click', () => {
            viewMonth--;
            if (viewMonth < 0) { viewMonth = 11; viewYear--; }
            renderCalendar();
        });

        calNext.addEventListener('click', () => {
            viewMonth++;
            if (viewMonth > 11) { viewMonth = 0; viewYear++; }
            renderCalendar();
        });

        renderCalendar();
    }

            // Menyimpan tanggal & jam yang dipilih user di sesi ini (bisa juga disinkronkan ke localStorage)
        const userSelectedBookings = {};

        function renderBookedScheduleSummary() {
            const listEl = document.getElementById('booked-schedule-list');
            const pillEl = document.getElementById('selected-booking-pill');
            if (!listEl) return;

            const allDates = new Set([
                ...Object.keys(scheduleStatus || {}),
                ...Object.keys(userSelectedBookings)
            ]);

            const sortedDates = Array.from(allDates).sort();
            listEl.innerHTML = '';

            if (pillEl) {
                pillEl.textContent = (selectedIso && selectedSlot)
                    ? `Dipilih: ${selectedIso} · ${selectedSlot}`
                    : 'Belum ada slot dipilih';
            }

            if (sortedDates.length === 0) {
                listEl.innerHTML = '<li class="schedule-row"><span>Belum ada jadwal terisi atau dipilih.</span></li>';
                return;
            }

            sortedDates.forEach((iso) => {
                const slots = getDaySlots(iso);
                const chosenTimes = userSelectedBookings[iso] || [];
                const activeSlots = slots.filter((s) => s.status !== 'available' || chosenTimes.includes(s.time));
                if (activeSlots.length === 0) return;

                const hasBooked = activeSlots.some((s) => s.status === 'booked');
                const li = document.createElement('li');
                li.className = `schedule-row ${chosenTimes.length ? 'is-user-selected' : (hasBooked ? 'is-booked' : '')}`;

                const chipsHtml = activeSlots.map((s) => {
                    const isChosen = chosenTimes.includes(s.time);
                    const cls = isChosen ? 'selected' : s.status;
                    const label = isChosen ? 'Dipilih' : (s.status === 'booked' ? 'Terisi' : 'Pending');
                    return `<span class="time-chip ${cls}">${s.time} (${label})</span>`;
                }).join('');

                li.innerHTML = `
                    <strong>${iso}</strong>
                    <div class="schedule-times">${chipsHtml}</div>
                `;
                listEl.appendChild(li);
            });
        }
                    if (status === 'available') {
                        userSelectedBookings[iso] = [time];
                    }

                    const waMsg = encodeURIComponent(
                        `Halo NARAKALA, saya ingin cek/booking tanggal ${iso} jam ${time} (status: ${statusLabel}).`
                    );
                    const tanggalInput = document.getElementById('tanggal');
                    if (tanggalInput && status === 'available') {
                        tanggalInput.value = `${iso} (${time})`;
                    }

                    calInfo.innerHTML = `
                        <span>Tanggal <strong>${iso}</strong> · Jam <strong>${time}</strong> (${statusLabel})</span>
                        <a class="btn" href="https://wa.me/6285742231496?text=${waMsg}" target="_blank" rel="noopener noreferrer">
                            Booking Jam Ini
                        </a>
                    `;
                    renderBookedScheduleSummary();
        const defaultSlots = [
            '08:00 - 11:00',
            '13:00 - 16:00',
            '18:30 - 21:00'
        ];

        let selectedSlot = '';

        function renderSlotsPanel(iso) {
            const panel = document.getElementById('calendar-slots-panel');
            const titleEl = document.getElementById('slots-date-title');
            const listEl = document.getElementById('slots-list');
            if (!panel || !titleEl || !listEl) return;

            const slots = getDaySlots(iso);
            panel.hidden = false;
            titleEl.textContent = `Pilih Jam Sesi — ${iso}`;
            listEl.innerHTML = '';

            slots.forEach(({ time, status }) => {
                const statusLabel =
                    status === 'booked' ? 'Sudah Terisi' :
                    status === 'pending' ? 'Menunggu Konfirmasi' : 'Tersedia — Klik untuk pilih';

                const btn = document.createElement('button');
                btn.type = 'button';
                const isSelected = selectedIso === iso && selectedSlot === time;
                btn.className = `slot-btn is-${status}${isSelected ? ' is-selected' : ''}`;
                btn.innerHTML = `<strong>${time}</strong><span>${statusLabel}</span>`;

                if (status === 'booked') {
                    btn.disabled = true;
                }

                btn.addEventListener('click', () => {
                    if (status === 'booked') return;

                    selectedSlot = time;
                    renderSlotsPanel(iso);

                    const tanggalInput = document.getElementById('tanggal');
                    if (tanggalInput && status === 'available') {
                        tanggalInput.value = `${iso} (${time})`;
                    }

                    const waMsg = encodeURIComponent(
                        `Halo NARAKALA, saya ingin booking jadwal tanggal ${iso} jam ${time}. Apakah masih tersedia?`
                    );

                    calInfo.innerHTML = `
                        <span>Pilihan Anda: <strong>${iso}</strong> · Jam <strong>${time}</strong></span>
                        <a class="btn" href="https://wa.me/6285742231496?text=${waMsg}" target="_blank" rel="noopener noreferrer">
                            Booking Tanggal &amp; Jam Ini
                        </a>
                    `;

                    if (typeof renderBookedScheduleSummary === 'function') {
                        renderBookedScheduleSummary();
                    }
                });

                listEl.appendChild(btn);
            });
        }


    renderPackages('wedding');
});


