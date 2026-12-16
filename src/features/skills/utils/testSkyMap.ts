import { buildSkyMapData } from "./buildSkyMapData";

export const testSkyMap = () => {
  const skyMap = buildSkyMapData();

  console.log("Sky map data:", skyMap);

  console.table(
    skyMap.map((asterism) => ({
      asterism: asterism.name,
      stars: asterism.stars.length,
      connections: asterism.connections.length,
    })),
  );

  return skyMap;
};
