import { tokenize, similarity } from '../src/services/matcher.js';

test('same error in different files scores high', () => {
  const a = tokenize("TypeError: cannot read 'map' at /home/a/List.jsx:14:22");
  const b = tokenize("TypeError: cannot read 'map' at /srv/b/Other.jsx:4:2");
  expect(similarity(a, b)).toBe(1);
});

test('unrelated errors score zero', () => {
  expect(similarity(tokenize('duplicate key'), tokenize('port busy'))).toBe(0);
});
