import test from 'node:test';
import assert from 'node:assert/strict';
import { oldRoadMystery } from '../src/world/old-road-mystery';

test('old road investigation begins with the Pilgrim’s Stone lead', () => {
  const mystery = oldRoadMystery({});
  assert.equal(mystery.stage, 'untraced');
  assert.match(mystery.nextLead, /Pilgrim’s Stone/);
});

test('Pilgrim’s Stone discovery reveals the surveyor camp lead', () => {
  const mystery = oldRoadMystery({ 'poi:old-pilgrim-shrine': true });
  assert.equal(mystery.stage, 'pilgrim-mark');
  assert.match(mystery.journal, /wayfinding mark/);
  assert.match(mystery.nextLead, /surveyor’s camp/i);
});

test('the surveyor record points to the Sunken Cavern waystone', () => {
  const mystery = oldRoadMystery({
    'poi:old-pilgrim-shrine': true,
    'poi:surveyors-last-camp': true
  });
  assert.equal(mystery.stage, 'surveyors-record');
  assert.match(mystery.journal, /deliberately concealed/);
  assert.match(mystery.nextLead, /Sunken Cavern/);
});

test('the waystone resolves the old road’s direction but leaves the passage unexplored', () => {
  const mystery = oldRoadMystery({
    'poi:old-pilgrim-shrine': true,
    'poi:surveyors-last-camp': true,
    'poi:sunken-waystone': true
  });
  assert.equal(mystery.stage, 'descent-confirmed');
  assert.match(mystery.journal, /predates the present ruins/);
  assert.match(mystery.nextLead, /align the three ancient runes/i);
});
