document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Cubos 3D Flotantes
    const container = document.getElementById('cubeContainer');
    if (container) {
        const cubeCount = 12;
        for (let i = 0; i < cubeCount; i++) {
            const cube = document.createElement('div');
            cube.className = 'cube';
            const size = Math.floor(Math.random() * 50) + 30;
            const left = Math.floor(Math.random() * 90) + 5;
            const duration = Math.floor(Math.random() * 12) + 14;
            const delay = Math.floor(Math.random() * 10);

            cube.style.width = `${size}px`;
            cube.style.height = `${size}px`;
            cube.style.left = `${left}%`;
            cube.style.animationDuration = `${duration}s`;
            cube.style.animationDelay = `${delay}s`;

            container.appendChild(cube);
        }
    }

    // 2. Filtro interactivo de Tech Stack
    const skillFilters = document.querySelectorAll('#skillFilters .filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    skillFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            skillFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            skillCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 3. Filtro interactivo de Proyectos Hexagonales
    const projectFilters = document.querySelectorAll('#projectFilters .filter-btn');
    const hexItems = document.querySelectorAll('.hex-item');

    projectFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilters.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            hexItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // 4. Modal de Resume / CV
    const resumeModal = document.getElementById('resumeModal');
    const btnResume = document.getElementById('btnResume');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnCloseModalBottom = document.getElementById('btnCloseModalBottom');

    const openModal = () => resumeModal.classList.add('active');
    const closeModal = () => resumeModal.classList.remove('active');

    if (btnResume) btnResume.addEventListener('click', openModal);
    if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
    if (btnCloseModalBottom) btnCloseModalBottom.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        if (e.target === resumeModal) closeModal();
    });

    // 5. Botón Copiar Correo al Portapapeles
    const btnCopy = document.getElementById('btnCopyEmail');
    const emailValue = document.getElementById('emailValue')?.innerText;

    if (btnCopy && emailValue) {
        btnCopy.addEventListener('click', () => {
            navigator.clipboard.writeText(emailValue).then(() => {
                btnCopy.innerHTML = '<span class="material-symbols-outlined">check</span> ¡Copiado!';
                setTimeout(() => {
                    btnCopy.innerHTML = '<span class="material-symbols-outlined">content_copy</span> Copiar';
                }, 2000);
            });
        });
    }

    // 6. Envió de Formulario
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('inputName').value;
            alert(`¡Gracias por tu mensaje, ${name}! Julian te responderá en breve.`);
            contactForm.reset();
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const btnCopy = document.getElementById('btnCopyEmail');
    const emailToCopy = 'cinthya.suarez.ce@usb.edu.mx';

    if (btnCopy) {
        btnCopy.addEventListener('click', async () => {
            try {
                // Copiar el texto al portapapeles
                await navigator.clipboard.writeText(emailToCopy);

                // Cambiar el contenido del botón temporalmente
                btnCopy.innerHTML = '<span class="material-symbols-outlined">check</span> ¡Copiado!';
                btnCopy.classList.add('copied');

                // Restaurar el estado original después de 2 segundos
                setTimeout(() => {
                    btnCopy.innerHTML = '<span class="material-symbols-outlined">content_copy</span> Copiar';
                    btnCopy.classList.remove('copied');
                }, 2000);

            } catch (err) {
                console.error('Error al copiar al portapapeles: ', err);
            }
        });
    }
});