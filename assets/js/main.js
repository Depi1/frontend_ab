/* ===============================
   AB CARGO - MAIN JAVASCRIPT
   Created: 2026
   Optimized for existing structure
================================ */

// ===============================
// 1. SCROLL REVEAL ANIMATION
// ===============================
function reveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

// Jalankan saat halaman pertama kali dimuat
window.addEventListener('load', reveal);

// Jalankan saat user scroll
window.addEventListener('scroll', reveal);

// ===============================
// 2. SMOOTH SCROLL FOR ANCHOR LINKS
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    // Ambil semua link yang punya href dengan #
    const smoothLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            // Kalau href-nya cuma "#" doang, skip
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            
            if (target) {
                // Hitung posisi dengan offset navbar
                const navbarHeight = document.querySelector('.custom-navbar') 
                    ? document.querySelector('.custom-navbar').offsetHeight 
                    : 0;
                
                const targetPosition = target.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===============================
// 3. MOBILE MENU AUTO CLOSE
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
    const navbarCollapse = document.getElementById('navbarNavDropdown');
    
    if (navbarCollapse) {
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                // Cek kalau lagi di mobile (Bootstrap collapse aktif)
                if (window.innerWidth < 992) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            });
        });
    }
});

// ===============================
// 4. ACTIVE MENU HIGHLIGHTING
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    // Ambil URL halaman saat ini
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Ambil semua nav links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        // Hapus class active dari semua link
        link.classList.remove('active');
        
        // Ambil href dari link
        const linkPage = link.getAttribute('href');
        
        // Kalau href sama dengan current page, tambahkan class active
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
        
        // Khusus untuk dropdown items
        const dropdownItems = document.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            if (item.getAttribute('href') === currentPage) {
                // Tambahkan class active ke parent dropdown toggle
                const dropdownToggle = item.closest('.dropdown').querySelector('.dropdown-toggle');
                if (dropdownToggle) {
                    dropdownToggle.classList.add('active');
                }
            }
        });
    });
});

// ===============================
// 5. LAZY LOADING IMAGES
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    // Cari semua gambar yang punya attribute data-src
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        // Gunakan Intersection Observer (modern way)
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback untuk browser lama
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    }
});

// ===============================
// 6. CLIENTS MARQUEE PAUSE ON HOVER
// ===============================
// document.addEventListener('DOMContentLoaded', function() {
//     const marqueeContainer = document.querySelector('.clients-marquee');
//     const marqueeTrack = document.querySelector('.clients-track');
    
//     if (marqueeContainer && marqueeTrack) {
//         // Pause on hover - pada container atau track
//         marqueeContainer.addEventListener('mouseenter', function() {
//             marqueeTrack.style.animationPlayState = 'paused';
//         });
        
//         marqueeContainer.addEventListener('mouseleave', function() {
//             marqueeTrack.style.animationPlayState = 'running';
//         });
        
//         // Juga pause kalau hover langsung di track
//         marqueeTrack.addEventListener('mouseenter', function() {
//             this.style.animationPlayState = 'paused';
//         });
        
//         marqueeTrack.addEventListener('mouseleave', function() {
//             this.style.animationPlayState = 'running';
//         });
//     }
// });

// ===============================
// 7. MODAL IMAGE ZOOM (untuk modal di about.html)
// ===============================
document.addEventListener('DOMContentLoaded', function() {
    // Close modal saat klik di luar gambar
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                const modalInstance = bootstrap.Modal.getInstance(this);
                if (modalInstance) {
                    modalInstance.hide();
                }
            }
        });
    });
});

// ===============================
// 8. PREVENT RIGHT CLICK ON IMAGES (OPTIONAL)
// ===============================
/*
// Uncomment kalau mau disable right-click pada gambar
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            return false;
        });
    });
});
*/

// ===============================
// 9. BACK TO TOP BUTTON (OPTIONAL)
// ===============================
/*
// Uncomment kalau mau tambah back to top button
// Jangan lupa tambahkan HTML button di setiap halaman:
// <button id="backToTop" class="back-to-top">↑</button>

document.addEventListener('DOMContentLoaded', function() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (backToTopBtn) {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        });
        
        // Scroll to top on click
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// CSS untuk back to top button (tambahkan di style.css):
.back-to-top {
    position: fixed;
    bottom: 80px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #be3030;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(190, 48, 48, 0.3);
}

.back-to-top.show {
    opacity: 1;
    visibility: visible;
}

.back-to-top:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(190, 48, 48, 0.4);
}
*/

// ===============================
// 10. FORM VALIDATION (untuk contact form - kalau ada)
// ===============================
/*
// Uncomment kalau sudah buat form di contact page
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validation
            let isValid = true;
            let errorMessage = '';
            
            // Check if fields are empty
            if (!name || !email || !phone || !message) {
                isValid = false;
                errorMessage = 'Mohon isi semua field yang wajib diisi!';
            }
            
            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (isValid && !emailPattern.test(email)) {
                isValid = false;
                errorMessage = 'Format email tidak valid!';
            }
            
            // Phone validation (Indonesia phone number)
            const phonePattern = /^(\+62|62|0)[0-9]{9,12}$/;
            if (isValid && !phonePattern.test(phone.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'Format nomor telepon tidak valid!';
            }
            
            if (!isValid) {
                // Show error
                alert(errorMessage);
                return false;
            }
            
            // If validation passes
            // Here you would normally send data to server
            // For now, just show success message
            alert('Terima kasih! Pesan Anda telah terkirim. Tim kami akan segera menghubungi Anda.');
            contactForm.reset();
            
            // Example of sending to server (uncomment and modify):
            // fetch('your-api-endpoint.php', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json',
            //     },
            //     body: JSON.stringify({
            //         name: name,
            //         email: email,
            //         phone: phone,
            //         message: message
            //     })
            // })
            // .then(response => response.json())
            // .then(data => {
            //     alert('Pesan berhasil dikirim!');
            //     contactForm.reset();
            // })
            // .catch(error => {
            //     alert('Terjadi kesalahan. Silakan coba lagi.');
            //     console.error('Error:', error);
            // });
        });
    }
});
*/

// ===============================
// 11. LOADING ANIMATION (OPTIONAL)
// ===============================
/*
// Uncomment kalau mau tambah preloader
// Jangan lupa tambah HTML di semua halaman:
// <div class="preloader">
//     <div class="spinner"></div>
// </div>

window.addEventListener('load', function() {
    const preloader = document.querySelector('.preloader');
    
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// CSS untuk preloader (tambahkan di style.css):
.preloader {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 99999;
    transition: opacity 0.5s ease;
}

.spinner {
    width: 50px;
    height: 50px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #be3030;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
*/

// ===============================
// 12. CONSOLE LOG (Remove in production)
// ===============================
console.log('%c AB Cargo Website © 2026 ', 'background: #be3030; color: white; font-size: 16px; padding: 10px;');
console.log('%c JavaScript loaded successfully! ', 'background: #25D366; color: white; font-size: 12px; padding: 5px;');

// Development mode check
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('%c Development Mode ', 'background: #FFA500; color: white; font-size: 12px; padding: 5px;');
}