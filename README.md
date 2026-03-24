# Christ is King Disciple Track

`Christ is King` is a church-based disciple monitoring system for tracking spiritual growth, pastoral care, and mentorship relationships. The platform is designed around a growth journey that helps leaders see where each person is in the discipleship process and what next steps can help them mature.

## Core Goals

- Track members through meaningful stages such as `NEW_BELIEVER`, `BAPTIZED`, `ACTIVE_MEMBER`, and `DISCIPLER`
- Record milestone completion such as Alpha, baptism, and foundational classes
- Connect each disciple to a discipler for check-ins, care, prayer, and accountability
- Surface spiritual health at a glance through dashboard metrics such as Bible reading, small group attendance, and recent mentoring activity

## Suggested Stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js
- Database: PostgreSQL
- ORM: Prisma

## Project Structure

```text
cik-disciple-track/
|-- prisma/
|   `-- schema.prisma
|-- src/
|   |-- components/
|   |   `-- SpiritualHealthDashboard.tsx
|   |-- domain/
|   |   `-- discipleship.ts
|   `-- types/
|       `-- discipleship.ts
|-- index.html
|-- styles.css
|-- app.js
`-- README.md
```

## PostgreSQL Domain Outline

The schema centers on six main ideas:

1. `User`
   Stores basic member identity and their current discipleship stage.
2. `MentorshipAssignment`
   Captures a many-to-one relationship where one discipler mentors many disciples.
3. `MilestoneProgress`
   Tracks whether required spiritual formation steps are complete.
4. `CheckIn`
   Records leader conversations, prayer requests, and follow-up notes.
5. `BibleReadingProgress`
   Stores progress against a reading plan for dashboard reporting.
6. `SmallGroupAttendance`
   Tracks attendance in discipleship communities over time.

## Growth Track

Example progression:

- `NEW_BELIEVER`
  A new convert who is beginning the journey
- `GROWING_DISCIPLE`
  Reached after completing Alpha, water baptism, and foundational class
- `ACTIVE_MEMBER`
  Consistently attending and serving in church life
- `DISCIPLER`
  Mature enough to mentor others and reproduce disciples

The starter TypeScript logic in [src/domain/discipleship.ts](C:\Users\Lenovo\Desktop\Rankien_Quirante\cik-disciple-track\src\domain\discipleship.ts) shows how stage movement can be driven by milestone completion. A plain JavaScript browser version is also available in [app.js](C:\Users\Lenovo\Desktop\Rankien_Quirante\cik-disciple-track\app.js).

## Static Frontend

- [index.html](C:\Users\Lenovo\Desktop\Rankien_Quirante\cik-disciple-track\index.html) provides a browser-ready discipleship dashboard
- [styles.css](C:\Users\Lenovo\Desktop\Rankien_Quirante\cik-disciple-track\styles.css) contains the dashboard styling
- [app.js](C:\Users\Lenovo\Desktop\Rankien_Quirante\cik-disciple-track\app.js) contains milestone logic and dashboard rendering

Open `index.html` in a browser to view the sample dashboard.

## Next Build Steps

- Add a Prisma migration and seed script
- Expose REST or RPC endpoints for disciples, milestones, and dashboards
- Connect the dashboard component to live API data
- Add role-based access for pastors, leaders, and disciplers
