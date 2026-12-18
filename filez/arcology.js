// =============================================
// ARCOLOGY — Zone Exploration Engine v0.1
// =============================================

(function() {
  'use strict';

  // ---- UTILITIES ----
  function d6() { return Math.floor(Math.random() * 6) + 1; }
  function d4() { return Math.floor(Math.random() * 4) + 1; }
  function d10() { return Math.floor(Math.random() * 10) + 1; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function esc(str) {
  var d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML;
}

  // ---- TABLES ----
  var LOCATION_FEATURES = {
    1: 'quiet', 2: 'quiet',
    3: 'patrol',
    4: 'surveillance',
    5: 'terminal',
    6: 'shortcut'
  };

  var QUIET_ZONES = {
    1: { name: 'Abandoned Office',  icon: 'fa-building',    effect: 'stress', desc: 'abandoned office — dust and silence' },
    2: { name: 'Maint. Closet',     icon: 'fa-toolbox',     effect: 'cache',  desc: 'maintenance closet — something useful' },
    3: { name: 'Security Station',  icon: 'fa-shield-halved', effect: 'sl_down', desc: 'security station — you loop the feeds' },
    4: { name: 'Comms Hub',         icon: 'fa-tower-broadcast', effect: 'intel_bonus', desc: 'comms hub — you tap the line' },
    5: { name: 'Medical Bay',       icon: 'fa-kit-medical', effect: 'heal',   desc: 'medical bay — supplies on the shelf' },
    6: { name: 'Safe Room',         icon: 'fa-door-closed', effect: 'safe',   desc: 'safe room — the door seals behind you' }
  };

  var ZONE_NAMES = [
    'Cargo Bay', 'Maintenance', 'Server Room', 'Bio Lab',
    'Atrium', 'Data Vault', 'Cryo Wing', 'Fabrication',
    'Comms Array', 'Executive Suite', 'Power Core', 'Transit Hub',
    'Waste Processing', 'R&D Lab', 'Armory', 'Observation Deck'
  ];

  var ZONE_ICONS = {
    'Cargo Bay': 'fa-right-from-bracket',
    'Maintenance': 'fa-wrench',
    'Server Room': 'fa-server',
    'Bio Lab': 'fa-biohazard',
    'Atrium': 'fa-building-columns',
    'Data Vault': 'fa-database',
    'Cryo Wing': 'fa-snowflake',
    'Fabrication': 'fa-industry',
    'Comms Array': 'fa-satellite-dish',
    'Executive Suite': 'fa-user-tie',
    'Power Core': 'fa-bolt',
    'Transit Hub': 'fa-train-subway',
    'Waste Processing': 'fa-dumpster',
    'R&D Lab': 'fa-flask',
    'Armory': 'fa-gun',
    'Observation Deck': 'fa-binoculars'
  };

  var COMPLICATION_TABLE = {
    1: { name: 'Alert',            effect: 'encounter',   desc: 'a nearby patrol heads your way' },
    2: { name: 'Noise',            effect: 'noise',       desc: 'you cause a disturbance' },
    3: { name: 'Resource Drain',   effect: 'drain',       desc: 'you lose a resource' },
    4: { name: 'Time Loss',        effect: 'sl_up',       desc: 'it takes too long' },
    5: { name: 'Evidence',         effect: 'evidence',    desc: 'you leave evidence behind' },
    6: { name: 'Gear Malfunction', effect: 'malfunction', desc: 'something stops working' }
  };

  var RESOURCE_CACHE = {
    1: { name: 'Medkit',        desc: 'heals 4 HP' },
    2: { name: 'EMP Charge',    desc: 'disable one electronic system' },
    3: { name: 'Program Patch', desc: 'auto-succeed one cybercombat roll' },
    4: { name: 'Intel',         desc: 'spend between missions for upgrades' }
  };

  // ---- GAME STATE ----
  var state = {
    // operative
    hp: 28,
    maxHp: 28,
    stress: 0,
    patches: 4,
    gear: [],
    maxGear: 6,
    skills: { cybercombat: 4, stealth: 3, security: 2, presence: 1 }, // base +1 solo bonus
    overrideUsed: false,
    ghostUsed: false,
    nextBonus: 0, // +1 to next roll from crits/intel

    // mission
    securityLevel: 0,
    encounterBase: 3, // encounters trigger on 1-encounterBase
    evidencePenalty: 0,
    turn: 0,
    missionPhase: 'explore', // explore, escape, complete

    // zones
    zones: [],
    connections: [],
    currentZone: 0,
    totalZones: 0,
    objectiveZone: -1,

    // combat (placeholder for next stage)
    inCombat: false,
    combatState: null
  };

  // ---- ZONE GRAPH ----
  function initZones(count) {
    count = count || 5;
    var available = ZONE_NAMES.slice();
    // first zone is always Cargo Bay (entry/extract)
    var entryName = 'Cargo Bay';
    available.splice(available.indexOf(entryName), 1);

    state.zones = [];
    state.connections = [];

    // create entry zone
    state.zones.push({
      id: 0,
      name: entryName,
      icon: ZONE_ICONS[entryName] || 'fa-cube',
      explored: true,
      isEntry: true,
      isObjective: false,
      feature: null,
      tag: 'extract',
      tagColor: 'green'
    });

    // create remaining zones
    for (var i = 1; i < count; i++) {
      var nameIdx = Math.floor(Math.random() * available.length);
      var name = available.splice(nameIdx, 1)[0];
      var isObj = (i === count - 1);
      state.zones.push({
        id: i,
        name: isObj ? '???' : '???',
        realName: name,
        icon: isObj ? 'fa-crosshairs' : (ZONE_ICONS[name] || 'fa-cube'),
        explored: false,
        isEntry: false,
        isObjective: isObj,
        feature: null,
        tag: 'unexplored',
        tagColor: 'dim'
      });
    }

    state.objectiveZone = count - 1;
    state.totalZones = count;

    // build connections — simple chain with branches
    // connect 0→1, 1→2, etc., then add a branch or two
    for (var j = 0; j < count - 1; j++) {
      addConnection(j, j + 1);
    }
    // add one shortcut branch if 5+ zones
    if (count >= 5) {
      addConnection(0, 2);
    }

    state.currentZone = 0;
  }

  function addConnection(a, b) {
    // avoid duplicates
    for (var i = 0; i < state.connections.length; i++) {
      var c = state.connections[i];
      if ((c[0] === a && c[1] === b) || (c[0] === b && c[1] === a)) return;
    }
    state.connections.push([a, b]);
  }

  function getAdjacentZones(zoneId) {
    var adj = [];
    for (var i = 0; i < state.connections.length; i++) {
      var c = state.connections[i];
      if (c[0] === zoneId) adj.push(c[1]);
      if (c[1] === zoneId) adj.push(c[0]);
    }
    return adj;
  }

  // ---- SKILL CHECKS ----
  function rollCheck(skill, difficulty) {
    // Ghost Protocol: auto-succeed stealth
    if (skill === 'stealth' && state.ghostActive) {
      state.ghostActive = false;
      return {
        natural: 6,
        total: 99,
        difficulty: difficulty,
        outcome: 'clean',
        critical: false,
        ghost: true
      };
    }

    var roll = d6();
    var bonus = state.skills[skill] || 0;
    var stressPenalty = state.stress >= 5 ? -2 : (state.stress >= 3 ? -1 : 0);
    var slPenalty = 0;

    // SL penalties for stealth
    if (skill === 'stealth') {
      if (state.securityLevel === 5) {
        slPenalty = -6; // lockdown
      } else {
        slPenalty = -state.securityLevel;
      }
    }

    // SL4+ penalty to combat skills
    if (state.securityLevel >= 4 && ['cybercombat', 'stealth'].indexOf(skill) >= 0) {
      if (skill !== 'stealth') slPenalty += -1; // stealth already has its own penalty
    }

    var nextB = state.nextBonus;
    state.nextBonus = 0;

    var total = roll + bonus + stressPenalty + slPenalty + nextB;

    var result = {
      natural: roll,
      total: total,
      difficulty: difficulty,
      outcome: 'fail',
      critical: false,
      ghost: false
    };

    // critical fail
    if (roll === 1) {
      result.outcome = 'critfail';
      result.critical = true;
      return result;
    }

    // critical success
    if (roll === 6 && total >= 7) {
      result.critical = true;
    }

    if (total >= 7) {
      result.outcome = 'clean';
    } else if (total >= 5) {
      result.outcome = 'graze';
    } else {
      result.outcome = 'fail';
    }

    return result;
  }

  // ---- LOGGING ----
  var logEl = null;

  function log(text, cls) {
    if (!logEl) return;
    var div = document.createElement('div');
    if (cls) div.className = cls;
    div.innerHTML = text;
    logEl.appendChild(div);
    logEl.scrollTop = logEl.scrollHeight;
  }

  function logDivider() {
    log('──────────────────────────────────────', 'd');
  }

  // ---- COMPLICATIONS ----
  function rollComplication() {
    var roll = d6();
    var comp = COMPLICATION_TABLE[roll];
    log('> complication: ' + comp.desc, 'w');

    switch (comp.effect) {
      case 'encounter':
        if (state.inCombat) {
          log('> patrol incoming — reinforcements after this fight', 'w');
          if (state.combatState) state.combatState.reinforcements = true;
        } else {
          log('> patrol incoming — encounter triggered', 'w');
          triggerEncounter();
        }
        break;
      case 'noise':
        state.encounterBase = Math.min(state.encounterBase + 1, 5);
        log('> encounter range now 1-' + state.encounterBase, 'w');
        break;
      case 'drain':
        if (state.gear.length > 0) {
          var lost = state.gear.pop();
          log('> lost: ' + lost.name, 'w');
        } else {
          state.stress = Math.min(state.stress + 1, 5);
          log('> no gear to lose — stress +1 (now ' + state.stress + ')', 'w');
        }
        break;
      case 'sl_up':
        state.securityLevel = Math.min(state.securityLevel + 1, 5);
        log('> security level +1 (now ' + state.securityLevel + ')', 'w');
        break;
      case 'evidence':
        state.evidencePenalty++;
        log('> evidence left behind — escape roll -' + state.evidencePenalty, 'w');
        break;
      case 'malfunction':
        log('> gear malfunction — spend an action to repair next turn', 'w');
        break;
    }
  }

  // ---- ENCOUNTER CHECK ----
  function checkEncounter() {
    var roll = d6();
    if (roll <= state.encounterBase) {
      triggerEncounter();
      return true;
    }
    return false;
  }

  function triggerEncounter() {
    var roll = d6();
    if (roll <= 2) {
      log('> <i class="fa-solid fa-crosshairs ico-inline"></i> encounter: 2 security guards', 'w');
      initCombat({ type: 'guards', label: '2 Security Guards', count: 2, combat: 1, hp: 8, maxHp: 8, damage: 2, isElite: false, isDrone: false });
    } else if (roll === 3) {
      log('> <i class="fa-solid fa-crosshairs ico-inline"></i> encounter: 3 security guards', 'w');
      initCombat({ type: 'guards', label: '3 Security Guards', count: 3, combat: 2, hp: 12, maxHp: 12, damage: 2, isElite: false, isDrone: false });
    } else if (roll === 4) {
      log('> <i class="fa-solid fa-crosshairs ico-inline"></i> encounter: security drone', 'w');
      initCombat({ type: 'drone', label: 'Security Drone', count: 1, combat: 2, hp: 5, maxHp: 5, damage: 1, isElite: false, isDrone: true });
    } else if (roll === 5) {
      log('> obstacle: laser grid / genetic lock', 'w');
      resolveObstacle();
    } else {
      log('> twist — something unexpected', 'e');
      rollTwist();
    }
  }

  // ---- COMBAT SYSTEM ----
  function initCombat(enemy) {
    state.inCombat = true;
    state.combatState = {
      enemy: enemy,
      round: 0,
      distractedGroup: false, // enemy has -N on next attack
      distractPenalty: 0,
      distractedLastTurn: false, // can't distract same group consecutively
      stunned: false, // enemy can't act next turn
      playerAdvantage: 0 // +N to next attack
    };

    var zone = state.zones[state.currentZone];
    zone.tag = 'combat';
    zone.tagColor = 'red';

    log('> <i class="fa-solid fa-skull ico-inline"></i> combat initiated — ' + enemy.label, 'w');
    log('  > enemy hp: ' + enemy.hp + ' | combat +' + enemy.combat + ' | dmg ' + enemy.damage, '');
    combatRound();
  }

  function combatRound() {
    var cs = state.combatState;
    cs.round++;
    state.turn++;
    log('', '');
    log('> ── round ' + cs.round + ' ──', 'p');
    log('> your turn. choose an action:', 'p');
    updateUI();
    showActions();
  }

  function handleCombatCommand(cmd) {
    var parts = cmd.split(/\s+/);
    var action = parts[0];

    if (action === 'attack' || action === 'a') {
      combatAttack();
    } else if (action === 'distract' || action === 'distraction' || action === 'd') {
      combatDistract();
    } else if (action === 'overload' || action === 'o') {
      combatOverload();
    } else if (action === 'shock' || action === 'system') {
      combatSystemShock();
    } else if (action === 'patch') {
      combatUsePatch();
    } else if (action === 'use') {
      combatUseItem(parts);
    } else if (action === 'flee' || action === 'run' || action === 'f') {
      combatFlee();
    } else if (action === 'status' || action === 'stat') {
      handleStatus();
      combatEnemyStatus();
    } else if (action === 'help' || action === 'h' || action === '?') {
      combatHelp();
    } else {
      log('> in combat: attack · distract · overload · shock · patch · use · flee · status', 's');
    }
  }

  // -- PLAYER ATTACK (Cybercombat as weapon) --
  function combatAttack() {
    var cs = state.combatState;
    var enemy = cs.enemy;
    var diff = enemy.isElite ? 8 : 6;
    var skill = 'cybercombat';
    var bonus = cs.playerAdvantage;
    cs.playerAdvantage = 0;

    log('> you attack — cybercombat diff ' + diff, 'p');

    // temporarily add bonus
    var oldNextBonus = state.nextBonus;
    state.nextBonus = oldNextBonus + bonus;

    var result = rollCheck(skill, diff);
    var skillVal = state.skills[skill] || 0;
    log('  > roll: ' + result.natural + '+' + skillVal + (bonus ? '+' + bonus : '') + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      log('> CRITICAL FAIL', 'w');
      handleCritFail();
      enemyTurn();
      return;
    }

    if (result.outcome === 'clean') {
      var dmg = 2; // hacker clean hit damage
      enemy.hp = Math.max(enemy.hp - dmg, 0);
      log('> clean hit — ' + dmg + ' damage', 'g');
      if (result.critical) handleCritSuccess();
    } else if (result.outcome === 'graze') {
      enemy.hp = Math.max(enemy.hp - 1, 0);
      log('> grazing hit — 1 damage', 'g');
      rollComplication();
    } else {
      log('> miss', 'w');
      // offer failure cost
      log('> pay a cost to convert to graze? (type: time / resources / exposure / strain / no)', 'p');
      state.combatState.awaitingFailureCost = 'attack';
      updateUI();
      return;
    }

    checkEnemyDeath() || enemyTurn();
  }

  // -- DISTRACTION (Standard Diff 5) --
  function combatDistract() {
    var cs = state.combatState;
    var enemy = cs.enemy;

    if (enemy.isDrone) {
      log('> can\'t distract a drone — use shock instead', 's');
      return;
    }

    if (cs.distractedLastTurn) {
      log('> can\'t distract same group consecutively', 's');
      log('> try overload or attack', 's');
      return;
    }

    log('> distraction — cybercombat diff 5', 'p');
    var result = rollCheck('cybercombat', 5);
    var skillVal = state.skills.cybercombat || 0;
    log('  > roll: ' + result.natural + '+' + skillVal + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
      cs.distractedLastTurn = false;
      enemyTurn();
      return;
    }

    if (result.outcome === 'clean') {
      cs.distractPenalty = 2;
      cs.distractedGroup = true;
      cs.distractedLastTurn = true;
      log('> guards distracted — their next attack at -2', 'g');
      if (result.critical) handleCritSuccess();
    } else if (result.outcome === 'graze') {
      cs.distractPenalty = 1;
      cs.distractedGroup = true;
      cs.distractedLastTurn = true;
      log('> partial distraction — their next attack at -1', 'g');
      log('> you become their priority target', 'w');
      rollComplication();
    } else {
      log('> distraction failed', 'w');
      cs.distractedLastTurn = false;
    }

    enemyTurn();
  }

  // -- OVERLOAD (Hard Diff 6, non-drone with electronics) --
  function combatOverload() {
    var cs = state.combatState;
    var enemy = cs.enemy;

    if (enemy.isDrone) {
      log('> drone is fully electronic — use shock for damage', 's');
      return;
    }

    log('> overload — cybercombat diff 6', 'p');
    var result = rollCheck('cybercombat', 6);
    var skillVal = state.skills.cybercombat || 0;
    log('  > roll: ' + result.natural + '+' + skillVal + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
      enemyTurn();
      return;
    }

    if (result.outcome === 'clean') {
      enemy.hp = Math.max(enemy.hp - 1, 0);
      cs.stunned = true;
      log('> 1 damage + stunned — enemy can\'t act next turn', 'g');
      if (result.critical) handleCritSuccess();
    } else if (result.outcome === 'graze') {
      // choose: 1 damage OR stun
      log('> graze — choose: 1 damage or stun? (type: damage / stun)', 'p');
      state.combatState.awaitingOverloadChoice = true;
      rollComplication();
      updateUI();
      return;
    } else {
      log('> overload failed', 'w');
    }

    checkEnemyDeath() || enemyTurn();
  }

  // -- SYSTEM SHOCK (Combat Diff 6, drones/electronic only) --
  function combatSystemShock() {
    var cs = state.combatState;
    var enemy = cs.enemy;

    if (!enemy.isDrone) {
      log('> system shock only works against electronic enemies', 's');
      log('> use distract or overload against organic targets', 's');
      return;
    }

    log('> system shock — cybercombat diff 6', 'p');
    var result = rollCheck('cybercombat', 6);
    var skillVal = state.skills.cybercombat || 0;
    log('  > roll: ' + result.natural + '+' + skillVal + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
      enemyTurn();
      return;
    }

    if (result.outcome === 'clean') {
      enemy.hp = Math.max(enemy.hp - 2, 0);
      log('> clean shock — 2 damage', 'g');
      if (result.critical) handleCritSuccess();
    } else if (result.outcome === 'graze') {
      enemy.hp = Math.max(enemy.hp - 1, 0);
      log('> partial shock — 1 damage', 'g');
      rollComplication();
    } else {
      log('> shock failed', 'w');
    }

    checkEnemyDeath() || enemyTurn();
  }

  // -- USE PROGRAM PATCH --
  function combatUsePatch() {
    if (state.patches <= 0) {
      log('> no patches remaining', 'w');
      return;
    }

    var cs = state.combatState;
    var enemy = cs.enemy;
    state.patches--;

    log('> program patch used — auto cybercombat success', 'g');
    log('> patches remaining: ' + state.patches, '');

    if (enemy.isDrone) {
      // treat as clean system shock
      enemy.hp = Math.max(enemy.hp - 2, 0);
      log('> system shock — 2 damage', 'g');
    } else {
      // treat as clean distract
      cs.distractPenalty = 2;
      cs.distractedGroup = true;
      cs.distractedLastTurn = true;
      log('> guards distracted — their next attack at -2', 'g');
    }

    checkEnemyDeath() || enemyTurn();
  }

  // -- USE ITEM IN COMBAT --
  function combatUseItem(parts) {
    if (parts.length < 2) {
      log('> use what? (medkit / emp)', 'p');
      return;
    }

    var item = parts[1];

    if (item === 'medkit' || item === 'med') {
      var idx = findGear('Medkit');
      if (idx === -1) {
        log('> no medkit in gear', 's');
        return;
      }
      state.gear.splice(idx, 1);
      heal(4);
      log('> medkit used — action spent', '');
      enemyTurn();
      return;
    }

    if (item === 'emp') {
      var empIdx = findGear('EMP Charge');
      if (empIdx === -1) {
        log('> no EMP charge in gear', 's');
        return;
      }
      state.gear.splice(empIdx, 1);
      var cs = state.combatState;
      if (cs.enemy.isDrone) {
        cs.enemy.hp = 0;
        log('> EMP deployed — drone instantly disabled', 'g');
        checkEnemyDeath();
        return;
      } else {
        log('> EMP deployed — +2 on next relevant roll', 'g');
        state.nextBonus += 2;
        enemyTurn();
        return;
      }
    }

    log('> can\'t use that here', 's');
  }

  function findGear(name) {
    for (var i = 0; i < state.gear.length; i++) {
      if (state.gear[i].name === name) return i;
    }
    return -1;
  }

  // -- FLEE --
  function combatFlee() {
    // Ghost Protocol auto-flee
    if (state.ghostActive) {
      state.ghostActive = false;
      log('> GHOST PROTOCOL — you vanish from sight', 'g');
      endCombat(false);
      return;
    }

    log('> attempting to flee...', 'p');
    var result = rollCheck('stealth', 5);
    var skillVal = state.skills.stealth || 0;

    if (result.ghost) {
      log('> GHOST PROTOCOL — auto-succeed', 'g');
      endCombat(false);
      return;
    }

    log('  > stealth: ' + result.natural + '+' + skillVal + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
      log('> can\'t escape — enemy attacks', 'w');
      enemyTurn();
      return;
    }

    if (result.outcome === 'clean' || result.outcome === 'graze') {
      log('> you disengage and slip away', 'g');
      if (result.outcome === 'graze') rollComplication();
      endCombat(false);
    } else {
      log('> blocked — enemy attacks', 'w');
      enemyTurn();
    }
  }

  // -- ENEMY TURN --
  function enemyTurn() {
    var cs = state.combatState;
    var enemy = cs.enemy;

    if (enemy.hp <= 0) return; // already dead

    log('', '');
    log('> enemy turn', 'w');

    // stunned check
    if (cs.stunned) {
      cs.stunned = false;
      log('> ' + enemy.label + ' is stunned — can\'t act', 'g');
      combatRound();
      return;
    }

    // enemy attack roll: d6 + combat + SL bonus (max +3)
    var eRoll = d6();
    var slBonus = Math.min(state.securityLevel, 3);
    var distractMod = cs.distractedGroup ? -cs.distractPenalty : 0;
    var eTotal = eRoll + enemy.combat + slBonus + distractMod;

    // clear distract after use
    if (cs.distractedGroup) {
      cs.distractedGroup = false;
      cs.distractPenalty = 0;
    }

    log('  > ' + enemy.label + ' attacks — ' + eRoll + '+' + enemy.combat + '+' + slBonus + (distractMod ? distractMod : '') + ' = ' + eTotal, '');

    if (eTotal >= 7) {
      log('> hit — ' + enemy.damage + ' damage', 'w');
      takeDamage(enemy.damage);

      // drone alert check
      if (enemy.isDrone) {
        var alertRoll = d6();
        if (alertRoll >= 4) {
          log('> drone transmits alert — reinforcements incoming', 'w');
          // queue another encounter after this fight
          state.combatState.reinforcements = true;
        }
      }
    } else {
      log('> miss', 'g');
    }

    if (state.hp <= 0) return; // player down

    // reset distract-last-turn at end of enemy turn (they already attacked)
    // keep distractedLastTurn until player's next action resolves

    combatRound();
  }

  // -- ENEMY DEATH CHECK --
  function checkEnemyDeath() {
    var cs = state.combatState;
    var enemy = cs.enemy;

    log('  > enemy hp: ' + enemy.hp + '/' + enemy.maxHp, enemy.hp <= 0 ? 'g' : '');

    if (enemy.hp <= 0) {
      log('', '');
      log('> <i class="fa-solid fa-skull ico-inline"></i> ' + enemy.label + ' eliminated', 'g');
      endCombat(true);
      return true;
    }

    // group scaling: recalculate combat skill based on remaining members
    if (enemy.type === 'guards' && enemy.count > 1) {
      var hpPerGuard = enemy.maxHp / enemy.count;
      var remaining = Math.ceil(enemy.hp / hpPerGuard);
      if (remaining < enemy.count) {
        var oldCombat = enemy.combat;
        if (remaining >= 4) enemy.combat = 3;
        else if (remaining >= 3) enemy.combat = 2;
        else if (remaining >= 2) enemy.combat = 1;
        else enemy.combat = 0;
        if (enemy.combat !== oldCombat) {
          log('> guard down — group combat now +' + enemy.combat, 'g');
        }
      }
    }

    return false;
  }

  // -- END COMBAT --
  function endCombat(victory) {
    state.inCombat = false;
    var cs = state.combatState;

    if (victory) {
      // loot check
      var lootRoll = d6();
      if (lootRoll >= 5) {
        log('> searching the bodies...', '');
        rollCache();
      }

      // update zone tag
      var zone = state.zones[state.currentZone];
      zone.tag = 'cleared';
      zone.tagColor = 'green';

      // check for reinforcements from drone alert
      if (cs.reinforcements) {
        log('', '');
        log('> reinforcements arrive', 'w');
        state.combatState = null;
        triggerEncounter();
        return;
      }
    } else {
      // fled — zone stays hostile
      var fZone = state.zones[state.currentZone];
      fZone.tag = 'hostile';
      fZone.tagColor = 'red';
    }

    state.combatState = null;
    updateUI();
    showActions();
  }

  // -- FAILURE COST HANDLER --
  function handleFailureCost(choice) {
    var cs = state.combatState;

    if (choice === 'no' || choice === 'n') {
      log('> accepted failure', '');
      if (cs.awaitingFailureCost) {
        cs.awaitingFailureCost = null;
        enemyTurn();
      }
      return;
    }

    // apply cost, convert to graze
    switch (choice) {
      case 'time':
        state.securityLevel = Math.min(state.securityLevel + 1, 5);
        log('> time cost — SL +1 (now ' + state.securityLevel + ')', 'w');
        break;
      case 'resources':
        if (state.gear.length > 0) {
          var lost = state.gear.pop();
          log('> resource cost — lost ' + lost.name, 'w');
        } else {
          log('> no gear to lose — cost unavailable', 's');
          return;
        }
        break;
      case 'exposure':
        state.securityLevel = Math.min(state.securityLevel + 1, 5);
        state.encounterBase = Math.min(state.encounterBase + 1, 5);
        log('> exposure cost — SL +1, encounter range now 1-' + state.encounterBase, 'w');
        break;
      case 'strain':
        state.stress = Math.min(state.stress + 1, 5);
        log('> strain cost — stress +1 (now ' + state.stress + ')', 'w');
        break;
      default:
        log('> choose: time / resources / exposure / strain / no', 's');
        return;
    }

    // convert to graze
    if (cs.awaitingFailureCost === 'attack') {
      cs.enemy.hp = Math.max(cs.enemy.hp - 1, 0);
      log('> converted to graze — 1 damage', 'g');
      rollComplication();
      cs.awaitingFailureCost = null;
      checkEnemyDeath() || enemyTurn();
    }
  }

  // -- OVERLOAD CHOICE HANDLER --
  function handleOverloadChoice(choice) {
    var cs = state.combatState;
    if (choice === 'damage' || choice === 'dmg' || choice === '1') {
      cs.enemy.hp = Math.max(cs.enemy.hp - 1, 0);
      log('> 1 damage dealt', 'g');
    } else if (choice === 'stun' || choice === 's' || choice === '2') {
      cs.stunned = true;
      log('> enemy stunned — can\'t act next turn', 'g');
    } else {
      log('> choose: damage / stun', 's');
      return;
    }
    cs.awaitingOverloadChoice = false;
    checkEnemyDeath() || enemyTurn();
  }

  // -- COMBAT STATUS --
  function combatEnemyStatus() {
    var cs = state.combatState;
    if (!cs) return;
    var e = cs.enemy;
    log('  > enemy: ' + e.label, 'w');
    log('  > hp: ' + e.hp + '/' + e.maxHp + ' | combat +' + e.combat + ' | dmg ' + e.damage, '');
    if (cs.stunned) log('  > [stunned]', 'g');
    if (cs.distractedGroup) log('  > [distracted -' + cs.distractPenalty + ']', 'g');
  }

  // -- COMBAT HELP --
  function combatHelp() {
    log('> COMBAT COMMANDS', 'p');
    log('  > attack — cybercombat vs enemy (2 dmg clean, 1 graze)', '');
    log('  > distract — diff 5, enemy -2 next attack (organic only)', '');
    log('  > overload — diff 6, 1 dmg + stun (organic w/ electronics)', '');
    log('  > shock — diff 6, 2 dmg clean (drones/electronic only)', '');
    log('  > patch — use program patch, auto-success', '');
    log('  > use [item] — use medkit or emp', '');
    log('  > flee — stealth check to disengage', '');
    log('  > status — view operative and enemy stats', '');
  }

  function resolveObstacle() {
    log('> attempting bypass — security diff 6', 'p');
    var result = rollCheck('security', 6);
    log('  > roll: ' + result.natural + '+' + state.skills.security + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
      log('> bypass failed', 'w');
    } else if (result.outcome === 'clean') {
      log('> clean bypass', 'g');
      if (result.critical) handleCritSuccess();
    } else if (result.outcome === 'graze') {
      log('> bypassed — with complications', 'g');
      rollComplication();
    } else {
      log('> bypass failed — blocked', 'w');
    }
  }

  function rollTwist() {
    var roll = d10();
    var twists = {
      1:  function() { log('> system glitch — electronics down for one round. free action', 'g'); },
      2:  function() { log('> helpful ghost — mysterious data fragment', 'g'); state.nextBonus = 2; log('> cybercombat +2 next roll', 'g'); },
      3:  function() { log('> environmental hazard — steam burst', 'w'); var r = rollCheck('stealth', 5); if (r.outcome === 'fail' || r.outcome === 'critfail') { takeDamage(1); } else { log('> dodged', 'g'); } },
      4:  function() { log('> betrayal — undercover operative. surprise attack', 'w'); takeDamage(2); },
      5:  function() { log('> rival team detected — they ignore you. for now', 'e'); },
      6:  function() { log('> arcology speaks — "random security drill"', 'w'); log('> all combat/stealth rolls +1 difficulty this mission', 'w'); },
      7:  function() { log('> civilian — a janitor stumbles into view', 'e'); log('> they haven\'t seen you yet', ''); },
      8:  function() { log('> data leak — unencrypted intel on a terminal', 'g'); state.nextBonus = 1; log('> +1 on next skill check', 'g'); },
      9:  function() { log('> malfunctioning turret activates', 'w'); takeDamage(1); },
      10: function() { log('> old wound — a flashback hits', 'w'); state.stress = Math.min(state.stress + 1, 5); log('> stress +1 (now ' + state.stress + ')', 'w'); }
    };
    if (twists[roll]) twists[roll]();
  }

  // ---- DAMAGE & HEALING ----
  function takeDamage(amount) {
    state.hp = Math.max(state.hp - amount, 0);
    log('> took ' + amount + ' damage (hp: ' + state.hp + '/' + state.maxHp + ')', 'w');
    if (amount >= 3) {
      state.stress = Math.min(state.stress + 1, 5);
      log('> heavy hit — stress +1 (now ' + state.stress + ')', 'w');
    }
    if (state.hp <= 0) {
      log('> INCAPACITATED — mission failed', 'w');
      state.missionPhase = 'complete';
    }
  }

  function heal(amount) {
    var old = state.hp;
    state.hp = Math.min(state.hp + amount, state.maxHp);
    var healed = state.hp - old;
    if (healed > 0) {
      log('> healed ' + healed + ' HP (hp: ' + state.hp + '/' + state.maxHp + ')', 'g');
    }
  }

  // ---- CRIT HANDLERS ----
  function handleCritFail() {
    state.securityLevel = Math.min(state.securityLevel + 1, 5);
    state.stress = Math.min(state.stress + 1, 5);
    log('> CRITICAL FAIL — SL +1, stress +1', 'w');
    rollComplication();
  }

  function handleCritSuccess() {
    log('> CRITICAL SUCCESS — choose a bonus:', 'g');
    // auto-pick best option for now
    if (state.securityLevel > 0) {
      state.securityLevel--;
      log('> security level -1 (now ' + state.securityLevel + ')', 'g');
    } else if (state.stress > 0) {
      state.stress--;
      log('> stress -1 (now ' + state.stress + ')', 'g');
    } else {
      state.nextBonus = 1;
      log('> +1 on next roll', 'g');
    }
  }

  // ---- RESOURCE CACHE ----
  function rollCache() {
    var roll = d4();
    var item = RESOURCE_CACHE[roll];
    log('> found: ' + item.name + ' — ' + item.desc, 'g');

    if (item.name === 'Medkit') {
      heal(4);
    } else if (item.name === 'Program Patch') {
      state.patches++;
      log('> patches: ' + state.patches, 'g');
    } else {
      if (state.gear.length < state.maxGear) {
        state.gear.push({ name: item.name });
        log('> added to gear (' + state.gear.length + '/' + state.maxGear + ')', 'g');
      } else {
        log('> gear full — item discarded', 'w');
      }
    }
  }

  // ---- ZONE ENTRY ----
  function enterZone(zoneId) {
    var zone = state.zones[zoneId];
    state.currentZone = zoneId;
    state.turn++;

    // reveal zone
    if (!zone.explored) {
      zone.explored = true;
      zone.name = zone.realName || zone.name;
      zone.tag = 'entered';
      zone.tagColor = 'cyan';
    }

    logDivider();
    log('> entered Z-0' + (zoneId + 1) + ' ' + zone.name, 'e');

    // skip feature roll for entry zone on first visit
    if (zone.isEntry && state.turn === 1) {
      log('  > entry point — you\'re in', '');
      updateUI();
      showActions();
      return;
    }

    // 1. roll location feature
    var featureRoll = d6();
    var feature = LOCATION_FEATURES[featureRoll];
    zone.feature = feature;

    if (feature === 'quiet') {
      resolveQuietZone(zone);
    } else if (feature === 'patrol') {
      log('  > feature: patrol route', '');
      zone.tag = 'patrol';
      zone.tagColor = 'red';
      triggerEncounter();
      updateUI();
      showActions();
      return; // patrol replaces encounter check
    } else if (feature === 'surveillance') {
      resolveSurveillance(zone);
    } else if (feature === 'terminal') {
      log('  > feature: worker\'s terminal', '');
      zone.tag = 'terminal';
      zone.tagColor = 'cyan';
      state.nextBonus = 1;
      log('> cybercombat +1 next roll', 'g');
    } else if (feature === 'shortcut') {
      log('  > feature: shortcut discovered', '');
      zone.tag = 'shortcut';
      zone.tagColor = 'green';
      // connect to a random non-adjacent zone
      var adj = getAdjacentZones(zoneId);
      var candidates = [];
      for (var i = 0; i < state.zones.length; i++) {
        if (i !== zoneId && adj.indexOf(i) === -1) candidates.push(i);
      }
      if (candidates.length > 0) {
        var target = pick(candidates);
        addConnection(zoneId, target);
        var tName = state.zones[target].explored ? state.zones[target].name : '???';
        log('> shortcut connects to Z-0' + (target + 1) + ' ' + tName, 'g');
      }
    }

    // 2. encounter check (if feature wasn't patrol)
    if (feature !== 'patrol') {
      if (state.missionPhase === 'escape') {
        escapeEncounterCheck();
      } else {
        checkEncounter();
      }
    }

    // 3. check if this is the objective zone
    if (zone.isObjective && state.missionPhase === 'explore') {
      checkObjectiveZone(zoneId);
      return;
    }

    // 4. check if we've reached extraction during escape
    if (zone.isEntry && state.missionPhase === 'escape') {
      checkExtraction(zoneId);
      return;
    }

    updateUI();
    showActions();
  }

  function resolveQuietZone(zone) {
    var roll = d6();
    var quiet = QUIET_ZONES[roll];
    zone.icon = quiet.icon;
    log('  > quiet zone — ' + quiet.desc, '');

    switch (quiet.effect) {
      case 'stress':
        zone.tag = 'quiet';
        zone.tagColor = 'green';
        if (state.stress > 0) {
          state.stress = Math.max(state.stress - 1, 0);
          log('> stress cleared: -1 (now ' + state.stress + ')', 'g');
        } else {
          log('> already calm', '');
        }
        break;
      case 'cache':
        zone.tag = 'cache';
        zone.tagColor = 'green';
        rollCache();
        break;
      case 'sl_down':
        zone.tag = 'secure';
        zone.tagColor = 'green';
        if (state.securityLevel > 0) {
          state.securityLevel = Math.max(state.securityLevel - 1, 0);
          log('> security level -1 (now ' + state.securityLevel + ')', 'g');
        } else {
          log('> feeds already clean', '');
        }
        break;
      case 'intel_bonus':
        zone.tag = 'comms';
        zone.tagColor = 'cyan';
        state.nextBonus = 1;
        log('> +1 on next skill check', 'g');
        break;
      case 'heal':
        zone.tag = 'medical';
        zone.tagColor = 'green';
        heal(3);
        break;
      case 'safe':
        zone.tag = 'safe';
        zone.tagColor = 'green';
        heal(2);
        if (state.stress > 0) {
          state.stress = Math.max(state.stress - 1, 0);
          log('> stress cleared: -1 (now ' + state.stress + ')', 'g');
        }
        break;
    }
  }

  function resolveSurveillance(zone) {
    log('  > feature: surveillance hub', '');
    zone.tag = 'surveillance';
    zone.tagColor = 'cyan';

    log('> attempting to map — security diff 5', 'p');
    var result = rollCheck('security', 5);
    log('  > roll: ' + result.natural + '+' + state.skills.security + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
    } else if (result.outcome === 'clean') {
      log('> mapped next 2 zones', 'g');
      if (result.critical) handleCritSuccess();
      // reveal names of up to 2 unexplored zones
      var revealed = 0;
      for (var i = 0; i < state.zones.length && revealed < 2; i++) {
        if (!state.zones[i].explored && state.zones[i].realName) {
          state.zones[i].name = state.zones[i].realName;
          state.zones[i].tag = 'mapped';
          state.zones[i].tagColor = 'cyan';
          log('> revealed: Z-0' + (i + 1) + ' ' + state.zones[i].name, 'g');
          revealed++;
        }
      }
    } else if (result.outcome === 'graze') {
      log('> mapped — with complications', 'g');
      var revealed2 = 0;
      for (var k = 0; k < state.zones.length && revealed2 < 2; k++) {
        if (!state.zones[k].explored && state.zones[k].realName) {
          state.zones[k].name = state.zones[k].realName;
          state.zones[k].tag = 'mapped';
          state.zones[k].tagColor = 'cyan';
          revealed2++;
        }
      }
      rollComplication();
    } else {
      log('> alarm triggered', 'w');
      state.securityLevel = Math.min(state.securityLevel + 1, 5);
      log('> security level +1 (now ' + state.securityLevel + ')', 'w');
    }
  }

  // ---- SEARCH ----
  function quickSearch() {
    state.turn++;
    log('> quick search...', 'p');
    var roll = d6();
    if (roll >= 4) {
      rollCache();
    } else {
      log('> nothing found', '');
    }
    updateUI();
    showActions();
  }

  function thoroughSearch() {
    state.turn++;
    log('> thorough search — security level +1', 'p');
    state.securityLevel = Math.min(state.securityLevel + 1, 5);
    log('> SL now ' + state.securityLevel, 'w');
    rollCache();
    updateUI();
    showActions();
  }

  // ---- ACTIONS / INPUT ----
  function showActions() {
    if (state.missionPhase === 'complete') {
      setHint('mission over · type restart');
      return;
    }

    if (state.inCombat && state.combatState) {
      var cs = state.combatState;
      if (cs.awaitingFailureCost) {
        setHint('time · resources · exposure · strain · no');
        return;
      }
      if (cs.awaitingOverloadChoice) {
        setHint('damage · stun');
        return;
      }
      if (cs.enemy.isDrone) {
        setHint('shock · attack · patch · use · flee · help');
      } else {
        setHint('attack · distract · overload · patch · use · flee · help');
      }
      return;
    }

    if (state.awaitingOverride) {
      setHint('override · roll');
      return;
    }

    if (state.missionPhase === 'objective') {
      setHint('hack · abort · look · status');
      return;
    }

    if (state.missionPhase === 'escape') {
      var adj = getAdjacentZones(state.currentZone);
      var moveTargets = [];
      for (var i = 0; i < adj.length; i++) {
        var z = state.zones[adj[i]];
        var label = z.explored ? z.name : '???';
        moveTargets.push('Z-0' + (adj[i] + 1));
      }
      setHint('ESCAPE: move [' + moveTargets.join(' | ') + '] · search · look');
      return;
    }

    var adj2 = getAdjacentZones(state.currentZone);
    var moveTargets2 = [];
    for (var j = 0; j < adj2.length; j++) {
      var z2 = state.zones[adj2[j]];
      var label2 = z2.explored ? z2.name : '???';
      moveTargets2.push('Z-0' + (adj2[j] + 1));
    }

    setHint('move [' + moveTargets2.join(' | ') + '] · search · look');
  }

  function handleCommand(cmd) {
    cmd = cmd.toLowerCase().trim();
    if (!cmd) return;

    log('', ''); // blank line for readability

    if (state.missionPhase === 'complete') {
      if (cmd === 'restart') {
        restartGame();
      } else {
        log('> mission over. type restart', 's');
      }
      return;
    }

    // sub-prompts during combat
    if (state.inCombat && state.combatState) {
      if (state.combatState.awaitingFailureCost) {
        handleFailureCost(cmd);
        return;
      }
      if (state.combatState.awaitingOverloadChoice) {
        handleOverloadChoice(cmd);
        return;
      }
    }

    // override sub-prompt
    if (state.awaitingOverride) {
      if (cmd === 'override' || cmd === 'o') {
        useOverride();
        return;
      } else if (cmd === 'roll' || cmd === 'r') {
        state.awaitingOverride = false;
        var mission = state.currentMission;
        var objData = OBJECTIVE_SKILLS[mission.objective.verb] || { skill: 'cybercombat', diff: 5, desc: 'completing the objective' };
        resolveObjectiveRoll(objData);
        return;
      } else {
        log('> choose: override / roll', 's');
        return;
      }
    }

    // combat routing
    if (state.inCombat) {
      handleCombatCommand(cmd);
      return;
    }

    var parts = cmd.split(/\s+/);
    var action = parts[0];

    if (action === 'move' || action === 'go' || action === 'm') {
      if (state.inCombat) {
        log('> can\'t move during combat — flee instead', 's');
        return;
      }
      handleMove(parts);
    } else if (action === 'hack' && state.missionPhase === 'objective') {
      attemptObjective();
    } else if (action === 'abort') {
      abortMission();
    } else if (action === 'ghost') {
      useGhostProtocol();
    } else if (action === 'search' || action === 's') {
      if (parts[1] === 'thorough' || parts[1] === 't') {
        thoroughSearch();
      } else {
        quickSearch();
      }
    } else if (action === 'look' || action === 'l') {
      handleLook();
    } else if (action === 'status' || action === 'stat') {
      handleStatus();
    } else if (action === 'gear' || action === 'inv' || action === 'i') {
      handleGear();
    } else if (action === 'restart') {
      restartGame();
    } else if (action === 'help' || action === 'h' || action === '?') {
      showHelp();
    } else {
      log('> unknown command — type help', 's');
    }
  }

  function handleMove(parts) {
    if (parts.length < 2) {
      var adj = getAdjacentZones(state.currentZone);
      log('> move where? adjacent zones:', 'p');
      for (var j = 0; j < adj.length; j++) {
        var zz = state.zones[adj[j]];
        var lbl = zz.explored ? zz.name : '???';
        log('  > Z-0' + (adj[j] + 1) + ' ' + lbl, '');
      }
      return;
    }

    // parse target: "z-01", "z01", "1", "z1"
    var target = parts[1].replace(/[^0-9]/g, '');
    var targetId = parseInt(target, 10) - 1;

    if (isNaN(targetId) || targetId < 0 || targetId >= state.zones.length) {
      log('> invalid zone', 's');
      return;
    }

    var adjacent = getAdjacentZones(state.currentZone);
    if (adjacent.indexOf(targetId) === -1) {
      log('> Z-0' + (targetId + 1) + ' is not connected to this zone', 's');
      return;
    }

    enterZone(targetId);
  }

  function handleLook() {
    var zone = state.zones[state.currentZone];
    log('> Z-0' + (state.currentZone + 1) + ' ' + zone.name, 'e');
    log('  > [' + zone.tag + ']', '');
    var adj = getAdjacentZones(state.currentZone);
    log('  > exits:', '');
    for (var i = 0; i < adj.length; i++) {
      var z = state.zones[adj[i]];
      var lbl = z.explored ? z.name : '???';
      log('    > Z-0' + (adj[i] + 1) + ' ' + lbl, '');
    }
  }

  function handleStatus() {
    log('> STATUS', 'p');
    log('  > hp: ' + state.hp + '/' + state.maxHp, state.hp <= 7 ? 'w' : 'g');
    log('  > stress: ' + state.stress + '/5', state.stress >= 3 ? 'w' : '');
    if (state.stress >= 5) log('    > CRITICAL — all checks at -2', 'w');
    else if (state.stress >= 3) log('    > elevated — all checks at -1', 'w');
    log('  > patches: ' + state.patches, '');
    log('  > security level: ' + state.securityLevel, state.securityLevel >= 3 ? 'w' : '');
    if (state.securityLevel >= 5) log('    > LOCKDOWN — stealth at -6, fight or run', 'w');
    else if (state.securityLevel >= 4) log('    > high alert — combat/cyber/stealth at -1', 'w');
    log('  > encounter range: 1-' + (state.missionPhase === 'escape' ? state.escapeEncounterBase : state.encounterBase), '');
    log('  > turn: ' + state.turn, '');
    log('  > phase: ' + state.missionPhase, '');
    log('  > zones explored: ' + state.zones.filter(function(z) { return z.explored; }).length + '/' + state.totalZones, '');
    log('  > override: ' + (state.overrideUsed ? 'used' : 'available'), state.overrideUsed ? 's' : 'g');
    log('  > ghost protocol: ' + (state.ghostUsed ? 'used' : 'available'), state.ghostUsed ? 's' : 'g');
  }

  function handleGear() {
    log('> GEAR (' + state.gear.length + '/' + state.maxGear + ')', 'p');
    if (state.gear.length === 0) {
      log('  > empty', 's');
    } else {
      for (var i = 0; i < state.gear.length; i++) {
        log('  > ' + state.gear[i].name, '');
      }
    }
  }

  function showHelp() {
    log('> COMMANDS', 'p');
    log('  > move [zone] — move to adjacent zone', '');
    log('  > search — quick search (d6, 4+ finds cache)', '');
    log('  > search thorough — guaranteed cache, SL +1', '');
    log('  > look — examine current zone and exits', '');
    log('  > status — view operative stats', '');
    log('  > gear — view inventory', '');
    log('  > hack — attempt objective (at objective zone)', '');
    log('  > abort — abandon mission, head for extraction', '');
    log('  > override — auto-succeed objective (once/mission)', '');
    log('  > ghost — auto-succeed stealth or flee (once/mission)', '');
    log('  > help — this list', '');
    log('  > in combat: attack distract overload shock', '');
    log('  >   patch use [item] flee status', '');
  }

  // ---- UI UPDATE ----
  var statsEl = null;
  var mapWrapEl = null;
  var footerEl = null;
  var inputHintEl = null;
  var headerEl = null;

  function setHint(text) {
    if (inputHintEl) inputHintEl.textContent = text;
  }

  function updateUI() {
    updateStats();
    updateMap();
    updateFooter();
    updateHeader();
  }

  function updateHeader() {
    if (!headerEl) return;
    var phaseText = '';
    if (state.missionPhase === 'escape') phaseText = ' · <span style="color:#7B5D56">ESCAPE</span>';
    else if (state.missionPhase === 'objective') phaseText = ' · <span style="color:#4a724e">OBJECTIVE</span>';
    else if (state.missionPhase === 'complete') phaseText = ' · END';
    else if (state.securityLevel >= 5) phaseText = ' · <span style="color:#7B5D56">LOCKDOWN</span>';

    headerEl.innerHTML =
      '<span class="title"><i class="fa-solid fa-terminal" style="font-size:8px;margin-right:3px;"></i>arcology</span>' +
      '<span>floor 17 · turn ' + (state.turn < 10 ? '0' : '') + state.turn + phaseText + '</span>';
  }

  function updateStats() {
    if (!statsEl) return;
    var exploredCount = state.zones.filter(function(z) { return z.explored; }).length;

    statsEl.innerHTML =
      '<div class="stats-group">' +
        '<span class="op-ico"><i class="fa-solid fa-microchip"></i></span>' +
        '<span><span class="lbl">hp</span> <span class="' + (state.hp <= 7 ? 'v-w' : 'v-ok') + '">' + state.hp + '</span><span class="v">/' + state.maxHp + '</span></span>' +
        '<span><span class="lbl">str</span> <span class="' + (state.stress >= 3 ? 'v-w' : 'v') + '">' + state.stress + '</span></span>' +
        '<span><span class="lbl">patch</span> <span class="v">' + state.patches + '</span></span>' +
      '</div>' +
      '<div class="stats-group">' +
        '<span class="op-ico"><i class="fa-solid fa-shield-halved"></i></span>' +
        '<span><span class="lbl">sl</span> <span class="' + (state.securityLevel >= 3 ? 'v-w' : 'v') + '">' + state.securityLevel + '</span></span>' +
        '<span><span class="lbl">enc</span> <span class="v">1-' + state.encounterBase + '</span></span>' +
        '<span><span class="lbl">gear</span> <span class="v">' + state.gear.length + '</span></span>' +
      '</div>';
  }

  function updateFooter() {
    if (!footerEl) return;
    var exploredCount = state.zones.filter(function(z) { return z.explored; }).length;
    var zone = state.zones[state.currentZone];

    var phaseLabel = state.missionPhase;
    var phaseCls = 'v';
    if (state.missionPhase === 'escape') { phaseLabel = 'ESCAPE'; phaseCls = 'v-w'; }
    else if (state.missionPhase === 'objective') { phaseLabel = 'OBJ'; phaseCls = 'v-ok'; }
    else if (state.missionPhase === 'complete') { phaseLabel = 'END'; phaseCls = 'v'; }
    else { phaseLabel = 'infil'; }

    footerEl.innerHTML =
      '<span><i class="fa-solid fa-location-dot ico-f"></i><span class="v">Z-0' + (state.currentZone + 1) + '</span></span>' +
      '<span><i class="fa-solid fa-clock ico-f"></i><span class="v">t' + (state.turn < 10 ? '0' : '') + state.turn + '</span></span>' +
      '<span><i class="fa-solid fa-eye ico-f"></i><span class="v">' + exploredCount + '/' + state.totalZones + '</span></span>' +
      '<span><i class="fa-solid fa-triangle-exclamation ico-f"></i><span class="' + phaseCls + '">' + phaseLabel + '</span></span>' +
      '<span class="audio-btn" id="audioBtn" style="margin-left:auto;cursor:pointer;"><i class="fa-solid fa-play" style="font-size:6px;"></i> snd</span>';

    // rebind audio toggle
    var audioBtn = document.getElementById('audioBtn');
    if (audioBtn && !audioBtn._bound) {
      audioBtn._bound = true;
      audioBtn.addEventListener('click', toggleAudio);
    }
  }

  // ---- AUDIO ----
  var audioEl = null;
  var audioPlaying = false;

function initAudio() {
    audioEl = document.getElementById('arcologyAudio');
    if (!audioEl) {
      audioEl = document.createElement('audio');
      audioEl.id = 'arcologyAudio';
      audioEl.loop = true;
      audioEl.src = '/filez/Black_Ice_Protocol.mp3';
      document.body.appendChild(audioEl);
    }
    audioEl.volume = 0.3;
  }

  function toggleAudio() {
    if (!audioEl) initAudio();
    if (!audioEl.src && !audioEl.querySelector('source')) {
      log('> no audio source configured', 's');
      return;
    }

    var btn = document.getElementById('audioBtn');
    if (audioPlaying) {
      audioEl.pause();
      audioPlaying = false;
      if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-play" style="font-size:6px;"></i> snd';
        btn.style.color = '';
      }
    } else {
      audioEl.play().catch(function() {
        log('> audio blocked — interact with page first', 's');
      });
      audioPlaying = true;
      if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-pause" style="font-size:6px;"></i> snd';
        btn.style.color = '#4a724e';
      }
    }
  }

  // ---- MAP RENDERING ----
  // Zone positions — computed from zone count
  var ZONE_POSITIONS = [
    { x: 10,  y: 14 },   // Z-01
    { x: 185, y: 62 },   // Z-02
    { x: 370, y: 10 },   // Z-03
    { x: 320, y: 118 },  // Z-04
    { x: 460, y: 118 },  // Z-05
    { x: 30,  y: 118 }   // Z-06
  ];

  function updateMap() {
    if (!mapWrapEl) return;

    var html = '';

    // SVG connections
    html += '<div class="map-lines"><svg viewBox="0 0 554 170" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">';
    for (var c = 0; c < state.connections.length; c++) {
      var conn = state.connections[c];
      var za = state.zones[conn[0]];
      var zb = state.zones[conn[1]];
      var posA = ZONE_POSITIONS[conn[0]];
      var posB = ZONE_POSITIONS[conn[1]];
      if (!posA || !posB) continue;

      var explored = za.explored && zb.explored;
      var x1 = posA.x + 45;
      var y1 = posA.y + 16;
      var x2 = posB.x + 45;
      var y2 = posB.y + 16;

      if (explored) {
        html += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#467086" stroke-width="0.75" opacity="0.25"/>';
      } else {
        html += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#1e3038" stroke-width="0.75" stroke-dasharray="3,3"/>';
      }
    }
    html += '</svg></div>';

    // Zone nodes
    for (var i = 0; i < state.zones.length; i++) {
      var z = state.zones[i];
      var pos = ZONE_POSITIONS[i];
      if (!pos) continue;

      var cls = 'node';
      if (i === state.currentZone) {
        cls += ' active';
      } else if (z.explored) {
        cls += ' explored';
        if (z.tagColor === 'red') cls += ' hazard';
      } else {
        cls += ' unknown';
      }

      var tagCls = 'node-tag';
      var icon = z.icon || 'fa-cube';
      var displayName = z.name;
      var tagText = '[' + z.tag + ']';

      html += '<div class="' + cls + '" style="left:' + pos.x + 'px;top:' + pos.y + 'px;">';
      html += '<div class="node-name"><i class="fa-solid ' + icon + ' ico"></i><span>' + displayName + '</span></div>';
      html += '<div class="' + tagCls + '">' + tagText + '</div>';
      html += '</div>';
    }

    mapWrapEl.innerHTML = html;
  }

  // ---- MISSION GENERATION ----
  var OBJECTIVES = [
    { verb: 'steal',       desc: 'prototype AI core from R&D' },
    { verb: 'sabotage',    desc: 'research data on a new bioweapon' },
    { verb: 'rescue',      desc: 'a kidnapped scientist in cryo-storage' },
    { verb: 'plant',       desc: 'disinformation in the corporate network' },
    { verb: 'extract',     desc: 'physical evidence from a bio-research lab' },
    { verb: 'assassinate', desc: 'a corrupt middle manager' }
  ];

  var COMPLICATIONS = [
    'time limit — 6 turns before data wipe',
    'rival team — another pair is after the prize',
    'system purge — all doors require hard security checks',
    'VIP present — stealth rolls at -1',
    'power fluctuation — encounters on 1-4, stealth +1 in dark',
    'blackout — electronic security down, patrols on alert'
  ];

  function generateMission() {
    var obj = OBJECTIVES[d6() - 1];
    var comp = COMPLICATIONS[d6() - 1];
    return { objective: obj, complication: comp };
  }

  // ---- OBJECTIVE & ESCAPE ----
  var OBJECTIVE_SKILLS = {
    'steal':       { skill: 'cybercombat', diff: 5, desc: 'hacking the terminal' },
    'sabotage':    { skill: 'cybercombat', diff: 5, desc: 'corrupting the data' },
    'rescue':      { skill: 'security',    diff: 6, desc: 'breaking cryo-locks' },
    'plant':       { skill: 'cybercombat', diff: 5, desc: 'uploading disinformation' },
    'extract':     { skill: 'security',    diff: 5, desc: 'securing evidence' },
    'assassinate': { skill: 'cybercombat', diff: 6, desc: 'targeting the mark' }
  };

  function checkObjectiveZone(zoneId) {
    var zone = state.zones[zoneId];
    if (!zone.isObjective) return false;
    if (state.missionPhase !== 'explore') return false;

    zone.icon = 'fa-crosshairs';
    zone.name = zone.realName || zone.name;

    logDivider();
    log('> <i class="fa-solid fa-crosshairs ico-inline"></i> OBJECTIVE ZONE REACHED', 'p');
    log('> type "hack" to attempt the objective', 'p');
    log('> type "abort" to skip and leave', 'p');

    state.missionPhase = 'objective';
    updateUI();
    showActions();
    return true;
  }

  function attemptObjective() {
    if (state.missionPhase !== 'objective') {
      log('> no objective here', 's');
      return;
    }

    var mission = state.currentMission;
    var objData = OBJECTIVE_SKILLS[mission.objective.verb] || { skill: 'cybercombat', diff: 5, desc: 'completing the objective' };

    log('> ' + objData.desc + ' — ' + objData.skill + ' diff ' + objData.diff, 'p');

    // check for Override auto-success
    if (!state.overrideUsed) {
      log('> override available — type "override" to auto-succeed, or roll normally', 'p');
      state.awaitingOverride = true;
      setHint('override · roll');
      return;
    }

    resolveObjectiveRoll(objData);
  }

  function resolveObjectiveRoll(objData) {
    var result = rollCheck(objData.skill, objData.diff);
    var skillVal = state.skills[objData.skill] || 0;
    log('  > roll: ' + result.natural + '+' + skillVal + ' = ' + result.total, '');

    if (result.outcome === 'critfail') {
      handleCritFail();
      objectiveFailed();
    } else if (result.outcome === 'clean') {
      log('> objective completed cleanly', 'g');
      if (result.critical) handleCritSuccess();
      objectiveComplete();
    } else if (result.outcome === 'graze') {
      log('> objective completed — silent alarm triggers', 'g');
      state.securityLevel = Math.min(state.securityLevel + 2, 5);
      log('> security level +2 (now ' + state.securityLevel + ')', 'w');
      objectiveComplete();
    } else {
      log('> objective failed — full alarm', 'w');
      objectiveFailed();
    }
  }

  function useOverride() {
    if (state.overrideUsed) {
      log('> override already used this mission', 's');
      return;
    }
    state.overrideUsed = true;
    state.awaitingOverride = false;
    log('> OVERRIDE deployed — auto-success', 'g');
    log('> objective completed cleanly', 'g');
    objectiveComplete();
  }

  function objectiveComplete() {
    state.missionPhase = 'escape';
    state.objectiveSuccess = true;

    // SL +2 on completion
    state.securityLevel = Math.min(state.securityLevel + 2, 5);
    log('> alarms triggered — security level +2 (now ' + state.securityLevel + ')', 'w');

    // encounter range escalates during escape
    state.escapeEncounterBase = Math.min(state.encounterBase + 1, 5);

    logDivider();
    log('> <i class="fa-solid fa-triangle-exclamation ico-inline"></i> ESCAPE PHASE', 'w');
    log('> get back to Z-01 Cargo Bay', 'p');
    log('> encounters now trigger on 1-' + state.escapeEncounterBase, 'w');

    var zone = state.zones[state.currentZone];
    zone.tag = 'complete';
    zone.tagColor = 'green';

    updateUI();
    showActions();
  }

  function objectiveFailed() {
    state.missionPhase = 'escape';
    state.objectiveSuccess = false;

    // SL +3 on failure
    state.securityLevel = Math.min(state.securityLevel + 3, 5);
    log('> full alarm — security level +3 (now ' + state.securityLevel + ')', 'w');

    state.escapeEncounterBase = Math.min(state.encounterBase + 1, 5);

    // immediate encounter on failure
    log('> hostiles responding', 'w');
    triggerEncounter();

    logDivider();
    log('> <i class="fa-solid fa-triangle-exclamation ico-inline"></i> ESCAPE PHASE — objective failed', 'w');
    log('> get back to Z-01 Cargo Bay', 'p');
    log('> encounters now trigger on 1-' + state.escapeEncounterBase, 'w');

    var zone = state.zones[state.currentZone];
    zone.tag = 'failed';
    zone.tagColor = 'red';

    updateUI();
    showActions();
  }

  function abortMission() {
    if (state.missionPhase === 'escape') {
      log('> already escaping', 's');
      return;
    }

    log('> aborting mission — no objective completion', 'w');
    state.missionPhase = 'escape';
    state.objectiveSuccess = false;

    if (state.securityLevel >= 3) {
      state.securityLevel = Math.min(state.securityLevel + 1, 5);
      log('> SL +1 while fleeing (now ' + state.securityLevel + ')', 'w');
    }

    state.escapeEncounterBase = Math.min(state.encounterBase + 1, 5);

    logDivider();
    log('> <i class="fa-solid fa-triangle-exclamation ico-inline"></i> ABORT — get to extraction', 'w');
    log('> encounters trigger on 1-' + state.escapeEncounterBase, 'w');

    updateUI();
    showActions();
  }

  // ---- ESCAPE MOVEMENT ----
  function escapeEncounterCheck() {
    var roll = d6();
    if (roll <= state.escapeEncounterBase) {
      triggerEncounter();
      return true;
    }
    return false;
  }

  function checkExtraction(zoneId) {
    var zone = state.zones[zoneId];
    if (!zone.isEntry) return false;
    if (state.missionPhase !== 'escape') return false;

    logDivider();
    log('> <i class="fa-solid fa-right-from-bracket ico-inline"></i> EXTRACTION POINT REACHED', 'g');
    resolveExtraction();
    return true;
  }

  function resolveExtraction() {
    log('> rolling extraction...', 'p');
    var roll = d6();
    var mod = -state.evidencePenalty;
    var total = roll + mod;

    log('  > roll: ' + roll + (mod ? ' ' + mod : '') + ' = ' + total, '');

    if (total <= 2) {
      log('> NARROW ESCAPE — you get away, barely', 'w');
      takeDamage(2);
      log('> damage carries over to next mission', 'w');
      missionEnd('narrow');
    } else if (total <= 4) {
      log('> CLEAN GETAWAY — mission success', 'g');
      missionEnd('clean');
    } else {
      log('> TEXTBOOK EXTRACTION — escaped with extra intel', 'g');
      log('> +1 skill point earned', 'g');
      missionEnd('textbook');
    }
  }

  function missionEnd(quality) {
    state.missionPhase = 'complete';

    logDivider();

    if (state.objectiveSuccess) {
      log('> <i class="fa-solid fa-flag-checkered ico-inline"></i> MISSION COMPLETE', 'g');
    } else {
      log('> <i class="fa-solid fa-flag-checkered ico-inline"></i> MISSION ABORTED', 'w');
    }

    // stats summary
    log('', '');
    log('> ── DEBRIEF ──', 'p');
    log('  > extraction: ' + quality, quality === 'narrow' ? 'w' : 'g');
    log('  > objective: ' + (state.objectiveSuccess ? 'complete' : 'failed'), state.objectiveSuccess ? 'g' : 'w');
    log('  > hp remaining: ' + state.hp + '/' + state.maxHp, '');
    log('  > stress: ' + state.stress, '');
    log('  > security level at exit: ' + state.securityLevel, '');
    log('  > turns taken: ' + state.turn, '');
    log('  > zones explored: ' + state.zones.filter(function(z) { return z.explored; }).length + '/' + state.totalZones, '');
    log('  > patches remaining: ' + state.patches, '');
    log('  > gear: ' + (state.gear.length > 0 ? state.gear.map(function(g) { return g.name; }).join(', ') : 'none'), '');

    if (quality === 'textbook') {
      log('', '');
      log('> bonus: +1 skill point', 'g');
    }

    log('', '');
    log('> type restart for a new mission', 'p');

    updateUI();
  }

  // ---- SPECIAL ABILITIES ----
  function useGhostProtocol() {
    if (state.ghostUsed) {
      log('> ghost protocol already used this mission', 's');
      return;
    }
    if (!state.inCombat) {
      log('> ghost protocol: auto-succeed one stealth check', 'g');
      log('> will apply to your next stealth roll', 'g');
      state.ghostUsed = true;
      state.ghostActive = true;
      return;
    }
    // in combat, use it to auto-flee
    state.ghostUsed = true;
    log('> GHOST PROTOCOL — you vanish', 'g');
    endCombat(false);
  }

  // ---- GAME INIT ----
  function initGame() {
    // grab DOM elements
    logEl = document.querySelector('.game .log');
    statsEl = document.querySelector('.game .stats');
    mapWrapEl = document.querySelector('.game .map-wrap');
    footerEl = document.querySelector('.game .footer');
    inputHintEl = document.querySelector('.game .hint');
    headerEl = document.querySelector('.game .header');

    var inputField = document.querySelector('.game #gameInput');
    if (inputField) {
      inputField.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          var cmd = inputField.value;
          if (cmd.trim() === '') return;
          log('<span style="color:#507A95">$ ' + esc(cmd) + '</span>', '');
          handleCommand(cmd);
          inputField.value = '';
        }
      });
    }

    startMission();
    initAudio();
  }

  function startMission() {
    // reset state
    state.hp = 28;
    state.maxHp = 28;
    state.stress = 0;
    state.patches = 4;
    state.gear = [];
    state.securityLevel = 0;
    state.encounterBase = 3;
    state.evidencePenalty = 0;
    state.turn = 0;
    state.missionPhase = 'explore';
    state.inCombat = false;
    state.nextBonus = 0;
    state.overrideUsed = false;
    state.ghostUsed = false;
    state.ghostActive = false;
    state.awaitingOverride = false;
    state.objectiveSuccess = false;
    state.escapeEncounterBase = 4;
    state.currentMission = null;

    initZones(6);

    if (logEl) logEl.innerHTML = '';

    var mission = generateMission();
    state.currentMission = mission;

    log('> ARCOLOGY v0.1 — solo operative', 's');
    log('> obj: ' + mission.objective.verb + ' ' + mission.objective.desc, 's');
    log('> complication: ' + mission.complication, 's');

    enterZone(0);
  }

  function restartGame() {
    startMission();
  }

  // ---- BOOT ----
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGame);
  } else {
    initGame();
  }

})();
