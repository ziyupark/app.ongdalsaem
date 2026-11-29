// npm test — Node's own test runner (Node ≥ 22.18 strips the TypeScript types). Pure logic only: src/lib/airQuality.ts.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  AIR_GRADES, airGrade, allowedMethodKeys, barPosition, gaugeDot, chooseLine, compareGrades, fitsGrade, gradeAqi, gradePm10, gradePm25, rankMenus, timeSlotAt,
  type AirCopy, type AirLast, type AirTimeSlot, type MenuDish,
} from '../src/lib/airQuality.ts';

const COPY_DIR = join(import.meta.dirname, '..', 'src', 'copy');
const copies = readdirSync(COPY_DIR)
  .filter((f) => /^airquality-copy\..+\.json$/.test(f))
  .map((f) => ({ file: f, copy: JSON.parse(readFileSync(join(COPY_DIR, f), 'utf8')) as AirCopy & Record<string, unknown> }));
const en = copies.find((c) => c.file === 'airquality-copy.en.json')!.copy;
const SLOTS: AirTimeSlot[] = ['morning', 'lunch', 'dinner', 'night'];

// ------------------------------------------------------------------------------------------- grade boundaries

test('PM10 boundaries (환경부): 30/31 · 80/81 · 150/151', () => {
  assert.equal(gradePm10(0), 'good');
  assert.equal(gradePm10(30), 'good');
  assert.equal(gradePm10(31), 'normal');
  assert.equal(gradePm10(80), 'normal');
  assert.equal(gradePm10(81), 'bad');
  assert.equal(gradePm10(150), 'bad');
  assert.equal(gradePm10(151), 'veryBad');
  assert.equal(gradePm10(600), 'veryBad');
});

test('PM2.5 boundaries (환경부): 15/16 · 35/36 · 75/76', () => {
  assert.equal(gradePm25(0), 'good');
  assert.equal(gradePm25(15), 'good');
  assert.equal(gradePm25(16), 'normal');
  assert.equal(gradePm25(35), 'normal');
  assert.equal(gradePm25(36), 'bad');
  assert.equal(gradePm25(75), 'bad');
  assert.equal(gradePm25(76), 'veryBad');
});

test('decimals are rounded the way the card shows them', () => {
  assert.equal(gradePm10(30.4), 'good');
  assert.equal(gradePm10(30.5), 'normal');
  assert.equal(gradePm25(15.49), 'good');
  assert.equal(gradePm25(15.5), 'normal');
});

test('AQI only: 50/51 · 100/101 · 200/201', () => {
  assert.equal(gradeAqi(50), 'good');
  assert.equal(gradeAqi(51), 'normal');
  assert.equal(gradeAqi(100), 'normal');
  assert.equal(gradeAqi(101), 'bad');
  assert.equal(gradeAqi(200), 'bad');
  assert.equal(gradeAqi(201), 'veryBad');
});

test('the worse of PM10 and PM2.5 wins; concentrations beat AQI; nothing usable → null', () => {
  assert.equal(airGrade({ pm10: 20, pm25: 40 }), 'bad');
  assert.equal(airGrade({ pm10: 160, pm25: 10 }), 'veryBad');
  assert.equal(airGrade({ pm10: 31, pm25: 15 }), 'normal');
  assert.equal(airGrade({ pm10: 30, pm25: 15 }), 'good');
  assert.equal(airGrade({ pm10: 20, aqi: 250 }), 'good');
  assert.equal(airGrade({ pm25: null, pm10: undefined, aqi: 120 }), 'bad');
  assert.equal(airGrade({ pm10: Number.NaN, pm25: -1 }), null);
  assert.equal(airGrade({}), null);
});

test('yesterday comparison by grade', () => {
  assert.equal(compareGrades('good', 'bad'), 'better');
  assert.equal(compareGrades('veryBad', 'normal'), 'worse');
  assert.equal(compareGrades('normal', 'normal'), 'same');
});

test('bar marker: each grade owns a quarter, the worse pollutant wins, never outside 0–1', () => {
  assert.equal(barPosition({ pm10: 0, pm25: 0 }), 0);
  assert.equal(barPosition({ pm25: 15 }), 0.25);
  assert.equal(barPosition({ pm25: 16 }), 0.25);
  assert.equal(barPosition({ pm25: 35 }), 0.5);
  assert.equal(barPosition({ pm10: 80 }), 0.5);
  assert.equal(barPosition({ pm10: 151 }), 0.75);
  assert.equal(barPosition({ pm10: 999 }), 1);
  assert.equal(barPosition({ pm10: 20, pm25: 40 }), barPosition({ pm25: 40 }));
  assert.equal(barPosition({ aqi: 50 }), 0.25);
  assert.equal(barPosition({}), null);
  for (let v = 0; v <= 400; v++) {
    const p = barPosition({ pm10: v, pm25: v })!;
    assert.ok(p >= 0 && p <= 1, `pm ${v}`);
    // The marker lands in the quarter of the grade the card shows.
    const i = AIR_GRADES.indexOf(airGrade({ pm10: v, pm25: v })!);
    assert.ok(p >= i / 4 && p <= (i + 1) / 4, `pm ${v}: ${p} in quarter ${i}`);
  }
});

test('gauge: up = cleaner; Good · Very bad own a track, Moderate · Unhealthy share one (top · bottom half)', () => {
  assert.deepEqual(gaugeDot(0, 'good'), { track: 'good', y: 0 });
  assert.deepEqual(gaugeDot(0.125, 'good'), { track: 'good', y: 0.5 });
  assert.deepEqual(gaugeDot(0.25, 'good'), { track: 'good', y: 1 });
  assert.deepEqual(gaugeDot(0.25, 'normal'), { track: 'middle', y: 0 });
  assert.deepEqual(gaugeDot(0.375, 'normal'), { track: 'middle', y: 0.25 });
  assert.deepEqual(gaugeDot(0.5, 'normal'), { track: 'middle', y: 0.5 });
  assert.deepEqual(gaugeDot(0.5, 'bad'), { track: 'middle', y: 0.5 });
  assert.deepEqual(gaugeDot(0.625, 'bad'), { track: 'middle', y: 0.75 });
  assert.deepEqual(gaugeDot(0.75, 'veryBad'), { track: 'veryBad', y: 0 });
  assert.deepEqual(gaugeDot(1, 'veryBad'), { track: 'veryBad', y: 1 });
  assert.deepEqual(gaugeDot(-1, 'good'), gaugeDot(0, 'good'));
  for (let v = 0; v <= 400; v++) {
    const r = { pm10: v, pm25: v };
    const g = airGrade(r)!;
    const d = gaugeDot(barPosition(r)!, g);
    assert.ok(d.y >= 0 && d.y <= 1, `pm ${v}`);
    if (g === 'normal') assert.ok(d.track === 'middle' && d.y <= 0.5, `pm ${v} moderate in the top half`);
    if (g === 'bad') assert.ok(d.track === 'middle' && d.y >= 0.5, `pm ${v} unhealthy in the bottom half`);
    if (g === 'good') assert.equal(d.track, 'good');
    if (g === 'veryBad') assert.equal(d.track, 'veryBad');
  }
});

// ------------------------------------------------------------------------------------------- copy files

for (const { file, copy } of copies) {
  test(`${file}: every text the card shows is there`, () => {
    for (const g of AIR_GRADES) {
      assert.ok(copy.grades[g]?.label, `${g}.label`);
      assert.ok(copy.grades[g]?.status, `${g}.status`);
    }
    for (const k of ['better', 'worse', 'same'] as const) assert.ok(copy.compare[k], `compare.${k}`);
    for (const k of ['locationDenied', 'noData'] as const) assert.ok(copy.states[k].text && copy.states[k].button, `states.${k}`);
    for (const k of ['title', 'pm10', 'pm25', 'unit', 'loading'] as const) assert.ok(copy.labels[k], `labels.${k}`);
    assert.ok(copy.labels.value.includes('{value}'), 'labels.value has {value}');
    assert.ok(copy.labels.basedAt.includes('{time}'), 'labels.basedAt has {time}');
  });

  test(`${file}: 3 templates per grade · slot, unique ids, fallbacks name no menu, methods resolve`, () => {
    const ids = new Set<string>();
    for (const g of AIR_GRADES) {
      const grade = copy.grades[g];
      for (const sl of SLOTS) {
        assert.equal(grade.templates[sl].length, 3, `${g}.${sl}`);
        for (const tpl of grade.templates[sl]) { assert.ok(!ids.has(tpl.id), `duplicate ${tpl.id}`); ids.add(tpl.id); }
      }
      assert.ok(!grade.fallback.text.includes(copy.placeholder), `${g} fallback names no menu`);
      const keys = allowedMethodKeys(copy, g);
      if (keys !== 'any') assert.equal(keys.length, grade.allowedMethods.length, `${g}: every allowedMethods label is in methods`);
    }
    assert.equal(ids.size, 48);
  });
}

// ------------------------------------------------------------------------------------------- choosing a sentence

test('time slots: from inclusive, to exclusive, night wraps midnight', () => {
  const at = (h: number, m = 0) => new Date(2026, 10, 28, h, m);
  assert.equal(timeSlotAt(at(4, 59), en.timeSlots), 'night');
  assert.equal(timeSlotAt(at(5), en.timeSlots), 'morning');
  assert.equal(timeSlotAt(at(9, 59), en.timeSlots), 'morning');
  assert.equal(timeSlotAt(at(10), en.timeSlots), 'lunch');
  assert.equal(timeSlotAt(at(16), en.timeSlots), 'dinner');
  assert.equal(timeSlotAt(at(21), en.timeSlots), 'night');
  assert.equal(timeSlotAt(at(0), en.timeSlots), 'night');
});

const dish = (id: string, name: string, methods: string[], extra: Partial<MenuDish> = {}): MenuDish => ({
  id, name, methods, acorns: 0, neighborhood: null, city: null, createdAt: 0, ...extra,
});

test('menus: only allowed methods, my neighborhood first, then acorns; one per name', () => {
  const list = [
    dish('a', '김치찌개', ['simmer'], { acorns: 50, city: 'Seoul' }),
    dish('b', '삼겹살', ['grill'], { acorns: 999 }),
    dish('c', '된장찌개', ['simmer'], { acorns: 3, neighborhood: 'Mapo-gu', city: 'Seoul' }),
    dish('d', '계란찜', ['steam'], { acorns: 10 }),
    dish('e', '김치찌개', ['simmer'], { acorns: 1 }),
    dish('f', '샐러드', [], { acorns: 70 }),
  ];
  assert.deepEqual(rankMenus(list, allowedMethodKeys(en, 'bad'), { city: 'Seoul', neighborhood: 'Mapo-gu' }).map((p) => p.id), ['c', 'a', 'd']);
  assert.deepEqual(rankMenus(list, allowedMethodKeys(en, 'normal')).map((p) => p.name), ['삼겹살', '샐러드', '김치찌개', '계란찜', '된장찌개']);
});

for (const { file, copy } of copies) {
  test(`${file}: no fitting menu → the grade fallback, for every grade and slot`, () => {
    for (const g of AIR_GRADES) for (const sl of SLOTS) {
      const line = chooseLine(copy, g, sl, [], null);
      assert.equal(line.templateId, copy.grades[g].fallback.id);
      assert.equal(line.text, copy.grades[g].fallback.text);
      assert.equal(line.dish, null);
    }
    const menus = rankMenus([dish('b', '삼겹살', ['grill'])], allowedMethodKeys(copy, 'bad'));
    assert.equal(chooseLine(copy, 'bad', 'dinner', menus, null).templateId, 'bad_fallback');
  });

  test(`${file}: the same template and the same menu never come twice in a row`, () => {
    const menus = [{ id: '1', name: '된장찌개' }, { id: '2', name: '계란찜' }, { id: '3', name: '수육' }];
    let seed = 7;
    const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (const g of AIR_GRADES) for (const sl of SLOTS) {
      let last: AirLast | null = null;
      for (let i = 0; i < 200; i++) {
        const line = chooseLine(copy, g, sl, menus, last, random);
        if (last) {
          assert.notEqual(line.templateId, last.templateId, `${g}.${sl} #${i}`);
          if (line.dish && last.menu) assert.notEqual(line.dish.name, last.menu, `${g}.${sl} #${i} menu`);
        }
        assert.ok(!line.text.includes('{menu}'), line.templateId);
        last = { templateId: line.templateId, menu: line.dish?.name ?? null };
      }
    }
  });
}

test('the only menu was shown last time → fallback instead of repeating it', () => {
  assert.equal(chooseLine(en, 'good', 'lunch', [{ id: 'x', name: '부추전' }], { templateId: 'good_lunch_1', menu: '부추전' }).templateId, 'good_fallback');
});

test('{menu} is filled with the top menu', () => {
  const line = chooseLine(en, 'bad', 'night', [{ id: 'x', name: '어묵탕' }], null, () => 0);
  assert.equal(line.templateId, 'bad_night_1');
  assert.equal(line.text, 'Keep the windows shut. A hot 어묵탕 tonight?');
  assert.deepEqual(line.dish, { id: 'x', name: '어묵탕' });
});

test('a template that never names the menu does not count it as shown', () => {
  const line = chooseLine(en, 'normal', 'dinner', [{ id: '1', name: '카레' }], { templateId: 'normal_dinner_1', menu: null }, () => 0.99);
  assert.equal(line.templateId, 'normal_dinner_3');
  assert.equal(line.dish, null);
});

test('chooseLine: the pinned Now dish fills {menu}, even if it was the last menu', () => {
  const line = chooseLine(en, 'good', 'lunch', [], { templateId: 'good_lunch_1', menu: 'Kimchi stew' }, () => 0, { id: 'n', name: 'Kimchi stew' });
  assert.notEqual(line.templateId, 'good_fallback');
  assert.ok(line.text.includes('Kimchi stew'));
  assert.equal(line.dish?.id, 'n');
});

test('fitsGrade: untagged fits, a clashing method does not', () => {
  assert.equal(fitsGrade([], ['simmer']), true);
  assert.equal(fitsGrade(['grill'], ['simmer', 'steam']), false);
  assert.equal(fitsGrade(['grill', 'simmer'], ['simmer']), true);
  assert.equal(fitsGrade(['grill'], 'any'), true);
});
