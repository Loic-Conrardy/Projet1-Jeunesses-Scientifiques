// On attend que tout le HTML soit chargé avant d'exécuter le script
document.addEventListener('DOMContentLoaded', function() {

    // --- Logique du Quiz ---

    // 1. On sélectionne le bouton "Voir mon score"
    const boutonSubmit = document.getElementById('quiz-submit');
    
    // 2. On sélectionne la zone où afficher le résultat
    const divResultats = document.getElementById('quiz-resultats');

    // 3. On ajoute un "écouteur d'événement" (un clic) sur le bouton
    boutonSubmit.addEventListener('click', function() {
        let score = 0;
        
        // 4. On vérifie la réponse à la question 1
        const reponseQ1 = document.querySelector('input[name="q1"]:checked');
        if (reponseQ1 && reponseQ1.value === 'eclair') {
            score++; // Ajoute 1 point si la réponse est correcte
        }
        
        // 5. On vérifie la réponse à la question 2
        const reponseQ2 = document.querySelector('input[name="q2"]:checked');
        if (reponseQ2 && reponseQ2.value === 'voldemort') {
            score++; // Ajoute 1 point si la réponse est correcte
        }

        // 6. On affiche le score final dans la zone des résultats
        divResultats.textContent = `Votre score est de : ${score} / 2`;
    });

});
