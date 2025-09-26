(function QCM() {
    let competences = [
        {code: 'C1', label:'Maquettage : Maquetter une application'},
        {code: 'C2', label:'HTML/CSS : Réaliser une interface utilisateur web statique et adaptable'},
        {code: 'C3', label:'JS : Développer une interface utilisateur web dynamique'},
        {code: 'C4', label:'CMS : Réaliser une interface utilisateur avec une solution de gestion de contenu ou e-commerce'},
        {code: 'C5', label:'SQL : Créer une base de données - niveau 1'},
        {code: 'C6', label:'AccèsBDD : Développer les composants d’accès aux données - niveau 1'},
        {code: 'C7', label:'PHP : Développer la partie back-end d’une application web ou web mobile - niveau 1'},
        {code: 'C8', label:'FrameworkJS : Framework FrontEnd (React, VueJs...)'}  
    ];

    let rounds = 8;
    let attempts = 2;
    let score = 0;

    console.log('--- Jeux des compétences (système canadien) ---');

    for (let q = 1; q <= rounds; q++) {
        let idx = Math.floor(Math.random() * competences.length);
        let item = competences[idx];
        let answered = false;

        for (let a = 1; a <= attempts; a++) {
            
            let promptText = 'Question ' + q + '/' + rounds
                + '\nQuel est le code pour: "' + item.label + '"\n'
                + '(ex: C1, C2, ..., C8) - tentative ' + a + '/' + attempts
                + '\n⚠️ Attention: si tu te trompes, -2 points'
                + '\n(Annuler pour quitter)';

            let ans = prompt(promptText);

            if (ans === null) { 
                console.log('Jeu interrompu par l\'utilisateur.');
                console.log('Score final:', score);
                return; 
            }

            ans = ans.trim().toUpperCase();

            if (ans === item.code) {
                let points = 10 + (a === 1 ? 2 : 0); 
                score += points;
                console.log('✅ Correct! +' + points + ' points. (' + item.code + ' = ' + item.label + ')');
                answered = true;
                break;
            } else {
                score -= 2;
                console.log('❌ Faux. -2 points');
            }
        }

        if (!answered) {
            console.log('👉 La bonne réponse était: ' + item.code + ' -> ' + item.label);
        }

        console.log('Score actuel:', score);
        console.log('-----------------------------');
    }

    console.log('--- Fin du jeu ---');
    console.log('Score final:', score);
})();



    