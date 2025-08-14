console.log("hello world");
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
// Portfolio Filter Feature
const filterButtons = document.querySelectorAll('.portfolio-filter button');
const projects = document.querySelectorAll('.portfolio-project');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        projects.forEach(project => {
            if (filter === 'all' || project.classList.contains(filter)) {
                project.style.display = '';
            } else {
                project.style.display = 'none';
            }
        });
    });
});

// Lightbox Effect for Project Images
const modal = document.createElement('div');
modal.className = 'lightbox-modal';
modal.style.display = 'none';
modal.style.position = 'fixed';
modal.style.top = '0';
modal.style.left = '0';
modal.style.width = '100vw';
modal.style.height = '100vh';
modal.style.background = 'rgba(0,0,0,0.8)';
modal.style.justifyContent = 'center';
modal.style.alignItems = 'center';
modal.style.zIndex = '1000';
modal.innerHTML = `
    <span class="lightbox-close" style="position:absolute;top:20px;right:30px;font-size:2rem;color:#fff;cursor:pointer;">&times;</span>
    <img class="lightbox-img" src="" alt="Project Image" style="max-width:90vw;max-height:80vh;box-shadow:0 0 20px #000;">
`;
document.body.appendChild(modal);

const lightboxImg = modal.querySelector('.lightbox-img');
const closeBtn = modal.querySelector('.lightbox-close');

function openLightbox(src) {
    lightboxImg.src = src;
    modal.style.display = 'flex';
}

function closeLightbox() {
    modal.style.display = 'none';
    lightboxImg.src = '';
}

closeBtn.addEventListener('click', closeLightbox);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeLightbox();
});

// Attach click event to project images
document.querySelectorAll('.portfolio-project img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
        openLightbox(img.src);
    });
});

// Form Validation with Real-Time Feedback
const form = document.querySelector('form');
if (form) {
    const fields = form.querySelectorAll('input, textarea');

    const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
    // Create feedback message element
    let feedbackMsg = document.createElement('div');
    feedbackMsg.className = 'form-feedback';
    feedbackMsg.style.color = 'green';
    feedbackMsg.style.fontSize = '1em';
    feedbackMsg.style.marginTop = '10px';
    feedbackMsg.style.display = 'none';
    
    if(submitBtn) {
        submitBtn.insertAdjacentElement('afterend', feedbackMsg);
    }
    else {
        form.appendChild(feedbackMsg);
    }

    fields.forEach(field => {
        field.addEventListener('input', () => {
            validateField(field);
            feedbackMsg.style.display = 'none';
            
        });
    });

    form.addEventListener('submit', (e) => {
        let valid = true;
        fields.forEach(field => {
            if (!validateField(field)) valid = false;
        });
        if (!valid) {
            e.preventDefault();
            feedbackMsg.textContent = 'Please correct the errors above before submitting.';
            feedbackMsg.style.color = 'red';
            feedbackMsg.style.display = 'block';
        } else {
            // Show success message and optionally clear the form
            e.preventDefault();
            feedbackMsg.textContent = 'Thank you! Your message has been sent.';
            feedbackMsg.style.color = 'green';
            feedbackMsg.style.display = 'block';
            form.reset();
            fields.forEach(field => {
                field.style.borderColor = '';
                let errorElem = field.nextElementSibling;
                if (errorElem && errorElem.classList.contains('form-error')) {
                    errorElem.textContent = '';
                }
            });
        }
    });

    function validateField(field) {
        let valid = true;
        let errorMsg = '';
        if (field.hasAttribute('required') && field.value.trim() === '') {
            valid = false;
            errorMsg = 'This field is required.';
        } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
            valid = false;
            errorMsg = 'Please enter a valid email address.';
        }
        let errorElem = field.nextElementSibling;
        if (!errorElem || !errorElem.classList.contains('form-error')) {
            errorElem = document.createElement('div');
            errorElem.className = 'form-error';
            errorElem.style.color = 'red';
            errorElem.style.fontSize = '0.9em';
            field.parentNode.insertBefore(errorElem, field.nextSibling);
        }
        errorElem.textContent = valid ? '' : errorMsg;
        field.style.borderColor = valid ? '' : 'red';
        return valid;
    }

    
}