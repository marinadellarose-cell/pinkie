// ==========================================
// 1. INITIALISATION DES VARIABLES & ÉTAT
// ==========================================
let gameState = {
    playerSkin: null,
    personality: null,
    scores: { analytic: 0, empathic: 0, impulsive: 0 },
    affinity: { elias: 0, soren: 0, kael: 0 },
    currentLevel: "start",
    hasKey: false,
    hasOnyx: false,
    hasFolder: true,
    chosenBoy: null
};

function finalizePersonality() {
    const s = gameState.scores;
    if (s.analytic >= s.empathic && s.analytic >= s.impulsive) {
        gameState.personality = "Analytique";
    } else if (s.empathic >= s.analytic && s.empathic >= s.impulsive) {
        gameState.personality = "Empathique";
    } else {
        gameState.personality = "Impulsive";
    }
    console.log("Personnalité définie : " + gameState.personality);
}

// ==========================================
// 2. DICTIONNAIRE DU SCÉNARIO (L'HISTOIRE)
// ==========================================
const storyData = {
    "start": {
        text: "Le hurlement lugubre de la sirène du ferry te tire d'un sommeil agité. Dans le reflet de la vitre, un visage te dévisage. À quoi ressembles-tu ?",
        bg: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31",
        options: [
            { text: "Une jeune femme noire.", nextIndex: "quiz_1", action: () => gameState.playerSkin = "black" },
            { text: "Une jeune femme métisse.", nextIndex: "quiz_1", action: () => gameState.playerSkin = "mixed" },
            { text: "Une jeune femme blanche.", nextIndex: "quiz_1", action: () => gameState.playerSkin = "white" }
        ]
    },
    "quiz_1": {
        text: "Tu remarques une enveloppe scellée sur tes genoux. Que fais-tu ?",
        bg: "https://images.unsplash.com/photo-1516414447565-b14be0adc13e",
        options: [
            { text: "L'ouvrir méticuleusement.", nextIndex: "quiz_2", action: () => gameState.scores.analytic++ },
            { text: "La glisser dans ta poche.", nextIndex: "quiz_2", action: () => gameState.scores.empathic++ },
            { text: "La déchirer d'un coup sec.", nextIndex: "quiz_2", action: () => gameState.scores.impulsive++ }
        ]
    },
    "quiz_2": {
        text: "Les passagers te lancent des regards furtifs. Ta réaction ?",
        bg: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
        options: [
            { text: "Étudier leurs expressions.", nextIndex: "quiz_3", action: () => gameState.scores.analytic++ },
            { text: "Leur adresser un sourire.", nextIndex: "quiz_3", action: () => gameState.scores.empathic++ },
            { text: "Les fixer ouvertement.", nextIndex: "quiz_3", action: () => gameState.scores.impulsive++ }
        ]
    },
    "quiz_3": {
        text: "Un matelot te bouscule violemment sans s'excuser.",
        bg: "https://images.unsplash.com/photo-1505672678657-cc7037095e60",
        options: [
            { text: "Vérifier ton sac.", nextIndex: "quiz_4", action: () => gameState.scores.analytic++ },
            { text: "Ramasser tes affaires en silence.", nextIndex: "quiz_4", action: () => gameState.scores.empathic++ },
            { text: "Lui crier après.", nextIndex: "quiz_4", action: () => gameState.scores.impulsive++ }
        ]
    },
    "quiz_4": {
        text: "L'Institut des Murmures approche. Tu ressens une panique monter.",
        bg: "https://images.unsplash.com/photo-1455390582262-044cdead277a",
        options: [
            { text: "Rationnaliser la situation.", nextIndex: "quiz_5", action: () => gameState.scores.analytic++ },
            { text: "Te répéter que tu vas t'en sortir.", nextIndex: "quiz_5", action: () => gameState.scores.empathic++ },
            { text: "Transformer cette peur en rage.", nextIndex: "quiz_5", action: () => gameState.scores.impulsive++ }
        ]
    },
    "quiz_5": {
        text: "Elias t'attend sur le quai. Avant de descendre, tu te dis :",
        bg: "https://images.unsplash.com/photo-1439791735237-742be2a53711",
        options: [
            { text: "Prudence (Analytique).", nextIndex: "ep1_1", action: () => { gameState.scores.analytic++; finalizePersonality(); } },
            { text: "Espoir (Empathique).", nextIndex: "ep1_1", action: () => { gameState.scores.empathic++; finalizePersonality(); } },
            { text: "Défi (Impulsive).", nextIndex: "ep1_1", action: () => { gameState.scores.impulsive++; finalizePersonality(); } }
        ]
    }
};

// --- AJOUT DES ÉPISODES SUIVANTS ---
Object.assign(storyData, {
    "ep1_1": {
        text: "Elias s'approche. 'Tu es vraiment revenue... Prête à affronter tes fantômes ?'",
        bg: "https://images.unsplash.com/photo-1499118001602-98442b100918",
        options: [
            { text: "L'observer en silence.", nextIndex: "ep1_2", action: () => { gameState.affinity.elias += 2; } },
            { text: "Avouer ta terreur.", nextIndex: "ep1_2", action: () => { gameState.affinity.elias += 5; } },
            { text: "Répliquer sèchement.", nextIndex: "ep1_2", action: () => { gameState.affinity.elias -= 2; } }
        ]
    },
    "ep1_2": {
        text: "Elias te tend ton sac : 'Tu te souviens de notre promesse ?'",
        bg: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        options: [
            { text: "Bluffer : 'Je n'ai rien oublié.'", nextIndex: "ep1_3" },
            { text: "Avouer l'amnésie.", nextIndex: "ep1_3", action: () => { gameState.affinity.elias += 5; } },
            { text: "L'envoyer balader.", nextIndex: "ep1_3" }
        ]
    },
    "ep1_3": {
        text: "Soren surgit et te bouscule : 'Tiens, la petite pyromane est de retour.'",
        bg: "https://images.unsplash.com/photo-1519074063297-40515b850550",
        options: [
            { text: "L'ignorer froidement.", nextIndex: "ep1_4" },
            { text: "Lui demander pourquoi il te hait.", nextIndex: "ep1_4" },
            { text: "Le repousser fermement.", nextIndex: "ep1_4", action: () => { gameState.affinity.soren += 5; } }
        ]
    },
    "ep1_4": {
        text: "Tu trouves une clé en argent au sol. 'Ne fais confiance à personne'.",
        bg: "https://images.unsplash.com/photo-1512314889357-e157c22f938d",
        options: [
            { text: "La cacher.", nextIndex: "ep1_5", action: () => { gameState.hasKey = true; } },
            { text: "La montrer à Elias.", nextIndex: "ep1_5", action: () => { gameState.affinity.elias += 5; } },
            { text: "Appeler Soren pour lui rendre.", nextIndex: "ep1_5" }
        ]
    },
    "ep1_5": {
        text: "C'est le soir. Avec qui veux-tu passer du temps ?",
        bg: "https://images.unsplash.com/photo-1521747116042-5a810fda9664",
        options: [
            { text: "Rejoindre Elias.", nextIndex: "ep2_1" },
            { text: "Suivre Soren.", nextIndex: "ep2_1" },
            { text: "Rester seule.", nextIndex: "ep2_1" }
        ]
    },
    "ep2_1": {
        text: "La nuit tombe. Tu sens un regard pesant sur toi. Soudain, les lumières vacillent.",
        bg: "https://images.unsplash.com/photo-1497366216548-37526070297c",
        options: [
            { text: "Analyser les ombres.", nextIndex: "ep2_2", action: () => gameState.scores.analytic++ },
            { text: "Demander si quelqu'un est là.", nextIndex: "ep2_2", action: () => gameState.scores.empathic++ },
            { text: "Saisir un objet.", nextIndex: "ep2_2", action: () => gameState.scores.impulsive++ }
        ]
    },
    "ep2_2": {
        text: "Tu croises Kaël. 'Tu as l'odeur de la cendre,' dit-il en dessinant.",
        bg: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78",
        options: [
            { text: "Lui demander son nom.", nextIndex: "ep2_3", action: () => gameState.affinity.kael += 2 },
            { text: "Regarder son dessin.", nextIndex: "ep2_3", action: () => gameState.affinity.kael += 5 },
            { text: "Lui arracher son carnet.", nextIndex: "ep2_3", action: () => gameState.affinity.kael -= 2 }
        ]
    },
    "ep2_3": {
        text: "Ta chambre a été fouillée. Une photo mutilée est sur ton lit. 'Ne reviens pas'.",
        bg: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
        options: [
            { text: "Cacher la photo.", nextIndex: "ep2_4" },
            { text: "Pleurer de peur.", nextIndex: "ep2_4" },
            { text: "Sortir traquer l'intrus.", nextIndex: "ep2_4" }
        ]
    },
    "ep2_4": {
        text: "En classe, le professeur Valerius te questionne sur les traîtres.",
        bg: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173",
        options: [
            { text: "Répondre logiquement.", nextIndex: "ep2_5" },
            { text: "Avouer ton ignorance.", nextIndex: "ep2_5" },
            { text: "Provoquer le professeur.", nextIndex: "ep2_5" }
        ]
    },
    "ep2_5": {
        text: "Elias veut la clé : 'Donne-la-moi pour ta protection.'",
        bg: "https://images.unsplash.com/photo-1516414447565-b14be0adc13e",
        options: [
            { text: "Lui donner.", nextIndex: "ep3_1", action: () => { gameState.hasKey = false; gameState.affinity.elias += 10; } },
            { text: "Mentir.", nextIndex: "ep3_1", action: () => { gameState.hasKey = true; } },
            { text: "L'utiliser ensemble.", nextIndex: "ep3_1", action: () => { gameState.affinity.elias += 5; } }
        ]
    },
    "ep3_1": {
        text: "Kaël t'aide à entrer dans le bureau du Directeur. 'Tu me devras une vérité.'",
        bg: "https://images.unsplash.com/photo-1509564324749-411eb3c0683a",
        options: [
            { text: "Accepter.", nextIndex: "ep3_2" },
            { text: "Lui demander pourquoi.", nextIndex: "ep3_2", action: () => gameState.affinity.kael += 5 },
            { text: "Refuser.", nextIndex: "ep3_2" }
        ]
    },
    "ep3_2": {
        text: "Tu découvres que tu as consenti à l'effacement de ta propre mémoire.",
        bg: "https://images.unsplash.com/photo-1587326442646-60840b2a33eb",
        options: [
            { text: "Chercher la cause.", nextIndex: "ep3_3" },
            { text: "Paniquer.", nextIndex: "ep3_3" },
            { text: "Frapper le bureau.", nextIndex: "ep3_3" }
        ]
    },
    "ep3_3": {
        text: "Soren arrive. 'Lyra... Tu as osé oublier ce que tu lui as fait ?'",
        bg: "https://images.unsplash.com/photo-1542385151-efd9000785a0",
        options: [
            { text: "Le menacer.", nextIndex: "ep4_1" },
            { text: "Le supplier.", nextIndex: "ep4_1", action: () => gameState.affinity.soren += 5 },
            { text: "Lui jeter le dossier.", nextIndex: "ep4_1" }
        ]
    },
    "ep4_1": {
        text: "Alarme ! Les gardes arrivent. Soren est sous le choc.",
        bg: "https://images.unsplash.com/photo-1541336032412-2048a678540d",
        options: [
            { text: "Le tirer par le bras.", nextIndex: "ep4_2" },
            { text: "Prendre sa main.", nextIndex: "ep4_2", action: () => gameState.affinity.soren += 5 },
            { text: "L'abandonner.", nextIndex: "ep4_2" }
        ]
    },
    "ep4_2": {
        text: "Kaël te montre une photo : Elias était intime avec Lyra. Il t'a menti.",
        bg: "https://images.unsplash.com/photo-1518063319789-7217e6706b04",
        options: [
            { text: "Cacher la photo.", nextIndex: "ep5_1" },
            { text: "Pleurer.", nextIndex: "ep5_1", action: () => gameState.affinity.kael += 5 },
            { text: "Vouloir confronter Elias.", nextIndex: "ep5_1" }
        ]
    },
    "ep5_1": {
        text: "Elias avoue : Lyra a provoqué l'incendie, il a voulu te sauver.",
        bg: "https://images.unsplash.com/photo-1585320806297-9794b3e4ce11",
        options: [
            { text: "Le croire.", nextIndex: "ep5_2" },
            { text: "Le frapper.", nextIndex: "ep5_2" },
            { text: "Partir.", nextIndex: "ep5_2" }
        ]
    },
    "ep5_2": {
        text: "Flashback : Une main avec une bague en Onyx t'a forcée à mettre le feu.",
        bg: "https://images.unsplash.com/photo-1485594050903-8e8ee7b071a8",
        options: [
            { text: "Chercher le visage.", nextIndex: "ep6_1" },
            { text: "Hurler.", nextIndex: "ep6_1" },
            { text: "Lutter.", nextIndex: "ep6_1" }
        ]
    },
    "ep6_1": {
        text: "Le Bal commence. Elias accuse Soren d'avoir la bague. Kaël dit non.",
        bg: "https://images.unsplash.com/photo-1561912734-7740e74f63c8",
        options: [
            { text: "Croire Elias.", nextIndex: "ep7_1" },
            { text: "Croire Kaël.", nextIndex: "ep7_1" },
            { text: "Douter des deux.", nextIndex: "ep7_1" }
        ]
    },
    "ep7_1": {
        text: "Tu trouves la bague chez Soren ! 'C'est un piège d'Elias !' dit Soren.",
        bg: "https://images.unsplash.com/photo-1512314889357-e157c22f938d",
        options: [
            { text: "Garder la bague.", nextIndex: "ep7_2" },
            { text: "La rendre à Soren.", nextIndex: "ep7_2", action: () => gameState.affinity.soren += 10 },
            { text: "La jeter.", nextIndex: "ep7_2" }
        ]
    },
    "ep7_2": {
        text: "Les gardes arrivent. Soren se sacrifie pour ta fuite.",
        bg: "https://images.unsplash.com/photo-1509248961158-e54f6934749c",
        options: [
            { text: "Lui promettre de revenir.", nextIndex: "ep8_1", action: () => gameState.affinity.soren += 10 },
            { text: "Lui donner le dossier.", nextIndex: "ep8_1" },
            { text: "Partir.", nextIndex: "ep8_1" }
        ]
    },
    "ep8_1": {
        text: "Le journal de Lyra révèle que le Directeur l'a tuée en se servant de toi.",
        bg: "https://images.unsplash.com/photo-1519074002996-a69e7ac46a42",
        options: [
            { text: "Le détruire.", nextIndex: "ep9_1" },
            { text: "Pleurer Lyra.", nextIndex: "ep9_1" },
            { text: "Brûler l'Institut.", nextIndex: "ep9_1" }
        ]
    },
    "ep9_1": {
        text: "Assaut final sur l'Aile Nord. Elias finit par vous ouvrir la porte.",
        bg: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d",
        options: [
            { text: "Sauver Soren.", nextIndex: "ep9_2" },
            { text: "Pardonner Elias.", nextIndex: "ep9_2", action: () => gameState.affinity.elias += 10 },
            { text: "Attaquer le Directeur.", nextIndex: "ep9_2" }
        ]
    },
    "ep9_2": {
        text: "Le Directeur veut effacer Soren ! Tu dois briser la machine !",
        bg: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28",
        options: [
            { text: "Fracasser la vitre.", nextIndex: "ep10_1" },
            { text: "Utiliser l'Onyx.", nextIndex: "ep10_1" },
            { text: "T'électrocuter.", nextIndex: "ep10_1" }
        ]
    },
    "ep10_1": {
        text: "La machine explose. Le Directeur est arrêté. Vers qui vas-tu ?",
        bg: "https://images.unsplash.com/photo-1499118001602-98442b100918",
        options: [
            { text: "Soren.", nextIndex: "epilogue_soren" },
            { text: "Kaël.", nextIndex: "epilogue_kael" },
            { text: "Elias.", nextIndex: "epilogue_elias" }
        ]
    },
    "epilogue_soren": {
        text: "Soren te serre contre lui. 'On reconstruira tout ensemble.' FIN.",
        bg: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2",
        options: [{ text: "Rejouer", nextIndex: "start", action: () => location.reload() }]
    },
    "epilogue_kael": {
        text: "Kaël sourit : 'Plus de monstres à peindre, petite flamme.' FIN.",
        bg: "https://images.unsplash.com/photo-1495555687398-3f50d6e79e1e",
        options: [{ text: "Rejouer", nextIndex: "start", action: () => location.reload() }]
    },
    "epilogue_elias": {
        text: "Elias murmure : 'Je te prouverai ma valeur chaque jour.' FIN.",
        bg: "https://images.unsplash.com/photo-1520113412448-18e545bb627b",
        options: [{ text: "Rejouer", nextIndex: "start", action: () => location.reload() }]
    }
});

// ==========================================
// 3. MOTEUR D'AFFICHAGE DU JEU
// ==========================================
const gameContainer = document.getElementById('game-container');
const storyText = document.getElementById('story-text');
const choicesContainer = document.getElementById('choices-container');

function renderLevel(levelIndex) {
    const level = storyData[levelIndex];
    if (!level) return;

    gameContainer.style.backgroundImage = `url('${level.bg}')`;
    storyText.innerText = level.text;
    choicesContainer.innerHTML = '';

    level.options.forEach(option => {
        const button = document.createElement('button');
        button.innerText = option.text;
        button.className = 'choice-button';
        button.onclick = () => {
            if (option.action) option.action();
            gameState.currentLevel = option.nextIndex;
            renderLevel(gameState.currentLevel);
        };
        choicesContainer.appendChild(button);
    });
}

window.onload = () => renderLevel(gameState.currentLevel);