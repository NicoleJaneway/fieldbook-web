// bookings.js — the schedule data for FieldBook.
//
// Each booking says WHO is using the field, WHEN, and WHICH ZONE.
// Times use a 24-hour clock: 15 = 3 PM, 16 = 4 PM, and so on.
// To add a booking, copy one line, change the details, and open a pull request.

const ZONES = ["Whole field", "North half", "South half", "Track"];

const BOOKINGS = [
  { group: "Varsity Football",   activity: "football", day: "Mon", start: 15, end: 17, zone: "Whole field" },
  { group: "JV Soccer",          activity: "soccer",   day: "Mon", start: 17, end: 18, zone: "North half" },
  { group: "Cross Country",      activity: "track",    day: "Mon", start: 15, end: 16, zone: "Track" },

  { group: "Marching Band",      activity: "band",     day: "Tue", start: 16, end: 18, zone: "Whole field" },
  { group: "JV Soccer",          activity: "soccer",   day: "Tue", start: 16, end: 17, zone: "North half" },
  { group: "Girls Lacrosse",     activity: "lacrosse", day: "Tue", start: 15, end: 16, zone: "South half" },

  { group: "Varsity Football",   activity: "football", day: "Wed", start: 15, end: 17, zone: "Whole field" },
  { group: "Ultimate Frisbee Club", activity: "frisbee", day: "Wed", start: 17, end: 18, zone: "South half" },

  { group: "Varsity Soccer",     activity: "soccer",   day: "Thu", start: 15, end: 17, zone: "North half" },
  { group: "Boys Lacrosse",      activity: "lacrosse", day: "Thu", start: 15, end: 17, zone: "South half" },
  { group: "Track & Field",      activity: "track",    day: "Thu", start: 16, end: 18, zone: "Track" },

  { group: "Varsity Football",   activity: "football", day: "Fri", start: 15, end: 16, zone: "Whole field" },
  { group: "Marching Band",      activity: "band",     day: "Fri", start: 18, end: 19, zone: "Whole field" },
];
