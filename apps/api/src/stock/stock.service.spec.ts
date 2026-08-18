describe('stock balance', () => {
  const balance = (current: number, increase: boolean, quantity: number) => current + (increase ? quantity : -quantity);
  it('adds receives and subtracts issues', () => { expect(balance(5, true, 2)).toBe(7); expect(balance(5, false, 2)).toBe(3); });
  it('detects an insufficient balance', () => { expect(balance(1, false, 2)).toBeLessThan(0); });
});
