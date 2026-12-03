// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

function tsAdd(a: number, b: number = 22): number {
  var left: number = a;
  let result: number;
  result = left + b;
  const answer: number = result;
  return answer;
}

function tsThrow(): void { const value: string = "source"; throw new Error(value); }

const tsExpected: number = 42;
function tsOuter(): number {
  function inner(value: number): number {
    return value;
  }
  return inner(tsExpected);
}
