ServerEvents.recipes((event) => {
  const create = event.recipes.create;

  create.mixing("trafficcraft:raw_bitumen", [
    Fluid.of("immersiveengineering:creosote", 100),
    Ingredient.of("minecraft:coal"),
  ]);

  create.mixing("trafficcraft:road_salt", [
    Ingredient.of("immersiveengineering:dust_saltpeter"),
    Ingredient.of("immersiveengineering:dust_wood"),
  ]);

  create.crushing(
    [
      CreateItem.of("minecraft:coarse_dirt", 0.96),
      CreateItem.of("trafficcraft:salt", 0.04),
    ],
    Item.of("biomesoplenty:dried_salt"),
  );

  create.crushing(
    CreateItem.of("16x trafficcraft:road_salt"),
    "trafficcraft:salt",
  );
});
