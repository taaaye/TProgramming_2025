import { ElectronicDevice } from './electronicDevice';

/*
  Television — это КЛАСС-НАСЛЕДНИК суперкласса ElectronicDevice.
*/
export class Television extends ElectronicDevice {
  private _channel: number;
  private _volume: number;

  constructor(brand: string, initialChannel: number = 1) {
    super(brand);
    this._volume = 10;

    if (initialChannel < 1 || initialChannel > 99) {
      throw new Error('Номер канала должен быть от 1 до 99');
    }
    this._channel = initialChannel;
  }

  get channel(): number {
    return this._channel;
  }

  set channel(value: number) {
    if (value < 1 || value > 99) {
      throw new Error('Ошибка: Недопустимый номер канала (1-99)');
    }
    this._channel = value;
  }

  public setVolume(level: number): void {
    if (level < 0 || level > 100) {
      throw new Error('Громкость должна быть 0-100');
    }
    this._volume = level;
  }

  public getStatusMessage(): string {
    return this._isOn ? `ТВ ${this._brand} показывает канал ${this._channel}` : 'ТВ выключен';
  }

  public draw(): string {
    const chStr = this._channel.toString().padStart(2, '0');
    return `
      _________________________
     |                         |
     |   ___________________   |
     |  |                   |  |
     |  |    CHANNEL: ${chStr}     |  |
     |  |___________________|  |
     |                         |
     |       ${this._brand.padEnd(10)}      |
     |_________________________|
    `;
  }

  public toString(): string {
    return `TV ${this._brand} [Канал: ${this._channel}, Громкость: ${this._volume}]`;
  }
}
