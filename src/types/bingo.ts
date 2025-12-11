export interface BingoCell {
  id: number;
  text: string;
  isMarked: boolean;
  isFreeSpace: boolean;
  position: { row: number; col: number };
}

export interface GameSettings {
  cellChallengeChance: number; // 0-1, probability per cell click (default 0.15)
  lineChallengeEnabled: boolean; // Award challenge on bingo line (default true)
  title: string; // Custom title for the board
  subtitle: string; // Custom subtitle for the board
}

export type GamePhase = 'setup' | 'playing' | 'celebration';

export interface GameState {
  phase: GamePhase;
  cells: BingoCell[];
  phrases: string[];
  challenges: string[];
  settings: GameSettings;
  winningLines: number[][]; // Array of winning line indices
}

export const DEFAULT_SETTINGS: GameSettings = {
  cellChallengeChance: 0.15,
  lineChallengeEnabled: true,
  title: 'BINGO',
  subtitle: 'Стрим Бинго',
};

export const DEFAULT_PHRASES = [
  "Стример говорит 'чат'",
  "Технические неполадки",
  "Кто-то подписался",
  "Неловкая тишина",
  "Стример пьёт воду",
  "Чат спамит эмоутами",
  "Рейд на канал",
  "Внутренняя шутка",
  "Стример громко смеётся",
  "Играет заказанная песня",
  "Таймаут в чате",
  "Стример отвлёкся",
  "Перерыв на туалет",
  "Упоминание еды",
  "Питомец появился на стриме",
  "Звук доната",
  "Стример неправильно прочитал чат",
  "Игра вылетела",
  "Празднование победы",
  "Момент ярости",
  "Милый момент",
  "Чат предсказал исход",
  "Стример рассказывает историю",
  "Советы из чата",
  "Упоминание расписания",
  "Реклама соцсетей",
  "Новый фолловер",
  "Модератор принял меры",
  "Упоминание зрителей",
  "Проблемы с задержкой",
];

export const DEFAULT_CELL_CHALLENGES = [
  "Выпить шот!",
  "Сделать 10 отжиманий",
  "Спеть припев любимой песни",
  "Рассказать смешную историю",
  "Показать свой лучший танец",
  "Говорить с акцентом 2 минуты",
  "Сделать комплимент чату",
  "Сделать 20 приседаний",
  "Выпить стакан воды",
  "Рассказать анекдот",
  "Изобразить кого-нибудь",
  "Назвать 5 вещей за 10 секунд",
  "Стоять на одной ноге 30 секунд",
  "Скорчить смешную рожицу",
  "Поделиться непопулярным мнением",
];

export const DEFAULT_LINE_CHALLENGES = [
  "БИНГО! Выпить 2 шота!",
  "БИНГО! Сделать 30 отжиманий!",
  "БИНГО! Станцевать целый танец!",
  "БИНГО! Позвонить другу в эфире!",
  "БИНГО! Съесть что-то острое!",
  "БИНГО! Сделать 50 приседаний!",
  "БИНГО! Спеть целую песню!",
  "БИНГО! Рассказать 3 анекдота подряд!",
];

// Deprecated - use DEFAULT_CELL_CHALLENGES instead
export const DEFAULT_CHALLENGES = DEFAULT_CELL_CHALLENGES;

export const FREE_SPACE_INDEX = 12; // Center of 5x5 grid
