#!/usr/bin/env bash
# Rebuilds index.html from the parts in src/ (no dependencies needed)
set -e
cd "$(dirname "$0")"
{ cat src/p1_head.html; echo "<script>"; cat src/p0_core.js src/p2_data_a.js src/p2_data_b.js src/p2_data_c.js src/p25_raw.js src/p27_memq.js src/p29_arena.js src/p30_ops.js src/p31_semantic.js src/p32_review.js src/p33_table.js src/p34_cubefaces.js src/p35_drag.js src/p36_picfill.js src/p26_extra.js src/p3_engine.js; } > index.html
echo "built index.html"
