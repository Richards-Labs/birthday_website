import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BIRTHDAY_MELODY_NOTES,
  appendDigitToPin,
  clampProgress,
  filterGalleryItems,
  getChopperLoadingMessage,
  getMelodyLoopDurationMs,
  getNextIndex,
  getPrevIndex,
  isValidBirthYearPin,
  removeLastDigit,
  shouldAutostartFromSearch,
} from './birthdayLogic';
import { GALLERY_ITEMS } from '../data/gallery';
import { MESSAGE_CONTRIBUTORS } from '../data/messages';

test('validates birth years strictly from 2000 to 2004', () => {
  for (const year of ['2000', '2001', '2002', '2003', '2004']) {
    assert.equal(isValidBirthYearPin(year), true, `Expected ${year} to unlock`);
  }

  for (const invalid of ['', '1999', '2005', '2024', '200', '20001', 'abcd']) {
    assert.equal(isValidBirthYearPin(invalid), false, `Expected ${invalid} to fail`);
  }
});

test('keypad digit append and backspace respect max length and valid digits', () => {
  let pin = '';
  pin = appendDigitToPin(pin, '2');
  pin = appendDigitToPin(pin, '0');
  pin = appendDigitToPin(pin, '0');
  pin = appendDigitToPin(pin, '2');
  assert.equal(pin, '2002');

  assert.equal(appendDigitToPin(pin, '9'), '2002');
  assert.equal(appendDigitToPin('20', 'a'), '20');

  pin = removeLastDigit(pin);
  assert.equal(pin, '200');
  assert.equal(removeLastDigit(''), '');
});

test('gallery and message card index wrapping works safely in both directions', () => {
  assert.equal(getNextIndex(0, 12), 1);
  assert.equal(getNextIndex(11, 12), 0);
  assert.equal(getPrevIndex(0, 12), 11);
  assert.equal(getPrevIndex(3, 12), 2);
  assert.equal(getNextIndex(0, 0), 0);
  assert.equal(getPrevIndex(0, 0), 0);
});

test('progress clamping and chopper loading messages progress cleanly', () => {
  assert.equal(clampProgress(-10), 0);
  assert.equal(clampProgress(42.6), 43);
  assert.equal(clampProgress(120), 100);
  assert.equal(clampProgress(Number.NaN), 0);

  assert.equal(getChopperLoadingMessage(0), 'Preparing something special...');
  assert.equal(getChopperLoadingMessage(30), 'Gathering beautiful memories...');
  assert.equal(getChopperLoadingMessage(60), 'Making this moment unforgettable...');
  assert.equal(getChopperLoadingMessage(85), 'Almost there...');
  assert.equal(getChopperLoadingMessage(100), 'Birthday loading complete!');
});

test('gallery category filter returns expected subsets and single message card exists', () => {
  assert.equal(GALLERY_ITEMS.length, 10);
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, 10);
  const manOfTheDay = filterGalleryItems(GALLERY_ITEMS, 'The Man of the Day');
  assert.ok(manOfTheDay.length >= 2);
  assert.ok(manOfTheDay.every((item) => item.category === 'The Man of the Day'));
  assert.equal(MESSAGE_CONTRIBUTORS.length, 1);
});

test('autostart query parameter detection works for test automation', () => {
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?foo=bar&autostart=true'), true);
  assert.equal(shouldAutostartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutostartFromSearch(''), false);
});

test('birthday melody arrangement has 25 chronological notes and valid loop duration', () => {
  assert.equal(BIRTHDAY_MELODY_NOTES.length, 25);
  for (let i = 1; i < BIRTHDAY_MELODY_NOTES.length; i += 1) {
    assert.ok(
      BIRTHDAY_MELODY_NOTES[i].beatOffset > BIRTHDAY_MELODY_NOTES[i - 1].beatOffset,
      'Melody notes should be strictly ordered in time'
    );
    assert.ok(BIRTHDAY_MELODY_NOTES[i].freq > 0);
  }
  const durationMs = getMelodyLoopDurationMs(104, 2.5);
  assert.ok(durationMs > 12000 && durationMs < 20000);
});

