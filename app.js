// app.js — draws the weekly field schedule on the page.
//
// It reads BOOKINGS from bookings.js, builds a table (days across, hours down),
// and lets you filter by activity with the buttons at the top.

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HOURS = [15, 16, 17, 18]; // 3 PM to 7 PM

let currentFilter = "all";

// Turn 15 into "3 PM", 16 into "4 PM", etc.
function formatHour(hour) {
  const h = hour > 12 ? hour - 12 : hour;
  return `${h} ${hour >= 12 ? "PM" : "AM"}`;
}

// Is this booking happening on this day during this hour?
function isDuringHour(booking, day, hour) {
  return booking.day === day && booking.start <= hour && hour < booking.end;
}

// Do two bookings overlap in time AND want the same part of the field?
// "Whole field" clashes with both halves (the track is separate).
function clashes(a, b) {
  const sameTime = a.day === b.day && a.start < b.end && b.start < a.end;
  const onGrass = (z) => z !== "Track";
  const sameSpace =
    a.zone === b.zone ||
    ((a.zone === "Whole field" || b.zone === "Whole field") && onGrass(a.zone) && onGrass(b.zone));
  return a !== b && sameTime && sameSpace;
}

// Is this booking double-booked with anyone else on the schedule?
function isDoubleBooked(booking) {
  return BOOKINGS.some((other) => clashes(booking, other));
}

function renderFilters() {
  const activities = ["all", ...new Set(BOOKINGS.map((b) => b.activity))];
  const bar = document.getElementById("filters");
  bar.innerHTML = "";
  activities.forEach((activity) => {
    const button = document.createElement("button");
    button.textContent = activity === "all" ? "All" : activity;
    button.className = activity === currentFilter ? "filter active" : "filter";
    button.onclick = () => {
      currentFilter = activity;
      renderFilters();
      renderSchedule();
    };
    bar.appendChild(button);
  });
}

function renderSchedule() {
  const table = document.getElementById("schedule");
  const visible = BOOKINGS.filter(
    (b) => currentFilter === "all" || b.activity === currentFilter
  );

  let html = "<thead><tr><th>Time</th>";
  DAYS.forEach((day) => (html += `<th>${day}</th>`));
  html += "</tr></thead><tbody>";

  HOURS.forEach((hour) => {
    html += `<tr><th class="time">${formatHour(hour)}</th>`;
    DAYS.forEach((day) => {
      const here = visible.filter((b) => isDuringHour(b, day, hour));
      const chips = here
        .map(
          (b) => `<div class="booking ${b.activity} ${isDoubleBooked(b) ? "conflict" : ""}">
                    <strong>${b.group}</strong>
                    <span>${b.zone}${isDoubleBooked(b) ? " · ⚠️ Double-booked" : ""}</span>
                  </div>`
        )
        .join("");
      html += `<td data-day="${day}">${chips || '<span class="open">Open</span>'}</td>`;
    });
    html += "</tr>";
  });

  html += "</tbody>";
  table.innerHTML = html;
}

renderFilters();
renderSchedule();
