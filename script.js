document.addEventListener('DOMContentLoaded', () => {
    // Tabs Functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding tab pane
            const tabId = btn.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // Accordion Functionality
    const accordions = document.querySelectorAll('.accordion-item');

    accordions.forEach(acc => {
        acc.querySelector('.accordion-header').addEventListener('click', () => {
            // Close other open accordions
            accordions.forEach(item => {
                if (item !== acc) {
                    item.classList.remove('active');
                    item.querySelector('.accordion-content').style.maxHeight = null;
                }
            });

            // Toggle current accordion
            acc.classList.toggle('active');
            const content = acc.querySelector('.accordion-content');
            if (acc.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // Scroll Animations
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Active Pauses Logic
    const pauseModal = document.getElementById('pause-modal');
    const startPauseBtn = document.getElementById('start-pauses-btn');
    const closeModal = document.querySelector('.close-modal');
    const exerciseTitle = document.getElementById('exercise-title');
    const exerciseDesc = document.getElementById('exercise-desc');
    const timerDisplay = document.getElementById('timer');
    const progressBar = document.getElementById('pause-progress');
    const exerciseImg = document.getElementById('exercise-img');

    const exercises = [
        {
            title: "Relajación Cervical",
            desc: "Inhala profundo y deja caer suavemente tu cabeza hacia un lado. Siente el estiramiento.",
            time: 15,
            img: "https://source.unsplash.com/featured/?neck,yoga,relax"
        },
        {
            title: "Apertura de Hombros",
            desc: "Entrelaza tus manos atrás y abre el pecho. Respira calmadamente.",
            time: 20,
            img: "https://source.unsplash.com/featured/?yoga,shoulder,stretch"
        },
        {
            title: "Estiramiento de Muñecas",
            desc: "Extiende tu brazo y suavemente flexiona tus dedos hacia atrás. Sin forzar.",
            time: 20,
            img: "https://source.unsplash.com/featured/?yoga,hands,mudra"
        },
        {
            title: "Liberación de Espalda",
            desc: "Inclínate suavemente hacia adelante, dejando caer tus brazos y relajando la espalda.",
            time: 20,
            img: "https://source.unsplash.com/featured/?yoga,forward,fold"
        },
        {
            title: "Estiramiento de Piernas",
            desc: "De pie, sujeta tu empeine y lleva el talón al glúteo. Mantén el equilibrio.",
            time: 20,
            img: "https://source.unsplash.com/featured/?yoga,standing,balance"
        },
        {
            title: "Momento de Calma",
            desc: "Cierra los ojos. Inhala en 4 tiempos, exhala en 4 tiempos.",
            time: 15,
            img: "https://source.unsplash.com/featured/?meditation,peaceful"
        },
        {
            title: "¡Sesión Completada!",
            desc: "Has dedicado un momento para tu bienestar. Continúa tu día con energía renovada.",
            time: 3,
            img: ""
        }
    ];

    let currentExercise = 0;
    let timerInterval;

    if (startPauseBtn) {
        startPauseBtn.addEventListener('click', () => {
            pauseModal.classList.add('active');
            currentExercise = 0;
            runExercise(currentExercise);
        });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            pauseModal.classList.remove('active');
            clearInterval(timerInterval);
        });
    }

    function runExercise(index) {
        if (index >= exercises.length) {
            setTimeout(() => {
                pauseModal.classList.remove('active');
            }, 2000);
            return;
        }

        const exercise = exercises[index];
        exerciseTitle.textContent = exercise.title;
        exerciseDesc.textContent = exercise.desc;

        if (exercise.img) {
            exerciseImg.src = exercise.img;
            exerciseImg.style.display = 'block';
        } else {
            exerciseImg.style.display = 'none';
        }

        let timeLeft = exercise.time;
        timerDisplay.textContent = timeLeft;
        progressBar.style.width = '0%';

        clearInterval(timerInterval);

        const totalTime = exercise.time;

        timerInterval = setInterval(() => {
            timeLeft--;
            timerDisplay.textContent = timeLeft;

            const progress = ((totalTime - timeLeft) / totalTime) * 100;
            progressBar.style.width = `${progress}%`;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                currentExercise++;
                runExercise(currentExercise);
            }
        }, 1000);
    }
});
