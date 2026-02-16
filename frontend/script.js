// CodeVibe Solutions - Frontend JavaScript
const API_BASE_URL = 'http://localhost:5002/api';

// Global programs data
let allPrograms = [];

// Get program page URL
function getProgramPageUrl(programId) {
    const pageMap = {
        1: 'kids.html', // CodeVibe Junior - redirect to kids page
        2: 'fullstack-program.html',
        3: 'ai-ml-program.html',
        4: 'genai-program.html',
        5: 'ai-fullstack-program.html',
        6: 'prompt-engineering-program.html',
        7: 'aws-certifications.html'
    };
    return pageMap[programId] || 'index.html';
}

// Load programs on page load
document.addEventListener('DOMContentLoaded', function() {
    loadPrograms();
    setupContactForm();
    setupSmoothScrolling();
});

// Load and display programs
async function loadPrograms() {
    try {
        console.log('Loading programs from API...');
        const response = await fetch(`${API_BASE_URL}/programs`);
        const data = await response.json();
        
        console.log('API Response:', data);
        
        if (data.success) {
            allPrograms = data.programs;
            console.log(`Loaded ${allPrograms.length} programs:`, allPrograms.map(p => p.name));
            
            // Filter programs based on current page
            let programsToDisplay = allPrograms;
            const currentPage = window.location.pathname.split('/').pop();
            
            if (currentPage === 'professionals.html') {
                programsToDisplay = allPrograms.filter(p => p.id !== 1);
                setActiveFilter('professional');
            } else if (currentPage === 'kids.html') {
                programsToDisplay = allPrograms.filter(p => p.id === 1);
                // No filter tabs for kids page
            } else {
                setActiveFilter('all');
            }
            
            displayPrograms(programsToDisplay);
        }
    } catch (error) {
        console.error('Error loading programs:', error);
        displayProgramsError();
    }
}

// Set active filter tab
function setActiveFilter(category) {
    // Reset all tabs
    document.querySelectorAll('[id^="filter-"]').forEach(btn => {
        btn.className = 'px-6 py-2 rounded-md text-sm font-medium transition text-gray-500 hover:text-gray-900';
    });
    
    // Set active tab
    const activeTab = document.getElementById(`filter-${category}`);
    if (activeTab) {
        activeTab.className = 'px-6 py-2 rounded-md text-sm font-medium transition bg-white text-gray-900 shadow-sm';
    }
}

// Filter programs by category
function filterPrograms(category) {
    console.log(`Filtering programs by category: ${category}`);
    console.log(`Total programs available: ${allPrograms.length}`);
    
    // Update active tab
    setActiveFilter(category);
    
    // Filter and display programs
    let filteredPrograms = allPrograms;
    
    if (category === 'coding') {
        filteredPrograms = allPrograms.filter(program => !program.certification && !program.is_aws_bundle && !program.is_genai && program.id !== 1);
        console.log(`Coding programs found: ${filteredPrograms.length}`);
    } else if (category === 'genai') {
        filteredPrograms = allPrograms.filter(program => program.is_genai);
        console.log(`GenAI programs found: ${filteredPrograms.length}`);
    } else if (category === 'aws') {
        filteredPrograms = allPrograms.filter(program => program.certification || program.is_aws_bundle);
        console.log(`AWS programs found: ${filteredPrograms.length}`);
    } else if (category === 'professional') {
        filteredPrograms = allPrograms.filter(program => program.id !== 1);
        console.log(`Professional programs found: ${filteredPrograms.length}`);
    } else {
        console.log(`Showing all programs: ${filteredPrograms.length}`);
    }
    
    displayPrograms(filteredPrograms);
    
    // Scroll to programs section if filtering from AWS highlight section
    if (category === 'aws') {
        document.getElementById('programs').scrollIntoView({ behavior: 'smooth' });
    }
}

// Display programs in the UI
function displayPrograms(programs) {
    console.log(`Displaying ${programs.length} programs:`, programs.map(p => p.name));
    const container = document.getElementById('programs-container');
    
    container.innerHTML = programs.map(program => {
        const isAWSBundle = program.is_aws_bundle;
        const isAWSCert = program.certification && !isAWSBundle;
        
        // Determine the gradient class and special styling
        let gradientClass = '';
        let specialContent = '';
        
        if (isAWSBundle) {
            gradientClass = 'aws-conference-bg';
            specialContent = `
                <div class="relative text-center text-white z-10">
                    <i class="fab fa-aws text-6xl mb-2 drop-shadow-lg"></i>
                    <div class="text-lg font-bold tracking-wider drop-shadow-md">AWS CERTIFICATIONS</div>
                    <div class="text-sm opacity-90">Professional Training</div>
                </div>
            `;
        } else if (program.is_genai) {
            gradientClass = 'from-indigo-600 to-purple-600';
            specialContent = `
                <div class="relative text-center text-white z-10">
                    <i class="fas fa-robot text-6xl mb-2 drop-shadow-lg"></i>
                    <div class="text-lg font-bold tracking-wider drop-shadow-md">GenAI POWERED</div>
                    <div class="text-sm opacity-90">AI Revolution</div>
                </div>
            `;
        } else if (program.name === 'CodeVibe Junior') {
            gradientClass = 'junior-coding-bg';
            specialContent = `
                <div class="relative text-center text-white z-10">
                    <i class="fas fa-graduation-cap text-6xl mb-2 drop-shadow-lg"></i>
                    <div class="text-lg font-bold tracking-wider drop-shadow-md">JUNIOR CODERS</div>
                    <div class="text-sm opacity-90">Ages 7-14</div>
                </div>
            `;
        } else if (isAWSCert) {
            gradientClass = 'from-orange-400 to-yellow-500';
            specialContent = `<i class="fab fa-aws text-6xl text-white"></i>`;
        } else {
            gradientClass = 'from-purple-400 to-blue-500';
            specialContent = `<i class="fas fa-laptop-code text-6xl text-white"></i>`;
        }
        
        return `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden card-hover">
            <div class="h-48 ${isAWSBundle || program.name === 'CodeVibe Junior' ? gradientClass : `bg-gradient-to-r ${gradientClass}`} flex items-center justify-center relative overflow-hidden">
                ${specialContent}
                ${(isAWSBundle || isAWSCert) ? `
                    <div class="absolute top-2 right-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span class="text-white text-xs font-semibold">${isAWSBundle ? '7 CERTIFICATIONS' : 'CERTIFICATION'}</span>
                    </div>
                ` : ''}
                ${program.is_genai ? `
                    <div class="absolute top-2 right-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span class="text-white text-xs font-semibold">AI POWERED</span>
                    </div>
                ` : ''}
                ${program.name === 'CodeVibe Junior' ? `
                    <div class="absolute top-2 right-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg px-2 py-1">
                        <span class="text-white text-xs font-semibold">KIDS PROGRAM</span>
                    </div>
                ` : ''}
            </div>
            <div class="p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">
                        ${program.level}
                    </span>
                    <span class="text-gray-500 text-sm">${program.age_range}</span>
                </div>
                <h3 class="text-xl font-bold text-gray-800 mb-2">${program.name}</h3>
                <p class="text-gray-600 mb-4">${program.description}</p>
                
                ${(isAWSBundle || isAWSCert) ? `
                    <div class="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
                        <div class="flex items-center mb-1">
                            <i class="fas fa-certificate text-orange-500 mr-2"></i>
                            <span class="text-sm font-semibold text-orange-800">Certification Target</span>
                        </div>
                        <div class="text-sm text-orange-700">${program.certification}</div>
                        <div class="text-xs text-orange-600 mt-1">Exam Code: ${program.exam_code}</div>
                    </div>
                ` : ''}
                
                <div class="mb-4">
                    <div class="flex items-center text-sm text-gray-500 mb-1">
                        <i class="fas fa-clock mr-2"></i>
                        Duration: ${program.duration}
                    </div>
                    <div class="flex flex-wrap gap-1 mt-2">
                        ${program.technologies.map(tech => 
                            `<span class="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">${tech}</span>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="flex items-center justify-between">
                    <div class="text-2xl font-bold ${(isAWSBundle || isAWSCert) ? 'text-orange-600' : program.is_genai ? 'text-indigo-600' : 'text-purple-600'}">
                        ${isAWSBundle ? 'Starting at $' : '$'}${program.price.toLocaleString()}
                    </div>
                    <a href="${getProgramPageUrl(program.id)}" 
                            class="${(isAWSBundle || isAWSCert) ? 'bg-orange-600 hover:bg-orange-700' : program.is_genai ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-purple-600 hover:bg-purple-700'} text-white px-4 py-2 rounded-lg transition inline-block">
                        ${isAWSBundle ? 'View Details' : 'Learn More'}
                    </a>
                </div>
            </div>
        </div>
    `;
    }).join('');
}

// Show AWS Certifications Details Modal
async function showAWSCertifications(programId) {
    try {
        const response = await fetch(`${API_BASE_URL}/aws-certifications`);
        const data = await response.json();
        
        if (data.success) {
            displayAWSCertificationsModal(data.certifications);
        }
    } catch (error) {
        console.error('Error loading AWS certifications:', error);
        showErrorMessage('Failed to load AWS certification details');
    }
}

// Display AWS Certifications Modal
function displayAWSCertificationsModal(certifications) {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <div class="sticky top-0 bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-6 rounded-t-lg">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <i class="fab fa-aws text-3xl mr-3"></i>
                        <div>
                            <h2 class="text-2xl font-bold">CodeVibe AWS Certifications</h2>
                            <p class="text-orange-100">Choose from 7 comprehensive certification programs</p>
                        </div>
                    </div>
                    <button onclick="closeModal()" class="text-white hover:text-orange-200 transition">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
            </div>
            
            <div class="p-6">
                <div class="grid md:grid-cols-2 gap-6">
                    ${certifications.map(cert => `
                        <div class="border border-orange-200 rounded-lg p-4 hover:shadow-lg transition">
                            <div class="flex items-start justify-between mb-3">
                                <div class="flex-1">
                                    <h3 class="text-lg font-bold text-gray-800 mb-1">${cert.name}</h3>
                                    <p class="text-gray-600 text-sm mb-2">${cert.description}</p>
                                    <div class="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                        <span><i class="fas fa-clock mr-1"></i>${cert.duration}</span>
                                        <span><i class="fas fa-signal mr-1"></i>${cert.level}</span>
                                        <span><i class="fas fa-certificate mr-1"></i>${cert.exam_code}</span>
                                    </div>
                                </div>
                                <div class="text-right">
                                    <div class="text-xl font-bold text-orange-600">$${cert.price.toLocaleString()}</div>
                                </div>
                            </div>
                            
                            <div class="mb-4">
                                <div class="flex flex-wrap gap-1">
                                    ${cert.technologies.map(tech => 
                                        `<span class="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">${tech}</span>`
                                    ).join('')}
                                </div>
                            </div>
                            
                            <button onclick="enrollInAWSCertification('${cert.name}', ${cert.price})" 
                                    class="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition">
                                Enroll in ${cert.name}
                            </button>
                        </div>
                    `).join('')}
                </div>
                
                <div class="mt-8 bg-orange-50 border border-orange-200 rounded-lg p-6">
                    <h3 class="text-lg font-bold text-orange-800 mb-3">
                        <i class="fas fa-star mr-2"></i>What's Included in All Programs
                    </h3>
                    <div class="grid md:grid-cols-2 gap-4 text-sm">
                        <div class="flex items-center text-orange-700">
                            <i class="fas fa-check-circle mr-2"></i>
                            Hands-on AWS lab environment
                        </div>
                        <div class="flex items-center text-orange-700">
                            <i class="fas fa-check-circle mr-2"></i>
                            $200 AWS credits included
                        </div>
                        <div class="flex items-center text-orange-700">
                            <i class="fas fa-check-circle mr-2"></i>
                            Expert instructor support
                        </div>
                        <div class="flex items-center text-orange-700">
                            <i class="fas fa-check-circle mr-2"></i>
                            Practice exams and assessments
                        </div>
                        <div class="flex items-center text-orange-700">
                            <i class="fas fa-check-circle mr-2"></i>
                            Career placement assistance
                        </div>
                        <div class="flex items-center text-orange-700">
                            <i class="fas fa-check-circle mr-2"></i>
                            Certification exam voucher
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Enroll in specific AWS certification
function enrollInAWSCertification(certName, price) {
    closeModal();
    
    // Create enrollment modal for specific certification
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Enroll in AWS Certification</h3>
            <p class="text-gray-600 mb-4">${certName} - $${price.toLocaleString()}</p>
            <form id="aws-enrollment-form">
                <input type="hidden" name="program_name" value="${certName}">
                <input type="hidden" name="program_price" value="${price}">
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" name="name" required 
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" name="email" required 
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Age</label>
                        <input type="number" name="age" required min="18" max="100"
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">AWS Experience Level</label>
                        <select name="experience" required 
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500">
                            <option value="">Select experience level</option>
                            <option value="beginner">Beginner (0-1 years)</option>
                            <option value="intermediate">Intermediate (1-3 years)</option>
                            <option value="advanced">Advanced (3+ years)</option>
                        </select>
                    </div>
                </div>
                <div class="flex gap-4 mt-6">
                    <button type="submit" 
                            class="flex-1 bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition">
                        Enroll Now
                    </button>
                    <button type="button" onclick="closeModal()" 
                            class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle AWS enrollment form submission
    document.getElementById('aws-enrollment-form').addEventListener('submit', handleAWSEnrollment);
}

// Handle AWS enrollment form submission
async function handleAWSEnrollment(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const enrollmentData = {
        name: formData.get('name'),
        email: formData.get('email'),
        age: parseInt(formData.get('age')),
        program_name: formData.get('program_name'),
        program_price: formData.get('program_price'),
        experience: formData.get('experience'),
        program_id: 4 // AWS bundle program ID
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/enroll`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(enrollmentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showSuccessMessage(`Enrollment successful! Welcome to ${enrollmentData.program_name}! 🎉`);
            closeModal();
        } else {
            showErrorMessage(data.error || 'Enrollment failed. Please try again.');
        }
    } catch (error) {
        console.error('AWS Enrollment error:', error);
        showErrorMessage('Network error. Please check your connection and try again.');
    }
}

// Display error message if programs fail to load
function displayProgramsError() {
    console.log('API failed, using fallback data...');
    
    // Fallback programs data
    const fallbackPrograms = [
        {
            id: 1,
            name: "CodeVibe Junior",
            description: "Game-based coding for kids 7-14",
            age_range: "7-14",
            duration: "12 weeks",
            level: "Beginner",
            technologies: ["Scratch", "Python", "Game Development"],
            price: 299
        },
        {
            id: 2,
            name: "Full Stack Bootcamp", 
            description: "Intensive 16-week career-focused program",
            age_range: "18+",
            duration: "16 weeks",
            level: "Intermediate to Advanced",
            technologies: ["React", "Node.js", "Python", "PostgreSQL", "AWS"],
            price: 12999
        },
        {
            id: 3,
            name: "AI & Machine Learning Track",
            description: "Master AI/ML with hands-on projects",
            age_range: "16+",
            duration: "20 weeks", 
            level: "Advanced",
            technologies: ["Python", "TensorFlow", "PyTorch", "OpenAI", "AWS"],
            price: 15999
        },
        {
            id: 4,
            name: "GenAI Mastery Program",
            description: "Code Smarter, Build Faster: Your GenAI Advantage - Master AI-powered development",
            age_range: "16+",
            duration: "14 weeks",
            level: "Intermediate to Advanced", 
            technologies: ["ChatGPT", "GitHub Copilot", "Claude", "Prompt Engineering", "AI-Assisted Coding"],
            price: 2499,
            is_genai: true
        },
        {
            id: 5,
            name: "AI-Powered Full Stack Development",
            description: "Build modern applications with AI assistance and automation",
            age_range: "18+",
            duration: "16 weeks",
            level: "Advanced",
            technologies: ["React", "Node.js", "AI APIs", "Automated Testing", "AI Code Generation"],
            price: 3299,
            is_genai: true
        },
        {
            id: 6,
            name: "Prompt Engineering & AI Integration", 
            description: "Master the art of AI communication and integration",
            age_range: "16+",
            duration: "8 weeks",
            level: "Intermediate",
            technologies: ["Prompt Design", "API Integration", "LangChain", "Vector Databases", "RAG Systems"],
            price: 1899,
            is_genai: true
        },
        {
            id: 7,
            name: "CodeVibe AWS Certifications",
            description: "Complete AWS certification training program - 7 certifications available",
            age_range: "18+",
            duration: "6-12 weeks",
            level: "Intermediate to Advanced",
            technologies: ["AWS Cloud", "Solutions Architecture", "DevOps", "Security", "Machine Learning"],
            price: 1799,
            is_aws_bundle: true,
            certification: "Multiple AWS Certifications Available",
            exam_code: "Various"
        }
    ];
    
    allPrograms = fallbackPrograms;
    setActiveFilter('all');
    displayPrograms(allPrograms);
    
    // Show a subtle notice that we're using fallback data
    const container = document.getElementById('programs-container');
    const notice = document.createElement('div');
    notice.className = 'col-span-full mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-center';
    notice.innerHTML = `
        <i class="fas fa-info-circle text-yellow-600 mr-2"></i>
        <span class="text-yellow-800 text-sm">Programs loaded from cache. For live data, ensure backend is running.</span>
    `;
    container.insertBefore(notice, container.firstChild);
}

// Handle program enrollment
function enrollInProgram(programId) {
    // Create a simple enrollment modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-800 mb-4">Enroll in Program</h3>
            <form id="enrollment-form">
                <input type="hidden" name="program_id" value="${programId}">
                <div class="space-y-4">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" name="name" required 
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" name="email" required 
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-1">Age</label>
                        <input type="number" name="age" required min="5" max="100"
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
                    </div>
                </div>
                <div class="flex gap-4 mt-6">
                    <button type="submit" 
                            class="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
                        Enroll Now
                    </button>
                    <button type="button" onclick="closeModal()" 
                            class="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Handle enrollment form submission
    document.getElementById('enrollment-form').addEventListener('submit', handleEnrollment);
}

// Handle enrollment form submission
async function handleEnrollment(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const enrollmentData = {
        name: formData.get('name'),
        email: formData.get('email'),
        age: parseInt(formData.get('age')),
        program_id: parseInt(formData.get('program_id'))
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/enroll`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(enrollmentData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showSuccessMessage('Enrollment successful! Welcome to CodeVibe Solutions! 🎉');
            closeModal();
        } else {
            showErrorMessage(data.error || 'Enrollment failed. Please try again.');
        }
    } catch (error) {
        console.error('Enrollment error:', error);
        showErrorMessage('Network error. Please check your connection and try again.');
    }
}

// Setup contact form
function setupContactForm() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', handleContactForm);
}

// Handle contact form submission
async function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(contactData)
        });
        
        const data = await response.json();
        
        if (data.success) {
            showSuccessMessage('Thank you for contacting us! We\'ll get back to you soon.');
            e.target.reset();
        } else {
            showErrorMessage(data.error || 'Failed to send message. Please try again.');
        }
    } catch (error) {
        console.error('Contact form error:', error);
        showErrorMessage('Network error. Please check your connection and try again.');
    }
}

// Setup smooth scrolling for navigation links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
}

// Show Why Choose CodeVibe Modal
function showWhyChooseCodeVibe() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="sticky top-0 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-t-lg">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <i class="fas fa-star text-3xl mr-3"></i>
                        <div>
                            <h2 class="text-2xl font-bold">Why Choose CodeVibe Solutions?</h2>
                            <p class="text-purple-100">Discover what makes us different</p>
                        </div>
                    </div>
                    <button onclick="closeModal()" class="text-white hover:text-purple-200 transition">
                        <i class="fas fa-times text-2xl"></i>
                    </button>
                </div>
            </div>
            
            <div class="p-6">
                <div class="grid md:grid-cols-2 gap-8 mb-8">
                    <div class="text-center p-6 bg-purple-50 rounded-lg">
                        <div class="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-gamepad text-2xl text-purple-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-3 text-purple-800">Gamified Learning</h3>
                        <p class="text-gray-600">Earn badges, level up, and make coding fun! Our unique progression system keeps students engaged and motivated throughout their learning journey.</p>
                    </div>
                    
                    <div class="text-center p-6 bg-blue-50 rounded-lg">
                        <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-users text-2xl text-blue-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-3 text-blue-800">Expert Instructors</h3>
                        <p class="text-gray-600">Learn from industry professionals with 5+ years of real-world experience. Our instructors are currently working in top tech companies.</p>
                    </div>
                    
                    <div class="text-center p-6 bg-green-50 rounded-lg">
                        <div class="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-project-diagram text-2xl text-green-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-3 text-green-800">Real Projects</h3>
                        <p class="text-gray-600">Build portfolio-worthy applications that showcase your skills to employers. Every project is based on real-world scenarios and industry needs.</p>
                    </div>
                    
                    <div class="text-center p-6 bg-yellow-50 rounded-lg">
                        <div class="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-briefcase text-2xl text-yellow-600"></i>
                        </div>
                        <h3 class="text-xl font-semibold mb-3 text-yellow-800">Career Support</h3>
                        <p class="text-gray-600">Our graduates work at Amazon, Google, Microsoft, and other leading tech companies. Get the skills and experience needed to join the world's top technology organizations.</p>
                    </div>
                </div>
                
                <div class="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-6 mb-6">
                    <h3 class="text-xl font-bold text-gray-800 mb-4 text-center">
                        <i class="fas fa-trophy mr-2 text-yellow-500"></i>Our Success Metrics
                    </h3>
                    <div class="grid md:grid-cols-4 gap-4 text-center">
                        <div>
                            <div class="text-2xl font-bold text-purple-600">94%</div>
                            <div class="text-sm text-gray-600">Industry Recognition</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-blue-600">92%</div>
                            <div class="text-sm text-gray-600">Certification Pass Rate</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-green-600">$75K+</div>
                            <div class="text-sm text-gray-600">Average Starting Salary</div>
                        </div>
                        <div>
                            <div class="text-2xl font-bold text-orange-600">4.9/5</div>
                            <div class="text-sm text-gray-600">Student Satisfaction</div>
                        </div>
                    </div>
                </div>
                
                <div class="text-center">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">Ready to Start Your Journey?</h3>
                    <button onclick="closeModal(); document.getElementById('programs').scrollIntoView({behavior: 'smooth'})" 
                            class="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition text-lg font-semibold">
                        <i class="fas fa-rocket mr-2"></i>View Our Programs
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Utility functions
function closeModal() {
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        modal.remove();
    }
}

function showSuccessMessage(message) {
    showNotification(message, 'success');
}

function showErrorMessage(message) {
    showNotification(message, 'error');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
    }`;
    notification.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
}