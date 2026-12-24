import {
  AiBrainIcon, AnalyticsIcon, ArchiveIcon, BookIcon, BugIcon, CloudIcon, CodeIcon,
  CreditCardIcon, DatabaseIcon, GitBranchIcon, GlobeIcon, ImageIcon,
  MailIcon, MessageIcon, PaintBrushIcon, PlugIcon, RocketIcon, SearchIcon, ServerIcon,
  SettingsIcon, ShieldIcon, SmartPhoneIcon, TaskIcon, TestTubeIcon, WifiIcon,
} from '@hugeicons/core-free-icons';

// First matching topic wins. Match whole short tokens so “AI” never matches “mail”.
const topics = [
  [/\b(bug|bugs|error|crash|debug|fix)\b|ошибк|отладк|сбой|исправ/, BugIcon],
  [/\b(db|sql|mysql|redis|sqlite)\b|database|postgres|баз[аыу] данных|бд\s|^бд$/, DatabaseIcon],
  [/\bgit(hub|lab)?\b|branch|commit|ветк|коммит/, GitBranchIcon],
  [/security|\b(auth|ssl|tls)\b|безопас|парол|авторизац/, ShieldIcon],
  [/\b(tests?|testing|qa)\b|тест/, TestTubeIcon],
  [/deploy|release|релиз|деплой/, RocketIcon],
  [/\b(s3|aws|cloud)\b|облак/, CloudIcon],
  [/network|wi-?fi|\b(vpn|dns|router)\b|сеть|сети|роутер/, WifiIcon],
  [/infra|server|docker|proxmox|home-lab|сервер|инфраструк/, ServerIcon],
  [/\b(ai|llm|gpt|omp|codex|agents?)\b|агент|нейросет|модел/, AiBrainIcon],
  [/plugin|integration|\bmcp\b|плагин|интеграц/, PlugIcon],
  [/design|figma|\b(ui|ux|studio)\b|дизайн|интерфейс|студи/, PaintBrushIcon],
  [/mobile|android|\bios\b|мобильн/, SmartPhoneIcon],
  [/image|photo|screenshot|иконк|фото|скриншот/, ImageIcon],
  [/analytics|metrics|sitespeed|benchmark|метрик|аналитик/, AnalyticsIcon],
  [/payment|subscription|billing|оплат|подписк/, CreditCardIcon],
  [/search|research|поиск|исследован/, SearchIcon],
  [/engineering|\b(api|code|sdk)\b|разработк|код/, CodeIcon],
  [/website|landing|browser|\b(atlas|maps?)\b|атлас|сайт|браузер/, GlobeIcon],
  [/settings|config|настройк/, SettingsIcon],
  [/archive|backup|архив|бэкап/, ArchiveIcon],
  [/mail|почт/, MailIcon],
  [/docs|documentation|документац/, BookIcon],
  [/checklist|task|задач/, TaskIcon],
] as const;

const folderSymbols = [BookIcon, RocketIcon, TaskIcon, GlobeIcon, PlugIcon, CloudIcon, TestTubeIcon];

export function topicIcon(title: string, folder = false) {
  const text = title.toLowerCase();
  for (const [pattern, icon] of topics) if (pattern.test(text)) return icon;
  if (!folder) return MessageIcon;
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return folderSymbols[hash % folderSymbols.length]!;
}
