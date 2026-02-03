// Frontend Logger Utility
type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  data?: unknown;
  component?: string;
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 100;

  private formatTimestamp(): string {
    return new Date().toISOString();
  }

  private createEntry(level: LogLevel, message: string, data?: unknown, component?: string): LogEntry {
    return {
      timestamp: this.formatTimestamp(),
      level,
      message,
      data,
      component,
    };
  }

  private addLog(entry: LogEntry): void {
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }
  }

  private formatConsoleMessage(entry: LogEntry): string {
    const componentStr = entry.component ? `[${entry.component}]` : '';
    return `[${entry.timestamp}] ${entry.level.toUpperCase()} ${componentStr} ${entry.message}`;
  }

  info(message: string, data?: unknown, component?: string): void {
    const entry = this.createEntry('info', message, data, component);
    this.addLog(entry);
    console.log(this.formatConsoleMessage(entry), data || '');
  }

  warn(message: string, data?: unknown, component?: string): void {
    const entry = this.createEntry('warn', message, data, component);
    this.addLog(entry);
    console.warn(this.formatConsoleMessage(entry), data || '');
  }

  error(message: string, data?: unknown, component?: string): void {
    const entry = this.createEntry('error', message, data, component);
    this.addLog(entry);
    console.error(this.formatConsoleMessage(entry), data || '');
  }

  debug(message: string, data?: unknown, component?: string): void {
    if (import.meta.env.DEV) {
      const entry = this.createEntry('debug', message, data, component);
      this.addLog(entry);
      console.debug(this.formatConsoleMessage(entry), data || '');
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter(log => log.level === level);
  }

  clearLogs(): void {
    this.logs = [];
  }
}

export const logger = new Logger();
export default logger;