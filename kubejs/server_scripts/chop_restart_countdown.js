// chop_restart_countdown.js v0.1.0 - Q-23 (12-07). Op-only restart / update heads-up for players.
//   /chop restart <minutes>   start a countdown (1-30 min): title + chat at 5 min, 1 min, 30 s, 10 s, then a final save-all
//   /chop restart cancel      stop it and tell everyone
// This script NEVER restarts or stops the server. At zero it saves the world and tells players the server is about to restart;
// the host (or the op) does the actual restart. State is in memory only: a real restart clears it.
(function () {
  let target = 0;        // Date.now() ms when the countdown ends; 0 = none
  let said = {};         // seconds-left marks already announced

  const MARKS = [300, 60, 30, 10];

  function say(server, secs, final) {
    let text;
    if (final) text = 'Saving the world. The server restarts now.';
    else if (secs >= 60) text = 'Server restart in ' + Math.round(secs / 60) + (secs >= 120 ? ' minutes.' : ' minute.') + ' Finish what you are doing.';
    else text = 'Server restart in ' + secs + ' seconds.';
    server.runCommandSilent('tellraw @a {"text":"[Server] ' + text + '","color":"gold"}');
    server.runCommandSilent('title @a times 10 60 20');
    server.runCommandSilent('title @a subtitle {"text":"' + text + '","color":"yellow"}');
    server.runCommandSilent('title @a title {"text":"Restart soon","color":"gold"}');
  }

  ServerEvents.tick(event => {
    if (!target) return;
    if (event.server.tickCount % 20 != 0) return;
    let left = Math.ceil((target - Date.now()) / 1000);
    if (left <= 0) {
      target = 0; said = {};
      event.server.runCommandSilent('save-all flush');
      say(event.server, 0, true);
      return;
    }
    for (let m of MARKS) {
      if (left <= m && !said[m]) {
        // mark every mark at or above this one, so a short countdown does not replay the earlier ones
        for (let k of MARKS) if (k >= m) said[k] = true;
        say(event.server, left, false);
        break;
      }
    }
  });

  ServerEvents.commandRegistry(event => {
    const { commands: Commands, arguments: Arguments } = event;
    event.register(Commands.literal('chop').requires(s => s.hasPermission(2))
      .then(Commands.literal('restart')
        .then(Commands.literal('cancel').executes(ctx => {
          if (!target) { ctx.source.sendSystemMessage(Text.of('No restart countdown is running.')); return 0; }
          target = 0; said = {};
          ctx.source.server.runCommandSilent('tellraw @a {"text":"[Server] The restart was cancelled. Carry on.","color":"green"}');
          return 1;
        }))
        .then(Commands.argument('minutes', Arguments.INTEGER.create(event)).executes(ctx => {
          let mins = Arguments.INTEGER.getResult(ctx, 'minutes');
          if (mins < 1 || mins > 30) { ctx.source.sendSystemMessage(Text.of('Pick 1 to 30 minutes.')); return 0; }
          target = Date.now() + mins * 60000; said = {};
          let left = mins * 60;
          for (let m of MARKS) if (m > left) said[m] = true;   // skip marks that are already behind us
          say(ctx.source.server, left, false);
          for (let m of MARKS) if (m <= left) { if (m == left) said[m] = true; }
          ctx.source.sendSystemMessage(Text.of('Restart countdown started: ' + mins + ' min. The server will NOT restart by itself; use /chop restart cancel to stop it.'));
          return 1;
        }))));
  });
})();
