const disciple = {
  id: "disciple-001",
  fullName: "Miriam Santos",
  stage: "NEW_BELIEVER",
  milestones: {
    alphaCourseCompleted: true,
    waterBaptismCompleted: true,
    foundationalClassCompleted: true,
  },
  bibleReading: {
    planName: "90-Day Gospel Journey",
    completedDays: 37,
    totalDays: 90,
  },
  recentAttendance: [
    {
      id: "att-001",
      groupName: "Young Adults Life Group",
      attendedOn: "March 20, 2026",
      status: "Present",
    },
    {
      id: "att-002",
      groupName: "Young Adults Life Group",
      attendedOn: "March 13, 2026",
      status: "Present",
    },
    {
      id: "att-003",
      groupName: "Prayer Gathering",
      attendedOn: "March 10, 2026",
      status: "Excused",
    },
  ],
};

function hasCompletedGrowthTrack(milestones) {
  return (
    milestones.alphaCourseCompleted &&
    milestones.waterBaptismCompleted &&
    milestones.foundationalClassCompleted
  );
}

function getUpdatedDiscipleStage(currentStage, milestones) {
  if (currentStage !== "NEW_BELIEVER") {
    return currentStage;
  }

  if (hasCompletedGrowthTrack(milestones)) {
    return "GROWING_DISCIPLE";
  }

  return currentStage;
}

function updateDiscipleStatus(profile) {
  const nextStage = getUpdatedDiscipleStage(profile.stage, profile.milestones);
  return {
    ...profile,
    stage: nextStage,
  };
}

function getReadingPercentage(reading) {
  if (!reading.totalDays) {
    return 0;
  }

  return Math.round((reading.completedDays / reading.totalDays) * 100);
}

function renderMilestones(milestones) {
  const milestoneEntries = [
    ["Completed Alpha Course", milestones.alphaCourseCompleted],
    ["Water Baptism", milestones.waterBaptismCompleted],
    ["Foundational Class", milestones.foundationalClassCompleted],
  ];

  return milestoneEntries
    .map(
      ([label, done]) => `
        <div class="milestone-item">
          <span class="milestone-name">${label}</span>
          <span class="milestone-value ${done ? "is-complete" : "is-pending"}">
            ${done ? "Completed" : "Pending"}
          </span>
        </div>
      `,
    )
    .join("");
}

function renderAttendance(records) {
  return records
    .map(
      (record) => `
        <div class="attendance-item">
          <div>
            <div class="attendance-group">${record.groupName}</div>
            <div class="attendance-date">${record.attendedOn}</div>
          </div>
          <span class="attendance-status">${record.status}</span>
        </div>
      `,
    )
    .join("");
}

function renderDashboard(profile) {
  const updatedProfile = updateDiscipleStatus(profile);
  const readingPercentage = getReadingPercentage(updatedProfile.bibleReading);

  document.getElementById("disciple-name").textContent = updatedProfile.fullName;
  document.getElementById("disciple-stage").textContent = updatedProfile.stage;
  document.getElementById("milestone-status").textContent =
    updatedProfile.stage === "GROWING_DISCIPLE"
      ? "Growth track complete"
      : "Growth track in progress";
  document.getElementById("milestone-list").innerHTML = renderMilestones(
    updatedProfile.milestones,
  );

  document.getElementById("reading-plan-name").textContent =
    updatedProfile.bibleReading.planName;
  document.getElementById("reading-percentage").textContent =
    `${readingPercentage}%`;
  document.getElementById("reading-progress-fill").style.width =
    `${readingPercentage}%`;
  document.getElementById("reading-summary").textContent =
    `${updatedProfile.bibleReading.completedDays} of ${updatedProfile.bibleReading.totalDays} days completed`;

  document.getElementById("attendance-list").innerHTML = renderAttendance(
    updatedProfile.recentAttendance,
  );
}

renderDashboard(disciple);
