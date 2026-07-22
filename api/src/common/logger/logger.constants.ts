/**
 * Паттерн для логов в файле (без ANSI-цветов).
 */
const FILE_LOG_PATTERN =
  '%d{yyyy-MM-ddThh:mm:ss.SSS} [%x{uid}] [%x{rid}] %p %c - %m';

/**
 * Паттерн для консоли (префикс цветной по уровню лога).
 */
const CONSOLE_LOG_PATTERN =
  '%[%d{yyyy-MM-ddThh:mm:ss.SSS} [%x{uid}] [%x{rid}] %p %c - %]%m';

export { CONSOLE_LOG_PATTERN, FILE_LOG_PATTERN };
