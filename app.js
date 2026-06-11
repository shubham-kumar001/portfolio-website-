// API URL - Change this to your backend URL when deployed
const API_URL = 'http://localhost:5000/api';

// Initialize AOS
AOS.init({
    duration: 800,
    once: true
});

// Typing Effect
const roles = ['Cloud Engineer', 'Linux Enthusiast', 'AWS Learner', 'Problem Solver'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const roleElement = document.querySelector('.role');

function typeRole() {
    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        roleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeRole, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 500);
    } else {
        setTimeout(typeRole, isDeleting ? 50 : 100);
    }
}

typeRole();

// Load Projects
async function loadProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    try {
        const response = await fetch(`${API_URL}/projects`);
        const data = await response.json();

        if (data.success && data.data.length > 0) {
            displayProjects(data.data);
        } else {
            displayFallbackProjects();
        }
    } catch (error) {
        console.error('Error loading projects:', error);
        displayFallbackProjects();
    }
}

function displayProjects(projects) {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    grid.innerHTML = '';

    projects.forEach(project => {
                const card = document.createElement('div');
                card.className = 'project-card';
                card.innerHTML = `
            <img src="${project.imageUrl || 'https://via.placeholder.com/400x300?text=Project'}" alt="${project.title}">
            <div class="project-info">
                <h3 class="project-title">${escapeHtml(project.title)}</h3>
                <p class="project-description">${escapeHtml(project.description.substring(0, 120))}${project.description.length > 120 ? '...' : ''}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span>${escapeHtml(tech)}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.githubUrl}" target="_blank"><i class="fab fa-github"></i> Code</a>
                    ${project.liveUrl && project.liveUrl !== '#' ? `<a href="${project.liveUrl}" target="_blank"><i class="fas fa-external-link-alt"></i> Demo</a>` : ''}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function displayFallbackProjects() {
    const projects = [
        {
            title: 'Linux Server Setup',
            description: 'Complete Ubuntu server configuration with LAMP stack, security hardening using UFW firewall, and automated backup scripts.',
            technologies: ['Linux', 'Bash', 'Apache', 'MySQL'],
            imageUrl: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=400',
            githubUrl: 'https://github.com/shubham-kumar001/linux-server',
            liveUrl: '#'
        },
        {
            title: 'AWS Static Website Hosting',
            description: 'Deployed responsive portfolio using AWS S3 with CloudFront CDN, Route 53 custom domain, and SSL certificate.',
            technologies: ['AWS S3', 'CloudFront', 'Route 53', 'SSL'],
            imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400',
            githubUrl: 'https://github.com/shubham-kumar001/aws-site',
            liveUrl: '#'
        },
        {
            title: 'Python File Manager',
            description: 'GUI-based file management system with CRUD operations, search functionality, and automated backup features.',
            technologies: ['Python', 'Tkinter', 'OS Module'],
            imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400',
            githubUrl: 'https://github.com/shubham-kumar001/file-manager',
            liveUrl: '#'
        }
    ];
    
    displayProjects(projects);
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        const messageDiv = document.getElementById('formMessage');
        
        if (!name || !email || !message) {
            messageDiv.textContent = 'Please fill in all required fields.';
            messageDiv.style.color = '#ef4444';
            return;
        }
        
        const submitBtn = contactForm.querySelector('button');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        try {
            const response = await fetch(`${API_URL}/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, subject, message })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                messageDiv.textContent = data.message || 'Message sent successfully!';
                messageDiv.style.color = '#10b981';
                contactForm.reset();
            } else {
                messageDiv.textContent = data.message || 'Failed to send message.';
                messageDiv.style.color = '#ef4444';
            }
        } catch (error) {
            messageDiv.textContent = 'Network error. Please try again.';
            messageDiv.style.color = '#ef4444';
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            setTimeout(() => {
                messageDiv.textContent = '';
            }, 5000);
        }
    });
}

// Mobile Menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Helper function
function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Load projects on page load
loadProjects();