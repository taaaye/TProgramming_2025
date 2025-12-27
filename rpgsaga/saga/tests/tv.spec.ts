import { Television } from '../src/tv';
import { Radio } from '../src/radio';
import { ElectronicDevice } from '../src/electronicDevice';

describe('Тестирование иерархии классов (Задание 4)', () => {
  test('Работа с МАССИВОМ СУПЕРКЛАССА и вызов абстрактных методов', () => {
    const devices: ElectronicDevice[] = [new Television('Samsung', 5), new Radio('Sony', 101.2)];

    const messages: string[] = [];

    devices.forEach(device => {
      device.togglePower();
      messages.push(device.getStatusMessage());
    });

    expect(messages[0]).toContain('ТВ Samsung');
    expect(messages[1]).toContain('Радио Sony');
  });

  test('Television: должен выбрасывать Exception при некорректном канале', () => {
    const tv = new Television('LG');
    expect(() => {
      tv.channel = 200;
    }).toThrow('Ошибка: Недопустимый номер канала (1-99)');
  });

  test('Переопределение toString во всех наследниках', () => {
    const tv = new Television('TCL', 1);
    const radio = new Radio('Sangean', 88.5);

    expect(tv.toString()).toContain('TV TCL');
    expect(radio.toString()).toContain('Radio: Sangean');
  });
});
