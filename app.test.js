const add = require('./app');

test('Addition of two numbers', () => {
    expect(add(5, 3)).toBe(8);
});