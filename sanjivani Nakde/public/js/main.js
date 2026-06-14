// ========== NAVBAR FUNCTIONALITY ==========
// Scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.aureole-navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Mobile menu toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        navLinks.classList.toggle('active');
        mobileBtn.classList.toggle('active');
    });
}




// ========== AUTO SLIDER FUNCTIONALITY ==========
class HeroSlider {
    constructor() {
        this.slides = document.querySelectorAll('.slide');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.prev');
        this.nextBtn = document.querySelector('.next');
        this.currentSlide = 0;
        this.slideInterval = null;
        this.intervalTime = 5000; // 5 seconds
        
        this.init();
    }
    
    init() {
        if (this.slides.length === 0) return;
        
        // Add event listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }
        
        // Add dot click events
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToSlide(index));
        });
        
        // Start auto-sliding
        this.startAutoSlide();
        
        // Pause on hover
        const sliderContainer = document.querySelector('.slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', () => this.stopAutoSlide());
            sliderContainer.addEventListener('mouseleave', () => this.startAutoSlide());
        }
    }
    
    goToSlide(index) {
        // Remove active class from current slide and dot
        this.slides[this.currentSlide].classList.remove('active');
        this.dots[this.currentSlide].classList.remove('active');
        
        // Update current slide
        this.currentSlide = index;
        
        // Add active class to new slide and dot
        this.slides[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
    }
    
    nextSlide() {
        let next = this.currentSlide + 1;
        if (next >= this.slides.length) {
            next = 0;
        }
        this.goToSlide(next);
    }
    
    prevSlide() {
        let prev = this.currentSlide - 1;
        if (prev < 0) {
            prev = this.slides.length - 1;
        }
        this.goToSlide(prev);
    }
    
    startAutoSlide() {
        this.stopAutoSlide();
        this.slideInterval = setInterval(() => this.nextSlide(), this.intervalTime);
    }
    
    stopAutoSlide() {
        if (this.slideInterval) {
            clearInterval(this.slideInterval);
            this.slideInterval = null;
        }
    }
}

// Initialize slider when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HeroSlider();
});



// ========== HOME PAGE PARALLAX ==========
// const heroSection = document.querySelector('.hero-luxury');
// if (heroSection) {
//     window.addEventListener('scroll', () => {
//         const scrolled = window.pageYOffset;
//         heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
//     });
// }

// ========== MENU PAGE DYNAMIC CONTENT ==========
const menuData = {
    indian: [
        { name: "Tandoori Jumbo Prawns", price: "₹1850", desc: "Fresh prawns marinated in yogurt and spices", img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8" },
        { name: "Galouti Kebab", price: "₹1250", desc: "Melt-in-mouth lamb patties", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtEI9onGaHY4uNrGdEXolbomaHqsQkzsta2A&s" },
        { name: "Butter Chicken", price: "₹1650", desc: "Creamy tomato gravy with tender chicken", img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398" },
        { name: "Dal Makhani", price: "₹850", desc: "Slow-cooked black lentils", img: "https://img.taste.com.au/cjPf9_uA/taste/2025/03/dal-makhani-indian-butter-lentils-2-208408-1.jpg" }
    ],
    japanese: [
        { name: "Chef's Sushi Platter", price: "₹2850", desc: "12 pcs assorted premium sushi", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c" },
        { name: "Miso Black Cod", price: "₹2250", desc: "Miso-marinated black cod", img: "https://images.unsplash.com/photo-1617196034183-421b4917c92d" },
        { name: "Wagyu Gyoza", price: "₹1950", desc: "Japanese dumplings with wagyu beef", img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3" },
        { name: "Ramen Bowl", price: "₹1250", desc: "Tonkotsu broth with chashu pork", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ14PkafloB7FfEQssaCLA2wMpclvKA5l65g&s" }
    ],
    drinks: [
        { name: "Aureole Old Fashioned", price: "₹950", desc: "Bourbon, bitters, orange zest", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187" },
        { name: "Saffron Martini", price: "₹850", desc: "Vodka, saffron infusion, dry vermouth", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b" },
        { name: "Mumbai Mule", price: "₹750", desc: "Vodka, ginger beer, lime", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813" }
    ]
};

function displayMenu(cuisine) {
    const container = document.querySelector('.menu-content');
    if (!container) return;
    
    const items = menuData[cuisine];
    container.innerHTML = items.map(item => `
        <div class="menu-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="menu-item-info">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="menu-item-price">${item.price}</div>
            </div>
        </div>
    `).join('');
}

const tabBtns = document.querySelectorAll('.tab-btn');
if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            displayMenu(btn.dataset.cuisine);
        });
    });
    displayMenu('indian');
}

// ========== ABOUT PAGE TIMELINE ANIMATION ==========
const timelineItems = document.querySelectorAll('.timeline-item');
if (timelineItems.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }
        });
    }, { threshold: 0.5 });
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = `all 0.5s ease ${index * 0.2}s`;
        observer.observe(item);
    });
}

// ========== BOOKING PAGE PRICE CALCULATION ==========
const roomSelect = document.querySelector('.booking-form select');
const checkInDate = document.querySelector('.booking-form input[type="date"]:first-of-type');
const checkOutDate = document.querySelector('.booking-form input[type="date"]:last-of-type');

const roomPrices = {
    "Deluxe Room": 12000,
    "Premier Room": 15000,
    "Aureole Suite": 22000,
    "Presidential Suite": 45000
};

function calculatePrice() {
    const roomRateSpan = document.getElementById('roomRate');
    const taxSpan = document.getElementById('taxAmount');
    const totalSpan = document.getElementById('totalAmount');
    
    if (roomRateSpan && roomSelect) {
        const selectedRoom = roomSelect.value;
        const rate = roomPrices[selectedRoom] || 12000;
        const tax = rate * 0.18;
        const total = rate + tax;
        
        roomRateSpan.textContent = `₹${rate.toLocaleString()}`;
        taxSpan.textContent = `₹${tax.toLocaleString()}`;
        totalSpan.textContent = `₹${total.toLocaleString()}`;
    }
}

if (roomSelect) {
    roomSelect.addEventListener('change', calculatePrice);
    calculatePrice();
}

// ========== GALLERY PAGE FILTERING ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// ========== CONTACT FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will contact you shortly.');
        contactForm.reset();
    });
}

// ========== BOOKING FORM SUBMISSION ==========
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Booking request sent! Our team will confirm your reservation within 24 hours.');
        bookingForm.reset();
        calculatePrice();
    });
}

// ========== NEWSLETTER SUBSCRIPTION ==========
const newsletterBtn = document.querySelector('.newsletter-form button');
if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
        const emailInput = document.querySelector('.newsletter-form input');
        if (emailInput.value) {
            alert(`Subscribed with ${emailInput.value}! You'll receive exclusive offers.`);
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});











// ========== COUNTER ANIMATION ==========
function animateCounters() {
    const counters = document.querySelectorAll('.counter-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: "0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50;
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.innerText = Math.ceil(current);
                        setTimeout(updateCounter, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCounter();
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ========== TESTIMONIAL SLIDER ==========
class TestimonialSlider {
    constructor() {
        this.testimonials = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.testimonial-dot');
        this.currentIndex = 0;
        this.interval = null;
        
        if (this.testimonials.length > 0) {
            this.init();
        }
    }
    
    init() {
        // Start auto-slide
        this.startAutoSlide();
        
        // Add dot click events
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToTestimonial(index);
                this.resetAutoSlide();
            });
        });
        
        // Pause on hover
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => this.stopAutoSlide());
            slider.addEventListener('mouseleave', () => this.startAutoSlide());
        }
    }
    
    goToTestimonial(index) {
        // Remove active class
        this.testimonials[this.currentIndex].classList.remove('active');
        this.dots[this.currentIndex].classList.remove('active');
        
        // Update index
        this.currentIndex = index;
        
        // Add active class
        this.testimonials[this.currentIndex].classList.add('active');
        this.dots[this.currentIndex].classList.add('active');
    }
    
    nextTestimonial() {
        let next = this.currentIndex + 1;
        if (next >= this.testimonials.length) {
            next = 0;
        }
        this.goToTestimonial(next);
    }
    
    startAutoSlide() {
        this.interval = setInterval(() => this.nextTestimonial(), 6000);
    }
    
    stopAutoSlide() {
        if (this.interval) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
    
    resetAutoSlide() {
        this.stopAutoSlide();
        this.startAutoSlide();
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    animateCounters();
    new TestimonialSlider();

});




// Event Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const eventCards = document.querySelectorAll('.event-card-modern');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            eventCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}