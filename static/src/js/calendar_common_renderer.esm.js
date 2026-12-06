/* Copyright 2023 Tecnativa - Stefan Ungureanu
 * License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl). */

import {getSlotDuration} from "./slot_duration.esm";
import {CalendarCommonRenderer} from "@web/views/calendar/calendar_common/calendar_common_renderer";
import {patch} from "@web/core/utils/patch";

patch(CalendarCommonRenderer.prototype, {
    get options() {
        const options = super.options;
        const slotDuration = getSlotDuration(this.env);
        if (slotDuration) {
            // Core hardcodes a 15 minutes `snapDuration`, so the grid slots and
            // the snapping must be updated together to stay consistent.
            options.slotDuration = slotDuration;
            options.snapDuration = slotDuration;
        }
        return options;
    },
});
