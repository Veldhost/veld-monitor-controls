// SPDX-License-Identifier: GPL-2.0-or-later
// Copyright (C) 2026 Janis and contributors

export const SHORTCUT_TARGETS = Object.freeze({
    ALL: 'all',
    POINTER: 'pointer',
});

/**
 * Select the displays affected by a brightness shortcut.
 *
 * `logicalIndex` is the monitor index reported by Mutter's display layout,
 * which is also the index returned by Meta.Display for the monitor under the
 * pointer.
 */
export function selectShortcutDisplays(displays, target, pointerMonitor) {
    if (target !== SHORTCUT_TARGETS.POINTER)
        return displays;

    return displays.filter(display => display.logicalIndex === pointerMonitor);
}
