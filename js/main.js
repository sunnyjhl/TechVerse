// TechVerse - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initSidebar();
    initPageTransition();
    initModal();
    initContactForm();
    initFilterTabs();
    initToast();
});

// =====================
// Sidebar Navigation
// =====================
function initSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const toggleBtn = document.querySelector('.sidebar-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle sidebar on mobile
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
    
    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// =====================
// Page Transition
// =====================
function initPageTransition() {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.classList.add('page-transition');
    }
}

// =====================
// Modal Functionality
// =====================
function initModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const viewButtons = document.querySelectorAll('.view-project-btn');
    
    // Open modal
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectId = this.getAttribute('data-project');
            openModal(projectId);
        });
    });
    
    // Close modal on close button
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // Close modal on overlay click
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });
}

function openModal(projectId) {
    const modalOverlay = document.querySelector('.modal-overlay');
    const modal = document.querySelector('.modal');
    
    // Get project data
    const projectData = getProjectData(projectId);
    
    if (projectData) {
        // Populate modal with project data
        document.getElementById('modal-title').textContent = projectData.title;
        document.getElementById('modal-description').textContent = projectData.description;
        document.getElementById('modal-icon').textContent = projectData.icon;
        
        // Populate tags
        const tagsContainer = document.getElementById('modal-tags');
        tagsContainer.innerHTML = projectData.tags.map(tag => 
            `<span class="modal-tag">${tag}</span>`
        ).join('');
        
        // Show modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const modalOverlay = document.querySelector('.modal-overlay');
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function getProjectData(projectId) {
    const projects = {
        'project-1': {
            title: 'E-Commerce Platform',
            description: 'A full-featured e-commerce platform with product management, shopping cart, secure checkout, and order tracking. Built with React and Node.js, featuring real-time inventory management and AI-powered product recommendations.',
            icon: '🛒',
            tags: ['React', 'Node.js', 'MongoDB', 'Stripe']
        },
        'project-2': {
            title: 'Social Media Dashboard',
            description: 'A comprehensive social media analytics dashboard that tracks engagement metrics across multiple platforms. Features include real-time data visualization, scheduled posting, and detailed reports generation.',
            icon: '📊',
            tags: ['Vue.js', 'D3.js', 'Firebase', 'Chart.js']
        },
        'project-3': {
            title: 'Task Management App',
            description: 'A modern task management application with Kanban boards, team collaboration, deadline tracking, and productivity analytics. Includes native mobile apps for iOS and Android.',
            icon: '✅',
            tags: ['React Native', 'TypeScript', 'Redux', 'PostgreSQL']
        },
        'project-4': {
            title: 'Weather Forecast App',
            description: 'An intelligent weather application using machine learning to provide accurate forecasts. Features hourly predictions, severe weather alerts, and beautiful animated backgrounds.',
            icon: '🌤️',
            tags: ['Python', 'TensorFlow', 'React', 'OpenWeather API']
        },
        'project-5': {
            title: 'Portfolio Generator',
            description: 'A drag-and-drop portfolio builder for developers. Choose from multiple themes, customize layouts, and export as a static site. SEO optimized and fast loading.',
            icon: '🎨',
            tags: ['Next.js', 'Framer Motion', 'Tailwind CSS', 'Vercel']
        },
        'project-6': {
            title: 'Chat Application',
            description: 'Real-time chat application with end-to-end encryption, group chats, file sharing, and video calls. Features include message reactions, threads, and message search.',
            icon: '💬',
            tags: ['Socket.io', 'WebRTC', 'Express', 'Redis']
        }
    };
    
    return projects[projectId] || null;
}

// =====================
// Contact Form
// =====================
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            saveContactSubmission();
            form.reset();
            clearValidation();
            showToast('Message sent successfully!', 'success');
        }
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

function validateForm() {
    const form = document.getElementById('contact-form');
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Name validation
    if (field.name === 'name') {
        if (!value) {
            isValid = false;
            errorMessage = 'Name is required';
        } else if (value.length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters';
        }
    }
    
    // Email validation
    if (field.name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) {
            isValid = false;
            errorMessage = 'Email is required';
        } else if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email';
        }
    }
    
    // Subject validation
    if (field.name === 'subject') {
        if (!value) {
            isValid = false;
            errorMessage = 'Subject is required';
        }
    }
    
    // Message validation
    if (field.name === 'message') {
        if (!value) {
            isValid = false;
            errorMessage = 'Message is required';
        } else if (value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters';
        }
    }
    
    // Show/hide error
    const errorElement = field.parentElement.querySelector('.form-error');
    if (errorElement) {
        if (!isValid) {
            field.classList.add('error');
            errorElement.textContent = errorMessage;
            errorElement.classList.add('visible');
        } else {
            field.classList.remove('error');
            errorElement.classList.remove('visible');
        }
    }
    
    return isValid;
}

function clearValidation() {
    const form = document.getElementById('contact-form');
    const inputs = form.querySelectorAll('.form-input, .form-textarea');
    
    inputs.forEach(input => {
        input.classList.remove('error');
        const errorElement = input.parentElement.querySelector('.form-error');
        if (errorElement) {
            errorElement.classList.remove('visible');
        }
    });
}

function saveContactSubmission() {
    const form = document.getElementById('contact-form');
    const formData = new FormData(form);
    
    const submission = {
        id: Date.now(),
        name: formData.get('name'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        date: new Date().toISOString()
    };
    
    // Get existing submissions from LocalStorage
    let submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    
    // Add new submission
    submissions.push(submission);
    
    // Save to LocalStorage
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
    
    // Update submissions display
    displaySubmissions();
}

function displaySubmissions() {
    const tableBody = document.getElementById('submissions-body');
    if (!tableBody) return;
    
    const submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
    
    if (submissions.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">No submissions yet</td>
            </tr>
        `;
        return;
    }
    
    // Sort by date (newest first)
    submissions.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    tableBody.innerHTML = submissions.map(sub => `
        <tr>
            <td>${sub.name}</td>
            <td>${sub.email}</td>
            <td>${sub.subject}</td>
            <td>${sub.message.substring(0, 50)}${sub.message.length > 50 ? '...' : ''}</td>
            <td>${formatDate(sub.date)}</td>
        </tr>
    `).join('');
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// =====================
// Filter Tabs
// =====================
function initFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.getAttribute('data-filter');
            
            // Filter projects
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// =====================
// Toast Notifications
// =====================
function initToast() {
    // Check if we're on the contact page and display submissions
    if (document.getElementById('submissions-body')) {
        displaySubmissions();
    }
}

function showToast(message, type = 'success') {
    const toast = document.querySelector('.toast');
    const toastMessage = document.querySelector('.toast-message');
    const toastIcon = document.querySelector('.toast-icon');
    
    if (!toast) return;
    
    toastMessage.textContent = message;
    toast.className = `toast ${type}`;
    
    if (type === 'success') {
        toastIcon.innerHTML = '✓';
    } else {
        toastIcon.innerHTML = '✕';
    }
    
    toast.classList.add('active');
    
    // Hide toast after 4 seconds
    setTimeout(() => {
        toast.classList.remove('active');
    }, 4000);
}

// =====================
// Utility Functions
// =====================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add staggered animation to cards
function animateCards() {
    const cards = document.querySelectorAll('.card, .project-card, .tool-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Run card animations on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', animateCards);
} else {
    animateCards();
}
