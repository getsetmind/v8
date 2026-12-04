// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --experimental-typescript

{
  let value = -8;
  assertEquals(-4, value >> 1);
  assertEquals(2147483644, value >>> 1);
  value >>= 1;
  assertEquals(-4, value);
  value >>>= 1;
  assertEquals(2147483646, value);
}

for (const type of [
  "number[",
  "number |",
  "(number | string",
  "Array<>",
  "Map<string,, number>",
  "Array<Array<number>",
  "Array<Array<number>>>",
]) {
  assertThrows(() => eval(`let value: ${type} = 0;`), SyntaxError);
}

assertEquals(42, eval(`
  const grid: (number | string)[][] = [[42, "answer"]];
  const value: number | string | boolean = grid[0][0];
  value;
`));

assertEquals([[[42]]], eval(`
  function wrap(value: Array<Array<number>>): Array<Array<Array<number>>> {
    return [value];
  }
  wrap([[42]]);
`));

assertEquals([[42]], eval(`
  const value: Array<Array<number>>=[[84 >> 1]];
  value;
`));

assertEquals([42], eval(`
  const values: Map<string, number[],> = new Map([["answer", [42]]]);
  values.get("answer");
`));
