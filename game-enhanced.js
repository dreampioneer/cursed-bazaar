// game-enhanced.js
// Enhanced multi-merchant game with crafting, quests, and emergent storytelling

// ============================================================================
// GAME DATA
// ============================================================================

const MERCHANTS = {
    mordecai: {
        id: 'mordecai',
        name: 'Mordecai the Cursed',
        avatar: '🧙',
        specialty: 'Arcane Artifacts',
        personality: 'Suspicious but wise, seeks to break his curse',
        mood: 'suspicious',
        trust: 0,
        inventory: [
            { id: 'healing_potion', icon: '🧪', name: 'Healing Potion', description: 'Mysterious red liquid', price: 30, rarity: 'common' },
            { id: 'cursed_amulet', icon: '📿', name: 'Cursed Amulet', description: 'Whispers in the dark', price: 75, rarity: 'rare' },
            { id: 'ancient_scroll', icon: '📜', name: 'Ancient Scroll', description: 'Knowledge forgotten', price: 50, rarity: 'uncommon' },
        ],
        questsOffered: [],
        memoryNotes: []
    },
    lyra: {
        id: 'lyra',
        name: 'Lyra Moonwhisper',
        avatar: '🧝',
        specialty: 'Elven Crafts',
        personality: 'Cheerful artisan who loves teaching crafting',
        mood: 'friendly',
        trust: 20,
        inventory: [
            { id: 'silver_thread', icon: '🧵', name: 'Silver Thread', description: 'Shimmers with moonlight', price: 25, rarity: 'uncommon' },
            { id: 'wood_essence', icon: '🌿', name: 'Wood Essence', description: 'Heart of the forest', price: 20, rarity: 'common' },
            { id: 'crystal_lens', icon: '🔮', name: 'Crystal Lens', description: 'Focuses magical energy', price: 60, rarity: 'rare' },
        ],
        questsOffered: [],
        memoryNotes: []
    },
    ragnar: {
        id: 'ragnar',
        name: 'Ragnar Ironfist',
        avatar: '⚔️',
        specialty: 'Weapons & Armor',
        personality: 'Gruff warrior who respects strength',
        mood: 'neutral',
        trust: 10,
        inventory: [
            { id: 'iron_ingot', icon: '🔩', name: 'Iron Ingot', description: 'Quality smithing material', price: 35, rarity: 'common' },
            { id: 'battle_axe', icon: '🪓', name: 'Battle Axe', description: 'Well-balanced weapon', price: 80, rarity: 'uncommon' },
            { id: 'steel_shield', icon: '🛡️', name: 'Steel Shield', description: 'Forged in dragon fire', price: 90, rarity: 'rare' },
        ],
        questsOffered: [],
        memoryNotes: []
    },
    selene: {
        id: 'selene',
        name: 'Selene Shadowveil',
        avatar: '🦇',
        specialty: 'Dark Magic & Secrets',
        personality: 'Mysterious information broker',
        mood: 'mysterious',
        trust: 0,
        inventory: [
            { id: 'shadow_essence', icon: '🌑', name: 'Shadow Essence', description: 'Darkness made tangible', price: 45, rarity: 'rare' },
            { id: 'blood_ruby', icon: '💎', name: 'Blood Ruby', description: 'Pulses with dark energy', price: 120, rarity: 'legendary' },
            { id: 'void_shard', icon: '🗡️', name: 'Void Shard', description: 'Fragment of nothing', price: 95, rarity: 'rare' },
        ],
        questsOffered: [],
        memoryNotes: []
    }
};

const CRAFTING_RECIPES = {
    'healing_potion+wood_essence': {
        result: { id: 'greater_healing_potion', icon: '⚗️', name: 'Greater Healing Potion', description: 'Enhanced restoration', rarity: 'uncommon' },
        discoveredBy: null
    },
    'iron_ingot+shadow_essence': {
        result: { id: 'shadow_blade', icon: '⚔️', name: 'Shadow Blade', description: 'Forged in darkness', rarity: 'rare' },
        discoveredBy: null
    },
    'cursed_amulet+blood_ruby': {
        result: { id: 'amulet_of_power', icon: '👑', name: 'Amulet of Power', description: 'Ultimate artifact', rarity: 'legendary' },
        discoveredBy: null
    },
    'silver_thread+crystal_lens': {
        result: { id: 'enchanted_cloak', icon: '🧥', name: 'Enchanted Cloak', description: 'Grants invisibility', rarity: 'rare' },
        discoveredBy: null
    },
    'wood_essence+crystal_lens+silver_thread': {
        result: { id: 'staff_of_light', icon: '✨', name: 'Staff of Light', description: 'Pure magical power', rarity: 'legendary' },
        discoveredBy: null
    }
};

const EMERGENT_QUESTS = {
    curse_breaker: {
        id: 'curse_breaker',
        title: 'Break Mordecai\'s Curse',
        description: 'Mordecai has been cursed to remain in his shop. Find the Moonstone Shard to break his curse.',
        giver: 'mordecai',
        requirements: { trust: 60, items: ['moonstone_shard'] },
        rewards: { gold: 200, item: 'liberation_ring', reputation: 50 },
        status: 'locked'
    },
    elven_heritage: {
        id: 'elven_heritage',
        title: 'Lyra\'s Lost Heirloom',
        description: 'Help Lyra recover her family\'s ancient crafting tools from the Shadow Market.',
        giver: 'lyra',
        requirements: { trust: 40, items: ['elven_tools'] },
        rewards: { gold: 150, item: 'master_crafting_kit', reputation: 40 },
        status: 'locked'
    },
    warriors_honor: {
        id: 'warriors_honor',
        title: 'Ragnar\'s Challenge',
        description: 'Prove your worth by crafting a legendary weapon that Ragnar himself would wield.',
        giver: 'ragnar',
        requirements: { crafted: 'legendary_weapon', trust: 50 },
        rewards: { gold: 250, item: 'warriors_blessing', reputation: 60 },
        status: 'locked'
    },
    shadow_conspiracy: {
        id: 'shadow_conspiracy',
        title: 'Secrets of the Bazaar',
        description: 'Selene knows something dark is brewing. Gain her trust to uncover the conspiracy.',
        giver: 'selene',
        requirements: { trust: 70, merchants_trusted: 3 },
        rewards: { gold: 300, item: 'shadowkey', reputation: 80 },
        status: 'locked'
    }
};

// ============================================================================
// GAME STATE
// ============================================================================

const gameState = {
    playerGold: 150,
    playerInventory: [
        { id: 'rusty_sword', icon: '🗡️', name: 'Rusty Sword', description: 'A weathered blade', rarity: 'common' },
        { id: 'leather_pouch', icon: '👜', name: 'Leather Pouch', description: 'Holds your belongings', rarity: 'common' }
    ],
    activeMerchant: null,
    merchantStates: JSON.parse(JSON.stringify(MERCHANTS)),
    activeQuests: [],
    completedQuests: [],
    craftingSlots: [null, null, null],
    discoveredRecipes: [],
    conversationHistory: [],
    playerReputation: 0,
    multiplayerPlayers: [
        { id: 'player1', name: 'Demo Player', gold: 125, online: true }
    ]
};

// ============================================================================
// INITIALIZATION
// ============================================================================

window.addEventListener('DOMContentLoaded', () => {
    initializeMerchants();
    updateInventoryDisplay();
    updateGoldDisplay();
    addSystemMessage('Welcome to the Cursed Bazaar! Select a merchant to begin trading.');
});

function initializeMerchants() {
    const selector = document.getElementById('merchantSelector');
    
    Object.values(MERCHANTS).forEach(merchant => {
        const card = document.createElement('div');
        card.className = 'merchant-card-mini';
        card.onclick = () => selectMerchant(merchant.id);
        
        card.innerHTML = `
            <div class="merchant-mini-header">
                <div class="merchant-mini-avatar">${merchant.avatar}</div>
                <div class="merchant-mini-info">
                    <h3>${merchant.name}</h3>
                    <div class="merchant-specialty">${merchant.specialty}</div>
                </div>
            </div>
            <div class="merchant-stats">
                <div class="stat">🎭 <span>${capitalize(merchant.mood)}</span></div>
                <div class="stat">❤️ <span>${merchant.trust}%</span></div>
            </div>
        `;
        
        selector.appendChild(card);
    });
}

// ============================================================================
// MERCHANT SELECTION
// ============================================================================

window.selectMerchant = function(merchantId) {
    gameState.activeMerchant = merchantId;
    const merchant = gameState.merchantStates[merchantId];
    
    // Update active state
    document.querySelectorAll('.merchant-card-mini').forEach((card, index) => {
        card.classList.remove('active');
    });
    const merchantKeys = Object.keys(MERCHANTS);
    const merchantIndex = merchantKeys.indexOf(merchantId);
    document.querySelectorAll('.merchant-card-mini')[merchantIndex].classList.add('active');
    
    // Show VN portrait
    showMerchantPortrait(merchant);
    
    // Update shop
    updateShopDisplay(merchant);
    
    // Greet player
    greetMerchant(merchant);
    
    // Check for emergent quests
    checkEmergentQuests(merchant);
};

function showMerchantPortrait(merchant) {
    const container = document.getElementById('vnPortraitContainer');
    const characterLeft = document.getElementById('vnCharacterLeft');
    const nameLeft = document.getElementById('vnNameLeft');
    
    container.classList.add('active');
    characterLeft.textContent = merchant.avatar;
    nameLeft.textContent = merchant.name;
}

// ============================================================================
// DIALOGUE SYSTEM
// ============================================================================

function greetMerchant(merchant) {
    const greetings = {
        mordecai: [
            "Ah, you've returned. The shadows told me you'd be back.",
            "What brings you to my cursed establishment this time?",
            "I sense... determination in you. What do you seek?"
        ],
        lyra: [
            "Welcome, friend! The forest sings of your arrival!",
            "Oh, wonderful! I've been working on new crafts to show you.",
            "Hello again! Ready to create something beautiful together?"
        ],
        ragnar: [
            "You've got guts coming back here. What do you want?",
            "Speak your business. I haven't got all day.",
            "Hmm. You look stronger than last time. Good."
        ],
        selene: [
            "The darkness brings you to me again... interesting.",
            "You seek secrets, don't you? They come at a price.",
            "Ah, a familiar shadow. What knowledge do you crave?"
        ]
    };
    
    const greeting = greetings[merchant.id][Math.floor(Math.random() * greetings[merchant.id].length)];
    displayDialogue(merchant.name, greeting);
    
    // Offer contextual dialogue choices
    offerDialogueChoices(merchant);
}

function displayDialogue(speaker, text) {
    const dialogueText = document.getElementById('dialogueText');
    dialogueText.textContent = text;
    dialogueText.style.animation = 'none';
    setTimeout(() => {
        dialogueText.style.animation = 'messageSlide 0.5s ease-out';
    }, 10);
    
    addMessageToLog(speaker.toLowerCase(), text);
}

function offerDialogueChoices(merchant) {
    const choicesContainer = document.getElementById('dialogueChoices');
    choicesContainer.innerHTML = '';
    
    const choices = [
        {
            text: "🛒 Browse your wares",
            action: () => {
                displayDialogue(merchant.name, "Of course. Take your time looking.");
                offerDialogueChoices(merchant);
            }
        },
        {
            text: "💬 Tell me about yourself",
            action: () => {
                const responses = {
                    mordecai: "I've been trapped here for decades, bound by a curse. Only the Moonstone Shard can free me...",
                    lyra: "I come from the Silverwood! My family has crafted magical items for generations.",
                    ragnar: "I was once a legendary warrior. Now I forge weapons so others can earn their glory.",
                    selene: "Some secrets are best left in darkness. But if you prove trustworthy... perhaps I'll share."
                };
                displayDialogue(merchant.name, responses[merchant.id]);
                merchant.trust = Math.min(100, merchant.trust + 5);
                updateMerchantDisplay();
                offerDialogueChoices(merchant);
            }
        },
        {
            text: "📜 Any quests for me?",
            action: () => {
                checkAndOfferQuests(merchant);
            }
        }
    ];
    
    if (merchant.trust >= 30) {
        choices.push({
            text: "🤝 Let's make a deal",
            action: () => {
                displayDialogue(merchant.name, "I'm listening. What do you propose?");
                document.getElementById('playerInput').focus();
                offerDialogueChoices(merchant);
            }
        });
    }
    
    choices.forEach(choice => {
        const button = document.createElement('button');
        button.className = 'choice-button';
        button.textContent = choice.text;
        button.onclick = choice.action;
        choicesContainer.appendChild(button);
    });
}

function checkAndOfferQuests(merchant) {
    const availableQuests = Object.values(EMERGENT_QUESTS).filter(quest => 
        quest.giver === merchant.id && 
        quest.status === 'available' &&
        !gameState.activeQuests.find(q => q.id === quest.id)
    );
    
    if (availableQuests.length > 0) {
        const quest = availableQuests[0];
        displayDialogue(merchant.name, `I have something important. ${quest.description}`);
        showQuestNotification(quest);
        gameState.activeQuests.push(quest);
        quest.status = 'active';
        updateQuestDisplay();
    } else if (merchant.trust < 40) {
        displayDialogue(merchant.name, "I don't trust you enough yet to offer you work.");
    } else {
        displayDialogue(merchant.name, "You've already got your hands full with other tasks.");
    }
    
    offerDialogueChoices(merchant);
}

function checkEmergentQuests(merchant) {
    Object.values(EMERGENT_QUESTS).forEach(quest => {
        if (quest.giver === merchant.id && quest.status === 'locked') {
            const meetsRequirements = merchant.trust >= (quest.requirements.trust || 0);
            if (meetsRequirements) {
                quest.status = 'available';
            }
        }
    });
}

// ============================================================================
// SHOP DISPLAY
// ============================================================================

function updateShopDisplay(merchant) {
    const shopTitle = document.getElementById('shopTitle');
    shopTitle.innerHTML = `🏺 ${merchant.name}'s Wares`;
    
    const inventoryContainer = document.getElementById('merchantInventory');
    inventoryContainer.innerHTML = '';
    
    merchant.inventory.forEach(item => {
        const itemDiv = createItemElement(item, 'shop');
        inventoryContainer.appendChild(itemDiv);
    });
}

function createItemElement(item, source) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'item';
    if (source === 'inventory') {
        itemDiv.draggable = true;
        itemDiv.ondragstart = (e) => dragStart(e, item);
    }
    
    let actionHTML = '';
    if (source === 'shop') {
        const merchant = gameState.merchantStates[gameState.activeMerchant];
        const adjustedPrice = adjustPrice(item.price, merchant);
        actionHTML = `<div class="item-price">${adjustedPrice}g</div>`;
        itemDiv.onclick = () => buyItem(item, adjustedPrice);
    }
    
    itemDiv.innerHTML = `
        <div class="item-info">
            <div class="item-icon">${item.icon}</div>
            <div class="item-details">
                <h3>${item.name}</h3>
                <div class="item-description">${item.description}</div>
                <div class="item-rarity rarity-${item.rarity}">${item.rarity}</div>
            </div>
        </div>
        ${actionHTML}
    `;
    
    return itemDiv;
}

function adjustPrice(basePrice, merchant) {
    const trustModifier = merchant.trust / 100;
    const moodModifiers = {
        suspicious: 1.2,
        neutral: 1.0,
        friendly: 0.9,
        pleased: 0.85,
        mysterious: 1.1
    };
    
    const modifier = moodModifiers[merchant.mood] * (1 - trustModifier * 0.3);
    return Math.round(basePrice * modifier);
}

function buyItem(item, price) {
    if (gameState.playerGold >= price) {
        gameState.playerGold -= price;
        gameState.playerInventory.push(item);
        
        const merchant = gameState.merchantStates[gameState.activeMerchant];
        merchant.trust = Math.min(100, merchant.trust + 10);
        merchant.mood = 'pleased';
        
        // Remove from merchant inventory
        const index = merchant.inventory.findIndex(i => i.id === item.id);
        if (index > -1) {
            merchant.inventory.splice(index, 1);
        }
        
        displayDialogue(merchant.name, `Excellent choice! This ${item.name} will serve you well.`);
        updateInventoryDisplay();
        updateShopDisplay(merchant);
        updateGoldDisplay();
        updateMerchantDisplay();
        showNotification(`Purchased ${item.name} for ${price} gold!`, 'success');
        
        // Store interaction in merchant memory
        merchant.memoryNotes.push({
            action: 'purchase',
            item: item.name,
            timestamp: Date.now()
        });
    } else {
        displayDialogue(merchant.name, "You don't have enough gold for that.");
        showNotification('Not enough gold!', 'error');
    }
}

// ============================================================================
// INVENTORY MANAGEMENT
// ============================================================================

function updateInventoryDisplay() {
    const inventoryContainer = document.getElementById('playerInventory');
    inventoryContainer.innerHTML = '';
    
    gameState.playerInventory.forEach(item => {
        const itemDiv = createItemElement(item, 'inventory');
        inventoryContainer.appendChild(itemDiv);
    });
    
    document.getElementById('itemCount').textContent = gameState.playerInventory.length;
}

function updateGoldDisplay() {
    document.getElementById('playerGold').textContent = gameState.playerGold;
}

function updateMerchantDisplay() {
    const merchantKeys = Object.keys(MERCHANTS);
    document.querySelectorAll('.merchant-card-mini').forEach((card, index) => {
        const merchantId = merchantKeys[index];
        const merchant = gameState.merchantStates[merchantId];
        
        const statsDiv = card.querySelector('.merchant-stats');
        statsDiv.innerHTML = `
            <div class="stat">🎭 <span>${capitalize(merchant.mood)}</span></div>
            <div class="stat">❤️ <span>${merchant.trust}%</span></div>
        `;
    });
}

// ============================================================================
// CRAFTING SYSTEM
// ============================================================================

function dragStart(e, item) {
    e.dataTransfer.setData('item', JSON.stringify(item));
}

window.addEventListener('DOMContentLoaded', () => {
    const slots = document.querySelectorAll('.crafting-slot');
    
    slots.forEach(slot => {
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.style.borderColor = 'var(--accent-jade)';
        });
        
        slot.addEventListener('dragleave', () => {
            if (!slot.classList.contains('filled')) {
                slot.style.borderColor = 'rgba(6, 214, 160, 0.3)';
            }
        });
        
        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            const item = JSON.parse(e.dataTransfer.getData('item'));
            const slotIndex = parseInt(slot.dataset.slot);
            
            if (gameState.craftingSlots[slotIndex] === null) {
                gameState.craftingSlots[slotIndex] = item;
                slot.textContent = item.icon;
                slot.classList.add('filled');
                slot.style.borderColor = 'var(--accent-jade)';
            }
        });
        
        slot.addEventListener('click', () => {
            if (slot.classList.contains('filled')) {
                const slotIndex = parseInt(slot.dataset.slot);
                gameState.craftingSlots[slotIndex] = null;
                slot.textContent = '+';
                slot.classList.remove('filled');
                slot.style.borderColor = 'rgba(6, 214, 160, 0.3)';
            }
        });
    });
});

window.attemptCraft = function() {
    const items = gameState.craftingSlots.filter(item => item !== null);
    
    if (items.length < 2) {
        showNotification('Need at least 2 items to craft!', 'error');
        return;
    }
    
    const recipeKey = items.map(item => item.id).sort().join('+');
    const recipe = CRAFTING_RECIPES[recipeKey];
    
    if (recipe) {
        // Successful craft!
        const result = recipe.result;
        gameState.playerInventory.push(result);
        
        // Remove crafted items from inventory
        items.forEach(item => {
            const index = gameState.playerInventory.findIndex(i => i.id === item.id);
            if (index > -1) {
                gameState.playerInventory.splice(index, 1);
            }
        });
        
        // Clear crafting slots
        gameState.craftingSlots = [null, null, null];
        document.querySelectorAll('.crafting-slot').forEach(slot => {
            slot.textContent = '+';
            slot.classList.remove('filled');
        });
        
        if (!gameState.discoveredRecipes.includes(recipeKey)) {
            gameState.discoveredRecipes.push(recipeKey);
            showNotification(`New recipe discovered! Crafted ${result.name}!`, 'craft');
            
            // Merchant reactions to crafting
            if (gameState.activeMerchant) {
                const merchant = gameState.merchantStates[gameState.activeMerchant];
                const reactions = {
                    lyra: `Amazing work! That ${result.name} is beautifully crafted!`,
                    mordecai: `Impressive... You have a talent for combining arcane materials.`,
                    ragnar: `Not bad! That's a ${result.name} any warrior would be proud of.`,
                    selene: `Interesting... You've unlocked secrets through creation.`
                };
                displayDialogue(merchant.name, reactions[merchant.id]);
                merchant.trust = Math.min(100, merchant.trust + 15);
                updateMerchantDisplay();
            }
        } else {
            showNotification(`Crafted ${result.name}!`, 'craft');
        }
        
        updateInventoryDisplay();
        updateGoldDisplay();
    } else {
        showNotification('These items don\'t combine into anything...', 'error');
    }
};

// ============================================================================
// QUEST SYSTEM
// ============================================================================

function updateQuestDisplay() {
    const questPanel = document.getElementById('questPanel');
    
    if (gameState.activeQuests.length === 0) {
        questPanel.innerHTML = `
            <div style="color: var(--text-dim); text-align: center; padding: 2rem;">
                Build relationships with merchants to unlock quests
            </div>
        `;
        return;
    }
    
    questPanel.innerHTML = '';
    
    gameState.activeQuests.forEach(quest => {
        const questDiv = document.createElement('div');
        questDiv.className = 'quest-item';
        
        questDiv.innerHTML = `
            <div class="quest-header">
                <div class="quest-title">${quest.title}</div>
                <div class="quest-status">${quest.status}</div>
            </div>
            <div class="quest-description">${quest.description}</div>
            <div class="quest-reward">
                <span>💰 ${quest.rewards.gold}g</span>
                <span>⭐ ${quest.rewards.reputation} rep</span>
            </div>
        `;
        
        questPanel.appendChild(questDiv);
    });
}

function showQuestNotification(quest) {
    const notification = document.createElement('div');
    notification.className = 'notification quest';
    notification.innerHTML = `
        <h3 style="color: var(--accent-mystic); margin-bottom: 0.5rem;">New Quest!</h3>
        <p style="font-size: 1.1rem; font-weight: 700;">${quest.title}</p>
        <p style="font-size: 0.9rem; color: var(--text-dim); margin-top: 0.5rem;">${quest.description}</p>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, 5000);
}

// ============================================================================
// MESSAGING & CONVERSATION
// ============================================================================

window.sendMessage = async function() {
    const input = document.getElementById('playerInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    if (!gameState.activeMerchant) {
        showNotification('Select a merchant first!', 'error');
        return;
    }
    
    addMessageToLog('player', message);
    input.value = '';
    
    const merchant = gameState.merchantStates[gameState.activeMerchant];
    
    // Simulate AI response (replace with actual ForbocAI in production)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const response = generateMerchantResponse(merchant, message);
    displayDialogue(merchant.name, response.text);
    
    if (response.moodChange) {
        merchant.mood = response.moodChange;
        updateMerchantDisplay();
    }
    
    if (response.trustChange) {
        merchant.trust = Math.min(100, Math.max(0, merchant.trust + response.trustChange));
        updateMerchantDisplay();
    }
    
    // Store in memory
    merchant.memoryNotes.push({
        playerSaid: message,
        merchantResponse: response.text,
        timestamp: Date.now()
    });
};

function generateMerchantResponse(merchant, message) {
    const input = message.toLowerCase();
    
    // Check for crafting questions
    if (input.includes('craft') || input.includes('recipe')) {
        if (merchant.id === 'lyra') {
            return {
                text: "Oh! I love crafting! Try combining different materials - you never know what you'll discover! Silver Thread and Crystal Lens work wonderfully together...",
                trustChange: 5,
                moodChange: 'pleased'
            };
        }
    }
    
    // Check for quest-related
    if (input.includes('quest') || input.includes('help') || input.includes('task')) {
        if (merchant.trust >= 40) {
            return {
                text: `I might have something for you. But first, prove you're trustworthy.`,
                trustChange: 5
            };
        } else {
            return {
                text: "I don't know you well enough to ask for favors yet.",
                trustChange: 0
            };
        }
    }
    
    // Check for haggling
    if (input.includes('discount') || input.includes('cheaper') || input.includes('price')) {
        return {
            text: merchant.id === 'ragnar' 
                ? "You want a discount? Prove your worth first!" 
                : "My prices are fair. Build trust with me and perhaps I'll be more generous.",
            trustChange: -5,
            moodChange: 'neutral'
        };
    }
    
    // Default responses based on personality
    const defaults = {
        mordecai: "The shadows whisper many things... What is it you truly seek?",
        lyra: "That's interesting! Tell me more about what you need.",
        ragnar: "Hmm. Speak plainly. What do you want?",
        selene: "Knowledge has a price. Are you willing to pay it?"
    };
    
    return {
        text: defaults[merchant.id],
        trustChange: 2
    };
}

function addMessageToLog(sender, message) {
    const log = document.getElementById('conversationLog');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const author = sender === 'player' ? 'You' : 
                   gameState.activeMerchant ? gameState.merchantStates[gameState.activeMerchant].name : 'Merchant';
    
    messageDiv.innerHTML = `
        <div class="message-author">${author}</div>
        <div>${message}</div>
    `;
    
    log.appendChild(messageDiv);
    log.scrollTop = log.scrollHeight;
}

function addSystemMessage(message) {
    addMessageToLog('merchant', message);
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: rgba(29, 27, 39, 0.95);
        border: 2px solid var(--accent-gold);
        border-radius: 12px;
        padding: 1rem 1.5rem;
        z-index: 1000;
        animation: notificationSlide 0.5s ease-out;
    `;
    
    if (type === 'craft') {
        notification.style.borderColor = 'var(--accent-jade)';
    } else if (type === 'quest') {
        notification.style.borderColor = 'var(--accent-mystic)';
    } else if (type === 'error') {
        notification.style.borderColor = 'var(--accent-crimson)';
    }
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ============================================================================
// MULTIPLAYER (Simulated)
// ============================================================================

// In production, this would connect to a backend with WebSockets
setInterval(() => {
    // Simulate other players' actions
    if (Math.random() > 0.7) {
        const actions = [
            'bought a Healing Potion',
            'crafted a Shadow Blade',
            'completed a quest',
            'discovered a new recipe'
        ];
        const action = actions[Math.floor(Math.random() * actions.length)];
        // Could add notifications: showNotification(`Demo Player ${action}`, 'info');
    }
}, 10000);

console.log('🎮 The Cursed Bazaar loaded!');
console.log('💡 Tip: Drag items from your inventory into crafting slots to discover recipes!');
