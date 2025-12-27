import { ElectronicDevice } from './electronicDevice';

/*
  Radio — КЛАСС-НАСЛЕДНИК суперкласса ElectronicDevice.
*/
export class Radio extends ElectronicDevice {
  private _frequency: number;

  constructor(brand: string, frequency: number = 88.0) {
    super(brand);
    this._frequency = frequency;
  }

  public getStatusMessage(): string {
    return this._isOn ? `Радио ${this._brand} играет на волне ${this._frequency} MHz` : 'Радио молчит';
  }

  public draw(): string {
    return `[ Radio FM: ${this._frequency} ]`;
  }

  public toString(): string {
    return `Radio: ${this._brand} [FM: ${this._frequency}]`;
  }
}
