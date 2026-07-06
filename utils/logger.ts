export class Logger {
  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  static info(message: string): void {
    console.log(`[INFO] ${this.getTimestamp()} - ${message}`);
  }

  static success(message: string): void {
    console.log(`✅ [SUCCESS] ${this.getTimestamp()} - ${message}`);
  }

  static warn(message: string): void {
    console.warn(`⚠️ [WARN] ${this.getTimestamp()} - ${message}`);
  }

  static error(message: string): void {
    console.error(`❌ [ERROR] ${this.getTimestamp()} - ${message}`);
  }

  static debug(message: string): void {
    console.debug(`🐞 [DEBUG] ${this.getTimestamp()} - ${message}`);
  }
}