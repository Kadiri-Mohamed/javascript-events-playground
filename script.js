// Données des événements disponibles
const eventsData = [
    {
        id: 'click',
        name: 'Click',
        description: 'Se déclenche lorsqu\'un élément est cliqué',
        category: 'Souris',
        example: 'Cliquez sur le bouton pour tester'
    },
    {
        id: 'dblclick',
        name: 'Double Click',
        description: 'Se déclenche lorsqu\'un élément est double-cliqué',
        category: 'Souris',
        example: 'Double-cliquez sur le bouton pour tester'
    },
    {
        id: 'mouseover',
        name: 'Mouse Over',
        description: 'Se déclenche lorsque la souris passe sur un élément',
        category: 'Souris',
        example: 'Passez la souris sur le bouton pour tester'
    },
    {
        id: 'mouseout',
        name: 'Mouse Out',
        description: 'Se déclenche lorsque la souris quitte un élément',
        category: 'Souris',
        example: 'Passez la souris sur le bouton puis sortez pour tester'
    },
    {
        id: 'mousedown',
        name: 'Mouse Down',
        description: 'Se déclenche lorsqu\'un bouton de la souris est enfoncé sur un élément',
        category: 'Souris',
        example: 'Maintenez le clic enfoncé sur le bouton pour tester'
    },
    {
        id: 'mouseup',
        name: 'Mouse Up',
        description: 'Se déclenche lorsqu\'un bouton de la souris est relâché sur un élément',
        category: 'Souris',
        example: 'Relâchez le clic sur le bouton pour tester'
    },
    {
        id: 'keydown',
        name: 'Key Down',
        description: 'Se déclenche lorsqu\'une touche du clavier est enfoncée',
        category: 'Clavier',
        example: 'Appuyez sur une touche du clavier pour tester'
    },
    {
        id: 'keyup',
        name: 'Key Up',
        description: 'Se déclenche lorsqu\'une touche du clavier est relâchée',
        category: 'Clavier',
        example: 'Relâchez une touche du clavier pour tester'
    },
    {
        id: 'keypress',
        name: 'Key Press',
        description: 'Se déclenche lorsqu\'une touche produisant un caractère est pressée',
        category: 'Clavier',
        example: 'Tapez un caractère dans le champ pour tester'
    },
    {
        id: 'focus',
        name: 'Focus',
        description: 'Se déclenche lorsqu\'un élément reçoit le focus',
        category: 'Formulaire',
        example: 'Cliquez dans le champ de texte pour tester'
    },
    {
        id: 'blur',
        name: 'Blur',
        description: 'Se déclenche lorsqu\'un élément perd le focus',
        category: 'Formulaire',
        example: 'Cliquez dans le champ puis en dehors pour tester'
    },
    {
        id: 'input',
        name: 'Input',
        description: 'Se déclenche lorsque la valeur d\'un élément input, select ou textarea change',
        category: 'Formulaire',
        example: 'Tapez dans le champ de texte pour tester'
    },
    {
        id: 'change',
        name: 'Change',
        description: 'Se déclenche lorsque la valeur d\'un élément change et perd le focus',
        category: 'Formulaire',
        example: 'Modifiez la valeur du champ puis cliquez ailleurs pour tester'
    },
    {
        id: 'submit',
        name: 'Submit',
        description: 'Se déclenche lorsqu\'un formulaire est soumis',
        category: 'Formulaire',
        example: 'Remplissez et soumettez le formulaire pour tester'
    },
    {
        id: 'load',
        name: 'Load',
        description: 'Se déclenche lorsqu\'une ressource et ses ressources dépendantes ont fini de charger',
        category: 'Document',
        example: 'La page a fini de charger'
    },
    {
        id: 'resize',
        name: 'Resize',
        description: 'Se déclenche lorsque la fenêtre du document est redimensionnée',
        category: 'Document',
        example: 'Redimensionnez la fenêtre du navigateur pour tester'
    },
    {
        id: 'scroll',
        name: 'Scroll',
        description: 'Se déclenche lorsqu\'un élément est défilé',
        category: 'Document',
        example: 'Faites défiler cette zone pour tester'
    }
];

// Éléments DOM
const eventsGrid = document.getElementById('eventsGrid');
const demoArea = document.getElementById('demoArea');
const eventInfo = document.getElementById('eventInfo');
const logsContainer = document.getElementById('logsContainer');
const clearLogsBtn = document.getElementById('clearLogs');

// État de l'application
let currentEvent = null;
let eventListeners = [];

// Initialisation
document.addEventListener('DOMContentLoaded', function () {
    // Générer les cartes d'événements
    generateEventCards();

    // Ajouter l'événement de chargement de page
    logEvent('load', 'Page chargée avec succès');

    // Configurer le bouton d'effacement des logs
    clearLogsBtn.addEventListener('click', clearLogs);

    // Configurer les événements globaux (resize, etc.)
    window.addEventListener('resize', function () {
        logEvent('resize', `Fenêtre redimensionnée: ${window.innerWidth}x${window.innerHeight}`);
    });

    // window.addEventListener('scroll', function () {
    //     logEvent('scroll', 'Défilement de la fenêtre détecté');
    // });
});

// Générer les cartes d'événements
function generateEventCards() {
    eventsData.forEach(event => {
        const card = document.createElement('div');
        card.className = 'event-card';
        card.dataset.eventId = event.id;

        card.innerHTML = `
                    <div class="event-icon">${getEventIcon(event.category)}</div>
                    <h3>${event.name}</h3>
                    <p>${event.category}</p>
                `;

        card.addEventListener('click', () => selectEvent(event));
        eventsGrid.appendChild(card);
    });
}

// Obtenir une icône pour la catégorie d'événement
function getEventIcon(category) {
    const icons = {
        'Souris': '🖱️',
        'Clavier': '⌨️',
        'Formulaire': '📝',
        'Document': '📄'
    };
    return icons[category] || '⚡';
}

// Sélectionner un événement
function selectEvent(event) {
    // Désélectionner la carte précédente
    if (currentEvent) {
        const previousCard = document.querySelector(`.event-card[data-event-id="${currentEvent.id}"]`);
        if (previousCard) previousCard.classList.remove('active');
    }

    // Sélectionner la nouvelle carte
    const currentCard = document.querySelector(`.event-card[data-event-id="${event.id}"]`);
    currentCard.classList.add('active');

    // Mettre à jour l'état
    currentEvent = event;

    // Mettre à jour l'interface
    updateDemoArea(event);
    updateEventInfo(event);

    // Logger la sélection
    logEvent('select', `Événement sélectionné: ${event.name}`);
}

// Mettre à jour la zone de démonstration
function updateDemoArea(event) {
    // Supprimer les écouteurs d'événements précédents
    eventListeners.forEach(listener => {
        if (listener.element && listener.handler) {
            listener.element.removeEventListener(listener.type, listener.handler);
        }
    });
    eventListeners = [];

    // Vider la zone de démonstration
    demoArea.innerHTML = '';
    demoArea.classList.remove('active');

    // Configurer la zone de démonstration selon l'événement
    switch (event.id) {
        case 'click':
        case 'dblclick':
        case 'mouseover':
        case 'mouseout':
        case 'mousedown':
        case 'mouseup':
            setupMouseEventsDemo(event);
            break;
        case 'keydown':
        case 'keyup':
        case 'keypress':
            setupKeyboardEventsDemo(event);
            break;
        case 'focus':
        case 'blur':
        case 'input':
        case 'change':
            setupFormEventsDemo(event);
            break;
        case 'submit':
            setupSubmitEventDemo(event);
            break;
        case 'load':
            // L'événement load est déjà géré
            demoArea.innerHTML = '<p>L\'événement "load" s\'est déjà produit lors du chargement de la page.</p>';
            break;
        case 'resize':
        case 'scroll':
            // Ces événements sont déjà gérés globalement
            demoArea.innerHTML = `<p>L'événement "${event.name}" est déjà surveillé. Essayez de ${event.example.toLowerCase()}.</p>`;
            break;
        default:
            demoArea.innerHTML = '<p>Démonstration non disponible pour cet événement.</p>';
    }
}

// Configurer la démonstration des événements de souris
function setupMouseEventsDemo(event) {
    demoArea.innerHTML = `
                <p>${event.example}</p>
                <button class="demo-button" id="demoButton">Bouton de test</button>
                <div class="coordinates" id="coordinates" style="margin-top: 10px; font-size: 14px; color: #666;"></div>
            `;

    const demoButton = document.getElementById('demoButton');
    const coordinates = document.getElementById('coordinates');

    // Ajouter l'écouteur d'événement
    const handler = (e) => {
        logEvent(event.id, `${event.name} déclenché sur le bouton`);

        // Afficher les coordonnées et informations pour tous les événements de souris
        if (event.id === 'click') {
            coordinates.textContent = `Clic détecté! Coordonnées: X=${e.clientX}, Y=${e.clientY}, Date: ${new Date().toLocaleTimeString()}`;
        } else if (event.id === 'dblclick') {
            coordinates.textContent = `Double-clic détecté! Coordonnées: X=${e.clientX}, Y=${e.clientY}`;
        } else if (event.id === 'mousedown') {
            coordinates.textContent = `Souris enfoncée! Coordonnées: X=${e.clientX}, Y=${e.clientY}, Date: ${new Date().toLocaleTimeString()}`;
        } else if (event.id === 'mouseup') {
            coordinates.textContent = `Souris relâchée! Coordonnées: X=${e.clientX}, Y=${e.clientY}, Date: ${new Date().toLocaleTimeString()}`;
        } else if (e.type.includes('mouse')) {
            coordinates.textContent = `Coordonnées: X=${e.clientX}, Y=${e.clientY}`;
        }
    };

    demoButton.addEventListener(event.id, handler);
    eventListeners.push({ element: demoButton, type: event.id, handler });

    // Activer visuellement la zone de démonstration
    setTimeout(() => demoArea.classList.add('active'), 100);
}

// Configurer la démonstration des événements de clavier
function setupKeyboardEventsDemo(event) {
    demoArea.innerHTML = `
                <p>${event.example}</p>
                <input type="text" class="demo-input" id="demoInput" placeholder="Tapez ici...">
                <div class="key-info" id="keyInfo" style="margin-top: 10px; font-size: 14px; color: #666;"></div>
            `;

    const demoInput = document.getElementById('demoInput');
    const keyInfo = document.getElementById('keyInfo');

    // Ajouter l'écouteur d'événement
    const handler = (e) => {
        logEvent(event.id, `${event.name} - Touche: "${e.key}", Code: ${e.code}`);

        // Afficher les informations sur la touche
        keyInfo.textContent = `Touche: "${e.key}", Code: ${e.code}, Touche de contrôle: ${e.ctrlKey ? 'Oui' : 'Non'}`;

        // Empêcher le comportement par défaut pour certains événements
        if (event.id === 'keydown' && e.key === 'Enter') {
            e.preventDefault();
        }
    };

    demoInput.addEventListener(event.id, handler);
    eventListeners.push({ element: demoInput, type: event.id, handler });

    // Activer visuellement la zone de démonstration
    setTimeout(() => demoArea.classList.add('active'), 100);
}

// Configurer la démonstration des événements de formulaire
function setupFormEventsDemo(event) {
    demoArea.innerHTML = `
                <p>${event.example}</p>
                <input type="text" class="demo-input" id="demoInput" placeholder="Tapez ici...">
                <div class="form-info" id="formInfo" style="margin-top: 10px; font-size: 14px; color: #666;"></div>
            `;

    const demoInput = document.getElementById('demoInput');
    const formInfo = document.getElementById('formInfo');

    // Ajouter l'écouteur d'événement
    const handler = (e) => {
        logEvent(event.id, `${event.name} - Valeur: "${e.target.value}"`);

        // Afficher les informations sur l'événement de formulaire
        formInfo.textContent = `Valeur: "${e.target.value}"`;
    };

    demoInput.addEventListener(event.id, handler);
    eventListeners.push({ element: demoInput, type: event.id, handler });

    // Activer visuellement la zone de démonstration
    setTimeout(() => demoArea.classList.add('active'), 100);
}

// Configurer la démonstration de l'événement submit
function setupSubmitEventDemo(event) {
    demoArea.innerHTML = `
                <p>${event.example}</p>
                <form id="demoForm" style="width: 100%; max-width: 400px;">
                    <input type="text" class="demo-input" placeholder="Nom" required style="margin-bottom: 10px;">
                    <input type="email" class="demo-input" placeholder="Email" required style="margin-bottom: 10px;">
                    <button type="submit" class="demo-button">Soumettre</button>
                </form>
            `;

    const demoForm = document.getElementById('demoForm');

    // Ajouter l'écouteur d'événement
    const handler = (e) => {
        e.preventDefault();
        logEvent(event.id, 'Formulaire soumis avec succès');
        alert('Formulaire soumis! (action annulée pour la démonstration)');
    };

    demoForm.addEventListener(event.id, handler);
    eventListeners.push({ element: demoForm, type: event.id, handler });

    // Activer visuellement la zone de démonstration
    setTimeout(() => demoArea.classList.add('active'), 100);
}

// Mettre à jour les informations sur l'événement
function updateEventInfo(event) {
    eventInfo.innerHTML = `
                <h3>${event.name}</h3>
                <p><strong>Catégorie:</strong> ${event.category}</p>
                <p><strong>Description:</strong> ${event.description}</p>
                <p><strong>Exemple:</strong> ${event.example}</p>
            `;
}

// Journaliser un événement
function logEvent(eventType, message) {
    const now = new Date();
    const timeString = now.toLocaleTimeString();

    const logEntry = document.createElement('div');
    logEntry.className = 'log-entry';
    logEntry.innerHTML = `
                <span class="log-time">[${timeString}]</span>
                <span class="log-event">${eventType}:</span> ${message}
            `;

    logsContainer.appendChild(logEntry);
    logsContainer.scrollTop = logsContainer.scrollHeight;
}

// Effacer les logs
function clearLogs() {
    logsContainer.innerHTML = '';
    logEvent('clear', 'Journal des événements effacé');
}