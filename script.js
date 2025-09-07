document.addEventListener("DOMContentLoaded", function() {
    const accueilDiv = document.querySelector('section:nth-of-type(2) div');
    accueilDiv.style.opacity = 0;
    accueilDiv.style.transform = "translateX(-60px)";
    setTimeout(() => {
        accueilDiv.style.transition = "opacity 1s, transform 1s";
        accueilDiv.style.opacity = 1;
        accueilDiv.style.transform = "translateX(0)";
    }, 300);
});

// animation progression

// document.addEventListener("DOMContentLoaded", function() {
//     const progresses = document.querySelectorAll('section:nth-of-type(5) progress');
//     progresses.forEach(progress => {
//         let target = parseInt(progress.getAttribute('value'));
//         let current = 0;
//         progress.value = current;
//         let interval = setInterval(() => {
//             if (current < target) {
//                 current++;
//                 progress.value = current;
//             } else {
//                 clearInterval(interval);
//             }
//         }, 15); // vitesse de l'animation
//     });
// });

document.addEventListener("DOMContentLoaded", function() {
    const sectionCompetences = document.querySelector('section:nth-of-type(5)');
    const progresses = sectionCompetences.querySelectorAll('progress');
    let animated = false;

    function animateProgress() {
        if (animated) return; // éviter de relancer l'animation
        progresses.forEach(progress => {
            let target = parseInt(progress.getAttribute('value'));
            let current = 0;
            progress.value = current;
            let interval = setInterval(() => {
                if (current < target) {
                    current++;
                    progress.value = current;
                } else {
                    clearInterval(interval);
                }
            }, 15);
        });
        animated = true;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgress();
            }
        });
    }, { threshold: 0.3 });

    observer.observe(sectionCompetences);
});

// formulaire de contact
document.addEventListener("DOMContentLoaded", function() {
    // ...existing code...

    // Gestion du formulaire de contact
    const form = document.querySelector('section:nth-of-type(6) form');
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Empêche le rechargement

        // Récupère les valeurs
        const surname = form.querySelector('#surname').value;
        const name = form.querySelector('#name').value;
        const sujet = form.querySelector('#sujet').value;
        const message = form.querySelector('#message').value;

        // Ici tu pourrais envoyer les infos à un serveur avec fetch/AJAX

        // Création du popup
        let popup = document.createElement('div');
        popup.textContent = "Message envoyé avec succès !";
        popup.style.position = "fixed";
        popup.style.top = "20%";
        popup.style.left = "25%";
        popup.style.transform = "translate(-50%, -50%)";
        popup.style.background = "#00E0C1";
        popup.style.color = "#fff";
        popup.style.padding = "22px 38px";
        popup.style.borderRadius = "16px";
        popup.style.fontSize = "2em";
        popup.style.zIndex = "9999";
        popup.style.boxShadow = "0 8px 32px rgba(0,0,0,0.2)";
        document.body.appendChild(popup);

        // Retire le popup après 2,5 secondes
        setTimeout(() => {
            popup.remove();
            form.reset();
        }, 2500);
    });
});