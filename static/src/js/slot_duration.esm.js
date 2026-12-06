/* Copyright 2023 Tecnativa - Stefan Ungureanu
 * License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl). */

/**
 * Parse a "hh:mm:ss" duration into a duration object usable by both Luxon and
 * FullCalendar.
 *
 * @param {string} value
 * @returns {object|null} `{hours, minutes, seconds}` or ``null`` if unusable
 */
export function parseSlotDuration(value) {
    const match = typeof value === "string" && value.match(/^(?:(\d+):)?(\d+):(\d+)$/);
    if (!match) {
        return null;
    }
    const [, hours = 0, minutes = 0, seconds = 0] = match;
    return {
        hours: Number(hours),
        minutes: Number(minutes),
        seconds: Number(seconds),
    };
}

/**
 * Get the slot duration configured through the view's search context.
 *
 * @param {object} env
 * @returns {object|null}
 */
export function getSlotDuration(env) {
    return parseSlotDuration(env.searchModel?.context?.calendar_slot_duration);
}
