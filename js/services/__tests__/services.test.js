import { getResource, postData } from '../services'; // Adjust path if necessary

// Mock the global fetch function
global.fetch = jest.fn();

describe('getResource', () => {
  beforeEach(() => {
    fetch.mockClear(); // Clear any previous mock calls
  });

  test('should return data when fetch is successful', async () => {
    const mockData = { message: 'Success' };
    fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockData),
    });

    const url = 'http://example.com/data';
    const data = await getResource(url);

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(url);
    expect(data).toEqual(mockData);
  });

  test('should throw an error when fetch is not ok', async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    const url = 'http://example.com/data';

    await expect(getResource(url)).rejects.toThrow('Could not fetch http://example.com/data, status: 404');
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(url);
  });
});

describe('postData', () => {
  beforeEach(() => {
    fetch.mockClear(); // Clear any previous mock calls
  });

  test('should post data and return json response', async () => {
    const mockResponseData = { id: 1, name: 'Test' };
    const requestBody = { name: 'Test' };
    const url = 'http://example.com/post';

    fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve(mockResponseData),
    });

    const data = await postData(url, JSON.stringify(requestBody));

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(url, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });
    expect(data).toEqual(mockResponseData);
  });
});