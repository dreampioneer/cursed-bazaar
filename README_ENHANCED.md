# The Cursed Bazaar 🏺

A revolutionary multi-merchant trading game powered by ForbocAI's autonomous AI agents. Experience emergent storytelling, deep NPC relationships, and a living world that remembers every choice you make.

![Version](https://img.shields.io/badge/version-2.0.0-gold)
![ForbocAI](https://img.shields.io/badge/ForbocAI-Powered-purple)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎮 What Makes This Special?

Unlike traditional games with scripted NPCs, **The Cursed Bazaar** features:

### 🤖 Autonomous AI Merchants
- **4 unique personalities** that genuinely remember you
- **Dynamic moods** that affect pricing and availability
- **Emergent behavior** - merchants pursue their own goals
- **Cross-merchant gossip** - they talk about you to each other!

### ⚒️ Deep Crafting System
- **Drag-and-drop** item combination
- **Discovery-based recipes** - experiment to learn
- **Merchant reactions** - NPCs get excited about your creations
- **Rarity tiers**: Common → Uncommon → Rare → Legendary

### 📜 Emergent Quest Chains
- **Relationship-gated quests** unlock at trust milestones
- **4 main storylines**, one per merchant
- **Quests branch** based on your choices and relationships
- **True emergent storytelling** - not scripted, genuinely adaptive

### 🎭 Visual Novel Integration
- **Character portraits** with expressions
- **Dialogue choices** that matter
- **Cinematic presentation** with smooth animations
- **Voice in the text** - each merchant speaks distinctly

### 👥 Multiplayer Memory System
- **Persistent NPC memory** across all players
- **Merchants remember everyone** they've traded with
- **Player reputation** that persists between sessions
- **Indirect interactions** - find traces of other players

## 🏛️ The Merchants

### 🧙 Mordecai the Cursed
**"The shadows whisper of your arrival..."**

- **Specialty**: Arcane Artifacts & Dark Lore
- **Personality**: Suspicious → Wise Mentor
- **Starting Trust**: 0% (Very Suspicious)
- **Quest**: Break his centuries-old curse
- **Unlocks**: Legendary arcane items, curse-breaking knowledge

**Trading Tips**:
- Honest conversation builds trust faster
- Shows interest in rare magical artifacts
- Loves discussing arcane theory
- Reveals secrets at 60%+ trust

---

### 🧝 Lyra Moonwhisper
**"The forest sings of your potential!"**

- **Specialty**: Elven Crafts & Nature Magic
- **Personality**: Cheerful Teacher
- **Starting Trust**: 20% (Friendly)
- **Quest**: Recover her stolen family heirlooms
- **Unlocks**: Master crafting recipes, elven artifacts

**Trading Tips**:
- Always excited to help with crafting
- Gives free recipe hints
- Discounts for players who craft a lot
- Best merchant for beginners

---

### ⚔️ Ragnar Ironfist
**"Prove your worth, adventurer."**

- **Specialty**: Weapons, Armor & Battle Gear
- **Personality**: Gruff Warrior → Respectful Mentor
- **Starting Trust**: 10% (Skeptical)
- **Quest**: Forge a weapon worthy of legends
- **Unlocks**: Legendary weapons, smithing techniques

**Trading Tips**:
- Respects action over words
- Impressed by crafted weapons
- Challenges you to prove yourself
- Loyalty rewarded with rare materials

---

### 🦇 Selene Shadowveil
**"Knowledge has a price... are you willing to pay?"**

- **Specialty**: Dark Magic, Secrets & Information
- **Personality**: Mysterious Information Broker
- **Starting Trust**: 0% (Deeply Suspicious)
- **Quest**: Uncover the conspiracy threatening the Bazaar
- **Unlocks**: Shadow magic, forbidden knowledge, meta-plot

**Trading Tips**:
- Hardest to gain trust (requires 70%+)
- Values secrets and information
- Tests your loyalty extensively
- Final quest reveals the true story
- Can reference other merchants' secrets

## 🎯 Core Gameplay Loop

```
1. SELECT MERCHANT → Browse their personality and wares
2. NEGOTIATE → Build relationships through dialogue
3. TRADE → Buy items with dynamic pricing
4. CRAFT → Discover new recipes by experimentation
5. QUEST → Unlock missions as trust grows
6. REPEAT → Each merchant offers unique progression
```

## ⚒️ Crafting System

### How It Works

1. **Drag items** from your inventory into the crafting slots (3 slots available)
2. Click **"Craft Item"** to attempt combination
3. **Discover recipes** through experimentation
4. **NPCs react** to your creations!

### Known Recipes (Spoilers!)

<details>
<summary>Click to reveal crafting recipes</summary>

**2-Item Recipes:**
- Healing Potion + Wood Essence = **Greater Healing Potion**
- Iron Ingot + Shadow Essence = **Shadow Blade**
- Cursed Amulet + Blood Ruby = **Amulet of Power**
- Silver Thread + Crystal Lens = **Enchanted Cloak**

**3-Item Recipe:**
- Wood Essence + Crystal Lens + Silver Thread = **Staff of Light** (Legendary!)

*Note: Many more recipes exist - experiment!*
</details>

### Merchant Reactions to Crafting

- **Lyra**: Excited by ALL crafts, offers hints and praise
- **Mordecai**: Impressed by arcane/legendary items
- **Ragnar**: Respects weapon/armor crafting
- **Selene**: Intrigued by shadow/dark magic items

Crafting grants **+15 trust** with relevant merchants!

## 📜 Quest Progression

### Trust Requirements

| Quest | Merchant | Trust Needed | Rewards |
|-------|----------|--------------|---------|
| Break Mordecai's Curse | Mordecai | 60% | 200g, Liberation Ring, +50 rep |
| Lyra's Lost Heirloom | Lyra | 40% | 150g, Master Crafting Kit, +40 rep |
| Ragnar's Challenge | Ragnar | 50% | 250g, Warrior's Blessing, +60 rep |
| Secrets of the Bazaar | Selene | 70% | 300g, Shadowkey, +80 rep |

### Quest Chains

Each main quest unlocks 2-3 follow-up quests, creating **branching storylines**:

```
Mordecai: Curse Breaker → Moonstone Retrieval → Liberation
Lyra: Elven Heritage → Master Craftsman → Legendary Creation  
Ragnar: Warrior's Honor → Trial of Strength → Legendary Warrior
Selene: Shadow Conspiracy → Information Network → Bazaar Salvation
```

**Meta-Plot**: Complete all 4 merchant storylines to reveal the true threat to the Bazaar!

## 🏗️ Technical Architecture

### File Structure

```
cursed-bazaar/
├── cursed-bazaar.html          # Main game UI
├── game-enhanced.js            # Game logic & state management
├── INTEGRATION_GUIDE.md        # ForbocAI integration details
├── README.md                   # This file
└── package.json                # Dependencies
```

### Current State: Demo Mode

The game currently runs in **demo mode** with simulated AI responses. This lets you:
- ✅ Experience the full UI and mechanics
- ✅ Test crafting and trading systems
- ✅ See the visual novel portraits
- ✅ Understand the game flow

### Enabling Full AI (ForbocAI Integration)

```bash
# Install ForbocAI SDK
npm install forbocai

# Replace simulation in game-enhanced.js
import { createCortex, createAgent } from 'forbocai';

# See INTEGRATION_GUIDE.md for complete instructions
```

With ForbocAI enabled:
- 🧠 **True autonomous NPCs** with goals and memory
- 💬 **Contextual dialogue** that references past interactions
- 🔄 **Emergent storytelling** unique to each playthrough
- 🌐 **Multiplayer memory** - NPCs remember all players
- 📊 **Dynamic quest generation** based on relationships

## 🎨 Design Philosophy

### Visual Aesthetic

**Dark Fantasy Luxury**
- Deep purples, mystical golds, ember oranges
- Grain textures and ambient effects
- Smooth micro-animations
- Visual novel-inspired portraits

### Typography

- **Display**: Pirata One (mystical headers)
- **Headings**: Cinzel (elegant subheads)
- **Body**: Crimson Pro (readable serif)

### Animation Principles

- **Entrance**: Staggered fade-in-up
- **Micro-interactions**: Smooth hover states
- **Notifications**: Slide from right
- **Portraits**: Float and pulse effects

## 🚀 Getting Started

### Option 1: Play Demo (No Setup)

1. Download `cursed-bazaar.html`
2. Open in any modern browser
3. Start trading immediately!

### Option 2: Full Development Setup

```bash
# Clone repository
git clone <your-repo>
cd cursed-bazaar

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

### Option 3: Enable Full AI

See **INTEGRATION_GUIDE.md** for complete ForbocAI setup instructions.

## 🎓 Game Tips & Strategies

### Building Trust Quickly

1. **Ask about their story** - "Tell me about yourself" builds trust
2. **Buy items** - Each purchase grants +10 trust
3. **Craft relevant items** - +15 trust with impressed merchants
4. **Complete quests** - Major trust boosts
5. **Share information** - Selene especially values this

### Optimal Trading Route

**For New Players:**
1. Start with **Lyra** (friendliest, gives crafting hints)
2. Buy Silver Thread & Wood Essence
3. Learn basic crafting
4. Move to **Ragnar** (need weapons)
5. Build trust with **Mordecai** (arcane items)
6. Finally approach **Selene** (hardest, but reveals plot)

### Gold Management

- **Don't hoard gold** - building relationships is more valuable
- **Craft > Buy** - Crafted items are more valuable
- **Trust = Discounts** - Invest in relationships early
- **Quest rewards** are very lucrative

### Crafting Strategy

1. **Experiment early** - Discovery grants bonus trust
2. **Save rare items** for 3-item recipes
3. **Ask Lyra** for hints before wasting materials
4. **Show off** legendary crafts to Ragnar

## 🌐 Multiplayer Features

### Persistent World

- **NPCs remember every player** they've met
- **Your reputation** affects prices for all your characters
- **Other players' actions** influence merchant moods
- **Indirect encounters** - find traces of other players

### Coming Soon

- [ ] Direct player-to-player trading
- [ ] Shared quest objectives
- [ ] Competitive crafting rankings
- [ ] Merchant faction wars (players choose sides)

## 🛠️ Development Roadmap

### Phase 1: Core Experience ✅
- [x] 4 unique merchants
- [x] Crafting system
- [x] Quest framework
- [x] Visual novel portraits
- [x] Demo mode

### Phase 2: ForbocAI Integration 🔄
- [ ] Full AI merchant personalities
- [ ] Memory system
- [ ] Emergent dialogue
- [ ] Dynamic quest generation

### Phase 3: Enhanced Features 📋
- [ ] Voice acting for merchants
- [ ] Animated character portraits
- [ ] 10+ additional craftable items
- [ ] Secret merchants (unlock conditions)

### Phase 4: Multiplayer 🌐
- [ ] Real-time player presence
- [ ] Trading between players
- [ ] Shared world events
- [ ] Merchant faction system

### Phase 5: Mobile & Console 📱
- [ ] Mobile-optimized UI
- [ ] Touch controls
- [ ] Cloud save system
- [ ] Cross-platform play

## 🤝 Contributing

We welcome contributions! Areas where help is appreciated:

- **More crafting recipes** - Design new item combinations
- **Additional merchants** - Create unique personalities
- **Quest storylines** - Write emergent quest chains
- **UI improvements** - Enhance visual design
- **ForbocAI patterns** - Optimize AI integration

## 📄 License

MIT License - feel free to use this as a template for your own ForbocAI-powered games!

## 🙏 Credits

**Built with:**
- [ForbocAI SDK](https://forboc.ai) - Autonomous AI agent framework
- [Google Fonts](https://fonts.google.com) - Pirata One, Cinzel, Crimson Pro
- [Claude](https://claude.ai) - Initial development and design

**Special Thanks:**
- ForbocAI community for agent design patterns
- Beta testers for feedback
- You, for playing!

## 📞 Support & Community

- **Discord**: [Join our community](https://discord.gg/6hr2jHqnsG)
- **Issues**: [Report bugs](https://github.com/your-repo/issues)
- **Docs**: [ForbocAI Documentation](https://docs.forboc.ai)

---

## 🎭 Final Thoughts

*The Cursed Bazaar* isn't just a game - it's a **living world** where NPCs have their own goals, memories, and personalities. Every playthrough is unique because the merchants genuinely remember and adapt to you.

**Ready to step into the Bazaar?**

Your journey begins with a simple choice: which merchant will you approach first?

Choose wisely - in a world where NPCs remember everything, your reputation is everything.

---

*"Welcome, traveler. The merchants await..."*
