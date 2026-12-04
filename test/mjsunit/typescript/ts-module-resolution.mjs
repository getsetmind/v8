// Copyright 2026 the V8 project authors. All rights reserved.
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

// Flags: --experimental-typescript

import * as viaJs from "./module-value.js";
import * as viaTs from "./module-value.ts";
import existingJs from "./modules-skip-resolution-priority.js";

assertSame(viaTs, viaJs);
assertEquals(42, viaJs.default);
assertEquals("js", existingJs);
assertSame(viaTs, await import("./module-value.js"));
