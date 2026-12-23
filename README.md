# CampusCost

**Cosmo Hacks 2026 · College/University · Adil Ali Rajper · solo**

How much time would you spend waiting on campus to save one round trip? CampusCost compares different sections of the same courses before registration. It works offline and keeps your schedule in your browser.

[Open the planner](https://adilali48.github.io/CampusCost/) · [See the example](preview.png) · [Compare fewer trips](comparison.png)

## Try it

Open index.html locally or use the live site. The fictional example has 5 courses and 64 combinations. Of those, 56 fit. Shortest gaps gives 3 days, zero waiting and Rs 720 per week. Fewest trips gives 2 days, 90 minutes and Rs 480. The sample daily fare of Rs 240 can be changed.

1. Add one line per available section. Course names and section labels must each be one word and are case sensitive. Put every meeting for one section on its line. For example, `Math A Mon@09:00-10:00 Wed@09:00-10:00`.
2. Append `! Work Wed@08:00-15:00` to the example and choose Find my schedule. Ten schedules still work. Move the shift to Thu and both labs conflict.
3. Use Next option to browse alternatives. Save timetable downloads the selected classes as text. Reloading resets the input.

## How it works

The planner models section selection as a constraint satisfaction problem, a classical AI search technique. Each course is a variable and its sections are the domain. Depth-first backtracking rejects a partial plan immediately if a meeting intersects a busy interval or a selected meeting. Touching endpoints are allowed. Every surviving leaf includes exactly one section per course.

A schedule's wait is the sum of gaps between consecutive classes on each day, including any blocked time inside a gap. Shortest gaps minimizes that sum, breaking ties with campus days. Fewest trips reverses the priorities. The cost is a fixed return fare per campus day. The engine stores all valid plans to support browsing. Worst-case search grows with the product of section counts, capped at 50,000 combinations, 16 courses and 4,000 input characters. Conflict messages show examples, not an exhaustive diagnosis.

No training data, generative model or paid API is needed. The app assumes weekly recurring classes, a single campus and one round trip per day. Walking time, variable fares, meal breaks and real-time enrollment availability require a student's judgment. The sample illustrates the calculation and is not a measured saving for real students.

## Reproduce

Run `node test.js` for solver tests. Edit planner.js, page.html or sample.txt and run `python3 build.py` to regenerate index.html. No dependencies are needed beyond Node and Python 3 for development. Only a browser is required to use the planner.

## Contributions

Created during Cosmo Hacks. Adil Ali Rajper selected the primary goal of reducing long gaps on campus. ChatGPT/Codex proposed the planner, generated the implementation, examples, tests, documentation and submission materials, and produced the captioned demo from browser captures using Playwright, Pillow and FFmpeg. No earlier hackathon code was used in the planner.
