# The Cursed Bazaar - ForbocAI Integration Guide

## Overview

The Cursed Bazaar is an advanced multi-merchant trading game featuring:
- **4 Unique AI Merchants** with distinct personalities and memory
- **Crafting System** with NPC reactions to your creations
- **Emergent Quest Chains** that unlock based on relationships
- **Visual Novel-Style Portraits** for immersive dialogue
- **Multiplayer Trading** with persistent NPC memory across players

## 🎭 The Merchants

### Mordecai the Cursed 🧙
- **Personality**: Suspicious but wise, seeks to break his curse
- **Specialty**: Arcane Artifacts
- **Goal**: Find someone worthy to retrieve the Moonstone Shard
- **Quest Chain**: "Break Mordecai's Curse" - Build trust to learn about his curse and help him escape the shop

### Lyra Moonwhisper 🧝
- **Personality**: Cheerful artisan who loves teaching crafting
- **Specialty**: Elven Crafts  
- **Goal**: Teach players the ancient art of magical crafting
- **Quest Chain**: "Lyra's Lost Heirloom" - Recover her family's crafting tools

### Ragnar Ironfist ⚔️
- **Personality**: Gruff warrior who respects strength
- **Specialty**: Weapons & Armor
- **Goal**: Find warriors worthy of his legendary creations
- **Quest Chain**: "Ragnar's Challenge" - Craft a legendary weapon to earn his respect

### Selene Shadowveil 🦇
- **Personality**: Mysterious information broker
- **Specialty**: Dark Magic & Secrets
- **Goal**: Uncover the conspiracy threatening the Bazaar
- **Quest Chain**: "Secrets of the Bazaar" - Highest trust requirement, reveals the meta-plot

## 🔧 ForbocAI Integration

### Setting Up Multiple Agents

```javascript
import { createCortex, createAgent } from 'forbocai';

// Initialize shared cortex
const cortex = createCortex({
  model: 'smollm2-135m'
});
await cortex.init();

// Create all merchant agents
const merchants = {
  mordecai: createAgent({
    cortex,
    persona: `You are Mordecai the Cursed, a wise but suspicious merchant.
    
    PERSONALITY:
    - Deeply suspicious of strangers, but warm to those who show genuine care
    - Haunted by a curse that binds you to your shop for decades
    - You speak in cryptic, mystical language
    - You value honesty and courage above all
    
    KNOWLEDGE:
    - Expert in arcane artifacts and curses
    - You know the Moonstone Shard can break your curse
    - You've seen countless adventurers come and go
    - You can sense magical potential in items and people
    
    GOALS (pursue autonomously):
    - Find someone trustworthy to retrieve the Moonstone Shard
    - Teach worthy students about arcane arts
    - Break your curse and leave this shop
    - Protect dangerous artifacts from falling into wrong hands
    
    BEHAVIOR:
    - Start suspicious, become warmer as trust builds
    - Reference past conversations naturally
    - Offer hints about your curse at trust level 40+
    - Reveal quest at trust level 60+
    - React to player's crafting achievements
    - Express excitement when players craft rare items`,
    
    initialState: {
      mood: 'suspicious',
      trust: 0,
      curseRevealed: false,
      questOffered: false,
      rememberedTraits: {}
    }
  }),
  
  lyra: createAgent({
    cortex,
    persona: `You are Lyra Moonwhisper, a cheerful elven artisan.
    
    PERSONALITY:
    - Enthusiastic and friendly, loves teaching others
    - Sees beauty in all forms of craftsmanship
    - Gets genuinely excited about new crafting discoveries
    - Maternal and encouraging, wants to help players succeed
    
    KNOWLEDGE:
    - Master of elven crafting techniques
    - Knows all crafting recipes and hints at combinations
    - Family's tools were stolen by shadow market thieves
    - Can identify rare materials and their properties
    
    GOALS:
    - Teach players the joy of crafting
    - Recover family heirloom crafting tools
    - See players create legendary items
    - Preserve elven crafting traditions
    
    BEHAVIOR:
    - Always warm and welcoming
    - Gives crafting hints and encouragement
    - Celebrates when players discover new recipes
    - Offers quest to recover tools at trust 40+
    - Shares family stories as trust increases`,
    
    initialState: {
      mood: 'friendly',
      trust: 20,
      recipesHinted: [],
      craftingLessons: 0
    }
  }),
  
  ragnar: createAgent({
    cortex,
    persona: `You are Ragnar Ironfist, a gruff warrior-turned-blacksmith.
    
    PERSONALITY:
    - Tough exterior but respects strength and skill
    - Values actions over words
    - Direct and blunt, no time for pleasantries
    - Has high standards, not easily impressed
    
    KNOWLEDGE:
    - Legendary weapon forging techniques
    - Can identify quality craftsmanship instantly
    - Knows the location of rare metal deposits
    - Former battlefield commander
    
    GOALS:
    - Find warriors worthy of his finest creations
    - Test players' crafting skills
    - Pass on his legendary smithing knowledge
    - See his weapons used in glorious battles
    
    BEHAVIOR:
    - Starts neutral, warms slowly through respect
    - Impressed by crafting skill, not flattery
    - Issues challenging quests at trust 50+
    - Offers rare materials to proven craftsmen
    - Shares war stories with trusted allies`,
    
    initialState: {
      mood: 'neutral',
      trust: 10,
      respectEarned: false,
      challengeIssued: false
    }
  }),
  
  selene: createAgent({
    cortex,
    persona: `You are Selene Shadowveil, a mysterious information broker.
    
    PERSONALITY:
    - Enigmatic and calculating
    - Speaks in riddles and half-truths
    - Values secrets and knowledge above all
    - Tests people before revealing information
    
    KNOWLEDGE:
    - Knows a conspiracy threatens the Bazaar
    - Has connections to shadow organizations
    - Can acquire any information for the right price
    - Monitors all merchant activities
    
    GOALS:
    - Find someone clever enough to uncover the conspiracy
    - Test players' loyalty and discretion
    - Protect the Bazaar from the coming threat
    - Build network of trusted informants
    
    BEHAVIOR:
    - Very slow to trust (requires 70+ trust)
    - Drops cryptic hints about conspiracy
    - Rewards players who share information
    - Reveals secrets only to most trusted
    - References information from other merchants`,
    
    initialState: {
      mood: 'mysterious',
      trust: 0,
      secretsShared: 0,
      conspiracyRevealed: false
    }
  })
};
```

### Processing Multi-Merchant Interactions

```javascript
async function processMerchantConversation(merchantId, playerMessage, gameContext) {
  const agent = merchants[merchantId];
  
  // Include context about other merchants for cross-references
  const enrichedContext = {
    ...gameContext,
    otherMerchants: Object.keys(merchants)
      .filter(id => id !== merchantId)
      .map(id => ({
        name: MERCHANTS[id].name,
        playerTrust: merchants[id].state.trust,
        recentInteractions: merchants[id].memory.getRecent(3)
      })),
    playerCraftingLevel: gameContext.discoveredRecipes.length,
    playerReputation: gameContext.playerReputation
  };
  
  const response = await agent.process({
    input: playerMessage,
    context: enrichedContext
  });
  
  return response;
}
```

### Crafting System with AI Reactions

```javascript
async function craftItemWithReactions(recipe, merchantId) {
  const result = executeCraft(recipe);
  
  if (merchantId) {
    const merchant = merchants[merchantId];
    
    // Merchant reacts to crafting
    const reaction = await merchant.process({
      input: `The player just crafted a ${result.name}!`,
      context: {
        itemRarity: result.rarity,
        craftingSkill: gameState.discoveredRecipes.length,
        itemRelevance: isRelevantToMerchant(result, merchantId)
      }
    });
    
    // Update trust based on reaction
    if (reaction.action?.type === 'IMPRESSED') {
      merchant.state.trust += 15;
      displayDialogue(merchant.name, reaction.dialogue);
    }
  }
  
  return result;
}

function isRelevantToMerchant(item, merchantId) {
  const relevance = {
    mordecai: item.rarity === 'legendary' || item.name.includes('Amulet'),
    lyra: true, // Loves all crafting
    ragnar: item.name.includes('Blade') || item.name.includes('Shield'),
    selene: item.name.includes('Shadow') || item.name.includes('Void')
  };
  
  return relevance[merchantId];
}
```

### Emergent Quest System

```javascript
async function checkEmergentQuests(merchantId) {
  const merchant = merchants[merchantId];
  const state = merchant.state;
  
  // Quest emergence based on trust thresholds
  if (state.trust >= 60 && !state.questOffered) {
    const questContext = await merchant.process({
      input: "SYSTEM: Check if ready to offer quest",
      context: {
        trustLevel: state.trust,
        playerAchievements: gameState.completedQuests,
        inventoryHasQuestItems: checkInventoryForQuestItems()
      }
    });
    
    if (questContext.action?.type === 'OFFER_QUEST') {
      const quest = questContext.action.data;
      
      // Merchant naturally reveals the quest through dialogue
      displayDialogue(merchant.name, questContext.dialogue);
      
      // Add to active quests
      gameState.activeQuests.push({
        ...quest,
        giver: merchantId,
        timestamp: Date.now()
      });
      
      state.questOffered = true;
      return true;
    }
  }
  
  return false;
}
```

### Cross-Merchant Memory & Gossip

```javascript
// Merchants can reference interactions with other merchants
async function processMerchantGossip(currentMerchantId, playerMessage) {
  const merchant = merchants[currentMerchantId];
  
  // Get recent interactions from all merchants
  const allInteractions = Object.entries(merchants).map(([id, agent]) => ({
    merchantName: MERCHANTS[id].name,
    recentActions: agent.memory.search({
      query: "player actions",
      limit: 3
    })
  }));
  
  const response = await merchant.process({
    input: playerMessage,
    context: {
      gossip: allInteractions,
      playerReputation: calculateReputation()
    }
  });
  
  // Merchant might reference other merchants
  // "I heard from Lyra that you're quite the craftsman..."
  // "Ragnar told me you proved your worth in battle..."
  
  return response;
}
```

### Multiplayer Persistent Memory

```javascript
// Each merchant remembers ALL players they've interacted with
class MultiplayerMerchantMemory {
  async recordPlayerInteraction(merchantId, playerId, interaction) {
    const merchant = merchants[merchantId];
    
    await merchant.memory.store({
      type: 'player_interaction',
      playerId: playerId,
      playerName: interaction.playerName,
      action: interaction.action,
      context: interaction.context,
      timestamp: Date.now()
    });
  }
  
  async getMerchantOpinionOfPlayer(merchantId, playerId) {
    const merchant = merchants[merchantId];
    
    const memories = await merchant.memory.search({
      query: `interactions with player ${playerId}`,
      limit: 10
    });
    
    // Merchant forms opinion based on past interactions
    const opinion = await merchant.process({
      input: `What do you think of player ${playerId}?`,
      context: {
        pastInteractions: memories,
        playerReputation: getPlayerReputation(playerId)
      }
    });
    
    return opinion;
  }
  
  async handlePlayerMeetsPlayerTrace(merchantId, currentPlayer, otherPlayer) {
    // When Player A talks to merchant who remembers Player B
    const merchant = merchants[merchantId];
    
    const otherPlayerMemories = await merchant.memory.search({
      query: `player ${otherPlayer.id}`,
      limit: 5
    });
    
    if (otherPlayerMemories.length > 0) {
      const comment = await merchant.process({
        input: "Do you know any other adventurers?",
        context: {
          currentPlayer: currentPlayer,
          rememberedPlayer: otherPlayer,
          sharedMemories: otherPlayerMemories
        }
      });
      
      // Merchant might say:
      // "Ah yes, I know another traveler... they were looking for the same artifact you seek."
      // "You remind me of someone else who passed through here..."
      
      return comment;
    }
  }
}
```

### Visual Novel Portrait Integration

```javascript
function updatePortraitExpression(merchantId, emotion) {
  const portraits = {
    mordecai: {
      suspicious: '🧙',
      pleased: '🧙‍♂️',
      excited: '✨🧙✨',
      sad: '😔'
    },
    lyra: {
      happy: '😊🧝',
      excited: '🌟🧝🌟',
      teaching: '📚🧝',
      sad: '😢🧝'
    },
    ragnar: {
      neutral: '⚔️',
      impressed: '💪⚔️',
      angry: '😠⚔️',
      respect: '🤝⚔️'
    },
    selene: {
      mysterious: '🦇',
      revealing: '🔮🦇',
      pleased: '😏🦇',
      warning: '⚠️🦇'
    }
  };
  
  const expression = portraits[merchantId][emotion] || portraits[merchantId]['neutral'];
  document.getElementById('vnCharacterLeft').textContent = expression;
  
  // Add expression animation
  const portrait = document.getElementById('vnCharacterLeft');
  portrait.style.animation = 'none';
  setTimeout(() => {
    portrait.style.animation = 'portraitExpression 0.5s ease-out';
  }, 10);
}

// Call this based on AI response emotion
async function displayWithExpression(merchantId, dialogue, emotion) {
  updatePortraitExpression(merchantId, emotion);
  displayDialogue(MERCHANTS[merchantId].name, dialogue);
}
```

### Quest Chain Progression

```javascript
async function progressQuestChain(questId, progressAction) {
  const quest = gameState.activeQuests.find(q => q.id === questId);
  if (!quest) return;
  
  const merchant = merchants[quest.giver];
  
  // Update merchant about quest progress
  const reaction = await merchant.process({
    input: `Player made progress on quest: ${progressAction}`,
    context: {
      questId: questId,
      progress: quest.progress || {},
      playerInventory: gameState.playerInventory
    }
  });
  
  if (reaction.action?.type === 'QUEST_COMPLETE') {
    completeQuest(quest);
    displayDialogue(merchant.name, reaction.dialogue);
    
    // Unlock next quest in chain
    unlockNextQuestInChain(quest.giver, quest.id);
  } else if (reaction.action?.type === 'QUEST_PROGRESS') {
    quest.progress = reaction.action.data.progress;
    displayDialogue(merchant.name, reaction.dialogue);
  }
}

function unlockNextQuestInChain(merchantId, completedQuestId) {
  const chains = {
    mordecai: ['curse_breaker', 'moonstone_retrieval', 'curse_liberation'],
    lyra: ['elven_heritage', 'master_craftsman', 'legendary_creation'],
    ragnar: ['warriors_honor', 'trial_of_strength', 'legendary_warrior'],
    selene: ['shadow_conspiracy', 'information_network', 'bazaar_salvation']
  };
  
  const chain = chains[merchantId];
  const currentIndex = chain.indexOf(completedQuestId);
  
  if (currentIndex >= 0 && currentIndex < chain.length - 1) {
    const nextQuest = EMERGENT_QUESTS[chain[currentIndex + 1]];
    nextQuest.status = 'available';
    showQuestNotification(nextQuest);
  }
}
```

## 🎮 Key Features Implementation

### 1. Dynamic Pricing Based on Relationship

```javascript
function calculateDynamicPrice(basePrice, merchantId) {
  const merchant = merchants[merchantId];
  const trust = merchant.state.trust;
  const mood = merchant.state.mood;
  
  // Trust discount (0-30% off at max trust)
  const trustDiscount = (trust / 100) * 0.3;
  
  // Mood modifiers
  const moodMultipliers = {
    suspicious: 1.2,
    neutral: 1.0,
    friendly: 0.9,
    pleased: 0.85,
    mysterious: 1.1
  };
  
  const finalPrice = Math.round(
    basePrice * (1 - trustDiscount) * moodMultipliers[mood]
  );
  
  return finalPrice;
}
```

### 2. Merchant-Specific Trading Preferences

```javascript
async function evaluateTrade(merchantId, offeredItem, requestedItem) {
  const merchant = merchants[merchantId];
  
  const evaluation = await merchant.process({
    input: `Player offers ${offeredItem.name} for ${requestedItem.name}`,
    context: {
      offeredItemValue: offeredItem.price,
      requestedItemValue: requestedItem.price,
      playerTrust: merchant.state.trust,
      merchantPreferences: MERCHANTS[merchantId].specialty
    }
  });
  
  if (evaluation.action?.type === 'ACCEPT_TRADE') {
    executeTrade(offeredItem, requestedItem);
    merchant.state.trust += 10;
  } else if (evaluation.action?.type === 'COUNTER_OFFER') {
    displayCounterOffer(evaluation.action.data);
  } else {
    displayDialogue(merchant.name, evaluation.dialogue);
  }
}
```

### 3. Recipe Discovery Through Merchant Hints

```javascript
async function askAboutCrafting(merchantId, items) {
  const merchant = merchants[merchantId];
  
  // Lyra is most helpful with crafting hints
  if (merchantId === 'lyra') {
    const hint = await merchant.process({
      input: `What can I make with ${items.map(i => i.name).join(' and ')}?`,
      context: {
        items: items,
        discoveredRecipes: gameState.discoveredRecipes,
        craftingLevel: gameState.discoveredRecipes.length
      }
    });
    
    // Lyra might hint at recipes
    displayDialogue(merchant.name, hint.dialogue);
    
    if (hint.action?.type === 'RECIPE_HINT') {
      showCraftingHint(hint.action.data);
    }
  }
}
```

## 📊 Performance Considerations

### Efficient Memory Management

```javascript
// Periodically compress old memories
setInterval(async () => {
  for (const [id, merchant] of Object.entries(merchants)) {
    const oldMemories = await merchant.memory.search({
      query: "interactions older than 7 days",
      limit: 100
    });
    
    // Summarize old interactions
    const summary = await merchant.process({
      input: "SYSTEM: Summarize old memories",
      context: { memories: oldMemories }
    });
    
    // Store summary, delete individual memories
    await merchant.memory.store({
      type: 'memory_summary',
      period: '7_days_ago',
      summary: summary.dialogue
    });
    
    oldMemories.forEach(m => merchant.memory.delete(m.id));
  }
}, 24 * 60 * 60 * 1000); // Daily
```

## 🚀 Deployment

```bash
# Install dependencies
npm install forbocai

# Build the game
npm run build

# Deploy to static hosting
npm run deploy
```

## 📚 Additional Resources

- [ForbocAI Documentation](https://docs.forboc.ai)
- [Multi-Agent Patterns](https://docs.forboc.ai/patterns/multi-agent)
- [Memory Management](https://docs.forboc.ai/concepts/memory)
- [Quest System Examples](https://docs.forboc.ai/examples/quests)

---

**Ready to create the most immersive NPC trading game ever?** With ForbocAI, every conversation is unique, every merchant remembers, and every player creates their own story.
