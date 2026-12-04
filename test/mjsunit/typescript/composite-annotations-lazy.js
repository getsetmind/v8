// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --experimental-typescript

function wrapRows() {
  function wrap(rows: Array<Array<number>>): Array<Array<Array<number>>> {
    const result: Array<Array<Array<number>>>=[rows];
    return result;
  }
  return wrap([[42]]);
}

assertEquals([[[42]]], wrapRows());
assertEquals([42], eval(
    `let value: number
    [42]`));
