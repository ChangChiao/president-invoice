import { expect, test } from '@playwright/test';
import { readFileSync } from 'fs';
import { join } from 'path';

type AreaType = 'county' | 'town' | 'village';
type Area = Record<string, string | number>;

const readAreas = (type: AreaType): Area[] => {
  const file = join(__dirname, `../../src/assets/data/${type}-data.json`);
  const { objects } = JSON.parse(readFileSync(file, 'utf-8'));
  return objects[type].geometries.map(
    ({ properties }: { properties: Area }) => properties,
  );
};

test.describe('開票資料', () => {
  const counties = readAreas('county');
  const towns = readAreas('town');
  const villages = readAreas('village');

  test('每個縣市都有鄉鎮，每個鄉鎮都有村里', () => {
    const countyIdsInTowns = new Set(towns.map((town) => town['countyId']));
    const townIdsInVillages = new Set(villages.map((item) => item['townId']));

    expect(
      counties.filter((county) => !countyIdsInTowns.has(county['countyId'])),
    ).toEqual([]);
    expect(
      towns.filter((town) => !townIdsInVillages.has(town['townId'])),
    ).toEqual([]);
  });

  test('每個鄉鎮都屬於現有的縣市', () => {
    const countyIds = new Set(counties.map((county) => county['countyId']));

    expect(towns.filter((town) => !countyIds.has(town['countyId']))).toEqual(
      [],
    );
  });
});
