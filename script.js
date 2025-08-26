// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const conversionStatus = document.getElementById('conversionStatus');

// File Upload Handling
fileInput.addEventListener('change', handleFileSelect);

// Drag and Drop Functionality
uploadArea.addEventListener('dragover', handleDragOver);
uploadArea.addEventListener('dragleave', handleDragLeave);
uploadArea.addEventListener('drop', handleDrop);

// Click to upload
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// File Selection Handler
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

// Drag Over Handler
function handleDragOver(event) {
    event.preventDefault();
    uploadArea.classList.add('dragover');
}

// Drag Leave Handler
function handleDragLeave(event) {
    event.preventDefault();
    uploadArea.classList.remove('dragover');
}

// Drop Handler
function handleDrop(event) {
    event.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
            file.name.endsWith('.docx')) {
            processFile(file);
        } else {
            showError('Please select a valid DOCX file.');
        }
    }
}

// Process File
function processFile(file) {
    // Validate file type
    if (!file.name.endsWith('.docx')) {
        showError('Please select a valid DOCX file.');
        return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
        showError('File size must be less than 10MB.');
        return;
    }

    // Show conversion status
    showConversionStatus();
    
    // Simulate conversion process (in a real app, this would call your backend API)
    setTimeout(() => {
        // For demo purposes, we'll simulate a successful conversion
        simulateConversion(file);
    }, 2000);
}

// Show Conversion Status
function showConversionStatus() {
    uploadArea.style.display = 'none';
    conversionStatus.style.display = 'block';
}

// Hide Conversion Status
function hideConversionStatus() {
    uploadArea.style.display = 'block';
    conversionStatus.style.display = 'none';
}

// Simulate Conversion (Replace with actual API call)
function simulateConversion(file) {
    // Create a download link for demo purposes
    const downloadLink = document.createElement('a');
    downloadLink.href = '#';
    downloadLink.download = file.name.replace('.docx', '.pdf');
    downloadLink.innerHTML = `
        <div class="status-content">
            <i class="fas fa-check-circle" style="color: #10b981;"></i>
            <h3>Conversion Complete!</h3>
            <p>Your PDF is ready for download.</p>
            <button class="upload-btn" onclick="downloadFile('${file.name}')">Download PDF</button>
        </div>
    `;
    
    conversionStatus.innerHTML = '';
    conversionStatus.appendChild(downloadLink);
}

// Download File (Demo function)
function downloadFile(filename) {
    // In a real application, this would download the actual converted PDF
    // For demo purposes, we'll show a message
    alert(`In a real application, this would download: ${filename.replace('.docx', '.pdf')}`);
    
    // Reset the form
    resetForm();
}

// Reset Form
function resetForm() {
    fileInput.value = '';
    hideConversionStatus();
    
    // Reset upload area content
    uploadArea.innerHTML = `
        <div class="upload-content">
            <i class="fas fa-cloud-upload-alt"></i>
            <h3>Drop your DOCX file here</h3>
            <p>or click to browse</p>
            <input type="file" id="fileInput" accept=".docx" hidden>
            <button class="upload-btn" onclick="document.getElementById('fileInput').click()">Upload & Convert</button>
        </div>
    `;
    
    // Reattach event listeners
    fileInput.addEventListener('change', handleFileSelect);
}

// Show Error Message
function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <div class="status-content">
            <i class="fas fa-exclamation-triangle" style="color: #ef4444;"></i>
            <p>${message}</p>
            <button class="upload-btn" onclick="resetForm()">Try Again</button>
        </div>
    `;
    
    conversionStatus.innerHTML = '';
    conversionStatus.appendChild(errorDiv);
    showConversionStatus();
}

// Smooth Scrolling for Navigation Links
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

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Add fade-in animation to sections on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// File size formatter
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Add loading animation
function addLoadingAnimation() {
    const loadingSpinner = document.createElement('div');
    loadingSpinner.className = 'loading-spinner';
    loadingSpinner.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
    document.body.appendChild(loadingSpinner);
}

// Remove loading animation
function removeLoadingAnimation() {
    const loadingSpinner = document.querySelector('.loading-spinner');
    if (loadingSpinner) {
        loadingSpinner.remove();
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    console.log('DocToPDF Converter initialized');
    
    // Add any initialization code here
    // For example, checking if the user has previously used the tool
    const lastVisit = localStorage.getItem('lastVisit');
    if (lastVisit) {
        console.log('Welcome back! Last visit:', new Date(parseInt(lastVisit)));
    }
    localStorage.setItem('lastVisit', Date.now().toString());
});

// Error handling for file operations
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
    showError('An unexpected error occurred. Please try again.');
});

// Add keyboard navigation support
document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && document.activeElement === uploadArea) {
        fileInput.click();
    }
});

// Add accessibility improvements
uploadArea.setAttribute('role', 'button');
uploadArea.setAttribute('tabindex', '0');
uploadArea.setAttribute('aria-label', 'Upload DOCX file for conversion');

// Add file validation feedback
function validateFile(file) {
    const errors = [];
    
    if (!file.name.endsWith('.docx')) {
        errors.push('File must be a DOCX document');
    }
    
    if (file.size > 10 * 1024 * 1024) {
        errors.push('File size must be less than 10MB');
    }
    
    return errors;
}
