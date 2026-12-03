// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --experimental-typescript
// Files: test/mjsunit/typescript/basic-annotations.ts

assertEquals(42, tsAdd(20));
assertEquals("2022", tsAdd("20"));
assertEquals(1, tsAdd.length);
assertTrue(tsAdd.toString().startsWith(
    "function tsAdd(a: number, b: number = 22): number {"));

assertThrows(() => {
  try {
    tsThrow();
  } catch (error) {
    assertMatches(/at tsThrow .*basic-annotations\.ts:13:66\)/, error.stack);
    throw error;
  }
}, Error, "source");

assertEquals(42, tsOuter());
assertTrue(eval("(function (value: async): true { return value; })(true)"));
assertThrows(() => eval("function bad(): = {}"), SyntaxError);
