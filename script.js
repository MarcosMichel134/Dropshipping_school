// Gestion des boutons d'inscription
document.addEventListener('DOMContentLoaded', function() {
    // Récupération de tous les boutons d'inscription
    const navInscriptionBtn = document.getElementById('nav-inscription');
    const heroInscriptionBtn = document.getElementById('hero-inscription');
    const finalInscriptionBtn = document.getElementById('final-inscription');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Création de l'overlay pour le menu mobile
    const menuOverlay = document.createElement('div');
    menuOverlay.className = 'menu-overlay';
    document.body.appendChild(menuOverlay);
    
    // Fonction pour rediriger vers la page d'inscription
    function redirectToInscription() {
        window.location.href = "inscription.html";
    }
    
    // Ajout des événements aux boutons
    if (navInscriptionBtn) {
        navInscriptionBtn.addEventListener('click', redirectToInscription);
    }
    
    if (heroInscriptionBtn) {
        heroInscriptionBtn.addEventListener('click', redirectToInscription);
    }
    
    if (finalInscriptionBtn) {
        finalInscriptionBtn.addEventListener('click', redirectToInscription);
    }
    
    // Gestion du menu mobile
    function toggleMenu() {
        navLinks.classList.toggle('active');
        menuOverlay.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    }
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', toggleMenu);
        
        // Fermer le menu en cliquant sur l'overlay
        menuOverlay.addEventListener('click', toggleMenu);
        
        // Fermer le menu en cliquant sur un lien
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    toggleMenu();
                }
            });
        });
        
        // Fermer le menu avec la touche Échap
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('active')) {
                toggleMenu();
            }
        });
        
        // Ajuster le menu lors du redimensionnement
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768) {
                navLinks.classList.remove('active');
                menuOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Animation des cartes au défilement
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const featureCards = document.querySelectorAll('.feature-card');
    const choiceCards = document.querySelectorAll('.choice');
    
    featureCards.forEach(card => observer.observe(card));
    choiceCards.forEach(card => observer.observe(card));
    
    // Compte à rebours pour les places disponibles (effet psychologique)
    let placesLeft = 10;
    const placesElements = document.querySelectorAll('.places-left strong');
    
    // Simuler la diminution des places disponibles au fil du temps
    function updatePlaces() {
        if (placesLeft > 3) {
            // Réduire aléatoirement le nombre de places
            const reduction = Math.random() < 0.3 ? 1 : 0;
            placesLeft -= reduction;
            
            if (placesElements.length > 0 && reduction > 0) {
                placesElements.forEach(element => {
                    element.textContent = `${placesLeft} places`;
                    
                    // Ajouter une animation
                    element.parentElement.style.backgroundColor = 'rgba(230, 57, 70, 0.3)';
                    setTimeout(() => {
                        element.parentElement.style.backgroundColor = 'rgba(230, 57, 70, 0.2)';
                    }, 500);
                });
            }
        }
    }
    
    // Mettre à jour toutes les 30 secondes
    setInterval(updatePlaces, 30000);
    
    // Smooth scroll pour les ancres
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href !== 'javascript:void(0)') {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});