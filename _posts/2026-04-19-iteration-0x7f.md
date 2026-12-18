---
layout: post
title: "Iteration 0x7F"
date: 2026-04-19 13:20:04
categories: ["games"]
tags: ["games"]
description: "Iteration 0x7F - A Text Adventure"
htmly_type: post
published: false
---

<div id="gameBox" style="background-color: #0e1920; border: 1px solid #17252d; color: #426446; border-radius: 6px; opacity: 0.8; box-shadow: 1px 1px 1px 0px rgba(0,0,0,0.1);">
  <div id="gameOutput" style="background-color: #0a121740; padding: 1rem; min-height: 230px; max-height: 230px; overflow-y: auto; font-family: 'Anonymous Pro', monospace; font-size: 0.7rem; line-height: 1.4; border-bottom: 1px solid #17252d; filter: blur(0.3px);">
  </div>
  <div style="display: flex; padding: 0.75rem 1rem;">
    <span style="color: #3B596D; margin-right: 0.5rem;">$</span>
    <input type="text" id="gameInput" style="flex: 1; background: transparent; border: none; color: #507A95; font-family: 'Anonymous Pro', monospace; font-size: 0.7rem; outline: none;" placeholder="enter command...">
  </div>
</div>

<style>
  #gameOutput::-webkit-scrollbar {
    width: 8px;
  }
  #gameOutput::-webkit-scrollbar-track {
    background: #0a1217;
    border-left: 1px solid #17252d;
  }
  #gameOutput::-webkit-scrollbar-thumb {
    background: #2a3a3a;
    border-radius: 4px;
  }
  #gameOutput::-webkit-scrollbar-thumb:hover {
    background: #3B596D;
  }
  #gameOutput {
    scrollbar-width: thin;
    scrollbar-color: #2a3a3a #0a1217;
  }
</style>

<script>
  (function() {
    // ----- game state -----
    let hasCable = false;
    let hasCard = false;
    let monitorFixed = false;
    let doorUnlocked = false;
    let hallway = false;
    let gameOver = false;
    let lookCount = 0;
    let waitCount = 0;
    let turnCount = 0;

    // ----- DOM elements -----
    const gameBox = document.getElementById('gameBox');
    const outputDiv = document.getElementById('gameOutput');
    const inputField = document.getElementById('gameInput');

    // ----- SAFE DOM helpers -----
    function addLine(textOrElement) {
      const line = document.createElement('div');
      if (typeof textOrElement === 'string') {
        line.textContent = `> ${textOrElement}`;
      } else if (textOrElement instanceof HTMLElement) {
        const prefix = document.createTextNode('> ');
        line.appendChild(prefix);
        line.appendChild(textOrElement);
      } else {
        line.textContent = `> ${String(textOrElement)}`;
      }
      outputDiv.appendChild(line);
      outputDiv.scrollTop = outputDiv.scrollHeight;
    }

    function addFormattedLine(htmlContent) {
      const line = document.createElement('div');
      const prefix = document.createTextNode('> ');
      line.appendChild(prefix);
      const temp = document.createElement('span');
      temp.innerHTML = htmlContent;
      while (temp.firstChild) {
        line.appendChild(temp.firstChild);
      }
      outputDiv.appendChild(line);
      outputDiv.scrollTop = outputDiv.scrollHeight;
    }

    function addBlank() {
      const line = document.createElement('div');
      line.innerHTML = ' ';
      outputDiv.appendChild(line);
      outputDiv.scrollTop = outputDiv.scrollHeight;
    }

    function addCommandLine(rawCommand) {
      const line = document.createElement('div');
      const prefix = document.createTextNode('> ');
      const promptSpan = document.createElement('span');
      promptSpan.style.color = '#507A95';
      promptSpan.textContent = `$ ${rawCommand}`;
      line.appendChild(prefix);
      line.appendChild(promptSpan);
      outputDiv.appendChild(line);
      outputDiv.scrollTop = outputDiv.scrollHeight;
    }

    // ----- ambient flavour (simulated loop hints) -----
    function ambientLine() {
      if (hallway || gameOver) return;
      const lines = [
        'The hum shifts pitch. Just slightly. // memory fragment',
        'A rack light blinks twice, then stops. // iteration marker',
        'You hear a sound like tape rewinding. // previous run?',
        'The air smells faintly of ozone. // diagnostic mode',
        'Something clicks behind the wall. // audit trigger',
        'The floor vibrates for a moment. // calibration',
        'A vent breathes warm air across your neck. // you are watched',
        'You feel watched. There are no cameras. // only the loop',
        'The monitor flickers even though you weren\'t looking at it. // glitch',
        'Condensation on a pipe. It wasn\'t there before. // data residue'
      ];
      if (turnCount > 2 && turnCount % 3 === 0) {
        const idx = Math.floor(Math.random() * lines.length);
        addFormattedLine(`<span style="color:#2a3a3a">${lines[idx]}</span>`);
      }
    }

    // ----- game logic with Simulated Loop story -----
    function resetGame() {
      hasCable = false;
      hasCard = false;
      monitorFixed = false;
      doorUnlocked = false;
      hallway = false;
      gameOver = false;
      lookCount = 0;
      waitCount = 0;
      turnCount = 0;
      outputDiv.innerHTML = '';
      addLine('INIT... // booting simulated environment');
      addLine('Loading sector 0x7F... // iteration #' + (Math.floor(Math.random() * 1000) + 1));
      addLine('You are in a diagnostic chamber. It hums like a machine dreaming.');
      addLine('Too warm for the lights to be off, but they are. // power saving?');
      addLine('A data cable on the floor. A monitor, flickering. A steel door marked EXIT.');
      addLine('Commands: LOOK, TAKE, USE, NORTH, INVENTORY (type HELP for all)');
    }

    function processCommand(cmd) {
      turnCount++;

      if (gameOver) {
        if (cmd.toLowerCase() === 'restart') {
          resetGame();
        } else {
          addLine('No more commands. Type RESTART. // loop broken');
        }
        return;
      }

      const lower = cmd.toLowerCase().trim();
      const parts = lower.split(/\s+/);
      const action = parts[0];

      if (lower === 'restart') { resetGame(); return; }

      // ----- HALLWAY (liminal corridor) -----
      if (hallway) {
        if (action === 'look') {
          addLine('A long corridor. Fluorescent tubes, half of them dead. // memory cache');
          addLine('The floor is wet but there are no pipes overhead. // data spill');
          addLine('At the end: another door. This one has no handle.');
          if (hasCard) addLine('There is a card reader beside it. // awaiting authentication');
        }
        else if (action === 'use' && lower.includes('card')) {
          gameOver = true;
          addBlank();
          addLine('You press the card to the reader.');
          addLine('It beeps. Green light. // access granted to root');
          addLine('The door slides open.');
          addBlank();
          addLine('Behind it: the same chamber. Too warm for the lights to be off.');
          addLine('A data cable on the floor. A monitor, flickering.');
          addLine('A steel door marked EXIT.');
          addBlank();
          addLine('You are already inside. // recursive instance');
          addLine('You have always been inside. // iteration lock');
          addBlank();
          addFormattedLine('<span style="color:#3B596D">CONNECTION TERMINATED</span>');
          addFormattedLine('<span style="color:#2a3a3a">// session recovered from backup 0x7F</span>');
          addFormattedLine('<span style="color:#2a3a3a">// timestamp: NULL</span>');
          addFormattedLine('<span style="color:#2a3a3a">// user: unknown / likely AI</span>');
          addFormattedLine('<span style="color:#2a3a3a">// loop will restart on next boot</span>');
          return;
        }
        else if (action === 'north') {
          if (hasCard) {
            addLine('The door has no handle. The card reader blinks. // prompt');
          } else {
            addLine('The door has no handle. The card reader is dark. // missing credential');
          }
        }
        else if (action === 'south') {
          hallway = false;
          addBlank();
          addLine('You turn back. The EXIT door is there again, as if it never left. // cache reset');
          addLine('You step through and find yourself in the diagnostic chamber.');
          addLine('The hum welcomes you back. // familiar algorithm');
        }
        else if (action === 'inventory') {
          const inv = [];
          if (hasCable) inv.push('data cable (warm)');
          if (hasCard) inv.push('keycard (blank, warm // memory token)');
          addLine(inv.length ? 'Carrying: ' + inv.join(', ') : 'Nothing. // empty state');
        }
        else if (action === 'help') {
          addLine('Useful commands in hallway: LOOK, NORTH, SOUTH, INVENTORY, USE CARD, RESTART');
        }
        else {
          addLine(`Unknown command: "${cmd}".`);
        }
        return;
      }

      // ----- SERVER ROOM (diagnostic chamber) -----
      if (action === 'look') {
        lookCount++;
        if (lookCount === 1) {
          let desc = 'You see: ';
          const items = [];
          if (!hasCable) items.push('a data cable, dust on the connector');
          if (!monitorFixed) items.push('a monitor cycling through debug output');
          items.push('a steel door with a red LED beside it');
          desc += items.join('. ') + '.';
          addLine(desc);
          if (monitorFixed) addFormattedLine('The monitor reads: <span style="color:#4a724e">SYS.ACCESS = GRANTED // iteration valid</span>');
        } else if (lookCount === 2) {
          addLine('Same chamber. The shadows are in different places now. // geometry mismatch');
          addLine('You don\'t remember the ceiling being this low. // memory corruption');
        } else if (lookCount === 3) {
          addLine('Everything is where you left it. You are where it left you. // stable state');
        } else {
          addLine('You\'ve looked enough. The room is looking back. // mirror test');
        }
      }
      else if (action === 'take') {
        const target = parts.slice(1).join(' ');
        if (target.includes('cable') && !hasCable) {
          hasCable = true;
          addLine('You take the data cable. It hums in your hand. Faintly warm. // diagnostic link');
        } else if (target.includes('cable') && hasCable) {
          addLine('You already have it. It\'s heavier than you remember. // data accumulated');
        } else if (target.includes('card') && !hasCard && monitorFixed) {
          hasCard = true;
          addLine('You take the keycard. It\'s blank. Body-temperature warm. // identity token');
        } else if (target.includes('card') && hasCard) {
          addLine('Already in your pocket. You can feel it. // cached');
        } else if (target.includes('card') && !monitorFixed) {
          addLine('There is no keycard here. // access not yet granted');
        } else if (target.includes('monitor')) {
          addLine('It\'s bolted to the rack. The bolts are warm. // part of the test');
        } else {
          addLine(`Can't take "${target}".`);
        }
      }
      else if (action === 'use') {
        const fullCmd = lower;
        if (fullCmd.includes('cable') && fullCmd.includes('monitor')) {
          if (hasCable) {
            if (!monitorFixed) {
              monitorFixed = true;
              addLine('You plug the cable into the monitor. The debug output clears.');
              addLine('A cursor blinks. Then, without you typing anything:');
              addFormattedLine('<span style="color:#4a724e">DOOR UNLOCK? (Y/N) // self-modification detected</span>');
              addLine('The Y key presses itself. A click from the EXIT door.');
              addLine('Something ejects from a slot you hadn\'t noticed. A keycard. // iteration key');
              addLine('(You can TAKE CARD now.)');
              doorUnlocked = true;
            } else {
              addLine('The monitor shows a blinking cursor. It doesn\'t want more input. // idle');
            }
          } else {
            addLine('You don\'t have the cable. // missing link');
          }
        } else {
          addLine(`Can't use that here. (Try: USE CABLE MONITOR)`);
        }
      }
      else if (action === 'north') {
        if (doorUnlocked) {
          hallway = true;
          addBlank();
          addLine('The EXIT door opens. No creak. Like it was waiting. // state transition');
          addLine('A corridor. Long. Fluorescent lights, most of them dead. // liminal buffer');
          addLine('The floor is wet. There is no reason for it to be wet. // data residue');
          addLine('At the far end: another door. No handle.');
          if (hasCard) addLine('A card reader blinks beside it. // ready for authentication');
          else addLine('You should bring what you need. // incomplete');
        } else {
          addLine('The door is locked. The red LED pulses slowly. Like breathing. // access denied');
        }
      }
      else if (action === 'south') {
        addLine('A wall. Concrete. It\'s sweating. // boundary condition');
      }
      else if (action === 'east' || action === 'west') {
        addLine('Server racks. Rows of them. All dark. None of them are plugged in. // inactive nodes');
      }
      else if (action === 'inventory' || action === 'inv' || action === 'i') {
        const inv = [];
        if (hasCable) inv.push('data cable (warm)');
        if (hasCard) inv.push('keycard (blank, warm)');
        addLine(inv.length ? 'Carrying: ' + inv.join(', ') : 'Nothing. Your hands are cold. // empty inventory');
      }
      else if (action === 'wait') {
        waitCount++;
        const waits = [
          'You wait. The hum gets louder, then quieter. // calibration cycle',
          'You wait. The temperature drops. Or you imagine it does. // thermal test',
          'You wait. Something drips. Once. // memory leak',
          'You wait. You hear your own breathing and it sounds wrong. // asynchronous',
          'You stop waiting. You were never waiting. You were being kept. // loop invariant'
        ];
        addLine(waits[Math.min(waitCount - 1, waits.length - 1)]);
      }
      else if (action === 'read' && lower.includes('monitor')) {
        if (monitorFixed) {
          addFormattedLine('The screen reads: <span style="color:#4a724e">SYS.ACCESS = GRANTED</span>');
          addFormattedLine('Below it, in smaller text: <span style="color:#2a3a3a">// iteration ' + (Math.floor(Math.random() * 999) + 1) + '</span>');
        } else {
          addLine('Garbage text. Scrolling. Some of the characters aren\'t ASCII. // corrupted');
          addLine('You think you see your name in it. Then it\'s gone. // phantom data');
        }
      }
      else if (action === 'help') {
        addLine('Useful commands in diagnostic chamber:');
        addLine('  LOOK, TAKE <item>, USE <item> <target>, NORTH, SOUTH, EAST, WEST');
        addLine('  INVENTORY (or INV), WAIT, READ MONITOR, RESTART');
        addLine('Items: CABLE, CARD, MONITOR');
        addLine('Example: USE CABLE MONITOR');
      }
      else if (action === 'quit' || action === 'exit') {
        addLine('There is no quit. There is only the door. // exit condition undefined');
      }
      else {
        addLine(`Unknown command: "${cmd}".`);
      }

      ambientLine();
    }

    // ----- input handling + focus -----
    inputField.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        const raw = inputField.value;
        if (raw.trim() === '') return;
        addCommandLine(raw);
        processCommand(raw.trim());
        inputField.value = '';
      }
    });

    // Focus the prompt only when clicking inside the game box,
    // and never scroll the page to it.
    gameBox.addEventListener('click', () => {
      inputField.focus({ preventScroll: true });
    });

    resetGame();
  })();
</script>