type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG' | 'STEP';

const COLORS: Record<LogLevel, string> = {
  INFO: '\x1b[36m',
  WARN: '\x1b[33m',
  ERROR: '\x1b[31m',
  DEBUG: '\x1b[90m',
  STEP: '\x1b[32m',
};
const RESET = '\x1b[0m';

function formatMessage(level: LogLevel, context: string, message: string): string {
  const ts = new Date().toISOString();
  const color = COLORS[level];
  return `${color}[${ts}] [${level.padEnd(5)}] [${context}] ${message}${RESET}`;
}

export class Logger {
  private readonly context: string;

  constructor(context: string) {
    this.context = context;
  }

  info(message: string): void {
    console.warn(formatMessage('INFO', this.context, message));
  }

  warn(message: string): void {
    console.warn(formatMessage('WARN', this.context, message));
  }

  error(message: string, error?: unknown): void {
    const err = error instanceof Error ? ` — ${error.message}` : '';
    console.error(formatMessage('ERROR', this.context, `${message}${err}`));
  }

  debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      console.warn(formatMessage('DEBUG', this.context, message));
    }
  }

  step(stepNumber: number, description: string): void {
    console.warn(formatMessage('STEP', this.context, `Step ${stepNumber}: ${description}`));
  }
}
