import {
  DayObjective,
  DreamEntry,
  EmailItem,
  ForumThread,
  NewsArticle,
} from '../../types/arg';

export const NEWS_ARTICLES_EN: NewsArticle[] = [
  {
    id: 'news-flood-2026',
    year: 2026,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Qinglan Town Winter Flood Clearing & Coastal Road Guardrail Maintenance Notice',
    date: 'Dec 08, 2026',
    author: 'Qinglan Public Works Dept.',
    summary: 'With heavy winter monsoon rain expected, crews will inspect drainage around the windbreak woods and Bridge #5 this week.',
    paragraphs: [
      'Public Works Notice: Ahead of incoming winter cold fronts, maintenance teams will inspect coastal windbreak drainage channels and major bridge guardrails starting this week. Motorists and pedestrians should slow down through affected corridors.',
      'Additionally, following our digital press consolidation, all municipal notices and news articles from 2025 and earlier have been moved to the "Old Press Archive" search database.',
    ],
  },
  {
    id: 'news-contest-2026',
    year: 2026,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: 'Registration Opens for 2026 Northern Regional High School CS Contest; Qinglan High Aims for Comeback',
    date: 'Nov 22, 2026',
    author: 'Reporter Lin',
    summary: 'Qinglan High’s Computer Science Club is fielding a fresh roster for next month’s regional programming preliminaries.',
    paragraphs: [
      'The 2026 Northern Regional High School Computer Science Contest kicks off early next month. Host school Qinglan Senior High hopes to move past the bitter disappointment of three years ago (2023), when its top-scoring team unexpectedly missed the national finals despite a perfect preliminary score.',
      'Asked about the past incident, a senior club advisor said briefly: "Those old controversies and roster records are long sealed in our town archives. This year our focus is strictly on the new generation of students."',
    ],
  },
  {
    id: 'news-harbor-2026',
    year: 2026,
    categoryKey: 'crime',
    category: 'Local Safety',
    title: 'Smart Nighttime Surveillance Network Goes Live at Qinglan Fishing Harbor',
    date: 'Oct 12, 2026',
    author: 'Qinglan Police Beat',
    summary: 'High-definition night cameras with automated NTP time sync replace aging offline municipal units along Harbor North Rd.',
    paragraphs: [
      'Qinglan Police Precinct announced today that new fiber-linked cameras at Harbor North Rd and the seawall entrance automatically synchronize timestamps to Taiwan Standard Time (UTC+8), eliminating clock-drift glitches that plagued the town’s older offline DVR servers.',
    ],
  },
  {
    id: 'news-local-shop-2026',
    year: 2026,
    categoryKey: 'people',
    category: 'Town Profiles',
    title: 'The Back-Alley Restorer: Inside "Ah-Hui’s PC Repair" Inherited from Old Chen’s Shop',
    date: 'Aug 18, 2026',
    author: 'Local Feature Desk',
    summary: 'Apprenticed for three years under late repairman Old Chen after losing his memory in 2023, Ah-Hui opened his own repair shop in 2026.',
    paragraphs: [
      'Down a quiet Qinglan alley, the roll-up shutter of "Ah-Hui’s PC Repair" stays lit late under a warm desk lamp. Shopkeeper Ah-Hui—known locally since 2023 as a young man rescued from a severe accident with total amnesia, unable to recall his original name or exact age—spent three years learning micro-soldering and data recovery from the late Old Chen before taking over the storefront this year (2026).',
      'Regulars say Ah-Hui specializes in liquid-damaged motherboards and stubborn bad-sector drives that other shops turn away.',
      'Asked about his craft, Ah-Hui jokes that his own lost memories are like a wiped sector he can’t mount yet—so the least he can do is rescue everyone else’s files. Old Chen’s battered oscilloscope and handwritten repair logs still sit behind the counter.',
    ],
  },
  {
    id: 'news-library-2026',
    year: 2026,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Town Library Extends Night Study Hours & Adjusts Winter Coastal Shuttle',
    date: 'Nov 05, 2026',
    author: 'Qinglan Culture & Edu Dept.',
    summary: 'Ahead of senior college entrance exams, the Town Library reading wing now stays open Monday–Saturday until 21:30.',
    paragraphs: [
      'Qinglan Town Hall announced today that the second-floor reading hall and ground-floor night study room at the Town Library will remain open until 21:30 Monday through Saturday, with extra desk lamps and power strips available for students.',
      'The municipal coastal shuttle’s final evening run has been shifted to 21:45 departing from Culture St outside the library, stopping at Zhongzheng Rd Old Post Office, Old Street South Rd, and the harbor community.',
    ],
  },
  {
    id: 'news-oldstreet-2026',
    year: 2026,
    categoryKey: 'people',
    category: 'Town Profiles',
    title: 'Old Street Rail Heritage Showcase Revisits the Disused 1981 Freight Spur',
    date: 'Sep 24, 2026',
    author: 'Local Feature Desk',
    summary: 'A pop-up display at the Old Post Office newsstand exhibits archival photos and brass signal bells from the town’s old branch line.',
    paragraphs: [
      'Curated by the Qinglan Heritage Society, the "Sea Breeze & Old Rails" showcase opened this weekend at the Zhongzheng Rd Old Post Office kiosk, featuring rare 1970s black-and-white prints of the town’s former fish-freight platform and original stationmaster oil lamps.',
      'Organizers noted that returning Qinglan High alumni still like strolling to the end of Old Street South Rd to visit the weathered steel rain canopy, hoping the exhibit preserves those coastal commute memories.',
    ],
  },
  {
    id: 'news-cult-altar-2026',
    year: 2026,
    categoryKey: 'crime',
    category: 'Safety & Missing',
    title: 'Red Candles & Faceless Mud Idols Found in Windbreak Culvert; Police Probe Late-Night Cult Offerings',
    date: 'Dec 03, 2026',
    author: 'Crime & Safety Desk',
    summary: 'Sanitation crews removed three stone altars, melted red candles, and "trade luck" paper slips near Bridge #5; police urge residents to report suspicious shrine activity anonymously.',
    keywords: ['cult', 'shrine', 'deity', 'faceless', 'culvert', 'candles', 'report', '2026'],
    paragraphs: [
      'A late-night jogger reported heavy incense smoke drifting from the drainage culvert north of Bridge #5 two nights ago. Police and town sanitation crews inspecting the flooded tunnel uncovered three low stone altars holding 30cm gray clay figurines whose faces had been deliberately smoothed flat, surrounded by burned-down red candles and handwritten slips reading "Offer your dread, borrow someone else’s fortune."',
      'Officers noted on condition of anonymity that makeshift shrines have reappeared along the coast and storm drains every winter since two years ago—sometimes tucked deeper inside drainage pipes days after city crews demolish the previous stone pile. Several scraps beside the offerings appeared torn from student exam admission slips and notebooks.',
      'Qinglan Police added that parents recently forwarded anonymous messages sent to stressed exam takers urging them to bring red candles to the "Faceless Tide Deity" inside the culvert at 03:30 AM to swap ranks or erase mistakes. Detectives are reviewing street cameras and urge anyone spotting illegal cult gatherings or threatening messages to file an anonymous police tip immediately.',
    ],
  },
  {
    id: 'news-archive-2025',
    year: 2025,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Qinglan Digital Press Completes 2018–2024 Cold-Storage Archiving Project',
    date: 'Sep 15, 2025',
    author: 'Qinglan Municipal Archives',
    summary: 'All local reports and notices prior to 2026 are now indexed exclusively under the Old Press Archive search tool.',
    keywords: ['archive', '2025', 'cold storage', '資料庫', '舊報'],
    paragraphs: [
      'Qinglan Municipal Archives announced completion of its 2018–2024 digitization migration today, consolidating historical safety bulletins, campus coverage, and public works records into a unified text index to ease server bandwidth.',
      'To inspect historical reports, missing-person alerts, or old campus coverage, switch to "Old Press Archive" and query by keyword or select a specific year.',
    ],
  },
  {
    id: 'news-ferry-2025',
    year: 2025,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Qinglan Fishing Harbor Market Reopens After Overhaul With Weekend Night Stalls',
    date: 'Jun 20, 2025',
    author: 'Local Feature Desk',
    summary: 'Following an eight-month renovation, Harbor North Rd fish market unveils new storm canopies and seawall lighting.',
    keywords: ['harbor', 'market', 'seawall', '2025', '漁港'],
    paragraphs: [
      'Renovations at the Qinglan Fishing Harbor market passed final inspection early this month, replacing corroded eaves and clogged drains that long plagued rainy market mornings.',
      'Fishermen’s Association officials added that automated storm-clearance beacons and wind barriers were installed at the Harbor North Rd seawall gate after repeated monsoon surges in recent years.',
    ],
  },
  {
    id: 'news-ritual-2025',
    year: 2025,
    categoryKey: 'crime',
    category: 'Safety & Missing',
    title: 'Black Ash Rings & Nameless Clay Figurines Keep Reappearing Near Cape Alley',
    date: 'Nov 19, 2025',
    author: 'Local Feature Desk',
    summary: 'Residents find midnight incense circles and eyeless mud dolls around Bridge #5 and harbor alleys despite cleanups.',
    keywords: ['deity', 'faceless', 'ash', 'culvert', 'ritual', '2025'],
    paragraphs: [
      'Since November winds hit Cape Alley and the Bridge #5 embankment, early-morning walkers have repeatedly spotted meter-wide rings of charred incense ash stamped along damp walls, centered around crude sea-mud dolls with smoothed-over faces, soaked spirit money, and rusted iron bells.',
      'Older harbor residents shook their heads, noting Qinglan fishermen only ever pray to Mazu and Earth Deities—never eyeless figures hidden inside drains. Neighborhood whispers warn never to answer a faceless statue speaking in the rain lest it steal your name. Town patrols have stepped up midnight sweeps.',
    ],
  },
  {
    id: 'news-bridge-2024',
    year: 2024,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Bridge #5 North Embankment Reinforcement Completed; Residents Urged Caution in Rain',
    date: 'Nov 02, 2024',
    author: 'Qinglan Public Works Dept.',
    summary: 'Following severe embankment erosion during the October 2023 storm, guardrail and lighting upgrades at Bridge #5 are now open.',
    keywords: ['bridge', 'bridge #5', 'windbreak', '2024', '五號橋', '防風林'],
    paragraphs: [
      'Public Works reported that heavy October 2023 storm runoff undermined the creek bank next to Bridge #5, forcing a six-month partial closure for core drilling and retaining-wall reconstruction.',
      'Reinforced steel guardrails on the north approach and high-output LED lamps along the windbreak bike trail passed final inspection this week, though officials still warn commuters never to take lower bank shortcuts during storms.',
    ],
  },
  {
    id: 'news-school-2024',
    year: 2024,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: 'Qinglan High Marks 60th Anniversary With Alumni Donation of CS Lab Workstations',
    date: 'Apr 12, 2024',
    author: 'Reporter Lin',
    summary: 'Local alumni funded 30 new lab computers slated for CS Building installation alongside stricter MIS audit logging.',
    keywords: ['anniversary', 'Qinglan High', 'CS Building', '2024', '校慶'],
    paragraphs: [
      'Qinglan Senior High celebrated its 60th anniversary today with a modest assembly where alumni business owners donated thirty teaching workstations scheduled for installation on the CS Building second floor next summer.',
      'School officials added that the upgrade will coincide with stricter offline backups and tighter administrative audit trails for contest nominations and academic records.',
    ],
  },
  {
    id: 'news-missing-2023',
    year: 2023,
    categoryKey: 'crime',
    category: 'Local Safety',
    title: 'Qinglan High Junior Girl Missing-Person Notice: 2023 Archive (Partially Redacted)',
    date: 'Oct 15, 2023',
    author: 'Qinglan Municipal Archives',
    summary: 'On the evening of Oct 14, 2023, a female Class 2-3 student went missing along the windbreak road.',
    keywords: ['Song XiaoYu', 'Song_XiaoYu', '宋小雨', '203', 'Class 2-3', 'missing', '10/14', 'windbreak', 'USB', '2023'],
    hasRedactedNotice: true,
    paragraphs: [
      'Joint Police & Town Hall Bulletin: Female student Song ██ of Qinglan Senior High Class 2-3 was last seen at dusk on October 14, 2023 along the northern coastal windbreak road and has not returned home.',
      'Classmates and on-duty staff noted she wore a dark-blue uniform jacket and carried a white USB flash drive and a blue folding umbrella. Per privacy redaction rules during digital migration, full name and ID fields are masked on this public page.',
      '[Web Admin Archive Note] Authorized school investigators needing to verify the masked identity should inspect the hex reference tag preserved in this page’s HTML source, decode it in the terminal, and cross-check the 2023 "203" class roster on the Qinglan High BBS Archive.',
    ],
    htmlSource: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="archive-source" content="qinglan-municipal-2023" />
  <meta name="class-board" content="Qinglan High Class 2-3 (203)" />
  <meta name="student-ref-hex" content="553239755a313959615746765758553d" />
  <!-- Migration note: Convert hex to ASCII (hex2ascii), then decode Base64 (b64decode) to reveal Romanized name. -->
  <!-- Local offline cache note (from repaired laptop): On the night of 2023/10/14, Old Chen rescued injured amnesiac "Ah-Hui" along the windbreak road—matching the exact date and stretch of road in this missing-person bulletin. -->
</head>
<body>
  <article id="missing-notice-2023">
    <h1>Qinglan High Junior Girl Missing-Person Notice</h1>
    <p>Missing student: Song ██ (Class 2-3)</p>
  </article>
</body>
</html>`,
  },
  {
    id: 'news-contest-2023',
    year: 2023,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: '2023 Northern Regional High School CS Contest Wraps Up at Qinglan High Amid Quota Rumors',
    date: 'Oct 09, 2023',
    author: 'Reporter Lin',
    summary: 'Qinglan High Class 2-3 Team #08 swept 1st place in the Oct 08 prelims, yet post-contest quota disputes quickly erupted.',
    keywords: ['CS Contest', 'contest', 'prelims', '10/08', '1008', '08', 'Team 08', '203', 'quota', '2023', '資訊能力競賽'],
    paragraphs: [
      'The 2023 Northern Regional High School Computer Science Contest preliminaries concluded yesterday (October 08) at Qinglan High’s CS Building. Home duo "Team #08" from Class 2-3 achieved a rare perfect score across algorithms and systems debugging.',
      'However, campus sources say only a single national finals recommendation slot is granted per school, and Team #08’s two members could hardly be more different—one fiercely chasing top rankings, the other openly despising competitive grading systems. Shortly after the prelims, rumors spread of unauthorized tampering on the server room scoreboard, prompting an internal review.',
      'The CS Club advisor declined details, stating only: "The club’s internal forum board is now password-protected. Students should stop speculating publicly."',
    ],
  },
  {
    id: 'news-landmarks-2023',
    year: 2023,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Qinglan Town Historic Structures & Rain-Shelter Landmark Registry (2023 Revised)',
    date: 'Sep 28, 2023',
    author: 'Qinglan Public Works Dept.',
    summary: 'Official coordinates, street numbers, structural notes, and curfew statuses for five public & semi-open landmarks along school routes.',
    keywords: ['landmark', 'registry', 'shelter', 'QL-A16', 'QL-B34', 'QL-C25', 'QL-D07', 'QL-E43', 'QL-B', 'Old Street', 'Old Station', '2023', '地標', 'QL-B34'],
    paragraphs: [
      'Ahead of typhoon season, Public Works compiled five numbered roadside shelters along student commute routes:',
      '1. Code QL-A16 "Coastal Harbor" (No. 16 Harbor North Rd): 121.742°E, 25.188°N. Features a rain awning and vintage wall clock; seawall cleared & closed from 16:00 on Oct 14, 2023 due to storm surge warning.',
      '2. Code QL-B34 "Old Station" (No. 34 Old Street South Rd): 121.731°E, 25.174°N. Disused 1981 freight spur platform with semi-open steel rain canopy and red-brick booth; open all night with no curfew.',
      '3. Code QL-C25 "Old Post Office" (No. 25 Zhongzheng Rd): 121.733°E, 25.176°N. Red-brick bungalow converted in 2023 into a 24-hour community newsstand shelter with an eave clock.',
      '4. Code QL-D07 "North Hill Lighthouse" (No. 07 Cape Trail): 121.748°E, 25.192°N. Elevated coastal stone tower; sealed off starting Oct 14, 2023 evening under storm lockdown.',
      '5. Code QL-E43 "Town Library" (No. 43 Culture St): 121.730°E, 25.175°N. Two-story terrazzo building with side study arcade, open Saturdays until 21:00.',
    ],
  },
  {
    id: 'news-summer-reading-2023',
    year: 2023,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: 'Town Library "Coast & Memory" Summer Walking Camp Wraps Up With High School Volunteers',
    date: 'Aug 19, 2023',
    author: 'Local Feature Desk',
    summary: 'Twelve Qinglan High students helped record oral histories and scan vintage street photos for the town archive.',
    keywords: ['library', 'summer', 'volunteer', '2023', '圖書館'],
    paragraphs: [
      'Qinglan Town Library wrapped up its inaugural "Coast & Memory" youth local-history camp this week, guiding students along Zhongzheng Rd, the old fish market, and North Hill Trail while retired teachers shared stories of coastal life.',
      'Twelve Qinglan High volunteers transcribed audio interviews and digitized fading family albums that will enter the public town archive later this year.',
    ],
  },
  {
    id: 'news-contest-2022',
    year: 2022,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: '2022 Northern Regional CS Finals Roster Shakeup Sparks Questions at Qinglan High',
    date: 'Oct 24, 2022',
    author: 'Reporter Lin',
    summary: 'Qinglan High’s #1-ranked 11th-grade female contestant was abruptly disqualified post-semifinal and replaced on the national roster.',
    keywords: ['quota', 'contest', 'disqualified', '2022', '保送', '名額'],
    paragraphs: [
      'Ahead of this week’s national submission deadline, Qinglan Senior High abruptly revised its Northern Regional CS recommendation: the 11th-grade female student who led school rankings all year was stripped of her spot and replaced by a lower-ranked alternate.',
      'Academic Affairs stated briefly that an internal review found "unauthorized cached code files" on her semi-final test machine, resulting in zeroed points and disciplinary sanctions.',
      'Faculty and students speaking privately described the top scorer as fiercely scrupulous; she withdrew from school days later without filing a formal appeal, while campus forum threads debating the switch were locked over the weekend.',
    ],
  },
  {
    id: 'news-appliance-2022',
    year: 2022,
    categoryKey: 'people',
    category: 'Town Profiles',
    title: 'Alleyway Neighborliness: Old Chen Offers Free Dehumidifier Repairs for Elderly Residents',
    date: 'May 12, 2022',
    author: 'Local Feature Desk',
    summary: 'During heavy plum rains, thirty-year repairman Old Chen inspected damp compressors and vintage clocks free of charge.',
    keywords: ['Old Chen', 'repair', 'Old Street', '2022', '陳伯'],
    paragraphs: [
      'Every May plum-rain season leaves coastal Qinglan damp for weeks. Old Chen, proprietor of Old Chen’s Appliance Repair for nearly thirty years, obtained a neighborhood list of seniors living alone and spent evenings inspecting corroded dehumidifiers free of charge.',
      'Neighbors joke he can never turn away an old tube radio or stopped wall clock either, often muttering over his reading glasses that "machines and people both keep ticking if someone bothers to fix them."',
    ],
  },
  {
    id: 'news-drought-2021',
    year: 2021,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Low Spring Rainfall Prompts Overnight Water-Pressure Reduction & School Conservation',
    date: 'Apr 19, 2021',
    author: 'Qinglan Public Works Dept.',
    summary: 'With mountain reservoir levels at 40% of normal, town mains drop pressure from 23:00 to 05:00 starting tonight.',
    keywords: ['water', 'drought', 'conservation', '2021', '節水'],
    paragraphs: [
      'Following a dry winter that left catchment rainfall at 40% of seasonal averages, the water utility and Town Hall instituted overnight pressure reductions between 23:00 and 05:00 across Qinglan.',
      'Local campuses including Qinglan High fitted aerators on restroom taps and paused field sprinklers, while neighborhood offices staged backup tanks for hilltop lanes.',
    ],
  },
  {
    id: 'news-lighthouse-2021',
    year: 2021,
    categoryKey: 'people',
    category: 'Town Profiles',
    title: 'North Hill Lighthouse Century-Old Stone Steps Reopen; Retired Keeper Shares Memories',
    date: 'Nov 08, 2021',
    author: 'Local Feature Desk',
    summary: 'After four months of anti-slip masonry restoration along Cape Trail #07, the coastal climb welcomes hikers back.',
    keywords: ['lighthouse', 'North Hill', 'Cape Trail', '2021', '北山燈塔'],
    paragraphs: [
      'More than two hundred granite steps climbing up to North Hill Lighthouse (No. 07 Cape Trail) reopened this week after crews cut anti-slip grooves into moss-slick turns and mounted stainless handrails.',
      'A retired keeper who staffed the stone tower for twenty-two years before automation recalled that his biggest worry during typhoons was never blackouts—it was reckless visitors sneaking past barriers to watch storm waves.',
    ],
  },
  {
    id: 'news-remote-2020',
    year: 2020,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: 'Qinglan Schools Test Online Classes While Local Shop Refurbishes Donated Laptops Free',
    date: 'May 20, 2020',
    author: 'Reporter Lin',
    summary: 'Old Chen’s Appliance Repair wiped and upgraded over twenty donated laptops so students could attend remote lessons.',
    keywords: ['remote', 'online', 'laptop', 'Old Chen', '2020', '遠距'],
    paragraphs: [
      'As part of emergency remote-learning drills, Qinglan High expanded campus BBS and attendance server capacity this week so students could download handouts from home.',
      'Learning that several families lacked webcams, Old Chen volunteered to swap SSDs and reinstall operating systems on two dozen donated laptops, waving off thanks with a grin: "If the motherboard isn’t fried, a little dust-cleaning makes any machine good as new."',
    ],
  },
  {
    id: 'news-postoffice-2020',
    year: 2020,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Red-Brick Old Post Office Listed as Historic Landmark for Future Reading Pavilion',
    date: 'Sep 14, 2020',
    author: 'Qinglan Culture & Edu Dept.',
    summary: 'Preservationists secured protected status for the half-century-old Zhongzheng Rd #25 postal bungalow.',
    keywords: ['Old Post Office', 'Zhongzheng Rd', 'landmark', '2020', '舊郵局'],
    paragraphs: [
      'Sitting vacant since postal operations moved years ago, the red-brick branch at No. 25 Zhongzheng Rd was officially registered this month as a Qinglan municipal heritage structure.',
      'Culture officials plan gentle timber-truss reinforcement over the next three years to reopen its arched arcade—and vintage eave clock—as a 24-hour community newsstand and rain shelter.',
    ],
  },
  {
    id: 'news-typhoon-2019',
    year: 2019,
    categoryKey: 'crime',
    category: 'Local Safety',
    title: 'Gale-Force Outer Bands Hit Harbor; Coast Guard Seals Breakwater Road',
    date: 'Aug 25, 2019',
    author: 'Qinglan Police Beat',
    summary: 'Four-meter swells crashed over Harbor North Rd overnight as police urged sightseers away from slick seawalls.',
    keywords: ['typhoon', 'harbor', 'breakwater', '2019', '漁港', '颱風'],
    paragraphs: [
      'Combined summer typhoon swells and king tides sent four-meter waves over the seawall along Harbor North Rd last night, prompting police and coast guard teams to rope off the breakwater perimeter.',
      'Patrol officers reminded motorists and students not to duck past cones for storm photos, warning that wet concrete offers zero footing once rogue waves crest the wall.',
    ],
  },
  {
    id: 'news-railtrail-2019',
    year: 2019,
    categoryKey: 'people',
    category: 'Town Profiles',
    title: 'Echoes of the 1981 Freight Spur: Heritage Plaque Mounted at Old Station Canopy',
    date: 'Mar 11, 2019',
    author: 'Local Feature Desk',
    summary: 'Brush-clearing reveals the disused Old Street South Rd siding and its weathered brick duty booth.',
    keywords: ['Old Station', 'Old Street', '1981', 'freight', '2019', '舊車站'],
    paragraphs: [
      'At the inland end of Old Street South Rd, a steel rain canopy and red-brick signal booth from Qinglan’s 1981 freight spur have sat quietly amid weeds and rusted rails for decades.',
      'Local historians mounted a bilingual plaque beside the platform pillar this week while leaving the open-air shelter ungated and untouched—including the stopped round clock still hanging beneath its eaves.',
    ],
  },
  {
    id: 'news-digitalpress-2018',
    year: 2018,
    categoryKey: 'civic',
    category: 'Town Notices',
    title: 'Qinglan Local Digital Press Launches Online to Chronicling Everyday Coastal Life',
    date: 'Jan 15, 2018',
    author: 'Qinglan Municipal Archives',
    summary: 'Replacing the town’s delayed print biweekly, the new portal preserves municipal bulletins and school stories online.',
    keywords: ['launch', 'digital press', 'Qinglan', '2018', '創刊'],
    paragraphs: [
      'After two decades in print, the Qinglan Biweekly transitions online today as Qinglan Local Digital Press, uniting Town Notices, Campus & Edu, Local Safety, and Town Profiles in one mobile-ready archive.',
      'Editors pledged that every published report will remain permanently indexed in the municipal database for future residents and alumni.',
    ],
  },
  {
    id: 'news-station-2018',
    year: 2018,
    categoryKey: 'education',
    category: 'Campus & Edu',
    title: 'Town Library Trials Weekend Night Study Wing Alongside After-School Shuttle',
    date: 'Oct 06, 2018',
    author: 'Reporter Lin',
    summary: 'New evening bus runs connect Qinglan High directly to the Culture St reading hall.',
    keywords: ['library', 'shuttle', 'Qinglan High', '2018', '圖書館'],
    paragraphs: [
      'Responding to rural students who lacked safe evening study spaces downtown, the Town Library opened its ground-floor wing for weekend night study starting this October, complete with a covered pickup arcade.',
      'Student Affairs will also coordinate with the newly launched Qinglan High BBS admins to collect route feedback directly from students.',
    ],
  },
];

export const FORUM_THREADS_EN: ForumThread[] = [
  {
    id: 'thread-2026-migration',
    boardId: 'public_2026',
    year: 2026,
    boardLabel: 'Campus Board (2026)',
    title: '[Pinned] 2026 Server Consolidation & Cold Archive Migration Policy',
    author: 'bbs_admin_2026',
    date: '2026/09/01 09:00',
    replyCount: 7,
    posts: [
      {
        floor: '1F',
        author: 'bbs_admin_2026',
        time: '2026/09/01 09:00',
        content:
          'Dear Qinglan Senior High students, faculty, and alumni,\n\nIn late August, the Student Council Network Team and IT Office completed server migration and database re-indexing for QLHS-BBS. Since launching in 2018, the legacy host accumulated over 80,000 threads and heavy image caches, causing severe slowdowns during course sign-ups, midterms, and club fairs. Effective Fall 2026, the following board policies apply:\n\n1. Homepage Board Consolidation: Only active 2026 boards ("Campus Board" and "Clubs Board") remain on the homepage. Graduated homeroom boards, past officer threads, and expired event logs have been moved to cold storage.\n\n2. Archive Search Usage: For research, club handovers, or past records, switch to the "Archive Search" tab and enter keywords, class codes, or Romanized names to browse 2018–2025 threads, optionally narrowed by publication year.\n\n3. Encrypted Club Locks Retained: Historical password-protected club boards retain their original 4-digit PIN locks from when they were sealed. IT holds no backdoor reset keys—please do not email asking for unlocks.\n\n4. Bug Reports: Report encoding issues, collapsed cache errors, or expired certs at the CS Building 1F IT desk during Tuesday/Thursday lunch breaks. Please do not spam this announcement thread.',
      },
      {
        floor: '2F',
        author: 'student_115_c',
        time: '2026/09/02 12:18',
        content:
          'Appreciate the upgrade—over summer the forum threw 502 Bad Gateway every five minutes, so this feels way snappier.\n\nQuick question though: I tried digging up old midterm survival guides from seniors yesterday and couldn’t find anything on the homepage. Took forever in Archive Search to realize even our club’s pre-2024 threads got vaulted. Worse, graduated seniors said some 2023 encrypted club boards moved over with their original 4-digit locks still intact, and nobody kept the handover binder anymore so we’re locked out staring at the title.',
      },
      {
        floor: '3F',
        author: 'sleepy_201',
        time: '2026/09/02 15:40',
        content:
          '> Quoting 2F student_115_c:\n> nobody kept the handover binder anymore so we’re locked out\n\nStill better than my homeroom’s handover drive—our seniors left two cafeteria menus and a folder of deep-fried memes, every study guide was 404.\n\nAlso, admin, why does Archive Search yell at me if I only type one letter? Tried searching the first initial of someone’s handle and thought the page crashed.',
      },
      {
        floor: '4F',
        author: 'tea_egg_king',
        time: '2026/09/03 08:12',
        content:
          'Random passerby question: did the co-op store actually raise tea egg prices this semester? Heard someone say they went from NT$12 to NT$15—if true I’m switching to hot dogs, allowance isn’t infinite!',
      },
      {
        floor: '5F',
        author: 'archiver_bro',
        time: '2026/09/03 19:55',
        content:
          'Bro is asking about tea eggs in the server migration thread lmao.\n\nSeriously though, huge W that they vaulted old threads instead of nuking the database like that 2017 wipe. Pro tip for searching old homerooms or club posts: type an actual keyword, because picking a year with an empty search box gets blocked (tried it yesterday, probably to stop everyone from dumping the whole DB at once).',
      },
      {
        floor: '6F',
        author: 'rain_hater',
        time: '2026/09/04 17:30',
        content:
          'Speaking of old threads, I stumbled on the 2019 calico cat adoption post behind the CS Building yesterday and got super nostalgic. Wonder if those kittens grew into absolute units by now. Please never delete the archive!',
      },
      {
        floor: '7F',
        author: 'bbs_admin_2026',
        time: '2026/09/05 10:04',
        content:
          'Consolidated admin reply:\n1. Archive Search requires a valid keyword (at least 2 alphanumeric characters) to prevent full-table scans from overloading the server.\n2. Take cafeteria and co-op price debates to a new Campus Board chat thread—stay on topic.\n3. All public 2018–2025 archive threads remain intact in cold storage with no deletion planned.',
      },
    ],
  },
  {
    id: 'thread-2026-contest',
    boardId: 'public_2026',
    year: 2026,
    boardLabel: 'Campus Board (2026)',
    title: '[Info] 2026 Northern Regional CS Contest Qualifier Deadline & Lab 203 Rules',
    author: 'acad_helper',
    date: '2026/11/19 16:45',
    replyCount: 6,
    posts: [
      {
        floor: '1F',
        author: 'acad_helper',
        time: '2026/11/19 16:45',
        content:
          'Notice from the Academic Affairs Equipment Desk:\n\nInternal qualifier sign-ups for the 2026 Northern Regional High School CS Contest close this Friday (11/20) at 17:00 sharp. Interested 10th and 11th grade teams must submit rosters and guardian consent forms to the CS Club advisor’s office.\n\n[Lab 203 After-Hours Practice Rules]\n1. Teams borrowing CS Building Lab 203 must sign out the key before Period 5 dismissal and return it to the guardhouse by 21:00.\n2. Due to a USB malware incident last year that corrupted a teacher workstation, unscanned flash drives are banned from Rows 1–4; only the offline test rigs in Row 5 by the window allow external media.\n3. No sugary drinks or soup noodles inside the lab—AC units and desks were just replaced last summer.',
      },
      {
        floor: '2F',
        author: 'freshman_07',
        time: '2026/11/19 18:10',
        content:
          'Thanks for posting! Quick off-topic question though—when the advisor showed past regional honor rolls on the projector today, 2025, 2024, 2022, and 2021 all listed team names, while the 2023 row was completely blank.\n\nI asked a junior after class and he mumbled something about a perfect-score duo taking 1st place in the region before their points mysteriously got frozen right before nationals? Is that actually real or just campus urban legend?',
      },
      {
        floor: '3F',
        author: 'senior_2025',
        time: '2026/11/19 19:22',
        content:
          'Keep your voice down—that’s basically an open taboo around here. It happened three years ago and all the heated threads from back then were vaulted into Archive Search during the migration.\n\nWhen I entered as a freshman, graduating seniors whispered that two insanely cracked Class 2-3 students got caught up in something huge—one slept through class yet effortlessly aced every test, and the other girl was fiercely competitive and chased him on every ranking. Right after prelims, a freak October storm hit; rumor has it one went on medical leave and vanished, and the other dropped out and left town. Even teachers stopped mentioning 2023. Focus on this year’s problem set and don’t ask the advisor about it.',
      },
      {
        floor: '4F',
        author: 'curious_204',
        time: '2026/11/19 21:05',
        content:
          'Wait I’m an 11th grader and had zero clue about any of this?!\nWait—is Class 2-3 the corner classroom by the 2F stairwell? No wonder those two back window desks in Lab 203 still have that yellowed "No Food/Drinks" sticker nobody ever peels off.',
      },
      {
        floor: '5F',
        author: 'math_nerd_114',
        time: '2026/11/20 00:18',
        content:
          'I practiced on the 2023 Northern Prelims paper last year and honestly the last two problems were pure nightmare fuel—graph DP with nasty overflow edge cases. Took me three hours just to squeeze out 3.5 out of 5 problems. Two students getting simultaneous 100s back then makes zero sense unless they weren’t human.\n\nMeanwhile we have to beg Facilities just to borrow the Lab 203 AC remote lol. Praying we even make regionals.',
      },
      {
        floor: '6F',
        author: 'cs_lurker',
        time: '2026/11/20 07:55',
        content:
          'Drop the 2023 talk before a mod locks this—someone asked about the server room incident in Clubs Board earlier this semester and the thread got locked within hours. Turn in your consent forms by Friday, heard six teams already signed up.',
      },
    ],
  },
  {
    id: 'thread-2026-lunch',
    boardId: 'public_2026',
    year: 2026,
    boardLabel: 'Campus Board (2026)',
    title: '[Chat] Is the cafeteria corn chowder getting thinner every winter? (Stall Tier List)',
    author: 'hungry_302',
    date: '2026/12/04 12:35',
    replyCount: 7,
    posts: [
      {
        floor: '1F',
        author: 'hungry_302',
        time: '2026/12/04 12:35',
        content:
          'Disclaimer: I’m normally super chill about cafeteria food as long as it’s hot and edible, but today broke me.\n\nIt’s freezing and pouring outside with that brutal northeast monsoon wind, so I sprinted to Stall #2 the second the 4th-period bell rang, waited ten minutes behind twelve people, and carried my steaming bowl back to class. Stirred it three times and counted FOUR corn kernels, one microscopic carrot cube, and a single tragic shred of egg white. It tasted like dishwater thickened with cornstarch and pepper!!\n\nLast winter you actually got corn and ham in every spoonful—did inflation hit the ladle or did the varsity track kids scoop all the solids before I got there?',
      },
      {
        floor: '2F',
        author: 'bento_pro',
        time: '2026/12/04 12:49',
        content:
          'Rip OP, Stall #2 chowder has been "concept of corn" since October.\n\nTwo-year cafeteria veteran tip: on rainy days skip the line, cut through the side door to the co-op store, and grab cup noodles + two tea eggs + hot black tea. Same price and actual flavor. Also, Stall #3’s braised pork rice has been 80% pure fat lately—picked up a piece yesterday and it jiggled like Jell-O.',
      },
      {
        floor: '3F',
        author: 'cutlet_lover',
        time: '2026/12/04 13:02',
        content:
          'Don’t you dare slander Stall #3 pork rice, that’s literally the only reliable protein left on campus!\n\nLook at Stall #1’s crispy chicken cutlet bento—used to hang off the edges of the box, now it’s the size of my transit card and 60% batter and air. Only redeeming part is the auntie still hooking us up with extra pickled radish.',
      },
      {
        floor: '4F',
        author: 'hungry_302',
        time: '2026/12/04 13:15',
        content:
          '> Quoting 2F bento_pro:\n> grab cup noodles + two tea eggs\n\nCo-op hot water dispenser line at noon is even worse though! Dispenser #3 trickles like an IV drip—last week the 5th-period bell rang halfway through so I had to sprint with half-crunchy noodles dodging the discipline teacher.',
      },
      {
        floor: '5F',
        author: 'cat_feeder_115',
        time: '2026/12/04 16:40',
        content:
          'Slight derail, if anyone has leftover plain boiled egg or unseasoned shredded chicken after lunch, drop it by the flowerbed behind the CS Building after school? Saw the old calico shivering under the eaves in the rain this morning—a few of us 11th graders rotate dry kibble there (we always clean up bowls afterward).',
      },
      {
        floor: '6F',
        author: 'tea_egg_king',
        time: '2026/12/04 18:11',
        content:
          'Field report: confirmed co-op tea eggs are still NT$12 (the NT$15 rumor was the convenience store down by the main intersection). Safe to send it, though after 5 PM the egg whites are braised into rubber.',
      },
      {
        floor: '7F',
        author: 'sleepy_201',
        time: '2026/12/04 21:30',
        content:
          'Went from watery chowder to pork belly, chicken cutlets, hot water queues, campus cats, and back to tea eggs. Peak QLHS-BBS energy lmao. Real talk though, does the cafeteria close early during finals week next week?',
      },
    ],
  },
  {
    id: 'thread-2026-library',
    boardId: 'public_2026',
    year: 2026,
    boardLabel: 'Campus Board (2026)',
    title: '[Rant] Can 3F library seat-hoggers before finals show basic human decency?',
    author: 'exam_survivor',
    date: '2026/11/28 19:40',
    replyCount: 5,
    posts: [
      {
        floor: '1F',
        author: 'exam_survivor',
        time: '2026/11/28 19:40',
        content:
          'Walked through the rain at 1:15 PM today hoping to review math on Library 3F, and the entire window row was "occupied" by blank notebooks, half-empty water bottles, folded jackets, and empty pencil cases—at least twelve desks completely empty of actual humans!\n\nI stayed from 1:30 until 5:30 before grabbing dinner, and the two thermoses next to me never saw an owner ONCE! Who told you the library is your personal storage locker? Meanwhile people actually studying get stuck under the freezing 1F AC vent getting migraines. The desk literally has a "30-minute unattended clearance" sign and the student clerk just scrolled TikTok all afternoon.',
      },
      {
        floor: '2F',
        author: 'book_keeper',
        time: '2026/11/28 20:15',
        content:
          'Co-sign this 100%. Last Sunday someone literally put two tangerines on a sticky note saying "at lunch" from 2 PM to 7 PM—the tangerines were practically rotting before anyone came back. I finally told the 1F librarian auntie and she marched up and dumped the whole row into Lost & Found while everyone cheered.',
      },
      {
        floor: '3F',
        author: 'night_owl_305',
        time: '2026/11/28 21:02',
        content:
          'School library on weekends is a lost cause. Just go to the Town Library 2F night study room—AC is ancient and the rain drips loudly off the awning outside, but there are tons of seats and the staff ruthlessly clear unattended bags.',
      },
      {
        floor: '4F',
        author: 'freshman_07',
        time: '2026/11/29 09:30',
        content:
          'Heads up though: check Town Library hours on Fridays/weekends! I walked over at 5:30 PM once and found the shutters down, ended up squatting under the Old Post Office eaves next door waiting for the bus in the rain.',
      },
      {
        floor: '5F',
        author: 'exam_survivor',
        time: '2026/11/29 14:10',
        content:
          'Good call—really hope our library staff actually enforces the 30-minute rule starting Monday.',
      },
    ],
  },
  {
    id: 'thread-2026-rain',
    boardId: 'public_2026',
    year: 2026,
    boardLabel: 'Campus Board (2026)',
    title: '[Chat] How many days straight can it rain in Qinglan? Bike shed was ankle-deep today',
    author: 'soaked_cyclist',
    date: '2026/12/09 17:55',
    replyCount: 5,
    posts: [
      {
        floor: '1F',
        author: 'soaked_cyclist',
        time: '2026/12/09 17:55',
        content:
          'Six straight days of morning downpour, afternoon drizzle, and evening gale-force rain—is a low-pressure cell permanently parked over our town?\n\nWent to grab my bike from the back shed at 5 PM and clogged drains turned the whole walkway into a pond. Instant wet socks. Then cycling past the windbreak road the crosswind nearly flipped my umbrella into the ditch, and streetlights near Old Street flickered like a horror movie.',
      },
      {
        floor: '2F',
        author: 'bus_commuter',
        time: '2026/12/09 18:22',
        content:
          'Please stop riding one-handed with an umbrella past the windbreak and Bridge #5! Wind shear off the river is insane. Friend of mine wiped out and shredded his knee last year—wear a proper two-piece raincoat.',
      },
      {
        floor: '3F',
        author: 'old_town_kid',
        time: '2026/12/09 19:08',
        content:
          'Honestly Bridge #5 and the windbreak road are way better than they used to be. Back in October 2023 when the monsoon collided with a typhoon skirt, floodwaters literally hollowed out the embankment beside the Bridge #5 guardrail and shut down the harbor and North Hill Lighthouse. Town Hall reinforced the concrete wall and added streetlights in 2024. Annoying puddles beat collapsing roads any day.',
      },
      {
        floor: '4F',
        author: 'soaked_cyclist',
        time: '2026/12/09 20:14',
        content:
          'Whoa didn’t know the embankment actually collapsed before... explains why the concrete beside Bridge #5 looks newer than the old rail. Buying a real raincoat tomorrow; currently stuffing newspaper into my sneakers.',
      },
      {
        floor: '5F',
        author: 'bento_pro',
        time: '2026/12/09 22:01',
        content:
          'Pull the insoles out and point a fan at them overnight, otherwise the whole classroom will smell like Qinglan swamp tomorrow.',
      },
    ],
  },
  {
    id: 'thread-2026-cult-shrine',
    boardId: 'public_2026',
    year: 2026,
    boardLabel: 'Campus Board (2026)',
    title: '[Creepy/Help] Heard people worshipping a "Faceless God" inside the windbreak culvert at 3:30 AM… what cult is in this town?',
    author: 'midnight_scooter_26',
    date: '2026/12/05 04:12',
    replyCount: 5,
    posts: [
      {
        floor: '1F',
        author: 'midnight_scooter_26',
        time: '2026/12/05 04:12',
        content:
          'Full disclaimer: I’m zero percent superstitious, but my hands are still shaking from what happened at 3:30 AM an hour ago so I’m typing this whole insane wall of text before dawn to see if any locals or seniors know what this is.\n\nI stayed way too late cramming at the Town Library and missed the last coastal shuttle, so my older brother rode out on his scooter to pick me up. Right as we passed the windbreak road ahead of Bridge #5, his engine just died cold in the middle of heavy rain (spark plug turned out totally fine once we got home!). We rolled the dead bike just inside the mouth of that huge concrete storm culvert to stay dry. Pitch dark inside—until ten seconds later my brother grabbed my shoulder and pointed twenty meters deeper down the dry concrete ledge.\n\nEight dark-red candles were flickering in a circle around a knee-high gray mud statue—with NO FACE AT ALL. Smooth river silt and crushed shells from chin to forehead, just one wide slit carved across its chest like a mouth or a wave. Two figures in black hooded raincoats were kneeling in the runoff facing away from us, shaking a rusted iron bell and whispering in unison over and over: "Faceless Tide Deity above, accept my memories and rank in exchange, take what isn’t mine away…" Straight up nightmare fuel. Right when they froze and started slowly turning both hoods toward our end of the tunnel, my brother and I hauled the scooter back onto the asphalt—and fifty meters clear of the drain, the engine coughed right back to life on its own.\n\nJust saw that crime brief from two days ago about cops demolishing stone altars there. How are people already sneaking back in to light red candles for this evil deity?!',
      },
      {
        floor: '2F',
        author: 'old_town_kid',
        time: '2026/12/05 07:48',
        content:
          'Dude you’re lucky you bolted at 3:30 AM. Old-timers down by Old Street and the fishing harbor have warned kids away from that drainage culvert for ages. My grandpa claims outsiders started shaping those creepy "Faceless Tide Dolls" decades ago to prey on desperate students and debtors—telling them if you burn your real name or regrets before the idol during a storm, the deity swaps your bad luck onto somebody else. Sounds like a classic scam cult feeding on paranoia.',
      },
      {
        floor: '3F',
        author: 'librarian_cat',
        time: '2026/12/05 09:15',
        content:
          'Wait I saw a flyer like that!! The day before midterms someone stuffed a red folded triangle into my bike basket behind school: "Tired of second place? Bridge #5 Tide Shrine, 03:30 AM—erase rivals and claim what’s yours." Threw it straight in the trash because it creeped me out so bad.',
      },
      {
        floor: '4F',
        author: 'skeptic_boy',
        time: '2026/12/05 11:40',
        content:
          'Please nobody go ghost-hunting down there at night with your phone flashlight. If it’s an actual cult or criminal stash spot you do not want those raincoat guys catching you filming. Call Town Hall or submit an anonymous police report like OP’s spot deserves—last time cops smashed it things stayed quiet for days.',
      },
      {
        floor: '5F',
        author: 'midnight_scooter_26',
        time: '2026/12/05 13:02',
        content:
          'Told my parents at breakfast and called in the exact culvert entrance anonymously to the precinct. Seriously everyone commuting late from cram school, stay off the windbreak path at night.',
      },
    ],
  },
  {
    id: 'thread-2026-club-recruit',
    boardId: 'club_2026',
    year: 2026,
    boardLabel: 'Clubs Board (2026)',
    title: '[CS Club] 2026 Midterm Study Group, Server Maintenance & Lab Cleanup Notice',
    author: 'cs_leader_2026',
    date: '2026/10/28 17:10',
    replyCount: 6,
    posts: [
      {
        floor: '1F',
        author: 'cs_leader_2026',
        time: '2026/10/28 17:10',
        content:
          'Evening CS Club members (including 10th-grade newcomers and auditors),\n\nAs we head into mid-semester club evaluations and contest prep, please note these updates:\n\n1. Room Change Friday: Because the clubroom projector screen is under repair, Friday’s (10/30) session moves to CS Building Lab 203. Topics: graph theory fundamentals and classical string ciphers (Base64 & Caesar shift drills). Arrive 5 minutes early to log in.\n\n2. Drink & Trash Ban: Last Friday I found THREE unwashed boba cups behind Row 3 towers, nearly spilled onto a power strip!! Zero unsealed drinks inside Lab 203 or the clubroom—violators get assigned dust-cleaning duty on every PC case next month.\n\n3. UPS Firmware Reboot: Our club judge server got a new UPS battery and will reboot Thursday 01:00–03:00 AM (2-hour OJ downtime).\n\n4. Stop Brute-Forcing Archived Boards: Several freshmen have been running scripts against the archived "CS Club 2023 Secret Board" in Archive Search. Go solve actual algorithm problems instead! Past presidents’ handover notes already state the 2023 board still keeps its original 4-digit passcode known only to that cohort (supposedly the MMDD date of that year’s Northern Regional Prelims), and our current officers don’t even hold reset privileges. Stop wasting server bandwidth.',
      },
      {
        floor: '2F',
        author: 'cs_vice_2026',
        time: '2026/10/28 18:02',
        content:
          'Adding on: the three new dev test rigs are installed in Row 5 by the window with Linux, g++, and python3 ready. Log out cleanly when finished instead of dumping source files on Desktop.\n\nSeriously stop hiding half-empty milk tea behind monitors—ants marched straight down the Ethernet cable into the switch last month.',
      },
      {
        floor: '3F',
        author: 'algo_newbie_115',
        time: '2026/10/28 19:45',
        content:
          'Copy that! Quick question—do we need to bring laptops for Friday’s cipher lab or are Lab 203 desktops fine? Also heard seniors used to hide practice problems inside CLI terminal tools—will we get easter-egg drills like that?',
      },
      {
        floor: '4F',
        author: 'vim_evangelist',
        time: '2026/10/28 21:14',
        content:
          '> Quoting 2F cs_vice_2026:\n> Log out cleanly when finished\n\nLMAO sat at Row 5 Seat 2 yesterday and opened the terminal to find someone still trapped in Vim Insert mode. Did them a solid with :wq (you’re welcome).',
      },
      {
        floor: '5F',
        author: 'cs_alumni_2024',
        time: '2026/10/29 11:20',
        content:
          'Lurking alumni checking in—miss Lab 203! When I joined as a freshman in 2023, two 11th-grade seniors used to stay in the back window row bickering while coding past dark, leaving sticky notes covered in coordinates and number matrices all over the monitors like spy cryptographers.\n\nAre club dues still NT$200 a semester or did snacks get hit by inflation too?',
      },
      {
        floor: '6F',
        author: 'cs_leader_2026',
        time: '2026/10/29 18:30',
        content:
          'To 3F: Lab desktops are totally fine.\nTo 5F alum: Still NT$200, though the freshmen inhale an entire box of crackers in five minutes flat. Swing by sometime and sponsor snacks!',
      },
    ],
  },
  {
    id: 'thread-2026-club-projector',
    boardId: 'club_2026',
    year: 2026,
    boardLabel: 'Clubs Board (2026)',
    title: '[Gear] Clubroom finally retired that 10-year yellow-tinted projector—thank you alumni!',
    author: 'film_club_26',
    date: '2026/11/06 20:14',
    replyCount: 5,
    posts: [
      {
        floor: '1F',
        author: 'film_club_26',
        time: '2026/11/06 20:14',
        content:
          'Nearly cried unboxing the gear today: our shared Film & Photo Club antique projector—where every movie lead looked like they had severe jaundice—is officially retired!!\n\nHuge thanks to alumni from two classes ago who chipped in for this refurbished high-lumen laser projector. Crisp subtitles, zero flicker, and native HDMI instead of that cursed loose VGA adapter that turned the whole screen hot pink whenever someone breathed near the cable. Joint showcase night next Friday is officially saved!',
      },
      {
        floor: '2F',
        author: 'photo_pres_26',
        time: '2026/11/06 21:05',
        content:
          'Massive W! During last month’s photo critique we spent thirty minutes arguing about white balance before realizing the projector itself was missing half the blue channel. Finally we can edit in peace.',
      },
      {
        floor: '3F',
        author: 'guitar_noise',
        time: '2026/11/07 09:42',
        content:
          'Rock Band Club here—congrats! Side note, is our 5-meter extension cord still in your gear locker? Need it bad for practice next week.',
      },
      {
        floor: '4F',
        author: 'film_club_26',
        time: '2026/11/07 12:18',
        content:
          'Second shelf inside the black plastic bin! Just checked, swing by at lunch to grab it.',
      },
      {
        floor: '5F',
        author: 'band_horn',
        time: '2026/11/07 15:50',
        content:
          'Wind Band crashing the screening too—what movie are you playing? Remember to tape down the blackout curtains this time.',
      },
    ],
  },
  {
    id: 'thread-2026-club-photo',
    boardId: 'club_2026',
    year: 2026,
    boardLabel: 'Clubs Board (2026)',
    title: '[Photo Club] Sports Day Sideline Photographers Needed & Darkroom Chemical Restock',
    author: 'photo_pres_26',
    date: '2026/11/14 14:25',
    replyCount: 4,
    posts: [
      {
        floor: '1F',
        author: 'photo_pres_26',
        time: '2026/11/14 14:25',
        content:
          'Looking for four members to cover track events, the main stage, and festival booths at next month’s Sports Day (counts for 4 service hours). DSLR/mirrorless owners preferred, or borrow one of the clubroom’s two entry Nikon bodies + 50mm primes.\n\nAlso restocked B&W developer and fixer this week—reserve darkroom slots before Wednesday afternoon.',
      },
      {
        floor: '2F',
        author: 'darkroom_rookie',
        time: '2026/11/14 16:03',
        content:
          'Sign me up for the relay finish line! Also while sorting the bottom darkroom drawer yesterday I found a kraft envelope labeled "2023 Fall Field Shoot Unclaimed Prints" with uniformed students by the windbreak and Old Street. Keep it or archive it?',
      },
      {
        floor: '3F',
        author: 'photo_pres_26',
        time: '2026/11/14 17:40',
        content:
          'Tuck it safely into the club history cabinet—might belong to alumni who’ll come looking someday.',
      },
      {
        floor: '4F',
        author: 'lens_borrower',
        time: '2026/11/15 10:12',
        content:
          'DM’d to cover the track! BTW did the AF motor on the 70-200mm get fixed yet?',
      },
    ],
  },
  {
    id: 'thread-2026-occult-club',
    boardId: 'club_2026',
    year: 2026,
    boardLabel: 'Clubs Board (2026)',
    title: '[Alert] Anyone else getting creepy DMs from "Tide Shrine Circle" threatening people who report the altar?',
    author: 'safety_rep_26',
    date: '2026/12/06 23:18',
    replyCount: 4,
    posts: [
      {
        floor: '1F',
        author: 'safety_rep_26',
        time: '2026/12/06 23:18',
        content:
          'Just checked our Folklore Club inbox and found three identical DMs sent from brand-new burner accounts asking: "Did someone steal the spot or rank that belonged to you?"\n\nWorse, attached below was a grainy photo of that eyeless gray mud statue inside the windbreak culvert surrounded by two rows of lit red candles, captioned: "Whoever breaks the Faceless Tide Deity’s altar or reports followers to authorities will hear rising creek water in their dreams within three days, forget their own name, and drown beneath Bridge #5. Only faithful offerings rewrite misfortune."\n\nOur club photographs old Mazu temple roofs—we have ZERO connection to any "Tide Deity" cult! Sent screenshots to Student Affairs and BBS admins already. Do not click attachments or reply if your club gets these.',
      },
      {
        floor: '2F',
        author: 'cs_leader_2026',
        time: '2026/12/07 00:05',
        content:
          'Got one last week too! Thought it was some edge-lord spam bot and blocked it—creepy how they’re literally threatening students not to report them to the police now.',
      },
      {
        floor: '3F',
        author: 'photo_pres_26',
        time: '2026/12/07 08:40',
        content:
          'Hold on… flipping back through those unclaimed Fall 2023 B&W test prints in our darkroom drawer, the corner of the last frame actually shows a dark stone pile tucked under Bridge #5. Thought it was an angler’s camp stove until right now…',
      },
      {
        floor: '4F',
        author: 'safety_rep_26',
        time: '2026/12/07 12:10',
        content:
          'Admins locked the burner accounts and handed the logs over to police. Please walk the lit main road in pairs after evening study.',
      },
    ],
  },
  {
    id: 'thread-2025-lab203',
    boardId: 'archive_other',
    year: 2025,
    boardLabel: 'Facilities Archive (2025)',
    title: '[Notice] Lab 203 AC, Furniture & Workstation Upgrade Sign-Off Log (Summer 2025)',
    author: 'facility_2025',
    date: '2025/08/22 14:20',
    replyCount: 5,
    keywords: ['203', 'lab', 'seat', '2025'],
    posts: [
      {
        floor: '1F',
        author: 'facility_2025',
        time: '2025/08/22 14:20',
        content:
          'Summer renovation sign-off for CS Building Lab 203 was completed on August 20, 2025:\n\n1. HVAC: Replaced two inverter split AC units to fix afternoon west-sun heat and condensate drip noise.\n2. Desks & Chairs: Installed heavy-duty computer desks and ergonomic adjustable chairs, retaining the standard "5-row by 4-seat" (20-station) layout.\n3. Cabling: Re-ran underfloor Cat.6 Ethernet lines with a 24-port Gigabit switch.\n\nEarlier academic rosters and seating records remain sealed in the archive repository; local temporary caches on old drives were wiped during re-imaging.',
      },
      {
        floor: '2F',
        author: 'cs_2025',
        time: '2025/08/23 09:15',
        content:
          'Bless Facilities & IT!! Row 5 window desk used to rattle the entire monitor every time I hit Spacebar—no more folded paper shims under the desk leg.\n\nDid they swap out the mice too? Row 2 double-clicked on every single click last semester.',
      },
      {
        floor: '3F',
        author: 'teacher_lin_backup',
        time: '2025/08/23 14:50',
        content:
          'All keyboards and mice are brand new. Class CS reps should log assigned seats during Week 1. And 11th graders—no more white-out doodles on the side of tower cases.',
      },
      {
        floor: '4F',
        author: 'student_114_z',
        time: '2025/08/24 11:02',
        content:
          'Adjustable chairs are peak luxury, my lower back is saved. New AC vent blows straight at the podium though—teachers gonna need puffers in July lol.',
      },
      {
        floor: '5F',
        author: 'facility_2025',
        time: '2025/08/25 08:40',
        content:
          'Louvers adjusted to horizontal airflow. Submit online maintenance tickets if any port or cooling issues appear after term starts.',
      },
    ],
  },
  {
    id: 'thread-2024-bridge5',
    boardId: 'archive_other',
    year: 2024,
    boardLabel: 'Safety Archive (2024)',
    title: '[Repost] Town Hall Completes Bridge #5 Guardrail & Windbreak Road Lighting',
    author: 'safety_guard',
    date: '2024/11/03 10:05',
    replyCount: 5,
    keywords: ['bridge', 'windbreak', '2024', '五號橋'],
    posts: [
      {
        floor: '1F',
        author: 'safety_guard',
        time: '2024/11/03 10:05',
        content:
          'Forwarding Town Hall Public Works notice:\n\nFollowing the mid-October 2023 storm when flash floods eroded the creek embankment next to Bridge #5, reinforced steel guardrails, rebuilt retaining walls, and high-output LED streetlights every 30 meters along the southern windbreak bike path are now complete.\n\nStudent Affairs reminds commuters: autumn/winter monsoon winds remain fierce and visibility drops sharply at dusk. Never take shortcuts along the lower embankment path during heavy rain—stick to lit main town roads.',
      },
      {
        floor: '2F',
        author: 'local_2024',
        time: '2024/11/03 17:42',
        content:
          'Finally!! That stretch sat behind traffic cones for six straight months after last October’s flood—pitch black every evening with caution tape flapping off the bridge rail. Creepy as hell.',
      },
      {
        floor: '3F',
        author: 'runner_206',
        time: '2024/11/03 20:15',
        content:
          'New LEDs are bright as daylight! Rode back from Old Street at 7 PM last night and could actually see the grassy slope below the bridge clearly. Creek still roars when it pours though—stay off the bank.',
      },
      {
        floor: '4F',
        author: 'anon_2024_b',
        time: '2024/11/04 07:30',
        content:
          'Still get chills thinking about last October’s storm, heard someone almost died near that bridge... glad the railing is higher now.',
      },
      {
        floor: '5F',
        author: 'safety_guard',
        time: '2024/11/04 12:05',
        content:
          'Thank you for staying alert—report any flickering streetlights along the windbreak approach to Student Affairs.',
      },
    ],
  },
  {
    id: 'thread-2022-quota-rumor',
    boardId: 'archive_other',
    year: 2022,
    boardLabel: 'Campus Board (2022 Archive)',
    title: '[Vent/Sus] Why is the vibe so tense after this year’s national quota list dropped?',
    author: 'anon_2022_111',
    date: '2022/10/21 23:10',
    replyCount: 6,
    keywords: ['quota', '2022', 'CS', 'cheating', 'dropped out', 'recommendation'],
    posts: [
      {
        floor: '1F',
        author: 'anon_2022_111',
        time: '2022/10/21 23:10',
        content:
          'Anyone else notice the atmosphere around the CS Building and admin hallway went completely nuclear after the national contest recommendation list went up this week?\n\nEveryone assumed that 11th-grade senior who topped every leaderboard since freshman year and won external scholarships had the single national spot locked down—then suddenly a classmate miles behind her got named instead?! Even crazier, word is she got hauled into Academic Affairs for an entire period this morning and accused of "sneaking cached code into the semi-final sandbox," getting zeroed out and written up. Zero chance someone who writes every comment by hand cheated.',
      },
      {
        floor: '2F',
        author: 'cs_2022_gossip',
        time: '2022/10/21 23:44',
        content:
          'Disgusting!! Saw her 10th-grade best friend outside the admin corridor after school crying her eyes out yelling "How dare you tamper with the scores and frame her," before the dean dragged her into a back office.\n\nHeard the senior’s family doesn’t want to fight the school and is already filing withdrawal paperwork... if even #1 gets rigged out, why bother competing?',
      },
      {
        floor: '3F',
        author: 'observer_301',
        time: '2022/10/22 01:12',
        content:
          'Careful what you post—heard the parent of the kid who got the spot sits on the PTA executive board and was chatting with the Academic Director by the front gate all week. Without raw server logs, students can’t win against admin.',
      },
      {
        floor: '4F',
        author: 'math_2022',
        time: '2022/10/22 10:35',
        content:
          'So much for "fair and transparent." No wonder her 10th-grade best friend looked ready to burn the place down—heard she swore she’d outscore everyone next year and dig up every dirty log in the school database.',
      },
      {
        floor: '5F',
        author: 'anon_2022_111',
        time: '2022/10/22 14:20',
        content:
          'Just heard she finished clearing out her locker at noon and left without a word. Three years of grinding ruined by a few altered rows.',
      },
      {
        floor: '6F',
        author: 'mod_2022',
        time: '2022/10/22 17:05',
        content:
          '[Thread Locked by Mod] Per administration request, this thread is locked due to unverified speculation regarding faculty and student records.',
      },
    ],
  },
  {
    id: 'thread-2021-uniform',
    boardId: 'archive_other',
    year: 2021,
    boardLabel: 'Campus Board (2021 Archive)',
    title: '[Rant] Why are hoodies banned under winter uniforms at the front gate?!',
    author: 'freezing_109',
    date: '2021/12/10 08:15',
    replyCount: 5,
    keywords: ['uniform', 'hoodie', '2021', 'winter', 'gate'],
    posts: [
      {
        floor: '1F',
        author: 'freezing_109',
        time: '2021/12/10 08:15',
        content:
          '12°C and sea wind at 7:20 AM today. I wore a plain navy hoodie under the paper-thin school windbreaker just to survive, and the discipline officer stopped me at the gate and forced me to tuck the hood inside my collar before letting me pass.\n\nHow does an exposed hood hurt academic integrity?! The school jacket blocks zero wind and looks neon-tragic.',
      },
      {
        floor: '2F',
        author: 'hoodie_rebel',
        time: '2021/12/10 10:12',
        content:
          'Meta strat: tuck the hood at the corner breakfast shop, walk past the gate check, pull it back out behind the courtyard pillars. Worked 3 years straight.',
      },
      {
        floor: '3F',
        author: 'senior_108',
        time: '2021/12/10 12:30',
        content:
          'Back in 2019 they even wrote us up for wearing puffer vests over PE jackets. Still convinced whoever picked that highlighter-green school stripe hates teenagers.',
      },
      {
        floor: '4F',
        author: 'warm_tea',
        time: '2021/12/10 15:48',
        content:
          'Side alley behind the co-op is unguarded half the time, just don’t show up after 7:30 or it’s padlocked.',
      },
      {
        floor: '5F',
        author: 'freezing_109',
        time: '2021/12/10 19:02',
        content:
          'Collar-tuck strat it is then. Stay warm tomorrow everyone.',
      },
    ],
  },
  {
    id: 'thread-2020-remote',
    boardId: 'archive_other',
    year: 2020,
    boardLabel: 'Campus Board (2020 Archive)',
    title: '[Chaos] Week 1 Online Classes Megathread: Peaking Mics & Attendance Server Crash',
    author: 'wfh_student_20',
    date: '2020/05/18 11:20',
    replyCount: 5,
    keywords: ['remote', 'online', 'attendance', 'mic', '2020'],
    posts: [
      {
        floor: '1F',
        author: 'wfh_student_20',
        time: '2020/05/18 11:20',
        content:
          'Did anyone else’s eardrums explode during 1st-period math?! Teacher had laptop mic maxed next to an iPad creating jet-engine feedback for 45 minutes while lecturing to a black screen because he forgot screen-share. Chat spammed 100 messages and he read zero. Then the attendance portal threw 504 Timeout and marked half the class absent!',
      },
      {
        floor: '2F',
        author: 'sleep_cam_off',
        time: '2020/05/18 11:45',
        content:
          'English teacher forgot to stop sharing and leaked his grocery list—forty kids stared at "pork belly + scallions" in dead silence for five minutes.',
      },
      {
        floor: '3F',
        author: 'class_rep_20',
        time: '2020/05/18 12:15',
        content:
          'Academic Affairs just confirmed morning absences are wiped due to server overload—screenshot your call and send it to class reps.',
      },
      {
        floor: '4F',
        author: 'mic_check_ok',
        time: '2020/05/18 13:40',
        content:
          'Check your surroundings before unmuting—someone answered a question right as his mom yelled "GO HANG THE LAUNDRY AND STOP GAMING."',
      },
      {
        floor: '5F',
        author: 'wfh_student_20',
        time: '2020/05/18 17:05',
        content:
          'Day 1 and already peak comedy. Never thought I’d miss cafeteria mystery soup.',
      },
    ],
  },
  {
    id: 'thread-2019-cat',
    boardId: 'archive_other',
    year: 2019,
    boardLabel: 'Campus Board (2019 Archive)',
    title: '[Cats] The calico behind CS Building back door brought two kittens today!!',
    author: 'cat_club_2019',
    date: '2019/10/17 16:50',
    replyCount: 5,
    keywords: ['calico', 'kitten', 'cat', 'CS Building', '2019'],
    posts: [
      {
        floor: '1F',
        author: 'cat_club_2019',
        time: '2019/10/17 16:50',
        content:
          'Anyone using the CS Building back stairs knows the ear-tipped calico we named Blossom. Usually super shy behind the AC condenser.\n\nToday after club dismissal she trotted out of the flowerbed carrying an orange kitten with a tiny tabby wobbling behind her! Maybe 5 weeks old. We set up a dry cardboard shelter under the eaves—please walk quietly and NEVER feed human salty snacks or chocolate!',
      },
      {
        floor: '2F',
        author: 'dog_person_2019',
        time: '2019/10/17 18:10',
        content:
          'Thought I was hallucinating two fuzzy potatoes earlier! The orange one chewed my shoelace—almost smuggled it home in my backpack.',
      },
      {
        floor: '3F',
        author: 'cs_2019_old',
        time: '2019/10/17 20:22',
        content:
          'Explains the squeaky meowing outside Lab 203’s window yesterday while we were debugging. Picking up kitten wet food after school tomorrow.',
      },
      {
        floor: '4F',
        author: 'bio_teacher_assist',
        time: '2019/10/18 09:05',
        content:
          'Bio Club arranged TNR vet checkups this weekend; kittens will open for faculty/student adoption once weaned at 8 weeks.',
      },
      {
        floor: '5F',
        author: 'cat_club_2019',
        time: '2019/10/25 17:30',
        content:
          '[Happy Update] Both kittens were adopted by a junior-high teacher and a graduated alum! Mama Blossom is back guarding the CS Building flowerbed.',
      },
    ],
  },
  {
    id: 'thread-2018-bbs-open',
    boardId: 'archive_other',
    year: 2018,
    boardLabel: 'System Archive (2018)',
    title: '[Launch] New QLHS Campus Anonymous Forum (QLHS-BBS) Live Test Thread',
    author: 'sysop_2018',
    date: '2018/09/03 08:30',
    replyCount: 4,
    keywords: ['QLHS-BBS', 'launch', 'test', '2018'],
    posts: [
      {
        floor: '1F',
        author: 'sysop_2018',
        time: '2018/09/03 08:30',
        content:
          'After an entire summer of rewriting by two cohorts of CS Club officers and IT teachers, the new QLHS-BBS is officially live!\n\nReplacing the old spam-flooded guestbook, we now support categorized boards, keyword archive search, and 4-digit PIN locks for club boards. Drop test replies and semester wishes below!',
      },
      {
        floor: '2F',
        author: 'first_blood_107',
        time: '2018/09/03 09:14',
        content:
          'First reply!! Doesn’t look like 1998 HTML anymore and actually fits on phone screens. Manifesting straight As for college entrance exams!',
      },
      {
        floor: '3F',
        author: 'cs_founder_18',
        time: '2018/09/03 12:40',
        content:
          'UTF-8 and multiline formatting work cleanly! Built the DB to retain permanent cold archives—hope future juniors browsing these dusty 2018 posts five or eight years from now get a laugh.',
      },
      {
        floor: '4F',
        author: 'cafeteria_fan',
        time: '2018/09/03 16:05',
        content:
          'Since wishes are free, I wish for more corn in the cafeteria winter chowder. Thanks sysop!',
      },
    ],
  },
  {
    id: 'thread-roster',
    boardId: 'class203',
    year: 2023,
    boardLabel: 'Class 2-3 Board (2023 Archive)',
    title: '[Pinned Archive] 2023 Class 2-3 Club Roster & Lab 203 Fixed Seating Chart',
    author: 'Rep_203',
    date: '2023/09/12 19:20',
    replyCount: 6,
    keywords: ['Song_XiaoYu', 'Song XiaoYu', '宋小雨', '203', 'Class 2-3', 'roster', 'seat', '2023'],
    posts: [
      {
        floor: '1F',
        author: 'Rep_203',
        time: '2023/09/12 19:20',
        content:
          'Evening Class 2-3,\n\nThe fixed seating chart for Tuesday afternoon double-period practicums in CS Building "Lab 203" is finalized with our instructor. Please do not swap seats without permission or attendance gets messed up.\n\nPer Academic Affairs request, here are the Romanized spellings and club affiliations for frequent off-site/contest excusal reps:\n- ID 105201: Song XinYi (Song_XinYi, Biology Club)\n- ID 105204: Song XiaoYu (Song_XiaoYu, CS Club)\n- ID 105209: Song XiaYu (Song_XiaYu, Photo Club)\n- ID 105212: Su XiaoYu (Su_XiaoYu, Wind Band)\n\nEveryone else sits sequentially from Row 1 Seat 1; report hardware issues to the class CS rep before dismissal.',
      },
      {
        floor: '2F',
        author: 'CS_Rep_203',
        time: '2023/09/12 20:05',
        content:
          'Quick lab notes & nationals team seats:\n1. Rows 1–4 were re-imaged before term; do NOT leave files on C: Desktop because IT wipes them every Friday.\n2. Per tradition, the two back window stations in Lab 203—"Row 5 Seat 2" and "Row 5 Seat 4"—are reserved for our class’s two regional CS contest rivals since those monitors are larger and glare-free.',
      },
      {
        floor: '3F',
        author: 'bystander_203',
        time: '2023/09/13 12:14',
        content:
          'Walking into Lab 203 and watching those two in the back row is pure comedy—two polar opposites sharing one long desk:\n\nSong XiaoYu keeps immaculate notes and sits glued to the top of every school leaderboard. Meanwhile the guy next to her told the guidance counselor on Day 1 that he despises ranked exams and point-chasing contests, and spends half of every class sleeping face-down on his desk.\n\nYet somehow his brain is terrifying—barely touches routine homework, then crams for two days whenever he wants to turn in an exam early and effortlessly smokes every tryhard in the grade. Teachers keep calling him a "rare prodigy," driving super-driven Song XiaoYu crazy with envy so she chases him with mock-exam scorecards every single week. He grumbles nonstop about how pointless contests are, yet still stays until dark in Lab 203 debugging code beside her over a shared cup of noodles. Rivals or best friends? Honestly both.',
      },
      {
        floor: '4F',
        author: 'sleep_mask_203',
        time: '2023/09/13 17:45',
        content:
          '3F nailed it—spent 40 minutes on problem #3 of yesterday’s math quiz, looked up to see Row 5 guy already asleep after turning his paper in, and he STILL got top score. Wanted to eat my scratch paper.\n\nRep, the mouse wheel on Row 3 rightmost desk is jammed—can Facilities swap it?',
      },
      {
        floor: '5F',
        author: 'snack_thief_03',
        time: '2023/09/14 08:10',
        content:
          'Why do half the Song kids in our class have almost identical Romanized names?! English teacher called out "Song X...Y..." and three people stood up at once lol. Thank goodness the roster spelled out the underscores.',
      },
      {
        floor: '6F',
        author: 'Rep_203',
        time: '2023/09/14 12:30',
        content:
          'To 4F: Submitting the mouse ticket this afternoon! Reminder: full classroom cleanup next Friday after school—Row 5 window duo, clear your jackets and scratch paper out of the drawers.',
      },
    ],
  },
  {
    id: 'thread-rumor-2023',
    boardId: 'public',
    year: 2023,
    boardLabel: 'Campus Board (2023 Archive)',
    title: '[Discussion] Anyone else notice School MIS acting weird after 10/08 prelims?',
    author: 'anon_882',
    date: '2023/10/12 23:41',
    replyCount: 6,
    keywords: ['10/08', 'prelims', 'MIS', 'Song XiaoYu', 'CS Club', 'secret', '2023', '預賽'],
    posts: [
      {
        floor: '1F',
        author: 'anon_882',
        time: '2023/10/12 23:41',
        content:
          'Just logged on past midnight to check mock rankings and noticed the entire "Contest Points & Quota Allocations" tab on School MIS dropped into locked maintenance mode—even last Friday’s 10/08 Northern Regional Prelims scoreboard vanished?\n\nThought it was routine backup at first, but rumor says someone in Class 2-3 reported tampered database scores... Didn’t our school announce Team #08’s perfect 100% over the PA system just days ago? Why scrub the page?',
      },
      {
        floor: '2F',
        author: 'night_walker_203',
        time: '2023/10/12 23:58',
        content:
          'No wonder the vibe felt off all week—saw the CS advisor and Academic Director looking grim outside the server room door, and the CS Building has been locking early. Only admin accounts can touch MIS tables though, right?',
      },
      {
        floor: '3F',
        author: 'classmate_203_k',
        time: '2023/10/13 00:15',
        content:
          'Walked past Lab 203 during evening study two nights ago to refill my bottle—lights were off except one monitor glowing in the dark, and student 105204 from Class 2-3 was pulling historical MIS recommendation and scholarship logs from previous years.\n\nPaused to tie my shoe outside and heard her muttering under her breath: "My best friend earned #1 fair and square—how dare they frame her for cheating and give her spot away?" Probably about that 11th-grade senior who got suddenly expelled last year... digging that deep into live admin logs is going to get her into huge trouble.',
      },
      {
        floor: '4F',
        author: 'anon_107_curious',
        time: '2023/10/13 01:02',
        content:
          'Whoa... if that’s true then last year’s cheating scandal really WAS rigged?! Everyone thought it made zero sense when that senior got wiped overnight, nobody just had proof. Hope 105204 doesn’t get targeted by admin.',
      },
      {
        floor: '5F',
        author: 'cs_member_03',
        time: '2023/10/13 07:35',
        content:
          'Stop posting student IDs and server details in public!! Heard IT spotted this thread last night and sensitive contest talk got moved onto the CS Club’s private encrypted board. Keep it quiet out here.',
      },
      {
        floor: '6F',
        author: 'admin_qlhs',
        time: '2023/10/13 08:10',
        content:
          '[Official IT & Admin Notice]\n\n1. Selected MIS pages are undergoing routine security auditing and field verification; do not speculate or spread unverified personnel rumors on public boards.\n2. Threads concerning CS Club internal contest matters have been moved to the "CS Club 2023 Secret Board." Further public threads on this topic are prohibited.\n3. Per tradition, access to the encrypted club board uses the 4-digit MMDD date of this year’s Northern Regional Prelims.',
      },
    ],
  },
  {
    id: 'thread-secret-missing',
    boardId: 'secret_cs',
    year: 2023,
    boardLabel: 'CS Club 2023 Secret Board (Encrypted)',
    title: '[URGENT] Where did Song XiaoYu go on the evening of 10/14? Anyone heard from her?',
    author: 'cs_member_09',
    date: '2023/10/14 22:15',
    replyCount: 6,
    keywords: ['10/14', 'Song XiaoYu', 'CS Club', 'secret', 'USB', '2023', '秘密版'],
    posts: [
      {
        floor: '1F',
        author: 'cs_member_09',
        time: '2023/10/14 22:15',
        content:
          'Posting here so Academic Affairs doesn’t see!!\n\nRight before dismissal in this pouring rain, Song XiaoYu yanked a white USB flash drive holding server backups out of Lab 203, stuffed it in her pocket, and said she was meeting the other Class 2-3 teammate alone to talk things out and hand over proof. It’s past 10 PM now and her phone is dead and messages are unread!\n\nCalled her parents—she hasn’t come home. Does anyone know which road she walked?',
      },
      {
        floor: '2F',
        author: 'Anon Student A',
        time: '2023/10/14 23:02',
        content:
          'Ran into her in the hallway around 5:30 PM and she looked terrified someone was trailing her, wouldn’t even type the address plainly.\n\nShe only dropped two filter clues in class chat for her teammate: "The meeting landmark’s two-digit street number sums to 7, and it is NOT on the coastline east of 121.740°E closed this evening for the storm." She encoded the exact landmark tag into backups.',
      },
      {
        floor: '3F',
        author: 'cs_vice_2023',
        time: '2023/10/14 23:45',
        content:
          'Wait—just pulled last month’s Town Hall shelter & landmark gazette! Fishing Harbor and North Hill Lighthouse closed at 4 PM under storm advisories, which narrows the street numbers down, but which spot did she actually pick? Anyone see how to decode her backup string?',
      },
      {
        floor: '4F',
        author: 'Anon Student B',
        time: '2023/10/15 09:40',
        content:
          'Found her decryption sticky note taped under Row 5 monitor in Lab 203! Exact steps: "(1) Reverse the backup ciphertext (reverse); (2) Decode Base64 (b64decode); (3) Apply a negative Caesar shift (caesar, shift = negative sum of [hours + tens-digit of minutes] on the stopped wall clock in Dream #2)" to reveal the landmark code!\n\nNo clue what the wall clock part means—must be an inside code between those two. Save the ciphertext before admin collapses it!',
      },
      {
        floor: '5F',
        author: 'Anon #0419 (Admin Collapsed)',
        time: '2023/10/16 01:48',
        hiddenBySystem: true,
        content: '[Backup Ciphertext] OpVQVl1XVJ0RYh0XSd1XLp1TZ9lWLt0U',
      },
      {
        floor: '6F',
        author: 'cs_member_09',
        time: '2023/10/16 12:30',
        content:
          'Just heard at school that her Class 2-3 teammate didn’t show up this morning either and his family filed a missing report... what happened out there in the storm last night? Praying both are safe.',
      },
    ],
  },
  {
    id: 'thread-secret-matrix',
    boardId: 'secret_cs',
    year: 2023,
    boardLabel: 'CS Club 2023 Secret Board (Encrypted)',
    title: '[Backup] Class 2-3 Server Audit Lock & 4×4 Seat Matrix Code (Two-Person Only)',
    author: 'user_105204',
    date: '2023/10/13 21:00',
    replyCount: 4,
    keywords: ['105204', 'server', 'matrix', 'secret', 'CS Club', '203', '2023'],
    posts: [
      {
        floor: '1F',
        author: 'user_105204',
        time: '2023/10/13 21:00',
        content:
          'Admin probably hasn’t noticed we backed up the multi-year anomaly logs yet, so I split the audit report’s 4-digit passcode across our coordinates so nobody can snoop.\n\nSent the 4×4 matrix table and full context to your usual high school QMail inbox. Here are the first two digits:\nDigit 1 uses my coordinate: Row 1, Column = the last digit of my Student ID (105204).',
      },
      {
        floor: '2F',
        author: 'user_anon_203',
        time: '2023/10/13 21:18',
        content:
          'Got it—honestly you’re so paranoid even I almost forgot the math...\n\nDigit 2 uses mine: Row = the 3rd octet of the suspicious login IP in School MIS (mis.qlhs.edu.tw); Column = (Digit 1 minus 6).\n\nDigits 3 and 4 are left inside your QMail message and our personal memo rule so nobody reading this post alone can assemble all four.',
      },
      {
        floor: '3F',
        author: 'user_105204',
        time: '2023/10/13 21:31',
        content:
          'Clean enough. Server door badge sensor reboots at 11 PM tonight; I’ll export the remaining old-year comparison logs onto the USB after 5th period tomorrow. Same spot tomorrow evening—don’t be late.',
      },
      {
        floor: '4F',
        author: 'user_anon_203',
        time: '2023/10/13 21:44',
        content:
          'Yeah yeah, I hate running around doing spy-movie errands like this. Hand me the drive tomorrow and let’s call it a night—looks like a storm rolling in, walk safe back to the dorms.',
      },
    ],
  },
  {
    id: 'thread-2025-festival',
    boardId: 'archive_other',
    year: 2025,
    boardLabel: 'Campus Board (2025 Archive)',
    title: '[Postmortem] Our takoyaki booth tripped the entire west field breaker at School Fair (-840 NTD)',
    author: 'takoyaki_victim',
    date: '2025/11/16 20:10',
    replyCount: 5,
    keywords: ['fair', 'takoyaki', 'breaker', '2025'],
    posts: [
      {
        floor: '1F',
        author: 'takoyaki_victim',
        time: '2025/11/16 20:10',
        content:
          'Advice for incoming freshmen planning next year’s School Fair: NEVER listen to your treasurer saying "two electric griddles are cheaper than renting gas burners"!!\n\nAt 10:30 AM peak rush, our class and the booth next door plugged into the exact same west-field breaker box. Seconds after pouring batter, fifteen booths popped dead silent. Half-raw octopus balls sat glued to cold griddles for fifteen minutes while middle schoolers stared at us. Ended the day 840 NTD in the red.',
      },
      {
        floor: '2F',
        author: 'neighbor_booth_25',
        time: '2025/11/16 21:04',
        content:
          'Dry-ice soda booth next door: our rented Bluetooth speaker died mid-song when you blew the breaker, turning our hype dance team into silent mimes in front of 200 people lmao.',
      },
      {
        floor: '3F',
        author: 'drink_seller_114',
        time: '2025/11/16 22:18',
        content:
          'Seniors running "Grilled Sausages + Free Fan Lounge" cleared bank in the noon heat. Sell popsicles next year—zero wattage.',
      },
      {
        floor: '4F',
        author: 'power_strip_pro',
        time: '2025/11/17 08:12',
        content:
          'Two electric griddles pull over 2400W combined—did nobody in science track check the breaker rating?! Rent butane stoves next time.',
      },
      {
        floor: '5F',
        author: 'takoyaki_victim',
        time: '2025/11/17 12:40',
        content:
          'Worse—homeroom teacher didn’t yell at all, just bought thirty soy milks for us this morning. Felt ten times guiltier. Iced tea booth only next year.',
      },
    ],
  },
  {
    id: 'thread-2024-coop-food',
    boardId: 'archive_other',
    year: 2024,
    boardLabel: 'Campus Board (2024 Archive)',
    title: '[Food Review] Honest tier list of the co-op’s 4 new milk teas & microwave onigiri',
    author: 'snack_critic_24',
    date: '2024/03/28 13:05',
    replyCount: 4,
    keywords: ['co-op', 'milk tea', 'onigiri', 'breakfast', '2024'],
    posts: [
      {
        floor: '1F',
        author: 'snack_critic_24',
        time: '2024/03/28 13:05',
        content:
          'Since the co-op fridge finally rotated stock after three years, here’s my 2-week field report:\n\n1. Blue-Box Rich Milk Tea (20 NTD): Smooth ice-cold, sells out by 10:10 AM to seniors.\n2. Teriyaki Chicken Onigiri (32 NTD): Seaweed gets soggy post-microwave, but real chicken chunks inside.\n3. Cheese Corn Toast (35 NTD): Use Medium 40s only—High explodes cheese all over the paper wrapper.',
      },
      {
        floor: '2F',
        author: 'third_period_dash',
        time: '2024/03/28 15:20',
        content:
          'Sprinted down from 3F after 3rd period and onigiri were already wiped out. Stuck with cold radish cake again.',
      },
      {
        floor: '3F',
        author: 'milk_tea_addict',
        time: '2024/03/28 17:45',
        content:
          'Blue milk tea + 10-dollar tea egg is undefeated. Just don’t chug it straight after PE or you’ll live in the restroom during 5th-period math.',
      },
      {
        floor: '4F',
        author: 'coop_helper_24',
        time: '2024/03/29 10:15',
        content:
          'Co-op student worker here—asked auntie to stock +10 extra onigiri daily starting Monday, and please stop slamming the microwave door!',
      },
    ],
  },
  {
    id: 'thread-2023-summer-camp',
    boardId: 'archive_other',
    year: 2023,
    boardLabel: 'Campus Board (2023 Archive)',
    title: '[Chat] August summer school thunderstorms + is the gym AC fixed yet?? Melting on 3F',
    author: 'summer_sweat_23',
    date: '2023/08/11 15:18',
    replyCount: 5,
    keywords: ['summer', 'AC', 'thunderstorm', 'gym', '2023'],
    posts: [
      {
        floor: '1F',
        author: 'summer_sweat_23',
        time: '2023/08/11 15:18',
        content:
          'Week 1 of rising-junior summer sessions: scorching sun all morning, clockwork 3 PM downpours every afternoon.\n\nPlayed indoor badminton in the Activity Center during 6th period and the vents rattled for half an hour blowing literal hairdryer air while PE teacher told us "stay calm and feel cool." When is Facilities refilling the coolant?!',
      },
      {
        floor: '2F',
        author: 'badminton_201',
        time: '2023/08/11 16:02',
        content:
          'Co-op sold out of popsicles because our class pressed them straight against our foreheads. Track outside is ankle-deep right now too.',
      },
      {
        floor: '3F',
        author: 'bus_waiter_203',
        time: '2023/08/11 17:15',
        content:
          'Weather forecast says another tropical system next week—if August is already this wet, October monsoon season is gonna be brutal. Keeping a spare folding umbrella in my desk.',
      },
      {
        floor: '4F',
        author: 'ac_fixer_rep',
        time: '2023/08/11 19:20',
        content:
          'Facilities confirmed the compressor capacitor blew; replacement part arrives Tuesday, so Monday PE moves to air-conditioned homerooms watching Olympics docs!',
      },
      {
        floor: '5F',
        author: 'summer_sweat_23',
        time: '2023/08/11 20:05',
        content:
          'Bless 4F! Stay dry on the commute home before the sky dumps again.',
      },
    ],
  },
  {
    id: 'thread-2023-night-altar',
    boardId: 'archive_other',
    year: 2023,
    boardLabel: 'Campus Board (2023 Archive)',
    title: '[Spotted/Creepy] Saw two people in black raincoats bowing to a faceless mud idol under Bridge #5…',
    author: 'late_walker_23',
    date: '2023/10/11 23:48',
    replyCount: 4,
    keywords: ['cult', 'idol', 'deity', 'Bridge #5', 'raincoat', 'candles', '2023'],
    posts: [
      {
        floor: '1F',
        author: 'late_walker_23',
        time: '2023/10/11 23:48',
        content:
          'Took the shortcut past the windbreak road walking home from cram school tonight. The creek under Bridge #5 is roaring in this early monsoon rain, and when my flashlight swept past the concrete storm culvert below the pier I caught the creepiest sight of my life:\n\nFour red candles burning steady right inside the wind shadow, facing a freshly molded black-mud figure with a completely blank, eyeless face. Two people in full black raincoats were kneeling in the mud throwing crumpled paper slips into an iron pan while chanting: "Faceless god, swap that name out for mine… take the ruin away…" Nearly dropped my flashlight into the ditch sprinting back to the main street.\n\nIs some weird cult meeting under Bridge #5 right before the typhoon hits this weekend?!',
      },
      {
        floor: '2F',
        author: 'harbor_2023',
        time: '2023/10/12 08:15',
        content:
          'Seriously stay away from those lunatics… my dad came back on his trawler at 2 AM last month and saw someone burning faceless clay dolls on the breakwater rocks too. Old folks call it a bad-luck parasite—pretend you saw nothing and keep walking.',
      },
      {
        floor: '3F',
        author: 'night_bus_23',
        time: '2023/10/12 19:30',
        content:
          'Wait I saw black handwritten slips blowing around behind the school gate two days ago saying secrets or stolen names can be traded at the Bridge #5 culvert before the mid-October storm arrives. Literally feels like the cold open of a horror movie right before this storm hits…',
      },
      {
        floor: '4F',
        author: 'late_walker_23',
        time: '2023/10/13 12:20',
        content:
          'Please skip Bridge #5 and the windbreak shortcut after dark this week guys, something feels really off about this October rain.',
      },
    ],
  },
  {
    id: 'thread-2022-band-door',
    boardId: 'archive_other',
    year: 2022,
    boardLabel: 'Clubs Board (2022 Archive)',
    title: '[SOS] Soundproof door jammed shut from inside—Wind Band trapped in basement 20 mins',
    author: 'trumpet_2022',
    date: '2022/06/08 18:40',
    replyCount: 4,
    keywords: ['Wind Band', 'basement', 'door', '2022'],
    posts: [
      {
        floor: '1F',
        author: 'trumpet_2022',
        time: '2022/06/08 18:40',
        content:
          'Thirty of us pulled the heavy basement rehearsal door shut so we wouldn’t bother night-study classes, then the latch snapped inside the frame when our president went for water!\n\nCell signal dropped to 1 bar, our tuba freshman kept telling midnight-metronome ghost stories, and the security guard finally pried the handle off with a crowbar after 20 minutes. Please replace the lock before next Saturday’s concert!',
      },
      {
        floor: '2F',
        author: 'flute_110',
        time: '2022/06/08 19:25',
        content:
          'Plus the basement AC was stuck at 15°C with zero jackets—never appreciated sunset campus air so much.',
      },
      {
        floor: '3F',
        author: 'guard_room_helper',
        time: '2022/06/08 20:12',
        content:
          'Guard taped yellow "DO NOT LATCH" tape over the strike plate because the spring rusted solid—prop it open with a brick this week.',
      },
      {
        floor: '4F',
        author: 'trumpet_2022',
        time: '2022/06/09 08:30',
        content:
          'Facilities is swapping the lockset right now! Come see our showcase Saturday (guaranteed escape-room free).',
      },
    ],
  },
  {
    id: 'thread-2021-library-seats',
    boardId: 'archive_other',
    year: 2021,
    boardLabel: 'Campus Board (2021 Archive)',
    title: '[Guide] Midterm Town Library 2F seat-camping rules & why your bag gets evicted',
    author: 'exam_survivor_21',
    date: '2021/10/04 21:40',
    replyCount: 5,
    keywords: ['library', 'midterm', 'Culture St', '2021'],
    posts: [
      {
        floor: '1F',
        author: 'exam_survivor_21',
        time: '2021/10/04 21:40',
        content:
          'Heads up to freshmen before first midterms: Culture St Town Library opens at 8:30 AM weekends, line forms at 7:50.\n\n1. 2F window outlet seats vanish in 3 minutes.\n2. Librarians now sticker unattended bags after 40 minutes and haul them to the desk.\n3. Pro tip: 1F side Night Study Wing is super quiet with cold AC and water fountains nearby.',
      },
      {
        floor: '2F',
        author: 'freshman_21_k',
        time: '2021/10/04 22:18',
        content:
          'No wonder 2F was packed at 9:30 AM Saturday! How late does the 1F side wing stay open?',
      },
      {
        floor: '3F',
        author: 'exam_survivor_21',
        time: '2021/10/04 22:35',
        content:
          'Closes sharp at 21:00 Saturdays—shuttle stop is right out front and Old Street is well-lit if biking.',
      },
      {
        floor: '4F',
        author: 'sleepy_reader',
        time: '2021/10/05 12:15',
        content:
          '1F wing saved my physics review, only danger is the stinky tofu cart across the alley opening at 5:30 PM.',
      },
      {
        floor: '5F',
        author: 'coffee_saver',
        time: '2021/10/05 17:40',
        content:
          'True test of willpower lol. Good luck on math and English everyone!',
      },
    ],
  },
  {
    id: 'thread-2020-clubfair',
    boardId: 'archive_other',
    year: 2020,
    boardLabel: 'Clubs Board (2020 Archive)',
    title: '[Comedy] First-ever livestreamed Club Fair: Rock Club 3-second audio desync disaster',
    author: 'livestream_mod_20',
    date: '2020/09/11 17:30',
    replyCount: 4,
    keywords: ['club fair', 'livestream', 'Rock Club', '2020'],
    posts: [
      {
        floor: '1F',
        author: 'livestream_mod_20',
        time: '2020/09/11 17:30',
        content:
          'No field booths allowed this year so homerooms watched the auditorium livestream—total slapstick chaos!\n\nWhen Rock Club closed the show, someone left the laptop mic live over the mixer feed, giving every classroom a 3-second echo desync. Drummer finished his stick-twirl thumbs-up while the speakers were still on the final chorus. Our homeroom teacher turned crimson trying not to laugh.',
      },
      {
        floor: '2F',
        author: 'guitarist_2020',
        time: '2020/09/11 18:15',
        content:
          'Guitarist crying in the corner—our in-ear monitors sounded tight on stage, then CS juniors sent us the VOD looking like bad lip-syncing!',
      },
      {
        floor: '3F',
        author: 'cs_helper_2020',
        time: '2020/09/11 19:02',
        content:
          'Half our fault—the auditorium spare laptop dropped frames in OBS; checking Old Chen’s shop next week for a used audio interface.',
      },
      {
        floor: '4F',
        author: 'freshman_fan_20',
        time: '2020/09/11 20:40',
        content:
          'Honestly six people in our homeroom signed up for Rock Club and AV crew specifically because it was hilarious, accidental W!',
      },
    ],
  },
  {
    id: 'thread-2019-sports',
    boardId: 'archive_other',
    year: 2019,
    boardLabel: 'Campus Board (2019 Archive)',
    title: '[HYPE] Class 2-4 dropped the baton at Sports Day relay and STILL clutched 3rd place!!',
    author: 'track_cheer_19',
    date: '2019/11/09 16:45',
    replyCount: 5,
    keywords: ['Sports Day', 'relay', '2019'],
    posts: [
      {
        floor: '1F',
        author: 'track_cheer_19',
        time: '2019/11/09 16:45',
        content:
          'Principal’s 20-minute speech in noon sun nearly melted us, then the 11th-grade relay cured everything!\n\nClass 2-4’s 8th runner clipped heels on the bend and sent the blue baton flying onto the grass. 9th runner scooped it and passed two lanes, and their anchor burned past two classes in the final 100m straight for bronze—both bleachers went ballistic!',
      },
      {
        floor: '2F',
        author: 'runner9_204',
        time: '2019/11/09 17:30',
        content:
          '9th runner checking in! Thought I was dead meat picking that baton up, glad jogging home along the seawall paid off—can’t walk down stairs now.',
      },
      {
        floor: '3F',
        author: 'photo_2019',
        time: '2019/11/09 19:15',
        content:
          'Photo Club caught the finish-line burst! Printing copies for the courtyard board Monday.',
      },
      {
        floor: '4F',
        author: 'water_boy_19',
        time: '2019/11/09 20:50',
        content:
          'Why did admin only buy enough free sports drinks for 10th grade?! Seniors had to buy our own water.',
      },
      {
        floor: '5F',
        author: 'track_cheer_19',
        time: '2019/11/10 09:40',
        content:
          'Put sports drinks in next year’s Student Council budget! Rest up for Monday’s graded quizzes.',
      },
    ],
  },
  {
    id: 'thread-2018-food-guide',
    boardId: 'archive_other',
    year: 2018,
    boardLabel: 'Campus Board (2018 Archive)',
    title: '[Freshman Guide] 2018 Qinglan After-School Dinner & Snack Map (Old Street & Harbor)',
    author: 'foodie_106',
    date: '2018/09/14 19:05',
    replyCount: 5,
    keywords: ['freshman', 'dinner', 'Old Street', 'food', '2018'],
    posts: [
      {
        floor: '1F',
        author: 'foodie_106',
        time: '2018/09/14 19:05',
        content:
          'Celebrating the new BBS launch with a senior’s survival food guide before evening study:\n\n1. Grandma’s Sesame Noodles across from Zhongzheng Rd Old Post Office: cheap huge bowls, sells out past 6:30 PM.\n2. Old Street South Rd Fried Chicken corner: super crisp, just watch out walking bikes past Old Chen’s Appliance Repair next door with refrigerators stacked outside.\n3. Culture St alley red-bean wheel cakes (12 NTD) beside Town Library.\n4. Harbor North Rd fishball soup on freezing windy days.',
      },
      {
        floor: '2F',
        author: 'freshman_107_a',
        time: '2018/09/14 20:10',
        content:
          '55 NTD noodles with soft-boiled egg cured my soul today—bookmarking this thread!',
      },
      {
        floor: '3F',
        author: 'midnight_snack_18',
        time: '2018/09/14 21:44',
        content:
          'Shoutout to Old Chen at that appliance shop! My classmate’s bike chain snapped outside the alley last month and he came out with wrench and oil for free.',
      },
      {
        floor: '4F',
        author: 'bus_commuter_18',
        time: '2018/09/15 08:20',
        content:
          'Anything still open past 9 PM near the library once the weekend night study trial starts next month?',
      },
      {
        floor: '5F',
        author: 'foodie_106',
        time: '2018/09/15 12:30',
        content:
          'Convenience store and the corner braised-snack cart on Zhongzheng Rd—go easy on the tofu skins or your wallet cries lol.',
      },
    ],
  },
];

export const EMAIL_ITEMS_EN: EmailItem[] = [
  {
    id: 'mail-customer-1',
    account: 'current',
    folder: 'inbox',
    sender: 'lin.store@qinglan-mart.tw',
    recipient: 'ahhui.pc@repair.local',
    subject: 'POS Register HDD Recovery Quote (Non-Urgent)',
    date: 'Yesterday 16:40',
    preview: 'Hey Ah-Hui, dropped off our checkout counter PC at your shop yesterday...',
    body: [
      'Hey Ah-Hui, we dropped off the old checkout PC yesterday. Please help us recover last month’s inventory logs—we’ll swing by Friday to pick it up!',
    ],
  },
  {
    id: 'mail-anonymous-cctv',
    account: 'current',
    folder: 'inbox',
    sender: 'unknown-backup@qinglan.local',
    recipient: 'ahhui.pc@repair.local',
    subject: 'Re: 2023/10/14 Nighttime Traffic Cam Backup (Raw Host Dump)',
    date: 'Today 03:15',
    preview: 'Pulled these five raw camera entries from the old town backup tape—unadjusted timezone...',
    body: [
      'Ah-Hui: That water-damaged 2023 laptop brought into your shop was actually yours—inside the backpack on your bike the night of Oct 14, 2023. You tossed your bike and bag beside the Bridge #5 guardrail right before diving into the river, so the laptop only suffered rain soak instead of being swept away. After dragging her ashore, you collapsed alone on the road seeking help and were rescued by Old Chen; she woke up later by the river, found only your bag, and took the laptop before leaving town—finally bringing it back for "data recovery."',
      'Attached are five raw intersection logs from 2023/10/14 pulled from the town’s old backup tape. Be sure to inspect "Show Original Headers" and the warning inside your Spam folder—these timestamps are NOT Taiwan local time.',
    ],
    rawHeaders: `Return-Path: <unknown-backup@qinglan.local>
Delivered-To: ahhui.pc@repair.local
Message-ID: <20231014-rescue-log@qinglan.local>
X-Archive-Timezone: UTC+0 (Not converted to Asia/Taipei UTC+8)
X-NTP-Drift-Warning: -120m (Dead CMOS battery caused system clock to lag an extra 2 hours behind standard time)
Subject: Re: 2023/10/14 Nighttime Traffic Cam Backup`,
    timelineRows: [
      {
        camId: 'CAM-01',
        time: '08:05',
        location: 'Qinglan High Back Gate',
        summary: 'A junior male student in a Qinglan High uniform bikes rapidly out of campus toward Bridge #5 in heavy rain.',
      },
      {
        camId: 'CAM-02',
        time: '08:22',
        location: 'Bridge #5 North Guardrail',
        summary: 'A teen cyclist skids to a stop, drops his bike and backpack by the guardrail, vaults over toward the flooded bank, and vanishes into the storm.',
      },
      {
        camId: 'CAM-03',
        time: '08:40',
        location: 'Windbreak Outer River Slope',
        summary: 'Camera obscured by wind-blown branches; dimly captures a soaked figure staggering alone up the grassy bank toward the road for help.',
      },
      {
        camId: 'CAM-04',
        time: '09:15',
        location: 'Windbreak South Roadside',
        summary: 'Old Chen walks past with a flashlight, finds an injured teen unconscious with a forehead wound on the roadside, and carries him to safety.',
      },
      {
        camId: 'CAM-05',
        time: '11:00',
        location: 'Old Street South Alley',
        summary: 'Arcade and street deserted; only a wind-broken dark folding umbrella remains in a puddle.',
      },
    ],
  },
  {
    id: 'mail-draft-shop',
    account: 'current',
    folder: 'drafts',
    sender: 'ahhui.pc@repair.local (Draft)',
    recipient: '(Unsent to Old Chen)',
    subject: 'Note on Opening the Repair Shop',
    date: '2026/05/12',
    preview: 'After losing my memory in 2023 and learning repairs from you for three years...',
    body: [
      'Old Chen, in 2026 I finally saved enough to open this repair shop on my own. You always reminded me: "Even though we never tracked down your real name, birth year, or exact age, never forget the rainy night in 2023 when I found you unconscious with amnesia—and never forget you spent three full years learning this trade before opening up."',
      'Someday soon, I’ll unlock those old files you locked inside my encrypted vault.',
    ],
  },
  {
    id: 'mail-spam-sysadmin',
    account: 'current',
    folder: 'spam',
    sender: 'sysadmin-alert@qinglan.local',
    recipient: 'archive-users@qinglan.local',
    subject: '[SYSTEM ALERT] Legacy Traffic Cam Server Dual Clock Offset (UTC+0 & Dead Battery)',
    date: '2023/10/15 09:00',
    preview: 'Municipal backup host lacked Taiwan timezone and lost 2 additional hours from dead battery...',
    body: [
      'Urgent Notice: The 2023/10/14 intersection camera dump suffers from a DOUBLE timestamp offset:',
      '1. Host timezone was misconfigured to UTC+0, lagging 8 hours behind Taiwan Standard Time (UTC+8).',
      '2. Dead motherboard battery (NTP sync failure) caused the system clock to lag an extra 2 hours.',
      'Add "+8 hours + 2 hours (+10 hours total)" to every listed timestamp to obtain the true local time on the night of 2023/10/14!',
    ],
  },
  {
    id: 'mail-vault-cipher',
    account: 'current',
    folder: 'vault',
    sender: 'chenbo-backup@ahhui-pc.tw',
    recipient: 'ahhui.pc@repair.local',
    subject: '[Decrypted] Dual-Layer Cipher & High School Account Backup',
    date: '2024/02/11',
    preview: 'Ah-Hui, this cipher holds the key to your pre-amnesia 2023 school record and MIS login...',
    body: [
      'Ah-Hui: If you’re reading this draft, your memories helped you crack the 4-digit lock.',
      'All that remained on the USB drive in your pocket that night was this two-layer ciphertext and a terminal file `account.bak`:',
      'Ciphertext: qhkFxB_hlA',
      'Encryption steps: (1) Shift every English letter +3 (Caesar); (2) Reverse the whole string.',
      'Open "Dreams & CLI", reverse the steps to recover the key, then run `unlock account.bak <key>` to reveal your Qinglan High MIS credentials (mis.qlhs.edu.tw) and your old school QMail format!',
    ],
  },
  {
    id: 'mail-old-matrix',
    account: 'old',
    folder: 'inbox',
    sender: 'song_xiaoyu204@qmail.tw',
    recipient: 'Self (2023 School QMail)',
    isOldSelfRecipient: true,
    subject: 'To my Class 2-3 nemesis: 4x4 Seat Matrix & tonight at 18:30',
    date: '2023/10/14 17:50',
    preview: 'Used to drive me crazy watching you sleep in class and say you hate contests while teachers called you a prodigy...',
    body: [
      'Watching you nap through class and complain about hating ranked competitions while still crushing everyone effortlessly used to drive me up the wall. When teachers called you a "prodigy," I couldn’t stand it—I turned every test and mock into a personal challenge against you.',
      'Yet over these past months—hearing you grumble about contests while still staying late in Lab 203 to debug beside me—I realized there’s more to life than scores. The real reason I fought so hard to win is because last year, my best friend earned her national quota spot fair and square, only for higher-ups to steal it in secret and frame her with a forged violation record, forcing her out of school. I used to believe scoring high enough would protect us, until I caught them tampering with the backend again right after prelims and swore to uncover the old logs to clear her name. My digging has alerted someone high up. Meet me tonight at 18:30 where we agreed so we can talk everything through.',
      'Here’s my piece of the 4-digit Server Audit passcode: Digit 3 sits at [Row = tens digit of minutes in our 18:30 meeting time], [Column = our class number (Class 2-3 -> 3)].',
      '[4x4 Seat Matrix (Rows 1–4 top to bottom, Columns 1–4 left to right)]',
      'Row 1: [ 3 ]  [ 9 ]  [ 1 ]  [ 7 ]',
      'Row 2: [ 4 ]  [ 8 ]  [ 2 ]  [ 5 ]',
      'Row 3: [ 6 ]  [ 0 ]  [ 4 ]  [ 9 ]',
      'Row 4: [ 2 ]  [ 9 ]  [ 3 ]  [ 1 ]',
    ],
  },
  {
    id: 'mail-old-teacher',
    account: 'old',
    folder: 'inbox',
    sender: 'teacher_lin@qlhs.edu.tw',
    recipient: 'Self (2023 School QMail)',
    isOldSelfRecipient: true,
    subject: 'Congrats on Team #08’s perfect prelim score—and please stop sleeping in class',
    date: '2023/10/09 10:30',
    preview: 'Even though you keep saying you hate competitions and sleep through math...',
    body: [
      'YuChen: Even though you’ve told guidance you despise ranked competitions and keep nodding off in science classes, finishing yesterday’s prelims early just to hand in early still netted a 100%—several teachers called you a rare prodigy. Just keep an eye on your teammate Song XiaoYu: ever since her best friend lost her qualification and left school last year, she hasn’t let go of past quota records, and she came by the Academic Office looking agitated over prior recommendation logs this morning.',
      'For someone who claims to hate contests, you always stick around Lab 203 with her after school—make sure she doesn’t dig into old files alone and put herself in harm’s way.',
    ],
  },
  {
    id: 'mail-old-sent-reply',
    account: 'old',
    folder: 'sent',
    sender: 'Self (2023 School QMail)',
    isOldSelfSender: true,
    recipient: 'song_xiaoyu204@qmail.tw',
    subject: 'Re: To my Class 2-3 nemesis: 4x4 Seat Matrix & tonight at 18:30',
    date: '2023/10/14 18:02',
    preview: 'Who wants to compete with you over pointless rankings anyway? Biking over for 18:30...',
    body: [
      'Told you a hundred times—I despise ranked contests. I only joined Team #08 so the teachers would get off my back. Stop waving mock ranks in my face. I’m riding my bike over to Old Station for 18:30.',
      'It’s pouring hard out there and those rigged contest records are sickening enough—stay put with whatever evidence you found until I arrive. Do NOT run off alone.',
    ],
  },
  {
    id: 'mail-old-draft-note',
    account: 'old',
    folder: 'drafts',
    sender: 'Self (2023 School QMail)',
    isOldSelfSender: true,
    recipient: '(Personal Account Note)',
    subject: 'Note on keeping old QMail after G11 Sem 2 surname change',
    date: '2023/10/05 22:10',
    preview: 'Changed my registered surname from Xie to Lin this semester, keeping the old QMail login...',
    body: [
      'Reminder: Now that my surname officially changed from Xie to Lin (Lin YuChen) in the registrar office, attendance and contest rosters updated—but I’m keeping my original pre-change surname spelling at the start of this QMail address and keeping the default password (Class 203 + Room 203 seat + Team #) so I don’t miss club or class emails.',
    ],
  },
];

export const DREAM_ENTRIES_EN: DreamEntry[] = [
  {
    day: 1,
    nightLabel: 'Night 1 Dream',
    sleepTime: 'Woke at 02:14',
    title: 'Roll Call Book in the Downpour',
    paragraphs: [
      'After repairing the water-damaged 2023 laptop on your workbench and finding "Qinglan High Class 203" and "Old Chen rescued amnesiac Ah-Hui" in laptop_cache.html, an uncannily vivid dream visits you that night.',
      'You stand by the back door of a classroom while rain rattles the windows. Beside the blackboard, a Class 2-3 attendance sheet is smudged with ink—only the surname "Song" and the initials S.X.Y. remain legible.',
    ],
  },
  {
    day: 2,
    nightLabel: 'Night 2 Dream',
    sleepTime: 'Woke at 03:02',
    title: 'Flooded Canopy & Stopped 3:30 Clock',
    paragraphs: [
      'You sprint through darkness under an umbrella, rain drumming loudly on a cold steel awning overhead. The air smells of damp red brick and wet earth—with no sound of ocean waves anywhere.',
      'On a dim wall hangs a round wall clock frozen at "three-thirty (03:30)", mist condensed behind its glass. Wet gravel and fallen leaves crunch underfoot while a swollen creek roars in the distance.',
    ],
  },
  {
    day: 3,
    nightLabel: 'Night 3 Dream',
    sleepTime: 'Woke at 03:15',
    title: 'Glare of Headlights at Bridge #5',
    paragraphs: [
      'Blinding headlights cut through sheets of rain at Bridge #5. Hearing a cry as someone slips down into the rushing creek, you fling your bike and shoulder bag beside the guardrail and leap over before you can even think.',
      'Everything fractures into darkness afterward, leaving only the memory of an old flashlight beam halting beside you in the mist.',
    ],
  },
  {
    day: 4,
    nightLabel: 'Night 4 Dream',
    sleepTime: 'Woke at 04:10',
    title: 'Four Scattered Numbers & the Vault Rule',
    paragraphs: [
      'A long, winding dream: first, seats in Class 2-3’s Lab 203 from the school BBS; then Old Chen’s shop calendar (rescued with amnesia in 2023, apprenticed for 3 years, opened your shop in 2026); and finally the duo’s team number from the Oct 08 contest news.',
      'At the end, Old Chen taps the 4-digit lock on your QMail encrypted vault and whispers the rule: "Digit 1 = tens digit of the year you opened your shop (2026); Digit 2 = ones digit of your contest team number; Digit 3 = years spent apprenticing under Old Chen; Digit 4 = Lab 203 seat [Row + Seat - 1]."',
    ],
  },
  {
    day: 5,
    nightLabel: 'Night 5 Dream',
    sleepTime: 'Woke at 03:48',
    title: 'Crossed-Out Surname & Classroom Prodigy',
    paragraphs: [
      'The dream opens in an afternoon Class 2-3 period. As usual, you’re napping face-down by the window while the math teacher waves your graded test and jokes that you’re a "prodigy who beats the whole room whenever you bother waking up," putting your name down for the regional CS contest anyway. You mutter that you despise ranked contests, while Song XiaoYu in the next row tightens her grip on her pen: "Sleeping through class and calling it boring—who do you think you are?"',
      'Then the scene shifts to the registrar counter in Grade 11 Semester 2: you cross out "Xie" on a form and sign your mother’s surname "Lin" instead. Standing beside you, she slaps her scorecard onto the counter with a smirk: "Don’t think changing your surname lets you dodge contests—or shake me off."',
    ],
  },
  {
    day: 6,
    nightLabel: 'Night 6 Dream',
    sleepTime: 'Woke at 04:33',
    title: 'Suffocating Current & Blackboard Formula',
    paragraphs: [
      'Cold mud floods your chest, gasping you awake from sleep. In the dream, raging river water drags both of you under; lungs burning, you lock fingers around her wrist and kick toward the gravel bank with everything left in you, hauling you both ashore.',
      'As the panic fades, you’re back in darkened Lab 203—Song XiaoYu writes the final line of a rule in chalk on the blackboard: "For our 4x4 seat-matrix passcode, Digit 4 sits on the bottom row (Row 4), at Column = [(Digit 1 minus Digit 2) × 2]."',
    ],
  },
  {
    day: 7,
    nightLabel: 'Night 7 Complete Dream',
    sleepTime: 'Awoke at 06:00',
    title: 'Lab 203 After the Rain Clears',
    paragraphs: [
      'Every piece falls into place. Always top of the class, she once resented the "prodigy who hated contests and slept in class yet beat everyone effortlessly," treating you as the rival she had to defeat. Yet across countless score-chasing duels where you groaned yet stayed behind to help her debug, she realized life wasn’t only about rankings—you had become each other’s truest friend.',
      'When she dug into rigged quota logs alone to clear the name of her best friend—whose spot was stolen and who was framed out of school—she put herself in danger on that stormy night, and you jumped into Bridge #5 without hesitation to save her. Both unyielding rivals and classmates who’d risk their lives for each other.',
      'Just before dawn, the rain inside the dream falls suddenly still. The figure standing by Lab 203’s doorway turns to look straight at you with one quiet question: "Seven days have passed—once you wake up, do you finally know who you really are?"',
    ],
  },
];

export const DAY_OBJECTIVES_EN: Omit<DayObjective, 'acceptedHashes'>[] = [
  {
    day: 1,
    code: 'DAY 01',
    title: 'Day 1: Laptop Cache & Forum Archives',
    objectiveSummary: 'Decode the recovered laptop cache, check the School BBS class roster first, then verify the missing student in Local Press.',
    question: 'After inspecting and decoding two layers from laptop_cache.html in the terminal, cross-checking the School BBS 2023 archive, and verifying in Local Press Old Archive, what is the full name of the missing 2023 female student?',
    placeholder: 'Enter name (e.g. Song XiaoYu or 宋小雨)',
    solvedClueSummary: 'Decoded laptop_cache.html and cross-checked BBS & Old Press archives: the missing Class 2-3 student in 2023 is Song XiaoYu.',
    hints: [
      'Open "Dreams & CLI" and run `ls` then `cat laptop_cache.html` to extract the hex string, then decode with `hex2ascii` followed by `b64decode`.',
      'Go to "School BBS -> Archive Search" and search the decoded name or "203" to pull up the 2023 Class 2-3 roster.',
      'Verify in "Local Press -> Old Press Archive" by searching her name or "2023" and inspecting the article & HTML source.',
    ],
  },
  {
    day: 2,
    code: 'DAY 02',
    title: 'Day 2: Encrypted Club Board & Town Landmarks',
    objectiveSummary: 'Find the contest hint on BBS, look up the prelims date in Old Press, unlock the secret board, crack the 3-layer cipher, and match the landmark.',
    question: 'After finding the prelims date in Old Press to unlock the BBS Secret Board, decrypting 5F’s ciphertext, and matching the 2023 Landmark Registry, what is the name of their agreed meeting place?',
    placeholder: 'Enter meeting place name (e.g. Old Station)',
    solvedClueSummary: 'Unlocked Secret Board with 1008, decrypted MEET_SITE_QL_BRAVO_SOUTH, and matched QL-B34 (#34 Old Street South Rd): Old Station.',
    hints: [
      'Search "prelims" or "2023" in "School BBS -> Archive Search" to see the passcode hint, then search "CS Contest" in "Local Press -> Old Press Archive" for the MMDD date (1008).',
      'Unlock the Secret Board in BBS Archive Search with `1008`, load the 5F backup ciphertext `OpVQVl1XVJ0RYh0XSd1XLp1TZ9lWLt0U`, and check Night 2’s stopped clock 03:30 (3 + 3 = 6).',
      'Run `reverse`, `b64decode`, and `caesar <str> -6` in Terminal to get `MEET_SITE_QL_BRAVO_SOUTH`, then search "QL-B" or "landmark" in Old Press Archive.',
    ],
  },
  {
    day: 3,
    code: 'DAY 03',
    title: 'Day 3: Drifting Clocks & Backup Headers',
    objectiveSummary: 'Combine QMail inbox, Show Original headers, and Spam clock alert to compute the real local time.',
    question: 'After correcting both clock offsets on the Traffic Cam Backup email in QMail, at what exact Taiwan local time (HH:MM) did Old Chen find the injured protagonist by the roadside?',
    placeholder: 'Enter time (e.g. 00:00)',
    solvedClueSummary: 'Added +8h (UTC+0 to UTC+8) and +2h (dead battery drift) = +10h to CAM-04’s 09:15, yielding 19:15.',
    hints: [
      'Open the Traffic Cam Backup email in QMail Inbox and click "Show Original Headers" to spot UTC+0 and -120m drift.',
      'Check the Spam folder for the sysadmin notice confirming you must add +8h + 2h (+10 hours total).',
      'Locate CAM-04 ("Old Chen walks past with a flashlight...") at raw time 09:15 and add 10 hours -> 19:15.',
    ],
  },
  {
    day: 4,
    code: 'DAY 04',
    title: 'Day 4: Cross-Site Dream Vault Lock',
    objectiveSummary: 'Gather shop opening year, team number, apprenticeship years, and lab seat across sites using Night 4’s rule.',
    question: 'Using Local Press, School BBS, QMail Drafts, and Night 4 Dream’s formula, what is the 4-digit passcode to open the Encrypted Vault in QMail?',
    placeholder: 'Enter 4-digit passcode',
    solvedClueSummary: 'Combined 2026 (tens=2), Team 08 (ones=8), 3 years, and Row 5 Seat 2 (5+2-1=6) -> 2836 to unlock the QMail Vault.',
    hints: [
      'Read Night 4 Dream in "Dreams & CLI", then confirm shop year (2026), apprenticeship (3 years), and team # (08) in Local Press & QMail Drafts.',
      'Search "203" in BBS Archive Search to check the protagonist’s fixed lab seat (Row 5 Seat 2).',
      'Compute: tens of 2026 = 2; ones of 08 = 8; years = 3; 5 + 2 - 1 = 6 -> 2836 (enter it in QMail Vault too!).',
    ],
  },
  {
    day: 5,
    code: 'DAY 05',
    title: 'Day 5: Dual Encryption & School MIS',
    objectiveSummary: 'Unlock the QMail Vault, decrypt the ciphertext in Terminal, and log into School MIS to uncover your real name.',
    question: 'After unlocking the QMail Vault with 2836, decrypting the key in Terminal, and logging into Qinglan High MIS, what is the protagonist’s original or amended full name?',
    placeholder: 'Enter full name (e.g. Xie YuChen or Lin YuChen)',
    solvedClueSummary: 'Unlocked account.bak and logged into mis.qlhs.edu.tw, revealing original name Xie YuChen and amended surname Lin YuChen.',
    hints: [
      'Enter 2836 in "QMail -> Encrypted Vault" to get `qhkFxB_hlA`, then run `reverse qhkFxB_hlA` and `caesar Alh_BxFkhq -3` in Terminal.',
      'With key `Xie_YuChen`, run `unlock account.bak Xie_YuChen` to get Student ID `105200` and PIN `8841`.',
      'Log into "School MIS" (`105200` / `8841`) to inspect the Surname Amendment Record.',
    ],
  },
  {
    day: 6,
    code: 'DAY 06',
    title: 'Day 6: 4x4 Seat Matrix & Audit Report',
    objectiveSummary: 'Switch into your 2023 QMail, crack the 4x4 matrix passcode (7649) for the MIS Audit Report, and decode the footer hex.',
    question: 'After unlocking the School MIS Server Audit Report with 7649 and learning what really happened at the river, decode the 8-digit hex emergency code at the bottom into 4 English letters:',
    placeholder: 'Enter 4 English letters',
    solvedClueSummary: 'Cracked 7649 to learn how you jumped in to pull Song XiaoYu ashore, then decoded 4455454C to DUEL.',
    hints: [
      'Use the QMail account & 7-digit password rules from `unlock account.bak` / MIS / BBS to sign out and log into your 2023 QMail inbox, where Song XiaoYu sent the 4x4 seat matrix.',
      'Combine BBS Secret Board (Digits 1 & 2), that QMail message (Digit 3), Night 6 Dream (Digit 4), and suspicious MIS IP `192.168.3.1` to compute `7649`, unlock "School MIS -> Audit Report", and copy hex `4455454C`.',
      'Run `hex2ascii 4455454C` in the Terminal to decode the 4-letter answer.',
    ],
  },
  {
    day: 7,
    code: 'DAY 07',
    title: 'Day 7: The Whole Truth',
    objectiveSummary: 'Synthesize all seven days of clues across every site and dream to define their true relationship.',
    question: 'After seven days of investigation, what is the true relationship between missing 2023 student Song XiaoYu and the protagonist Lin YuChen (born Xie YuChen / Ah-Hui)?',
    placeholder: 'e.g. Classmates, both friends and rivals',
    solvedClueSummary: 'Everything is clear: Song XiaoYu and Lin YuChen (formerly Xie YuChen) were Class 2-3 classmates—both rivals and trusted friends.',
    hints: [
      'Not siblings, nor strangers—you were Class 2-3 teammates on Team #08, one fiercely chasing scores and one hating ranked contests.',
      'Recall how BBS Class 2-3 3F and the MIS Audit Report described you: "Classmates, both friends and rivals."',
    ],
  },
];
