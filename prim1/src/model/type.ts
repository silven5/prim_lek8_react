export const StatusConfig = {
  active: 'Активний',
  maintenance: 'Тех-обслуговування',
  offline: 'Офлайн',
  'in-transit': 'У дорозі',
};

// Автоматично витягуємо тип з ключів об'єкта
export type StatusType = keyof typeof StatusConfig;
// Визначаємо карту кольорів
export const STATUS_COLORS: Record<StatusType, string> = {
  active: 'success',
  maintenance: 'warning',
  offline: 'medium',
  'in-transit': 'primary',
};
