import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";

export class FileStorage {
  protected prefix: string = "default";

  constructor(protected location: string) {}

  setPrefix(prefix: string) {
    this.prefix = prefix;

    this.mkDirpath(this.getUserLocation());
  }

  retriveRecord<T>(key: string) {
    return <T>(
      JSON.parse(
        readFileSync(`${this.getUserLocation()}/${key}.json`).toString(),
      )
    );
  }

  storeRecord<T>(key: string, record: T) {
    const fileName = `${this.getUserLocation()}/${key}.json`;
    this.mkDirpath(path.dirname(fileName));

    writeFileSync(fileName, JSON.stringify(record));
  }

  hasRecord(key: string) {
    return existsSync(`${this.getUserLocation()}/${key}.json`);
  }

  private getUserLocation() {
    return `${this.location}/${this.prefix}`;
  }

  private mkDirpath(path: string) {
    if (!existsSync(path)) {
      mkdirSync(path, { recursive: true });
    }
  }
}
