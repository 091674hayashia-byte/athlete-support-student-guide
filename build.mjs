import { mkdir, readFile, writeFile } from 'node:fs/promises';
const template = await readFile(new URL('./src/page.html', import.meta.url), 'utf8');
const timetable = await readFile(new URL('./src/timetable.json', import.meta.url), 'utf8');
const kyomuTimetable = await readFile(new URL('./src/kyomu_timetable.json', import.meta.url), 'utf8');
const seminarRosters = await readFile(new URL('./src/seminar_rosters.json', import.meta.url), 'utf8');
const syllabusSummaries = await readFile(new URL('./src/syllabus_summaries.json', import.meta.url), 'utf8');
const syllabusDetails = await readFile(new URL('./src/syllabus_details.json', import.meta.url), 'utf8');
const sportsTeachers = await readFile(new URL('./src/sports_teachers.json', import.meta.url), 'utf8');
const safeDetails = syllabusDetails.replace(/</g, '\\u003c');
const html = template.replace('__TIMETABLE_DATA__', timetable).replace('__KYOMU_TIMETABLE_DATA__', kyomuTimetable).replace('__SEMINAR_ROSTER_DATA__', seminarRosters).replace('__SYLLABUS_SUMMARY_DATA__', syllabusSummaries).replace('__SYLLABUS_DETAIL_DATA__', safeDetails).replace('__SPORTS_TEACHER_DATA__', sportsTeachers);
await mkdir(new URL('./dist/server/', import.meta.url), { recursive: true });
const worker = `export default { async fetch() { return new Response(${JSON.stringify(html)}, { headers: { 'content-type': 'text/html; charset=UTF-8', 'cache-control': 'public, max-age=300' } }); } };`;
await writeFile(new URL('./dist/server/index.js', import.meta.url), worker);
await mkdir(new URL('./dist/.openai/', import.meta.url), { recursive: true });
await writeFile(new URL('./dist/.openai/hosting.json', import.meta.url), await readFile(new URL('./.openai/hosting.json', import.meta.url)));

// GitHub Pages for this repo publishes main branch, folder / (root).
// docs/index.html is the same page, so folder /docs would serve it too.
await mkdir(new URL('./docs/', import.meta.url), { recursive: true });
await writeFile(new URL('./docs/index.html', import.meta.url), html);
await writeFile(new URL('./index.html', import.meta.url), html);
