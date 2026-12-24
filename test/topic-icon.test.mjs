import assert from 'node:assert/strict';
import test from 'node:test';
import { BugIcon, DatabaseIcon, GlobeIcon, MailIcon, MessageIcon } from '@hugeicons/core-free-icons';
import { topicIcon } from '../lib/topic-icon.ts';

test('icons match titles in either language and distinguish unknown folders from chats', () => {
  assert.equal(topicIcon('Ошибка в сессии'), BugIcon);
  assert.equal(topicIcon('PostgreSQL', true), DatabaseIcon);
  assert.equal(topicIcon('Email'), MailIcon);
  assert.equal(topicIcon('ATLAS', true), GlobeIcon);
  assert.ok(topicIcon('Orion', true)?.length);
  assert.equal(topicIcon('Orion', true), topicIcon('ORION', true));
  assert.equal(topicIcon('Orion'), MessageIcon);
});
