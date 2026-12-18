var scenes = {
  // ============================================================
  // ACT 1: THE BEDROOM (Setup)
  // ============================================================
  bedroom: {
    label: 'your bedroom — 3:57 am',
    image: 'https://i.imgur.com/nj5imAz.png',
    text: [
      'Your room. Blue light from the monitor. A Jolt Cola can on the desk, half empty, still cold. Your 14.4 modem is in the closet, phone cord snaked under the door so your mom won\'t hear the handshake screech.',
      'On the desk: a stack of printouts from Phrack issue 48, a red notebook full of phone numbers, and a Cap\'n Crunch whistle you keep as a trophy even though it\'s useless on digital switches.',
      'The monitor shows a message on Terminus BBS from <span class="accent">PHANTOM</span>:',
      '<span class="accent">"Channel #vault on EFnet. Midnight. Bring what you know."</span>',
      'Your hands are shaking. Not from fear.'
    ],
    choices: [
      { letter: 'A', text: 'Dial in.', next: 'dialup' },
      { letter: 'B', text: 'Check your red notebook first.', next: 'notebook' },
      { letter: 'C', text: 'Stall. Finish the Jolt.', next: 'stall' }
    ]
  },
  notebook: {
    label: 'red notebook',
    image: 'https://i.imgur.com/nj5imAz.png',
    text: [
      'The red notebook. Three years of work. Every number you\'ve war-dialed. PBX systems for two hotels and a law firm. A backdoor login for the city library\'s catalog system — not useful, but yours.',
      'A printed copy of The Hacker Manifesto folded in the back. <span class="dim">"My crime is that of curiosity."</span>',
      'You feel ready. Or ready enough.',
      'Tucked between the pages, a printout from alt.2600 — someone posted the transcript of Dade Murphy\'s arraignment. The kid crashed 1,507 systems when he was eleven. He\'s your age now. You wonder what he\'s doing tonight.'
    ],
    choices: [
      { letter: 'A', text: 'Dial in.', next: 'dialup' },
      { letter: 'B', text: 'Grab the Phrack printouts too.', next: 'dialup', flag: 'has_phrack' }
    ]
  },
  stall: {
    label: 'ceiling — 11:52 pm',
    image: 'https://i.imgur.com/nj5imAz.png',
    text: [
      'You drink the Jolt. It\'s warm now. Flat. You look at the ceiling.',
      'Two years of probation. No computer. No modem. Not even a touch-tone phone — they gave your mom a rotary. You spent those years in the library. Back issues of 2600. <span class="dim">The Cuckoo\'s Egg</span>. Clifford Stoll\'s voice in your head: <span class="dim">"Hackers aren\'t criminals. They\'re explorers."</span>',
      'The clock says 11:52. If you don\'t dial in now, you\'ll spend the rest of the night wondering who PHANTOM is.'
    ],
    choices: [
      { letter: 'A', text: 'Dial in.', next: 'dialup' },
      { letter: 'B', text: 'Go to bed. This is how people get caught again.', next: 'go_to_bed' }
    ]
  },
  go_to_bed: {
    label: 'safe',
    text: [
      'You turn off the monitor. The room goes dark.',
      'You lie there for twenty minutes. Then an hour. At 1:30 AM you\'re still awake. You think about PHANTOM. You think about who else was in that channel tonight. You think about the version of yourself that dialed in.',
      'You made the smart choice. You know that.',
      'It doesn\'t feel like the right one.',
      '<span class="sys">> CONNECTION REFUSED</span>',
      '<span class="dim">// some doors close quietly</span>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },

  // ============================================================
  // ACT 2: THE CONNECTION (Rising Action)
  // ============================================================
  dialup: {
    image: 'https://i.imgur.com/nj5imAz.png',
    label: 'dialing...',
    text: [
      'You ease the closet door open. The modem sits on a towel to muffle vibration. You plug the phone cord, hold your breath, and type:',
      '<span class="accent">ATDT5552600</span>',
      'The modem screams its handshake into the pillow. Three seconds of digital shrieking that sounds like the future tearing open.',
      'Connected. 14400 bps. You launch IRC:',
      '<span class="sys">/join #vault</span>',
      'The channel has four people:',
      '<span class="accent">PHANTOM   GL1TCH   RAZOR   COLD_BOOT</span>',
      'The channel topic reads: <span class="dim">#vault | RAZOR AND BLADE TONIGHT 11PM | hack the planet</span>',
      '<span class="accent"><PHANTOM></span> new blood',
      '<span class="accent"><GL1TCH></span> who\'s this',
      '<span class="accent"><RAZOR></span> lol fresh',
      '<span class="dim">The cursor blinks. They\'re waiting.</span>'
    ],
    choices: [
      { letter: 'A', text: '"I got your message. I\'m here."', next: 'play_it_cool' },
      { letter: 'B', text: '"I used to be kr0n1c."', next: 'drop_name' },
      { letter: 'C', text: 'Say nothing. Wait.', next: 'say_nothing' },
      { letter: '\u270E', text: 'Type your handle.', next: 'choose_handle' }
    ],
    onLoad: function() { addMomSuspicion(1); }
  },
  play_it_cool: {
    image: 'https://i.imgur.com/jUwiUCt.png',
    label: '#vault',
    text: [
      '<span class="accent"><you></span> I got your message. I\'m here.',
      '<span class="dim"><GL1TCH></span> wow. riveting.',
      '<span class="dim"><RAZOR></span> phantom who is this kid',
      '<span class="accent"><PHANTOM></span> relax',
      '<span class="accent"><PHANTOM></span> you got a handle?',
      'They\'re asking for your name. You haven\'t used kr0n1c since the bust. That name is burned.'
    ],
    choices: [{ letter: '\u2192', text: 'Choose a handle.', next: 'choose_handle' }]
  },
  drop_name: {
    image: 'https://i.imgur.com/jUwiUCt.png',
    label: '#vault',
    text: [
      '<span class="accent"><you></span> I used to be kr0n1c. Some of you might know the name.',
      '<span class="dim">Silence. Ten seconds. Twenty.</span>',
      '<span class="dim"><COLD_BOOT></span> kr0n1c from the 312? the phreaker who got popped?',
      '<span class="dim"><GL1TCH></span> feds in the channel everybody act natural',
      '<span class="accent"><PHANTOM></span> shut up glitch',
      '<span class="accent"><PHANTOM></span> if you\'re kr0n1c you know what a blue box does',
      '<span class="accent"><PHANTOM></span> and you know it doesn\'t work anymore',
      '<span class="accent"><PHANTOM></span> so what do you do NOW'
    ],
    choices: [
      { letter: 'A', text: '"PBX exploitation mostly."', next: 'prove_technical' },
      { letter: 'B', text: '"Social engineering. Hack the person."', next: 'prove_social' },
      { letter: 'C', text: '"Give me a target."', next: 'prove_reckless' }
    ]
  },
  say_nothing: {
    label: '#vault',
    image: 'https://i.imgur.com/jUwiUCt.png',
    text: [
      'You sit there. Fingers on the keys. Not typing.',
      '<span class="dim"><GL1TCH></span> hello?',
      '<span class="dim"><RAZOR></span> think we broke it',
      'Thirty seconds.',
      '<span class="accent"><PHANTOM></span> patience. that\'s rare.',
      '<span class="accent"><PHANTOM></span> you watching or playing?'
    ],
    choices: [
      { letter: 'A', text: '"Watching. For now."', next: 'watching' },
      { letter: 'B', text: '"Playing. Wanted to see who talks first."', next: 'play_it_cool' }
    ]
  },
  watching: {
    label: '#vault \u2014 lurking',
    text: [
      '<span class="accent"><PHANTOM></span> fair enough. you can watch.',
      'You watch the channel. GL1TCH is loud. RAZOR is precise. COLD_BOOT references LoD and MoD like firsthand knowledge. PHANTOM runs the room without raising their voice.',
      'Someone named <span class="accent">AC1D_BURN</span> joins, posts a single line \u2014 <span class="sys">type cookie, genius</span> \u2014 and leaves. <span class="dim"><GL1TCH></span> "she does that. don\'t ask." <span class="dim"><COLD_BOOT></span> "that\'s Kate. she doesn\'t do crew."',
      'After ten minutes, a DCC chat from COLD_BOOT:',
      '<span class="sys"><COLD_BOOT></span> I know who you are. kr0n1c. 312 area code. busted \'93.',
      '<span class="sys"><COLD_BOOT></span> relax. I was at the 2600 meeting where they passed around the article about your case.',
      '<span class="sys"><COLD_BOOT></span> you want in, you have to show something. what\'s your play?'
    ],
    choices: [
      { letter: 'A', text: '"Social engineering."', next: 'prove_social' },
      { letter: 'B', text: '"Give me a target."', next: 'prove_technical' },
      { letter: 'C', text: '"What do YOU think I should do?"', next: 'coldboot_advice' }
    ]
  },
  coldboot_advice: {
    label: 'dcc \u2014 cold_boot',
    text: [
      '<span class="sys"><COLD_BOOT></span> don\'t ask me. this is your audition.',
      '<span class="sys"><COLD_BOOT></span> but I\'ll tell you this:',
      '<span class="sys"><COLD_BOOT></span> phantom respects craft. not flash.',
      '<span class="sys"><COLD_BOOT></span> glitch will dare you to do something loud.',
      '<span class="sys"><COLD_BOOT></span> don\'t take that dare.',
      '<span class="sys"><COLD_BOOT></span> one more thing. there\'s a kid in New York who hacked the same kind of box when he was eleven. he\'s out now. word is he\'s back online under a new handle. the feds are watching everyone connected to that case. be careful who you name-drop.',
      '<span class="dim">DCC window closes. You\'re back in #vault.</span>',
      '<span class="accent"><PHANTOM></span> you\'ve been quiet long enough. what\'s your play?'
    ],
    choices: [
      { letter: 'A', text: '"Social engineering. The human element."', next: 'prove_social', flag: 'coldboot_warned' },
      { letter: 'B', text: '"Systems. I\'ll show you on something live."', next: 'prove_technical', flag: 'coldboot_warned' }
    ]
  },
  choose_handle: {
    label: 'handle selection',
    text: [
      'You need a handle. Something that means something. Something that sounds like you belong.',
      '<span class="dim">Letters, numbers, underscore, dash. 3-20 characters.</span>'
    ],
    handleInput: true
  },
  custom_handle: {
    label: '#vault',
    text: [],
    dynamic: true,
    choices: [
      { letter: 'A', text: '"I\'m a phreaker. Old school."', next: 'prove_technical' },
      { letter: 'B', text: '"Social engineering."', next: 'prove_social' },
      { letter: 'C', text: '"Try me."', next: 'prove_reckless' }
    ]
  },

  // ============================================================
  // ACT 3: THE TESTS (Three Paths)
  // ============================================================

  // ── Path A: Social Engineering ──
  prove_social: {
    label: '#vault \u2014 social engineering',
    text: [
      '<span class="accent"><PHANTOM></span> social engineering. alright. prove it.',
      '<span class="accent"><GL1TCH></span> call the marriott on 5th. get the PBX admin password. right now. we\'ll wait.',
      '<span class="accent"><PHANTOM></span> you have 15 minutes.',
      'Your palms are sweating. The trick with hotel PBX systems is that the night shift admin is always tired, always alone, and always willing to believe you\'re from the phone company.'
    ],
    choices: [
      { letter: 'A', text: 'Call as a Nortel technician.', next: 'se_technician' },
      { letter: 'B', text: 'Call as the GM\'s assistant.', next: 'se_assistant' },
      { letter: 'C', text: 'Your hands are shaking. You can\'t.', next: 'se_freeze' }
    ]
  },
  se_technician: {
    label: 'the call \u2014 nortel ruse',
    text: [
      'You pick up the rotary phone \u2014 your mom never got a touch-tone after the conviction \u2014 and dial the Marriott.',
      '"Marriott Downtown, this is Kevin."',
      'You drop your voice half an octave. Steady. Bored.',
      '"Hey Kevin, Mike from Nortel support. Scheduled diagnostic on your PBX. Just need to verify the admin credential."',
      'Silence. Two seconds. Papers shuffling.',
      '"Yeah, the admin password is... capital B, romeo, one, delta, golf, echo, four, two."',
      '<span class="sys">Br1dge42.</span>',
      '45 seconds. Click.',
      '<span class="accent"><you></span> Br1dge42.',
      '<span class="dim"><GL1TCH></span> NO WAY',
      '<span class="accent"><COLD_BOOT></span> clean.',
      '<span class="accent"><PHANTOM></span> very clean.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'cyberdelia' }],
    onLoad: function() { addMomSuspicion(1); }
  },
  se_assistant: {
    label: 'the call \u2014 gm\'s assistant',
    text: [
      'You call as Sarah from the GM\'s office. Kevin gives you the master voicemail PIN: <span class="sys">7734</span>.',
      'Not the PBX admin password. The voicemail master PIN. Different thing. Still impressive, but not what they asked for.',
      '<span class="accent"><PHANTOM></span> wrong target, right skill.',
      '<span class="accent"><COLD_BOOT></span> agreed.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'cyberdelia_partial' }],
    onLoad: function() { addMomSuspicion(1); }
  },
  se_freeze: {
    label: 'freeze',
    text: [
      'You stare at the phone. You know the play. Nortel tech, scheduled diagnostic.',
      'But your hand won\'t move. Two years of probation. Your mom sleeping fifteen feet away.',
      '<span class="dim"><GL1TCH></span> tick tock',
      '<span class="dim"><RAZOR></span> performance anxiety lol'
    ],
    choices: [
      { letter: 'A', text: 'Push through it. Pick up the phone.', next: 'se_technician' },
      { letter: 'B', text: 'Be honest. "I can\'t. Not tonight."', next: 'se_honest' }
    ]
  },
  se_honest: {
    label: '#vault \u2014 honesty',
    text: [
      '<span class="accent"><you></span> I can\'t do the call. Not tonight. I got busted two years ago. Just got off probation. I know HOW. I just can\'t from my mom\'s house on a school night.',
      '<span class="dim">Silence.</span>',
      '<span class="accent"><COLD_BOOT></span> respect.',
      '<span class="accent"><PHANTOM></span> knowing you can\'t is worth more than pretending you can.',
      '<span class="accent"><PHANTOM></span> come to cyberdelia friday. you know the place.'
    ],
    choices: [{ letter: '\u2192', text: 'Friday.', next: 'cyberdelia_roof' }]
  },

  // ── Path B: Technical ──
  prove_technical: {
    label: '#vault \u2014 technical test',
    text: [
      '<span class="accent"><RAZOR></span> cs.meridian.edu. SunOS 4.1.3. telnet\'s open, FTP\'s open. swiss cheese.',
      '<span class="accent"><RAZOR></span> get in. grab /etc/passwd. bring it back.',
      '<span class="accent"><PHANTOM></span> no damage. no traces. clean or don\'t bother.',
      'A university box. SunOS. You\'ve read about this in Phrack. But reading and doing are different things.'
    ],
    choices: [
      { letter: 'A', text: 'sendmail DEBUG exploit. Classic.', next: 'tech_sendmail' },
      { letter: 'B', text: 'Check anonymous FTP. Quieter.', next: 'tech_ftp' },
      { letter: 'C', text: 'War-dial for a back door modem.', next: 'tech_wardial' }
    ]
  },
  tech_sendmail: {
    label: 'cs.meridian.edu \u2014 port 25',
    text: [
      '<span class="sys">220 cs.meridian.edu Sendmail 5.65 ready</span>',
      'Ancient. DEBUG should work. You type from memory \u2014 Phrack 42.',
      '<span class="accent">DEBUG</span>',
      '<span class="accent">MAIL FROM: |/bin/cat /etc/passwd</span>',
      'The passwd file dumps. You paste it into IRC.',
      '<span class="dim"><RAZOR></span> sendmail debug. that\'s like picking a lock with a crowbar.',
      '<span class="accent"><PHANTOM></span> you got in. it\'s loud though. next time, be quieter.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'passwd_discovery' }]
  },
  tech_ftp: {
    label: 'cs.meridian.edu \u2014 ftp',
    text: [
      '<span class="sys">220 cs.meridian.edu FTP server ready.</span>',
      '<span class="accent">Name: anonymous</span>',
      '<span class="sys">230 Guest login ok.</span>',
      '<span class="accent">ftp&gt; cd /etc</span>',
      '<span class="accent">ftp&gt; get passwd</span>',
      '<span class="sys">226 Transfer complete.</span>',
      'They left /etc readable to anonymous FTP. No exploit. Just a door that was already open.',
      '<span class="dim"><RAZOR></span> I\'ve been trying to exploit this box for two weeks. and you just FTP\'d it.',
      '<span class="accent"><PHANTOM></span> the quietest way in is the best way in.',
      '<span class="accent"><PHANTOM></span> always check the door before you pick the lock.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'passwd_discovery_clean' }]
  },
  tech_wardial: {
    label: 'toneloc \u2014 555-34xx',
    text: [
      'You start ToneLoc. Twenty minutes. At 555-3427, a carrier answers. 2400 baud.',
      '<span class="sys">SunOS UNIX (merit)</span>',
      '<span class="sys">login: </span>',
      'You try the classics. guest/guest. root/root. admin/admin.',
      'Then: <span class="accent">operator/operator</span>.',
      '<span class="sys">$ cat /etc/passwd</span>',
      'It dumps. You paste it.',
      '<span class="dim"><RAZOR></span> a WAR DIAL? who war dials in 1995?',
      '<span class="accent"><COLD_BOOT></span> phreakers do.',
      '<span class="accent"><PHANTOM></span> old school. I like it.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'passwd_discovery' }],
    onLoad: function() { addMomSuspicion(2); }
  },

  // ── Passwd Discovery (puzzle) ──
  passwd_discovery: {
    label: 'cs.meridian.edu \u2014 passwd',
    text: [
      'The passwd file scrolls past. You\'re about to copy it when something catches your eye.',
      'A username that doesn\'t belong on a university system:',
      '<span class="sys">e_belford:x:0:0:Eugene Belford:/root:/bin/sh</span>',
      'Root access. UID 0. On a university CS box. A corporate security consultant has root on a forgotten SunOS machine in a college basement.',
      '<span class="dim">The name means nothing to you. But the access level does.</span>'
    ],
    choices: [
      { letter: 'A', text: 'Copy just the passwd file. That\'s what they asked for.', next: 'cyberdelia' },
      { letter: 'B', text: 'Check e_belford\'s home directory. This feels big.', next: 'oracle_file' },
      { letter: 'C', text: 'Mention it to RAZOR when you get back to IRC.', next: 'plague_mention' }
    ]
  },
  passwd_discovery_clean: {
    label: 'cs.meridian.edu \u2014 passwd',
    text: [
      'The passwd file scrolls past. You\'re about to copy it when something catches your eye.',
      'A username that doesn\'t belong on a university system:',
      '<span class="sys">e_belford:x:0:0:Eugene Belford:/root:/bin/sh</span>',
      'Root access. UID 0. On a university CS box. A corporate security consultant has root on a forgotten SunOS machine in a college basement.',
      '<span class="dim">The name means nothing to you. But the access level does.</span>'
    ],
    choices: [
      { letter: 'A', text: 'Copy just the passwd file. That\'s what they asked for.', next: 'cyberdelia_clean' },
      { letter: 'B', text: 'Check e_belford\'s home directory. This feels big.', next: 'oracle_file_clean' },
      { letter: 'C', text: 'Mention it to RAZOR when you get back to IRC.', next: 'plague_mention_clean' }
    ]
  },

  // ── Oracle File Discovery ──
  oracle_file: {
    label: 'cs.meridian.edu \u2014 /root',
    text: [
      'You cd into e_belford\'s home directory. Your fingers are shaking again. This time it might be fear.',
      '<span class="sys">$ ls -la /root/</span>',
      '<span class="sys">drwx------  e_belford  e_belford  .gnupg/</span>',
      '<span class="sys">-rw-------  e_belford  e_belford  ORACLE.txt</span>',
      '<span class="sys">-rw-------  e_belford  e_belford  .forward</span>',
      'You cat ORACLE.txt.',
      'It\'s fragments. Memos. Internal Ellingson Mineral Company letterhead. References to a "worm" designed to skim fractions of pennies from oil tanker transactions. Salami slicing. The numbers are enormous.',
      'You don\'t understand all of it. But you understand enough to know this isn\'t a student project.',
      '<span class="dim">You copy the file. Your modem has been connected for forty minutes now.</span>'
    ],
    choices: [
      { letter: 'A', text: 'Bring everything back to IRC.', next: 'oracle_reveal' }
    ],
    onLoad: function() { addMomSuspicion(1); }
  },
  oracle_file_clean: {
    label: 'cs.meridian.edu \u2014 /root',
    text: [
      'You cd into e_belford\'s home directory. Your fingers are shaking again. This time it might be fear.',
      '<span class="sys">$ ls -la /root/</span>',
      '<span class="sys">drwx------  e_belford  e_belford  .gnupg/</span>',
      '<span class="sys">-rw-------  e_belford  e_belford  ORACLE.txt</span>',
      '<span class="sys">-rw-------  e_belford  e_belford  .forward</span>',
      'You cat ORACLE.txt.',
      'It\'s fragments. Memos. Internal Ellingson Mineral Company letterhead. References to a "worm" designed to skim fractions of pennies from oil tanker transactions. Salami slicing. The numbers are enormous.',
      'You don\'t understand all of it. But you understand enough to know this isn\'t a student project.',
      '<span class="dim">You copy the file. Your modem has been connected for forty minutes now.</span>'
    ],
    choices: [
      { letter: 'A', text: 'Bring everything back to IRC.', next: 'oracle_reveal_clean' }
    ],
    onLoad: function() { addMomSuspicion(1); }
  },
  oracle_reveal: {
    label: '#vault \u2014 oracle',
    text: [
      'You paste the passwd file. Then, after a pause, you paste ORACLE.txt.',
      '<span class="dim"><GL1TCH></span> what is this',
      '<span class="dim"><RAZOR></span> ...',
      '<span class="dim"><RAZOR></span> this is ellingson mineral. this is corporate.',
      '<span class="accent"><COLD_BOOT></span> everyone stop typing.',
      'Thirty seconds of nothing.',
      '<span class="accent"><PHANTOM></span> where did you find this.',
      '<span class="accent"><you></span> e_belford\'s home directory. root account on the university box.',
      '<span class="accent"><COLD_BOOT></span> I know that name.',
      '<span class="accent"><COLD_BOOT></span> eugene belford. ex-security. ellingson mineral company.',
      '<span class="accent"><COLD_BOOT></span> he went private sector three years ago. nobody knows what he\'s doing now.',
      '<span class="accent"><PHANTOM></span> now we know.',
      '<span class="dim">The channel goes very quiet. A different kind of quiet than before.</span>'
    ],
    choices: [
      { letter: '\u2192', text: 'Continue', next: 'cyberdelia_oracle' }
    ]
  },
  oracle_reveal_clean: {
    label: '#vault \u2014 oracle',
    text: [
      'You paste the passwd file. Then, after a pause, you paste ORACLE.txt.',
      '<span class="dim"><GL1TCH></span> what is this',
      '<span class="dim"><RAZOR></span> ...',
      '<span class="dim"><RAZOR></span> this is ellingson mineral. this is corporate.',
      '<span class="accent"><COLD_BOOT></span> everyone stop typing.',
      'Thirty seconds of nothing.',
      '<span class="accent"><PHANTOM></span> where did you find this.',
      '<span class="accent"><you></span> e_belford\'s home directory. root account on the university box.',
      '<span class="accent"><COLD_BOOT></span> I know that name.',
      '<span class="accent"><COLD_BOOT></span> eugene belford. ex-security. ellingson mineral company.',
      '<span class="accent"><COLD_BOOT></span> he went private sector three years ago. nobody knows what he\'s doing now.',
      '<span class="accent"><PHANTOM></span> now we know.',
      '<span class="dim">The channel goes very quiet. A different kind of quiet than before.</span>'
    ],
    choices: [
      { letter: '\u2192', text: 'Continue', next: 'cyberdelia_oracle_clean' }
    ]
  },
  plague_mention: {
    label: '#vault',
    text: [
      '<span class="accent"><you></span> there\'s a weird account in the passwd file. root access. handle: e_belford.',
      '<span class="dim"><RAZOR></span> e_belford? never heard of it. probably some sysadmin\'s ego trip.',
      '<span class="dim"><GL1TCH></span> lol corporate. dramatic.',
      'A DCC chat opens. Private. COLD_BOOT.',
      '<span class="sys"><COLD_BOOT></span> that name.',
      '<span class="sys"><COLD_BOOT></span> don\'t say it in channel again.',
      '<span class="sys"><COLD_BOOT></span> I\'ll explain friday. in person.',
      '<span class="dim">The DCC closes. You don\'t ask.</span>'
    ],
    choices: [
      { letter: '\u2192', text: 'Continue', next: 'cyberdelia' }
    ]
  },
  plague_mention_clean: {
    label: '#vault',
    text: [
      '<span class="accent"><you></span> there\'s a weird account in the passwd file. root access. handle: e_belford.',
      '<span class="dim"><RAZOR></span> e_belford? never heard of it. probably some sysadmin\'s ego trip.',
      '<span class="dim"><GL1TCH></span> lol corporate. dramatic.',
      'A DCC chat opens. Private. COLD_BOOT.',
      '<span class="sys"><COLD_BOOT></span> that name.',
      '<span class="sys"><COLD_BOOT></span> don\'t say it in channel again.',
      '<span class="sys"><COLD_BOOT></span> I\'ll explain friday. in person.',
      '<span class="dim">The DCC closes. You don\'t ask.</span>'
    ],
    choices: [
      { letter: '\u2192', text: 'Continue', next: 'cyberdelia_clean' }
    ]
  },

  // ── Path C: Reckless ──
  prove_reckless: {
    label: '#vault \u2014 reckless',
    text: [
      '<span class="accent"><GL1TCH></span> okay hotshot. northgate.k12.us. garbage NCSA httpd. deface it.',
      '<span class="accent"><PHANTOM></span> glitch. no.',
      '<span class="accent"><PHANTOM></span> I said no defacement.',
      '<span class="accent"><GL1TCH></span> fine. just get in.'
    ],
    choices: [
      { letter: 'A', text: 'Go for it. Hit the school board site.', next: 'reckless_go' },
      { letter: 'B', text: '"No defacement. Just access."', next: 'reckless_careful' },
      { letter: 'C', text: '"Phantom said no. Different target."', next: 'reckless_pivot' }
    ]
  },
  reckless_go: {
    label: 'northgate.k12.us',
    text: [
      'Path traversal. /etc/passwd in seconds.',
      'But GL1TCH said deface it. You\'re running on adrenaline. You remember the movie. Zero Cool leaving his mark.',
      '<span class="dim">"Hack the planet."</span>'
    ],
    choices: [
      { letter: 'A', text: 'Deface it. "HACK THE PLANET \u2014 #vault"', next: 'reckless_deface' },
      { letter: 'B', text: 'Just bring back the passwd.', next: 'reckless_stop' }
    ],
    onLoad: function() { addMomSuspicion(1); }
  },
  reckless_deface: {
    label: 'burned',
    text: [
      'You replace index.html. For thirty seconds it feels incredible. Like you\'re in the movie.',
      '<span class="dim"><GL1TCH></span> HAHAHAHA YES',
      '<span class="accent"><COLD_BOOT></span> you idiot.',
      '<span class="accent"><PHANTOM></span> you just put our channel name on a federal system.',
      '<span class="accent"><PHANTOM></span> .k12 is government funded.',
      '<span class="accent"><PHANTOM></span> everybody out. NOW.',
      '<span class="dim">* PHANTOM has quit (connection reset)</span>',
      '<span class="dim">* RAZOR has quit (leaving)</span>',
      '<span class="dim">* GL1TCH has quit (EOF)</span>',
      '<span class="dim">* COLD_BOOT has quit (be smarter next time)</span>',
      'You\'re alone in #vault. Somewhere, a log file has your IP.',
      '<span class="sys">&gt; CONNECTION TERMINATED</span>',
      '<span class="dim">// you were here. that\'s the problem.</span>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },
  reckless_stop: {
    label: '#vault',
    text: [
      'You bring the passwd. No defacement.',
      '<span class="accent"><PHANTOM></span> good call.',
      '<span class="accent"><COLD_BOOT></span> and you listened. that matters more.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'cyberdelia' }]
  },
  reckless_careful: {
    label: 'northgate.k12.us',
    text: [
      'Path traversal. Passwd file. Clean.',
      '<span class="accent"><PHANTOM></span> clean.',
      '<span class="accent"><COLD_BOOT></span> and didn\'t need to be told twice.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'cyberdelia_clean' }]
  },
  reckless_pivot: {
    label: '#vault',
    text: [
      '<span class="dim"><GL1TCH></span> teacher\'s pet',
      '<span class="accent"><PHANTOM></span> glitch. enough.',
      '<span class="accent"><PHANTOM></span> different target. cs.meridian.edu. clean.'
    ],
    choices: [{ letter: '\u2192', text: 'Continue', next: 'prove_technical' }]
  },

  // ============================================================
  // ACT 4: CYBERDELIA (The Hub)
  // ============================================================
  cyberdelia: {
    label: 'cyberdelia \u2014 friday night',
    text: [
      'The club hits you like a wall. Bass so low you feel it in your teeth. Neon spills across industrial concrete. Video projections flicker on every surface \u2014 on one wall, Razor and Blade are broadcasting live, dissecting a phone company\'s billing system on public access television.',
      'You spot them at a corner booth. PHANTOM nursing a Jolt. RAZOR watching the room like she\'s cataloging exits. GL1TCH already arguing with someone about whether the Gibson is hackable.',
      'Near the arcade cabinets, a kid with messy hair and mirrorshades is playing Wipeout. His fingers move like he\'s typing, not playing.',
      '<span class="accent"><COLD_BOOT></span> intercepts you at the edge of the dance floor.',
      '<span class="sys"><COLD_BOOT></span> "You did good this week. But showing up here? This is where it gets real."'
    ],
    choices: [
      { letter: 'A', text: 'Approach the kid at the arcade cabinet.', next: 'zero_cool' },
      { letter: 'B', text: 'Join the crew at the booth.', next: 'cyberdelia_booth' },
      { letter: 'C', text: 'Watch the Razor and Blade broadcast.', next: 'razor_blade_tv' }
    ]
  },
  cyberdelia_clean: {
    label: 'cyberdelia \u2014 friday night',
    text: [
      'The club hits you before you\'re through the door. Bass that lives in your ribcage. Neon cutting through industrial haze. Projections crawling across every surface \u2014 on one wall, Razor and Blade are live, pulling apart a telco billing system on public access.',
      'You spot them at a corner booth. PHANTOM catches your eye and nods. Not a greeting. An acknowledgment. You earned that.',
      'Near the arcade cabinets, a kid with messy hair and mirrorshades is playing Wipeout. His fingers move like he\'s typing, not playing.',
      '<span class="accent"><COLD_BOOT></span> intercepts you at the edge of the dance floor.',
      '<span class="sys"><COLD_BOOT></span> "Quietest entry I\'ve ever seen from a newcomer. Phantom doesn\'t say that lightly."',
      '<span class="sys"><COLD_BOOT></span> "There\'s someone here you should meet."'
    ],
    choices: [
      { letter: 'A', text: 'Follow COLD_BOOT.', next: 'zero_cool_clean' },
      { letter: 'B', text: 'Join the crew at the booth.', next: 'cyberdelia_booth_clean' },
      { letter: 'C', text: 'Watch the Razor and Blade broadcast.', next: 'razor_blade_tv_clean' }
    ]
  },
  cyberdelia_oracle: {
    label: 'cyberdelia \u2014 friday night',
    text: [
      'The club is the same as everyone described it. Bass, neon, concrete. Razor and Blade on the monitors. But the crew\'s booth feels different tonight.',
      'PHANTOM doesn\'t greet you. Just slides a printout across the table. It\'s the ORACLE file. Your ORACLE file. Someone printed it.',
      '<span class="accent"><PHANTOM></span> "We\'ve been looking at this all week."',
      '<span class="accent"><COLD_BOOT></span> "Eugene Belford. He used to be called the Plague. He\'s running a salami slice on Ellingson Mineral\'s tanker fleet. Skimming fractions of pennies. Millions of dollars."',
      '<span class="accent"><PHANTOM></span> "And you found his backdoor on a college box that RAZOR couldn\'t crack for two weeks."',
      '<span class="dim">GL1TCH, for once, says nothing.</span>'
    ],
    choices: [
      { letter: 'A', text: '"What do we do with it?"', next: 'oracle_ending' },
      { letter: 'B', text: '"That\'s not why I came tonight."', next: 'cyberdelia_booth' }
    ]
  },
  cyberdelia_oracle_clean: {
    label: 'cyberdelia \u2014 friday night',
    text: [
      'The club is the same as everyone described it. Bass, neon, concrete. Razor and Blade on the monitors. But the crew\'s booth feels different tonight.',
      'PHANTOM doesn\'t greet you. Just slides a printout across the table. It\'s the ORACLE file.',
      '<span class="accent"><PHANTOM></span> "Quietest entry. Deepest find. You\'re not what I expected."',
      '<span class="accent"><COLD_BOOT></span> "Eugene Belford. Ex-security. Ellingson Mineral. He\'s been skimming millions. And you found his backdoor."',
      '<span class="accent"><PHANTOM></span> "Quiet. Effective. You belong here."',
      '<span class="dim">RAZOR looks away. GL1TCH, for once, says nothing.</span>',
      'A figure at the next booth leans over. Messy hair. Mirrorshades. You\'ve never seen him before but you know exactly who he is.',
      '<span class="accent">CRASH OVERRIDE</span> "Ellingson. I know that company. We need to talk."'
    ],
    choices: [
      { letter: 'A', text: '"I\'m listening."', next: 'oracle_ending_clean' }
    ]
  },
  cyberdelia_partial: {
    label: 'cyberdelia \u2014 friday night',
    text: [
      'The club hits you like a wall. Bass, neon, concrete. Razor and Blade on the monitors. You spot the crew at a corner booth.',
      '<span class="accent"><COLD_BOOT></span> intercepts you at the door.',
      '<span class="sys"><COLD_BOOT></span> "You got a credential. Wrong one, but you got it. That\'s more than most people manage on their first call."',
      '<span class="sys"><COLD_BOOT></span> "PHANTOM\'s not sure about you yet. But I am."',
      '<span class="sys"><COLD_BOOT></span> "Sit down. Don\'t try too hard. Let the work speak."',
      '<span class="dim">He walks you to the booth. PHANTOM watches you approach. Doesn\'t smile. Doesn\'t frown. Just watches.</span>'
    ],
    choices: [
      { letter: 'A', text: 'Sit down.', next: 'cyberdelia_booth_partial' }
    ]
  },
  cyberdelia_booth_partial: {
    label: 'cyberdelia \u2014 the booth',
    text: [
      'You slide into the booth. PHANTOM doesn\'t push anything across the table. No schedule. No PGP key. Not yet.',
      '<span class="accent"><PHANTOM></span> "Wrong target. Right skill. That\'s what I said, and I meant it."',
      '<span class="accent"><PHANTOM></span> "You\'re not in. But you\'re at the table. That\'s more than most people get."',
      '<span class="dim"><GL1TCH></span> "Probationary member. Like actual probation. Ha."',
      '<span class="accent"><PHANTOM></span> "Next week. Same channel. I\'ll have something for you."',
      '<span class="accent"><COLD_BOOT></span> "Don\'t be late."',
      'The bass pounds. You\'re not in. But you\'re at the table.',
      '<span class="sys">&gt; CONNECTION PENDING</span>',
      '<span class="dim">// not in. not out. at the table.</span>',
      '<span class="dim">// next week.</span>',
      '<img src="/filez/crash.png" alt="CRASH OVERRIDE" style="display:block;margin-top:12px;max-width:100%;image-rendering:crisp-edges;border:none;box-shadow:none;">',
      '<div style="margin:20px 0 10px 50px;color:#2a3a3a;font-size:8px;line-height:1.8;">music credits<br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=135530" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacker.xm</a><br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=66187" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">external.xm</a><br>\u2514\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=159502" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacked.xm</a></div>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },
  cyberdelia_booth: {
    label: 'cyberdelia \u2014 the booth',
    text: [
      'You slide into the booth. It smells like Jolt Cola and solder. PHANTOM pushes a printout toward you \u2014 a schedule. Meeting times. Safe frequencies. A PGP key.',
      '<span class="accent"><PHANTOM></span> "Welcome to the vault. For real this time."',
      '<span class="dim"><GL1TCH></span> "Don\'t screw it up."',
      '<span class="dim"><RAZOR></span> "Good luck."',
      '<span class="accent"><COLD_BOOT></span> "You\'re going to need a better modem."',
      'The bass pounds. The projections flicker. Somewhere in the club, a payphone rings and nobody answers it.',
      'You\'re in.',
      '<span class="sys">&gt; CONNECTION ESTABLISHED</span>',
      '<span class="dim">// welcome to the vault.</span>',
      '<span class="dim">// hack the planet.</span>',
      '<img src="/filez/crash.png" alt="CRASH OVERRIDE" style="display:block;margin-top:12px;max-width:100%;image-rendering:crisp-edges;border:none;box-shadow:none;">',
      '<div style="margin:20px 0 10px 50px;color:#2a3a3a;font-size:8px;line-height:1.8;">music credits<br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=135530" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacker.xm</a><br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=66187" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">external.xm</a><br>\u2514\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=159502" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacked.xm</a></div>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },
  cyberdelia_booth_clean: {
    label: 'cyberdelia \u2014 the booth',
    text: [
      'You slide into the booth. PHANTOM pushes something across the table. Not a printout \u2014 a laptop. Screen open. Terminal blinking.',
      '<span class="accent"><PHANTOM></span> "You earned this. It\'s clean. Untraceable. 28.8 modem. Consider it an upgrade."',
      '<span class="dim"><GL1TCH></span> "...you never gave ME a laptop."',
      '<span class="accent"><PHANTOM></span> "You\'re not this quiet."',
      '<span class="dim"><RAZOR></span> nods. That\'s all. From RAZOR, that\'s everything.',
      '<span class="accent"><COLD_BOOT></span> "The quietest way in is the best way in. Remember that."',
      'The bass pounds. The projections flicker. On the monitor, Razor and Blade are explaining how to red-box a payphone. The future is already here.',
      'You\'re in. You were always going to be in.',
      '<span class="sys">&gt; CONNECTION ESTABLISHED</span>',
      '<span class="dim">// the quietest way in is the best way in.</span>',
      '<img src="/filez/crash.png" alt="CRASH OVERRIDE" style="display:block;margin-top:12px;max-width:100%;image-rendering:crisp-edges;border:none;box-shadow:none;">',
      '<div style="margin:20px 0 10px 50px;color:#2a3a3a;font-size:8px;line-height:1.8;">music credits<br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=135530" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacker.xm</a><br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=66187" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">external.xm</a><br>\u2514\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=159502" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacked.xm</a></div>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },
  cyberdelia_roof: {
    label: 'cyberdelia \u2014 the roof',
    text: [
      'You find COLD_BOOT outside, leaning on the fire escape railing. The city hums below. Bass from the club bleeds through the walls.',
      '"I didn\'t think you\'d come."',
      '"I almost didn\'t."',
      '<span class="accent"><COLD_BOOT></span> "You told the truth in that channel. That you were scared. That takes more guts than any sendmail exploit."',
      'He lights a cigarette. The city is orange and blue and endless.',
      '<span class="accent"><COLD_BOOT></span> "The crew\'s inside. PHANTOM wants to talk. No test this time. Just a conversation."',
      '<span class="accent"><COLD_BOOT></span> "But first \u2014 pool on the roof. Must have a leak."',
      'You don\'t get the reference. You will someday.',
      '<span class="sys">&gt; CONNECTION PENDING</span>',
      '<span class="dim">// sometimes the best hack is knowing when not to.</span>',
      '<span class="dim">// the rest comes later.</span>',
      '<img src="/filez/crash.png" alt="CRASH OVERRIDE" style="display:block;margin-top:12px;max-width:100%;image-rendering:crisp-edges;border:none;box-shadow:none;">',
      '<div style="margin:20px 0 10px 50px;color:#2a3a3a;font-size:8px;line-height:1.8;">music credits<br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=135530" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacker.xm</a><br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=66187" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">external.xm</a><br>\u2514\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=159502" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacked.xm</a></div>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },

  // ── Zero Cool / Crash Override Cameos ──
  zero_cool: {
    label: 'cyberdelia \u2014 the stranger',
    text: [
      'The kid doesn\'t look up from the screen. Wipeout. He\'s not really playing \u2014 he\'s watching the reflections in the glass, tracking the room behind him.',
      'You stand next to the cabinet. He speaks without turning.',
      '<span class="dim">STRANGER:</span> "You\'re the one from #vault."',
      '"How do you know that?"',
      '<span class="dim">STRANGER:</span> "I know a lot of things I shouldn\'t."',
      'He reaches into his jacket and pulls out a floppy disk. Holds it up between two fingers. Doesn\'t offer it. Just shows it.',
      '<span class="dim">STRANGER:</span> "When you\'re ready for the deep end, find me on EFnet. Channel\'s invite-only. You\'ll figure out the knock."',
      'He pockets the disk, kills the game mid-race, and walks toward the exit. At the door he turns back.',
      '<span class="accent">CRASH OVERRIDE:</span> "Mess with the best."',
      'Then he\'s gone.',
      '<span class="dim">// you just met a ghost.</span>'
    ],
    choices: [
      { letter: '\u2192', text: 'Join the crew at the booth.', next: 'cyberdelia_booth' }
    ]
  },
  zero_cool_clean: {
    label: 'cyberdelia \u2014 the stranger',
    text: [
      'COLD_BOOT leads you to the arcade cabinets. A kid is playing Wipeout. Messy hair. Mirrorshades indoors.',
      '<span class="sys"><COLD_BOOT></span> "This is the one I told you about."',
      'The kid pauses the game. Looks at you for the first time. Sizes you up in about two seconds.',
      '<span class="accent">CRASH OVERRIDE:</span> "You FTP\'d the passwd file. Anonymous login. While RAZOR was trying to sendmail it for two weeks."',
      '"How do you \u2014 "',
      '<span class="accent">CRASH OVERRIDE:</span> "Always check the door before you pick the lock. I like that."',
      'He reaches into his jacket. A floppy disk. He holds it out. This time, he offers it.',
      '<span class="accent">CRASH OVERRIDE:</span> "Phrack 49. Preview copy. Phantom already sent you one but mine has annotations."',
      '<span class="dim">COLD_BOOT watches this exchange with an expression you can\'t read.</span>',
      '<span class="accent">CRASH OVERRIDE:</span> "See you around, kid."',
      'He doesn\'t say his real name. He doesn\'t need to.',
      '<span class="dim">// dade murphy just gave you homework.</span>'
    ],
    choices: [
      { letter: '\u2192', text: 'Join the crew at the booth.', next: 'cyberdelia_booth_clean' }
    ]
  },

  // ── Razor and Blade Broadcast ──
  razor_blade_tv: {
    label: 'cyberdelia \u2014 the broadcast',
    text: [
      'You stand in front of the wall projection. Razor and Blade, broadcasting live. Their public access show. The reception is terrible and perfect.',
      '<span class="dim">RAZOR:</span> "Tonight we\'re going to show you how your phone company bills you for calls you didn\'t make."',
      '<span class="dim">BLADE:</span> "And how to bill them back."',
      'The crowd cheers. Someone throws a Jolt can at the screen. It bounces off the concrete and nobody cares.',
      'You watch for ten minutes. You learn more about the phone system in those ten minutes than you did in two years of probation.',
      'When you turn around, COLD_BOOT is waiting.',
      '<span class="accent"><COLD_BOOT></span> "Ready to sit down with the crew?"'
    ],
    choices: [
      { letter: 'A', text: 'Join the booth.', next: 'cyberdelia_booth' }
    ]
  },
  razor_blade_tv_clean: {
    label: 'cyberdelia \u2014 the broadcast',
    text: [
      'You stand in front of the wall projection. Razor and Blade, broadcasting live. Their public access show. The reception is terrible and perfect.',
      '<span class="dim">RAZOR:</span> "Tonight we\'re going to show you how your phone company bills you for calls you didn\'t make."',
      '<span class="dim">BLADE:</span> "And how to bill them back."',
      'The crowd cheers. Someone throws a Jolt can at the screen. It bounces off the concrete and nobody cares.',
      'You watch for ten minutes. You learn more about the phone system in those ten minutes than you did in two years of probation.',
      'When you turn around, COLD_BOOT is waiting.',
      '<span class="accent"><COLD_BOOT></span> "There\'s someone you should meet first."'
    ],
    choices: [
      { letter: 'A', text: 'Follow COLD_BOOT.', next: 'zero_cool_clean' }
    ]
  },

  // ============================================================
  // ENDINGS: Oracle
  // ============================================================
  oracle_ending: {
    label: 'the oracle',
    text: [
      '<span class="accent"><PHANTOM></span> "What do we do with it? We sit on it. For now."',
      '<span class="accent"><COLD_BOOT></span> "Belford doesn\'t know we have this. That\'s our advantage."',
      '<span class="accent"><PHANTOM></span> "You stumbled into something bigger than a passwd file. Bigger than any of us."',
      '<span class="accent"><PHANTOM></span> "This isn\'t over. It\'s just starting."',
      'The crew looks at you differently now. Not like a newcomer. Like a liability. Or an asset. The line between those two things has never been thinner.',
      '<span class="sys">&gt; ORACLE PROTOCOL INITIATED</span>',
      '<span class="dim">// you found the thread. now don\'t pull it.</span>',
      '<span class="dim">// not yet.</span>',
      '<img src="/filez/crash.png" alt="CRASH OVERRIDE" style="display:block;margin-top:12px;max-width:100%;image-rendering:crisp-edges;border:none;box-shadow:none;">',
      '<div style="margin:20px 0 10px 50px;color:#2a3a3a;font-size:8px;line-height:1.8;">music credits<br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=135530" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacker.xm</a><br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=66187" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">external.xm</a><br>\u2514\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=159502" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacked.xm</a></div>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },
  oracle_ending_clean: {
    label: 'the oracle \u2014 clean entry',
    text: [
      '<span class="accent">CRASH OVERRIDE</span> leans forward. The mirrorshades come off. Underneath, he looks tired. And angry.',
      '<span class="accent">CRASH OVERRIDE:</span> "Ellingson Mineral. I was inside their Gibson two years ago. Before the arrest. Before they wiped everything."',
      '<span class="accent">CRASH OVERRIDE:</span> "I couldn\'t prove what Belford was doing. Not alone."',
      'He looks at PHANTOM. Something passes between them.',
      '<span class="accent"><PHANTOM></span> "We\'re not alone anymore."',
      '<span class="accent">CRASH OVERRIDE:</span> "You found what I couldn\'t. An anonymous FTP. A door nobody checked."',
      'He almost smiles.',
      '<span class="accent">CRASH OVERRIDE:</span> "The quietest way in."',
      'The bass pounds. The projections flicker. The future just changed shape and nobody in the club knows it except the seven people in this booth.',
      '<span class="sys">&gt; ORACLE PROTOCOL INITIATED</span>',
      '<span class="dim">// the quietest way in is the best way in.</span>',
      '<span class="dim">// crash override. acid burn. phantom. the vault.</span>',
      '<span class="dim">// hack the planet.</span>',
      '<img src="/filez/crash.png" alt="CRASH OVERRIDE" style="display:block;margin-top:12px;max-width:100%;image-rendering:crisp-edges;border:none;box-shadow:none;">',
      '<div style="margin:20px 0 10px 50px;color:#2a3a3a;font-size:8px;line-height:1.8;">music credits<br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=135530" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacker.xm</a><br>\u251C\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=66187" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">external.xm</a><br>\u2514\u2500\u2500 <a href="https://modarchive.org/index.php?request=view_by_moduleid&query=159502" target="_blank" rel="noopener" style="color:#3B596D;text-decoration:none;">hacked.xm</a></div>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  },

  // ============================================================
  // ENDING: Grounded
  // ============================================================
  grounded: {
    label: 'grounded',
    text: [
      'A knock on your door. "You still awake? It\'s 2 AM. What are you doing on that computer?"',
      'You alt-tab to a blank word processor. "Homework."',
      'She doesn\'t believe you. "Let me see." Too late. The modem is still blinking. The phone cord snakes across the floor.',
      'Your mom sighs. "That\'s it. No computer for a month. And I\'m taking the modem to work with me."',
      'She unplugs everything. The screen goes dark.',
      'You lie in bed, listening to the hum of the empty room. The cursor is gone.',
      '<span class="sys">&gt; CONNECTION LOST</span>',
      '<span class="dim">// grounded. literally.</span>'
    ],
    choices: [{ letter: '\u25B8', text: 'Restart', next: 'bedroom', restart: true }],
    ending: true
  }
};