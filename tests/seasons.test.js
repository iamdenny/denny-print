import { test } from "node:test";
import assert from "node:assert/strict";
import { seasons, seasonWordSearchWords } from "../src/seasons.js";
import { inWindow, currentSeasonId } from "../src/season-window.js";
import { bingo, wordsearch } from "../src/logic.js";

test("season packs have playable bingo and word searches in every locale", () => {
  assert.deepEqual(
    seasons.map((season) => season.id),
    ["christmas", "winter-break", "valentine", "lunar-new-year", "back-to-school"],
  );
  for (const season of seasons) {
    for (const field of ["name", "title", "desc", "intro"])
      assert.equal(season[field].length, 4, `${season.id} ${field}`);
    for (const lang of ["en", "ko", "ja", "es"]) {
      const words = season.words[lang];
      assert.equal(words.length, 24, `${season.id} ${lang}`);
      assert.equal(new Set(words).size, 24, `${season.id} ${lang}`);
      assert.equal(bingo(words, 42).length, 25);
    }
    const wsWords = seasonWordSearchWords(season);
    assert.ok(wsWords.length >= 3 && wsWords.length <= 12);
    for (const seed of [1, 42, 2026])
      assert.equal(wordsearch(wsWords, seed).placements.length, wsWords.length);
    assert.ok(season.activities.length >= 4);
    if (season.faq) {
      assert.equal(season.faq.length, 4, `${season.id} faq locales`);
      for (const list of season.faq) {
        assert.ok(list.length >= 3, `${season.id} faq count`);
        for (const [q, a] of list) assert.ok(q && a, `${season.id} faq pair`);
      }
    }
    for (const [start, end] of season.windows)
      for (const md of [start, end]) assert.match(md, /^\d{2}-\d{2}$/);
  }
});

test("season windows select the pack for the date, including wrap ranges", () => {
  const at = (month, day) => new Date(2026, month - 1, day);
  assert.equal(currentSeasonId(seasons, at(12, 16)), "christmas");
  assert.equal(currentSeasonId(seasons, at(11, 19)), null);
  assert.equal(currentSeasonId(seasons, at(12, 28)), "winter-break");
  assert.equal(currentSeasonId(seasons, at(1, 20)), "winter-break");
  assert.equal(currentSeasonId(seasons, at(2, 10)), "valentine");
  assert.equal(currentSeasonId(seasons, at(2, 17)), "lunar-new-year");
  assert.equal(currentSeasonId(seasons, at(3, 2)), "back-to-school");
  assert.equal(currentSeasonId(seasons, at(9, 1)), "back-to-school");
  assert.equal(currentSeasonId(seasons, at(6, 15)), null);
  assert.ok(inWindow([["12-20", "01-05"]], at(1, 3)));
  assert.ok(!inWindow([["12-20", "01-05"]], at(6, 3)));
});
