/*
  ElectronicDevice — это АБСТРАКТНЫЙ СУПЕРКЛАСС.
*/
export abstract class ElectronicDevice {
  protected _brand: string;
  protected _isOn: boolean = false;

  constructor(brand: string) {
    this._brand = brand;
  }

  public togglePower(): void {
    this._isOn = !this._isOn;
  }

  public abstract getStatusMessage(): string;

  public abstract draw(): string;
}
