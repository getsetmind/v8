// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --experimental-typescript

function assertedVersion() {
  let calls = 0;
  const version = { patch: (++calls + 11) as number } as const;
  assertEquals(1, calls);
  return version;
}

assertEquals({ patch: 12 }, assertedVersion());
assertEquals(7, 1 + 2 as number * 2 + 1);
assertEquals(42, (42 as number as unknown));

const as = 42;
assertEquals(42, { as }.as);
assertEquals(42, eval("let value = 0; value\nas"));
assertThrows(() => eval("1 as"), SyntaxError);
assertThrows(() => eval("(x as number) => x"), SyntaxError);
let assigned = 1;
assigned as number = 42;
assertEquals(42, assigned);
