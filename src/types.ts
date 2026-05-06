/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Attendee {
  id: string;
  name: string;
  date: string;
  shiftId: string;
  guests: number;
  timestamp: string;
}

export interface Shift {
  id: string;
  name: string;
  date: string;
  limit: number;
  currentCount: number;
}
