const scenes = [
    {
        text: "It's a normal day at the family mansion. The King is about to eat his favorite cheese... but someone tried to throw it in the trash! They were interrupted and the cheese was saved. Who did it?",
        choices: [
            { text: "Ask the Young Wife", next: 1 },
            { text: "Ask the Problematic Son", next: 2 },
            { text: "Ask the Butler", next: 3 }
        ]
    },
    {
        text: "The Young Wife says: 'I hate the smell of that old cheese! But I swear I didn't touch it...'. She looks a bit nervous. What do you do?",
        choices: [
            { text: "Believe her and move on", next: 4 },
            { text: "Push her more: 'You were seen near the trash!'", next: 5 }
        ]
    },
    {
        text: "The Son laughs: 'Dad and his cheese obsession... I was in my room playing games!'. But he avoids eye contact. What do you think?",
        choices: [
            { text: "Believe him", next: 4 },
            { text: "Accuse him: 'I know you wanted the cheese for yourself!'", next: 6 }
        ]
    },
    {
        text: "The Butler sighs: 'The King has high cholesterol... I only wanted to help by removing temptations. But I swear I didn't throw it away!'. What do you say?",
        choices: [
            { text: "Trust the Butler", next: 4 },
            { text: "Say: 'You were the last one in the kitchen!'", next: 7 }
        ]
    },
    {
        text: "You couldn't find enough proof... The family stays suspicious, the cheese is safe, but the mystery remains unsolved. The End.",
        choices: []
    },
    {
        text: "She breaks down: 'Okay, fine! I did it... that smell was driving me crazy!'. She promises to never touch the cheese again. Case closed! 🧀\nThe End.",
        choices: []
    },
    {
        text: "He admits: 'Alright... I wanted to eat it all myself later!'. He gets grounded from games for a week. Mystery solved! 🧀\nThe End.",
        choices: []
    },
    {
        text: "The Butler confesses: 'I was only following doctor's orders... but I panicked when interrupted.'. He apologizes to the King. Case closed! 🧀\nThe End.",
        choices: []
    }
];

let currentScene = 0;

function showScene(id) {
    currentScene = id;
    const scene = scenes[id];

    document.getElementById('scene-text').innerHTML = scene.text;

    const choicesDiv = document.getElementById('choices');
    choicesDiv.innerHTML = '';

    scene.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.textContent = choice.text;
        btn.addEventListener('click', () => showScene(choice.next));
        choicesDiv.appendChild(btn);
    });

    if (scene.choices.length === 0) {
        const backBtn = document.createElement('button');
        backBtn.textContent = "Back to Menu";
        backBtn.addEventListener('click', () => {
            document.getElementById('game-screen').style.display = 'none';
            document.getElementById('menu').style.display = 'flex';
        });
        choicesDiv.appendChild(backBtn);
    }
}

document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('menu').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    showScene(0);
});

document.getElementById('creditsBtn').addEventListener('click', () => {
    alert("Cheese Mystery Game\nCreated by Lirio\n2026");
});