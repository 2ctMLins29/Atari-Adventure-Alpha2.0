const player = document.getElementById('player');
const npcsContainer = document.getElementById('npcs');
const questionContainer = document.getElementById('question-container');
const questionText = document.getElementById('question');
const optionsContainer = document.getElementById('options');
const message = document.getElementById('message');
const closeQuestionButton = document.getElementById('close-question');

let playerPosition = { x: 0, y: 0 };
const npcs = [];
const questions = [
    {
        question: "Determine o volume de um cone com raio da base de 6 cm e altura de 5 cm. (Use π = 3)",
        options: ["180cm³", "170cm³", "210cm³", "442cm³"],
        correct: 0,
        feedback: ["Parabéns, você acertou!", "Incorreta", "Incorreta", "Incorreta"]
    },
    {
        question: "A área total de uma embalagem em formato de cone com raio de 12 cm e altura de 16 cm. (Use π = 3)",
        options: ["1152 cm²", "1232 cm²", "1315 cm²", "1408 cm²", "1500 cm²"],
        correct: 0,
        feedback: ["Parabéns, você acertou!", "Incorreta", "Incorreta", "Incorreta", "Incorreta"]
    }
];

document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'w':
            movePlayer(0, -10);
            break;
        case 's':
            movePlayer(0, 10);
            break;
        case 'a':
            movePlayer(-10, 0);
            break;
        case 'd':
            movePlayer(10, 0);
            break;
    }
});

function movePlayer(dx, dy) {
    playerPosition.x += dx;
    playerPosition.y += dy;
    player.style.transform = `translate(${playerPosition.x}px, ${playerPosition.y}px)`;
    checkForQuestions();
}

function checkForQuestions() {
    // Aqui você pode adicionar a lógica para verificar se o jogador está em uma posição de pergunta
    // Para simplificar, vamos apenas abrir a primeira pergunta
    openQuestion(0);
}

function openQuestion(index) {
    const question = questions[index];
    questionText.innerText = question.question;
    optionsContainer.innerHTML = '';
    question.options.forEach((option, i) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.onclick = () => checkAnswer(i, index);
        optionsContainer.appendChild(button);
    });
    questionContainer.classList.remove('hidden');
}

function checkAnswer(selectedIndex, questionIndex) {
    const question = questions[questionIndex];
    message.innerText = question.feedback[selectedIndex];
    message.classList.remove('hidden');
    setTimeout(() => {
        message.classList.add('hidden');
        questionContainer.classList.add('hidden');
    }, 2000);
}

// Função para criar NPCs
function createNPCs() {
    for (let i = 0; i < 4; i++) {
        const npc = document.createElement('div');
        npc.classList.add('npc');
        npc.style.left = Math.random() * 800 + 'px';
        npc.style.top = Math.random() * 600 + 'px';
        npcsContainer.appendChild(npc);
        npcs.push(npc);
        moveNPC(npc);
    }
}

function moveNPC(npc) {
    // Lógica para mover NPCs em direção ao jogador
    setInterval(() => {
        const npcPosition = npc.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();
        if (npcPosition.x < playerRect.x) {
            npc.style.left = npcPosition.x + 1 + 'px';
        } else if (npcPosition.x > playerRect.x) {
            npc.style.left = npcPosition.x - 1 + 'px';
        }
        if (npcPosition.y < playerRect.y) {
            npc.style.top = npcPosition.y + 1 + 'px';
        } else if (npcPosition.y > playerRect.y) {
            npc.style.top = npcPosition.y - 1 + 'px';
        }
    }, 100);
}

createNPCs();