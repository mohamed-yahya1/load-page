document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. Mobile Menu Toggle (القائمة المندمجة للجوال)
    // ==========================================
    const headerContainer = document.querySelector('.header-container');
    const mainNav = document.querySelector('.main-nav');
    const headerCta = document.querySelector('.header-cta');

    if (headerContainer && mainNav) {
        // Create mobile toggle button
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.setAttribute('aria-label', 'فتح القائمة الرئيسية');
        mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        
        // Insert toggle before navigation or inside header
        headerContainer.insertBefore(mobileToggle, mainNav);

        mobileToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            if (headerCta) {
                headerCta.classList.toggle('active');
            }
            const icon = mobileToggle.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });

        // Close mobile menu when clicking nav links
        const navLinks = mainNav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('active');
                if (headerCta) {
                    headerCta.classList.remove('active');
                }
                const icon = mobileToggle.querySelector('i');
                if (icon) icon.className = 'fa-solid fa-bars';
            });
        });
    }

    // ==========================================
    // 2. Interactive Image Gallery & Lightbox (معرض الصور المتحرك والتفاعلي)
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    // Sample high-res wood factory images & details for lightbox modal
    const galleryData = [
        {
            title: 'خط تصنيع الأخشاب الطبيعية',
            desc: 'أحدث معدات نشر وتجفيف الأخشاب الزان والأرو بأعلى دقة.',
            icon: 'fa-industry'
        },
        {
            title: 'مستودع ألواح MDF والأبواب',
            desc: 'تخزين منظم وآمن يضمن جودة الألواح وخلوها من الرطوبة.',
            icon: 'fa-cube'
        },
        {
            title: 'ورشة تشكيل الأبواب والعتب',
            desc: 'فريق حرفيين ومهندسين لتنفيذ التفاصيل الدقيقة للأبواب العصرية.',
            icon: 'fa-door-open'
        },
        {
            title: 'معرض المنتجات النهائية',
            desc: 'تشكيلة فاخرة جاهزة للتسليم للمشاريع والمقاولات الكبرى.',
            icon: 'fa-layer-group'
        }
    ];

    // Create Lightbox Modal Elements
    const lightboxModal = document.createElement('div');
    lightboxModal.className = 'lightbox-modal';
    lightboxModal.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close" aria-label="إغلاق المعرض"><i class="fa-solid fa-xmark"></i></button>
            <div class="lightbox-body">
                <div class="lightbox-icon-wrap"><i class="fa-solid fa-image"></i></div>
                <h3 class="lightbox-title">عنوان الصورة</h3>
                <p class="lightbox-desc">وصف تفصيلي للصورة وعمليات الإنتاج في المصنع.</p>
            </div>
            <div class="lightbox-nav">
                <button class="lightbox-prev" aria-label="الصورة السابقة"><i class="fa-solid fa-chevron-right"></i> السابق</button>
                <button class="lightbox-next" aria-label="الصورة التالية">التالي <i class="fa-solid fa-chevron-left"></i></button>
            </div>
        </div>
    `;
    document.body.appendChild(lightboxModal);

    const lbClose = lightboxModal.querySelector('.lightbox-close');
    const lbTitle = lightboxModal.querySelector('.lightbox-title');
    const lbDesc = lightboxModal.querySelector('.lightbox-desc');
    const lbIconWrap = lightboxModal.querySelector('.lightbox-icon-wrap i');
    const lbPrev = lightboxModal.querySelector('.lightbox-prev');
    const lbNext = lightboxModal.querySelector('.lightbox-next');

    let currentIndex = 0;

    function updateLightbox(index) {
        if (index < 0) index = galleryData.length - 1;
        if (index >= galleryData.length) index = 0;
        currentIndex = index;
        
        const item = galleryData[currentIndex];
        lbTitle.textContent = item.title;
        lbDesc.textContent = item.desc;
        lbIconWrap.className = `fa-solid ${item.icon}`;
    }

    galleryItems.forEach((item, index) => {
        // Add click event to open lightbox
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            updateLightbox(index);
            lightboxModal.classList.add('active');
        });
    });

    lbClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
    });

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
        }
    });

    lbPrev.addEventListener('click', () => {
        updateLightbox(currentIndex - 1);
    });

    lbNext.addEventListener('click', () => {
        updateLightbox(currentIndex + 1);
    });

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        if (e.key === 'Escape') lightboxModal.classList.remove('active');
        if (e.key === 'ArrowRight') updateLightbox(currentIndex - 1);
        if (e.key === 'ArrowLeft') updateLightbox(currentIndex + 1);
    });

    // ==========================================
    // 3. Active Navigation Link on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinksList = document.querySelectorAll('.main-nav a');

    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinksList.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ==========================================
    // 4. Contact Form Validation & Interactive Feedback
    // ==========================================
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const inputs = contactForm.querySelectorAll('input, textarea');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#e74c3c';
                } else {
                    input.style.borderColor = '#ddd';
                }
            });

            if (isValid) {
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'جاري الإرسال...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    alert('شكراً لك! تم إرسال رسالتك بنجاح، وسنتواصل معك في أقرب وقت.');
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1000);
            } else {
                alert('الرجاء تعبئة كافة الحقول المطلوبة.');
            }
        });
    });
});
