/**
 * "The Last Dungeon" - JavaScript Port (Browser)
 * Spells System - Converted from src/spells.py
 */

const SpellType = {
    FIREBALL: 'fireball',
    ICE_SPEAR: 'ice_spear',
    HEAL: 'heal',
    MIND_FISSURE: 'mind_fissure',
    DEFEND: 'defend',
    DETERMINATION: 'determination'
};

const SPELL_COSTS = {
    fireball: 10,
    ice_spear: 15,
    heal: 8,
    mind_fissure: 25,
    defend: 15,
    determination: 20
};

const SPELL_RECOVERY = {
    fireball: 3,
    ice_spear: 4,
    heal: 2,
    mind_fissure: 5,
    defend: 6,
    determination: 7
};

class Spell {
    constructor(display_name, internal_name, elemental_type, base_mana_cost, base_range, base_area_of_effect, base_piercing, base_damage_value) {
        this.display_name = display_name;
        this.internal_name = internal_name;
        this.elemental_type = elemental_type;
        this.base_mana_cost = base_mana_cost;
        this.base_range = base_range;
        this.base_area_of_effect = base_area_of_effect;
        this.base_piercing = base_piercing;
        this.base_damage_value = base_damage_value;
        this.level = 1;
    }
    
    getDamage(level) {
        return Math.max(1, this.base_damage_value + (level - 1) * 2);
    }
    
    getHeal(level) {
        return Math.max(1, 5 + (level - 1) * 3);
    }
}

// Define available spells
const AVAILABLE_SPELLS = {
    fireball: new Spell('Fireball', SpellType.FIREBALL, 10, 3, 28),
    ice_spear: new Spell('Ice Spear', SpellType.ICE_SPEAR, 15, 4, 56),
    heal: new Spell('Heal', SpellType.HEAL, 8, 2, 70),
    mind_fissure: new Spell('Mind Fissure', SpellType.MIND_FISSURE, 25, 5, 18),
    defend: new Spell('Defend', SpellType.DEFEND, 15, 6, 0),
    determination: new Spell('Determination', SpellType.DETERMINATION, 20, 7, 0)
};

const ALL_SPELLS = {
    fireball: AVAILABLE_SPELLS.fireball,
    ice_spear: AVAILABLE_SPELLS.ice_spear,
    heal: AVAILABLE_SPELLS.heal,
    mind_fissure: AVAILABLE_SPELLS.mind_fissure,
    defend: AVAILABLE_SPELLS.defend,
    determination: AVAILABLE_SPELLS.determination
};

// Available spells for UI display
const AVAILABLE_SPELLS_LIST = [
    ['fireball', SpellType.FIREBALL, 10, 3, 28],
    ['ice_spear', SpellType.ICE_SPEAR, 15, 4, 56],
    ['heal', SpellType.HEAL, 8, 2, 70],
    ['mind_fissure', SpellType.MIND_FISSURE, 25, 5, 18],
    ['defend', SpellType.DEFEND, 15, 6, 0],
    ['determination', SpellType.DETERMINATION, 20, 7, 0]
];

/**
 * Get a spell by name
 */
function getSpellByName(name) {
    return ALL_SPELLS[name];
}

/**
 * Get all available spells
 */
function getAvailableSpells() {
    return Object.values(ALL_SPELLS);
}

// Global state for spellcasting
let currentCasterId = null;
let spellCastingChar = null;

/**
 * Set current caster character
 */
function setCurrentCaster(char) {
    if (typeof char === 'object') {
        // Assume char has a 'name' field for identification
        spellCastingChar = char;
    }
}

// Character spells data structure
const characterSpells = {};

/**
 * Get character's available spells
 */
function getCharacterSpells(charId) {
    return Object.values(ALL_SPELLS);
}

/**
 * Calculate mana cost for a spell
 */
function calculateManaCost(spellName) {
    return SPELL_COSTS[spellName] || 0;
}

/**
 * Calculate mana recovery for a spell
 */
function calculateManaRecovery(spellName) {
    return SPELL_RECOVERY[spellName] || 0;
}

/**
 * Check if character can cast a spell
 */
function canCastSpell(char, spellName) {
    // All characters have access to all spells by default
    return true;
}

/**
 * Calculate spell effect for a character
 */
function calculateSpellEffect(charId, spellName) {
    const spell = getSpellByName(spellName);
    if (spell === null) {
        return 0;
    }
    // Simple calculation: spell_level * base_value + level bonus
    return Math.max(1, spell.damageValue + (spell.level - 1) * 2);
}

/**
 * Cast a spell for a character
 */
function castSpell(charId, spellName, targetX = null, targetY = null) {
    // Get characters in player (Map: playerId -> charId)
    let chars = [];
    if (typeof window.currentPlayer !== 'undefined' && currentPlayer.characters && typeof currentPlayer.characters === 'object') {
        const charIds = Object.keys(currentPlayer.characters);
        chars = charIds.map(charId => {
            return currentPlayer.characters[charId];
        }).filter(c => c !== undefined);
    }
    
    if (chars.length === 0) {
        console.log(`❌ No characters to cast spell for.`);
        return false;
    }
    
    // Use first character (can also allow selection later)
    const char = chars[0];
    
    // Check if character has enough MP to cast the spell
    const cost = calculateManaCost(spellName);
    const currentMp = char.mp || 20;
    
    if (currentMp < cost) {
        console.log(`❌ Not enough mana to cast ${spellName}. Need ${cost} MP.`);
        return false;
    }
    
    // Check if spell can be cast by this character
    if (!canCastSpell(char, spellName)) {
        console.log(`❌ Cannot cast ${spellName}.`);
        return false;
    }
    
    // Consume mana cost
    char.mp -= cost;
    console.log(`☢️ Cast ${spellName}! Used ${cost} MP.`);
    
    // Recover mana per use
    const recovery = calculateManaRecovery(spellName);
    if (recovery > 0) {
        char.mp += recovery;
        console.log(`🔋 Recovered ${recovery} MP from casting ${spellName}.`);
    }
    
    return true;
}

/**
 * Get available spells for UI display
 */
function getAvailableSpellsForUI() {
    return AVAILABLE_SPELLS_LIST;
}

// Global player state (simulating the Python current_player)
let currentPlayer = null;

/**
 * Set player object
 */
function setPlayer(player) {
    currentPlayer = player;
}

/**
 * Cast spell for a specific player
 */
function castSpellForPlayer(playerId, spellName) {
    if (!currentPlayer || typeof currentPlayer !== 'object') {
        console.log("❌ No player found.");
        return null;
    }
    
    // Get characters in player (Map: playerId -> charId)
    let chars = [];
    if (currentPlayer.characters && typeof currentPlayer.characters === 'object') {
        const charIds = Object.keys(currentPlayer.characters);
        chars = charIds.map(charId => {
            return currentPlayer.characters[charId];
        }).filter(c => c !== undefined);
    }
    
    if (chars.length === 0) {
        console.log("❌ No characters to cast spell for.");
        return null;
    }
    
    // Use first character (can also allow selection later)
    const charId = chars[0].char_id;
    
    // Try to cast spell
    const success = castSpell(charId, spellName);
    
    return success ? 'success' : 'failure';
}
