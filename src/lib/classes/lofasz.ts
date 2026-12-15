import { LofaszSize } from "../enums";

export class Lofasz {
  #size = LofaszSize.BIG;

  constructor(size?: LofaszSize) {
    if (size) {
      this.#size = size;
    }
  }

  getSize(): LofaszSize {
    return this.#size;
  }

  setSize(size: LofaszSize): void {
    this.#size = size;
  }

  insert(): void {
    console.info("🐴 Very? \nhttps://www.youtube.com/watch?v=uFil9Vrzo9Y");
  }
}
