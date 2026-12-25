import assert from 'node:assert/strict';
import test from 'node:test';
import { BugIcon, DatabaseIcon, GlobeIcon, MailIcon, MessageIcon } from '@hugeicons/core-free-icons';
import { topicIcon } from '../lib/topic-icon.ts';

test('icons match titles in either language and distinguish unknown folders from chats', () => {
  assert.equal(topicIcon('Ошибка в сессии')[0], BugIcon);
  assert.equal(topicIcon('PostgreSQL', true)[0], DatabaseIcon);
  assert.equal(topicIcon('Email')[0], MailIcon);
  assert.equal(topicIcon('ATLAS', true)[0], GlobeIcon);
  assert.equal(typeof topicIcon('Orion', true)[1], 'function');
  assert.equal(topicIcon('Orion', true), topicIcon('ORION', true));
  assert.equal(topicIcon('Orion')[0], MessageIcon);
  assert.equal(topicIcon('Docker')[2], '🐳');
  assert.equal(topicIcon('Безопасность', true)[2], '🔐');
});
