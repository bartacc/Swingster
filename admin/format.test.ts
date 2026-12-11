// The dashboard's small string helpers.

import { describe, expect, it } from 'vitest';
import { chip, esc, plural } from './format.ts';

describe('format helpers', () => {
  it('escapes HTML, quotes included', () => {
    expect(esc(`<a href="x">Tom & Jerry's</a>`)).toBe('&#60;a href=&#34;x&#34;&#62;Tom &#38; Jerry&#39;s&#60;/a&#62;');
  });

  it('pluralises', () => {
    expect(plural(0, 'song')).toBe('0 songs');
    expect(plural(1, 'song')).toBe('1 song');
    expect(plural(2, 'song')).toBe('2 songs');
  });

  it('makes a removable filter chip with an escaped label', () => {
    expect(chip('genres', 'R&B')).toBe(
      '<button type="button" class="chip" data-clear="genres" aria-label="Remove filter R&#38;B">R&#38;B <span aria-hidden="true">×</span></button>',
    );
  });
});
