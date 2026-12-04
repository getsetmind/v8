// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

assertThrows(() => eval("const value: number = 42;"), SyntaxError);
assertThrows(() => eval("function f(value: number) {}"), SyntaxError);
assertThrows(() => eval("function f(): number { return 42; }"), SyntaxError);
assertThrows(() => eval("1 as number"), SyntaxError);
