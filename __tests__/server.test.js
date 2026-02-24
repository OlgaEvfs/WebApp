const { readDB, writeDB } = require('../server'); // Adjust path if necessary
const fs = require('fs');

// Mock the fs module
jest.mock('fs');

describe('readDB', () => {
  beforeEach(() => {
    fs.readFileSync.mockClear();
  });
  test('should read and parse db.json correctly', () => {
    const mockData = { menu: [{ id: '1', name: 'Test' }] };
    fs.readFileSync.mockReturnValueOnce(JSON.stringify(mockData));

    const data = readDB();

    expect(fs.readFileSync).toHaveBeenCalledTimes(1);
    expect(fs.readFileSync).toHaveBeenCalledWith('db.json', 'utf-8');
    expect(data).toEqual(mockData);
  });

  test('should throw an error if db.json is invalid', () => {
    fs.readFileSync.mockReturnValueOnce('invalid json');

    expect(() => readDB()).toThrow(SyntaxError);
  });
});

describe('writeDB', () => {
  beforeEach(() => {
    fs.writeFileSync.mockClear();
  });
  test('should write and stringify data to db.json correctly', () => {
    const mockData = { menu: [{ id: '1', name: 'Test' }] };

    writeDB(mockData);

    expect(fs.writeFileSync).toHaveBeenCalledTimes(1);
    expect(fs.writeFileSync).toHaveBeenCalledWith('db.json', JSON.stringify(mockData, null, 2), 'utf-8');
  });
});