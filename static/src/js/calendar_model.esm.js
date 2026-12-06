/* Copyright 2023 Tecnativa - Stefan Ungureanu
 * License LGPL-3.0 or later (https://www.gnu.org/licenses/lgpl). */

import {getSlotDuration} from "./slot_duration.esm";
import {CalendarModel} from "@web/views/calendar/calendar_model";
import {patch} from "@web/core/utils/patch";

patch(CalendarModel.prototype, {
    buildRawRecord(partialRecord, options = {}) {
        const slotDuration = getSlotDuration(this.env);
        if (!partialRecord.end && slotDuration && !partialRecord.isAllDay) {
            const {hours, minutes, seconds} = slotDuration;
            partialRecord.end = partialRecord.start.plus({hours, minutes, seconds});
        }
        return super.buildRawRecord(partialRecord, options);
    },
});
