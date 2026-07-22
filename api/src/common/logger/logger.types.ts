export type LoggerParams = {
  module?: string;
  context?: string;
};

export type Logger = {
  params: LoggerParams;
  init: (str: string) => void;
  info: (message?: unknown) => void;
  warn: (message?: unknown) => void;
  error: (message?: unknown) => void;
  debug: (message?: unknown) => void;
  success: () => void;
  shutdown: (cb?: (error?: Error) => void) => void;
};
