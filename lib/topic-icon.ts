import {
  AiBrainIcon, AnalyticsIcon, ArchiveIcon, BookIcon, BugIcon, CloudIcon, CodeIcon,
  CreditCardIcon, DatabaseIcon, GitBranchIcon, GlobeIcon, ImageIcon,
  MailIcon, MessageIcon, PaintBrushIcon, PlugIcon, RocketIcon, SearchIcon, ServerIcon,
  SettingsIcon, ShieldIcon, SmartPhoneIcon, TaskIcon, TestTubeIcon, WifiIcon,
} from '@hugeicons/core-free-icons';

import {
  FcBiohazard, FcDatabase, FcTreeStructure, FcPrivacy, FcBiotech, FcDeployment,
  FcDataBackup, FcWiFiLogo, FcElectronics, FcMindMap, FcUsb, FcEditImage,
  FcPhoneAndroid, FcPicture, FcStatistics, FcPaid, FcSearch, FcCommandLine,
  FcGlobe, FcSettings, FcPackage, FcInvite, FcReadingEbook, FcTodoList, FcSms,
} from 'react-icons/fc';

// First matching topic wins. Keep the three representations together.
const topics = [
  [/\b(bug|bugs|error|crash|debug|fix)\b|ошибк|отладк|сбой|исправ/, [BugIcon, FcBiohazard, '🐛']],
  [/\b(db|sql|mysql|redis|sqlite)\b|database|postgres|баз[аыу] данных|бд\s|^бд$/, [DatabaseIcon, FcDatabase, '🗄️']],
  [/\bgit(hub|lab)?\b|branch|commit|ветк|коммит/, [GitBranchIcon, FcTreeStructure, '🌿']],
  [/security|\b(auth|ssl|tls)\b|безопас|парол|авторизац/, [ShieldIcon, FcPrivacy, '🔐']],
  [/\b(tests?|testing|qa)\b|тест/, [TestTubeIcon, FcBiotech, '🧪']],
  [/deploy|release|релиз|деплой/, [RocketIcon, FcDeployment, '🚀']],
  [/\b(s3|aws|cloud)\b|облак/, [CloudIcon, FcDataBackup, '☁️']],
  [/network|wi-?fi|\b(vpn|dns|router)\b|сеть|сети|роутер/, [WifiIcon, FcWiFiLogo, '🌐']],
  [/docker|докер/, [ServerIcon, FcDeployment, '🐳']],
  [/infra|server|proxmox|home-lab|сервер|инфраструк/, [ServerIcon, FcElectronics, '🖥️']],
  [/\b(ai|llm|gpt|omp|codex|agents?)\b|агент|нейросет|модел/, [AiBrainIcon, FcMindMap, '🤖']],
  [/plugin|integration|\bmcp\b|плагин|интеграц/, [PlugIcon, FcUsb, '🔌']],
  [/design|figma|\b(ui|ux|studio)\b|дизайн|интерфейс|студи/, [PaintBrushIcon, FcEditImage, '🎨']],
  [/mobile|android|\bios\b|мобильн/, [SmartPhoneIcon, FcPhoneAndroid, '📱']],
  [/image|photo|screenshot|иконк|фото|скриншот/, [ImageIcon, FcPicture, '🖼️']],
  [/analytics|metrics|sitespeed|benchmark|метрик|аналитик/, [AnalyticsIcon, FcStatistics, '📊']],
  [/payment|subscription|billing|оплат|подписк/, [CreditCardIcon, FcPaid, '💳']],
  [/search|research|поиск|исследован/, [SearchIcon, FcSearch, '🔍']],
  [/engineering|\b(api|code|sdk)\b|разработк|код/, [CodeIcon, FcCommandLine, '💻']],
  [/website|landing|browser|\b(atlas|maps?)\b|атлас|сайт|браузер/, [GlobeIcon, FcGlobe, '🌍']],
  [/settings|config|настройк/, [SettingsIcon, FcSettings, '⚙️']],
  [/archive|backup|архив|бэкап/, [ArchiveIcon, FcPackage, '📦']],
  [/mail|почт/, [MailIcon, FcInvite, '✉️']],
  [/docs|documentation|документац/, [BookIcon, FcReadingEbook, '📚']],
  [/checklist|task|задач/, [TaskIcon, FcTodoList, '📋']],
] as const;

const folderSymbols = [BookIcon, RocketIcon, TaskIcon, GlobeIcon, PlugIcon, CloudIcon, TestTubeIcon]
  .map(symbol => topics.find(([, icons]) => icons[0] === symbol)![1]);
const chatSymbol = [MessageIcon, FcSms, '💬'] as const;

export function topicIcon(title: string, folder = false) {
  const text = title.toLowerCase();
  for (const [pattern, icons] of topics) if (pattern.test(text)) return icons;
  if (!folder) return chatSymbol;
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  return folderSymbols[hash % folderSymbols.length]!;
}
