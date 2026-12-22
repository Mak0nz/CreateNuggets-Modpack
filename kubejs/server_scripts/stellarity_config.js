ServerEvents.loaded((event) => {
  const server = event.server;

  // Settings: objective suffix -> value
  const config = {
    join_message: 0,
    enable_end_crystal_drop: 0,
    always_generate_egg: 1,
    enable_creative_shock: 0,
  };

  for (const [key, value] of Object.entries(config)) {
    const objective = `stellarity.config.${key}`;
    server.runCommandSilent(`scoreboard objectives add ${objective} dummy`);
    server.runCommandSilent(
      `scoreboard players set #stellarity.config ${objective} ${value}`,
    );
  }
});
