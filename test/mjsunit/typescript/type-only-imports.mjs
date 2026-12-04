// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --experimental-typescript

import type { Input as RenamedInput } from "./not-a-runtime-dependency.ts";
import type Model from "./not-a-runtime-dependency.ts";
import t\u0079pe { Input as eval } from "./not-a-runtime-dependency.ts";
import type * as Types from "./not-a-runtime-dependency.ts";
import type from from "./not-a-runtime-dependency.ts";
import type from "./module-value.ts";

const RenamedInput = 1;
const Model = 2;
const Types = 3;
const from = 4;
assertEquals(52, type + RenamedInput + Model + Types + from);
