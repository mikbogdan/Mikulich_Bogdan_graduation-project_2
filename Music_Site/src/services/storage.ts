const STORAGE = window.localStorage;

export class Storage {
  key: string;
  constructor(key: string) {
    this.key = key;
  }
  load() {
    const raw = STORAGE.getItem(this.key);

    return raw;
  }

  save(value: string) {
    STORAGE.setItem(this.key, value);
  }

  clear() {
    STORAGE.removeItem(this.key);
  }
}
