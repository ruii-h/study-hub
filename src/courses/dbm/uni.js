// IS112 Data Management content on the University Course schema (fictional data). Edit here.

export const LESSONS = [
  {
    title: "01 · SELECT * — Get Everything",
    desc: "SELECT is how you ask the database for data. The * means 'all columns'. Think of it like asking: show me EVERYTHING in this table.",
    tip: `SELECT * FROM student;`,
    query: `-- SELECT * means "give me all columns"
-- FROM tells SQL which table to look in
SELECT * FROM student;`
  },

  {
    title: "02 · SELECT Specific Columns",
    desc: "You can choose which columns to show. Instead of *, list the column names separated by commas. Only those columns appear in the result.",
    tip: `SELECT sid, sname FROM student;`,
    query: `-- Pick only the columns you need
SELECT sid, sname FROM student;

-- Try with other tables:
-- SELECT cid, cname FROM course;`
  },

  {
    title: "03 · DISTINCT — Remove Duplicates",
    desc: "DISTINCT removes duplicate rows. Useful when the same value appears many times and you only want to see it once — like listing which courses are offered.",
    tip: `SELECT DISTINCT cid FROM registration;
-- Without DISTINCT: ISM 4212 appears 3 times
-- With DISTINCT: each course appears once`,
    query: `-- Without DISTINCT (duplicates shown):
SELECT cid FROM registration;

-- With DISTINCT (each unique value once):
SELECT DISTINCT cid FROM registration;`
  },

  {
    title: "04 · WHERE — Filter Rows",
    desc: "WHERE is your filter. It keeps only the rows where the condition is TRUE. Like a bouncer — only rows that pass the test get in.",
    tip: `SELECT * FROM student WHERE sid < 50000;
SELECT * FROM room WHERE capacity >= 20;
SELECT * FROM assessment WHERE weight > 0.3;`,
    query: `-- WHERE filters rows. Only matching rows are returned.
SELECT * FROM student WHERE sid < 50000;

-- Try changing the condition:
SELECT * FROM room WHERE capacity >= 20;`
  },

  {
    title: "05 · LIKE — Pattern Matching",
    desc: "LIKE lets you search for partial matches. % is a wildcard — it matches ANY text. So '%a%' means 'contains the letter a anywhere'.",
    tip: `WHERE fname LIKE '%a%'    -- contains 'a'
WHERE fname LIKE 'A%'     -- starts with 'A'
WHERE cid   LIKE 'ISM%'   -- starts with 'ISM'`,
    query: `-- % is a wildcard meaning "anything goes here"
SELECT * FROM faculty WHERE fname LIKE '%a%';

-- Find courses starting with 'ISM':
SELECT * FROM course WHERE cid LIKE 'ISM%';`
  },

  {
    title: "06 · ORDER BY — Sort Results",
    desc: "ORDER BY sorts your results. ASC = smallest first (A→Z, 1→9). DESC = largest first (Z→A, 9→1). Default is ASC if you don't specify.",
    tip: `ORDER BY sname          -- A to Z
ORDER BY sname ASC      -- same as above
ORDER BY sname DESC     -- Z to A
ORDER BY capacity DESC  -- biggest first`,
    query: `-- Sort students alphabetically
SELECT * FROM student ORDER BY sname;

-- Sort rooms by capacity (biggest first)
SELECT * FROM room ORDER BY capacity DESC;`
  },

  {
    title: "07 · INSERT — Add a Row",
    desc: "INSERT adds new rows to a table. You give the table name and the values in the same order as the columns were defined.",
    tip: `INSERT INTO student VALUES (65798, 'Lopez');
-- Then check: SELECT * FROM student;`,
    query: `-- Insert a new student
INSERT INTO student VALUES (65798, 'Lopez');

-- Check the result:
SELECT * FROM student;`
  },

  {
    title: "08 · UPDATE — Change Data",
    desc: "UPDATE changes existing data. ALWAYS use WHERE — otherwise you'll update EVERY row! The SET clause says what to change.",
    tip: `UPDATE faculty SET fname = 'Collin' WHERE fid = 4756;
--  ↑ table    ↑ what to change       ↑ which row(s)`,
    query: `-- Change faculty name
UPDATE faculty SET fname = 'Collin' WHERE fid = 4756;

-- Verify the change:
SELECT * FROM faculty WHERE fid = 4756;`
  },

  {
    title: "09 · DELETE — Remove Rows",
    desc: "DELETE removes rows. ALWAYS use WHERE — without it you delete EVERYTHING! This is permanent, so be careful.",
    tip: `DELETE FROM student WHERE sid = 65798;
-- Only deletes the row where sid = 65798`,
    query: `-- First add a student (so we have something to delete)
INSERT INTO student VALUES (99999, 'Temp');
SELECT * FROM student;

-- Now delete them:
DELETE FROM student WHERE sid = 99999;
SELECT * FROM student;`
  },

  {
    title: "10 · COUNT — Count Rows",
    desc: "COUNT(*) counts how many rows there are. COUNT(DISTINCT x) counts unique values. Use these to answer 'how many?' questions.",
    tip: `SELECT COUNT(*) FROM student;
SELECT COUNT(*) FROM registration WHERE semester = 'I-2001';
SELECT COUNT(DISTINCT sid) FROM registration;`,
    query: `-- How many students are there?
SELECT COUNT(*) AS total_students FROM student;

-- How many registrations in semester I-2001?
SELECT COUNT(*) AS count FROM registration WHERE semester = 'I-2001';

-- How many UNIQUE students registered in I-2001?
SELECT COUNT(DISTINCT sid) AS unique_students
FROM registration WHERE semester = 'I-2001';`
  },

  {
    title: "11 · MIN / MAX / AVG / SUM",
    desc: "These aggregate functions compute math over a column. MIN=lowest, MAX=highest, AVG=average, SUM=total. They collapse many rows into one number.",
    tip: `SELECT MIN(mark) FROM performance WHERE sid = 54907;
SELECT MAX(mark) FROM performance WHERE sid = 54907;
SELECT AVG(mark) FROM performance WHERE sid = 54907;`,
    query: `-- Stats for student 54907's marks:
SELECT
  MIN(mark) AS lowest,
  MAX(mark) AS highest,
  AVG(mark) AS average,
  SUM(mark) AS total
FROM performance WHERE sid = 54907;

-- Room capacity stats:
SELECT MIN(capacity), MAX(capacity), AVG(capacity) FROM room;`
  },

  {
    title: "12 · GROUP BY — Stats Per Group",
    desc: "GROUP BY splits rows into groups and applies aggregate functions to each group separately. Think: 'for each X, compute Y'.",
    tip: `-- For EACH student, find their best mark:
SELECT sid, MAX(mark) AS best
FROM performance
GROUP BY sid;`,
    query: `-- For each student: show their best mark
SELECT sid, MAX(mark) AS best_mark
FROM performance
GROUP BY sid;

-- For each room type: count how many rooms
SELECT type, COUNT(*) AS num_rooms FROM room GROUP BY type;

-- For each course: how many students registered
SELECT cid, COUNT(*) AS students FROM registration GROUP BY cid;`
  },

  {
    title: "13 · HAVING — Filter Groups",
    desc: "HAVING is like WHERE but for GROUP BY. WHERE filters individual rows BEFORE grouping. HAVING filters groups AFTER grouping.",
    tip: `-- WHERE: filter rows first, then group
-- HAVING: group first, then filter groups
SELECT cid, COUNT(*) AS n
FROM qualification GROUP BY cid
HAVING n >= 2;  -- only groups with 2+ rows`,
    query: `-- Courses where 2+ faculty can teach:
SELECT cid, COUNT(*) AS qualified_faculty
FROM qualification
GROUP BY cid
HAVING qualified_faculty >= 2;

-- Students registered in 2+ courses:
SELECT sid, COUNT(DISTINCT cid) AS num_courses
FROM registration
GROUP BY sid
HAVING num_courses >= 2;`
  },

  {
    title: "14 · INNER JOIN — Combine Tables",
    desc: "JOIN combines rows from two tables where a condition matches. INNER JOIN only keeps rows that have a match in BOTH tables. You 'connect' tables through their shared keys.",
    tip: `SELECT s.sid, s.sname, r.cid
FROM student s
INNER JOIN registration r ON s.sid = r.sid;
-- s.sid = r.sid is the "bridge" between tables`,
    query: `-- Join students with their registrations:
SELECT s.sid, s.sname, r.cid, r.semester
FROM student s
INNER JOIN registration r ON s.sid = r.sid;

-- Join to get course names too:
SELECT s.sname, c.cname, r.semester
FROM student s
INNER JOIN registration r ON s.sid = r.sid
INNER JOIN course c ON r.cid = c.cid
WHERE r.semester = 'I-2001';`
  },

  {
    title: "15 · LEFT JOIN — Keep All Left Rows",
    desc: "LEFT JOIN keeps ALL rows from the LEFT table, even if there's no match on the right. Unmatched right columns show as NULL. Great for 'show everyone, even those with nothing'.",
    tip: `-- Show ALL faculty, even those who can't teach any course:
SELECT f.fid, f.fname, q.cid
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid;
-- Faculty with no qualifications get NULL for cid`,
    query: `-- Show ALL faculty + their courses (NULL if none):
SELECT f.fid, f.fname, q.cid
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid;

-- Count courses per faculty (0 for those who can teach nothing):
SELECT f.fid, f.fname, COUNT(DISTINCT q.cid) AS courses_can_teach
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
GROUP BY f.fid, f.fname;`
  },

  {
    title: "16 · RIGHT JOIN",
    desc: "RIGHT JOIN keeps ALL rows from the RIGHT table, filling left-side columns with NULL where there's no match. It's the mirror image of LEFT JOIN. In practice, you can always rewrite a RIGHT JOIN as a LEFT JOIN by swapping table order — most developers prefer LEFT JOIN for consistency.",
    tip: `-- RIGHT JOIN: keep everything from the RIGHT table
SELECT f.fname, q.cid
FROM qualification q
RIGHT JOIN faculty f ON q.fid = f.fid;
-- All faculty appear; q columns are NULL for unqualified faculty

-- This is IDENTICAL to:
SELECT f.fname, q.cid
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid;
-- Just swap which table is on the left`,
    query: `-- RIGHT JOIN: all faculty including those with no qualifications
-- (Ester has no qualifications → her cid appears as NULL)
SELECT f.fid, f.fname, q.cid AS qualified_for
FROM qualification q
RIGHT JOIN faculty f ON q.fid = f.fid
ORDER BY f.fname;

-- LEFT JOIN (equivalent — same output, different style):
SELECT f.fid, f.fname, q.cid AS qualified_for
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
ORDER BY f.fname;

-- RIGHT JOIN to find faculty who CAN'T teach anything:
SELECT f.fid, f.fname
FROM qualification q
RIGHT JOIN faculty f ON q.fid = f.fid
WHERE q.fid IS NULL;`
  },

  {
    title: "17 · 3-Table JOIN",
    desc: "You can join multiple tables by chaining JOIN clauses. Each JOIN adds a new table, connecting it via a matching column. You can join as many tables as you need.",
    tip: `FROM student s
JOIN registration r ON s.sid = r.sid
JOIN course c       ON r.cid = c.cid
-- Now you have all 3 tables available!`,
    query: `-- Get student names + course names they're taking:
SELECT s.sname, c.cname, r.semester
FROM student s
JOIN registration r ON s.sid = r.sid
JOIN course c ON r.cid = c.cid
ORDER BY s.sname, c.cname;

-- Faculty + their qualified courses with course names:
SELECT f.fname, c.cname, q.date_qualified
FROM faculty f
JOIN qualification q ON f.fid = q.fid
JOIN course c ON q.cid = c.cid
ORDER BY f.fname;`
  },

  {
    title: "18 · Self JOIN — Table Joins Itself",
    desc: "A self join joins a table to itself using aliases. Useful when you want to compare rows within the same table — like finding pairs of things.",
    tip: `-- Find pairs of rooms with same type + capacity:
SELECT r1.rid, r2.rid, r1.type
FROM room r1, room r2
WHERE r1.rid < r2.rid   -- avoid duplicates
  AND r1.type = r2.type
  AND r1.capacity = r2.capacity;`,
    query: `-- Pairs of rooms with same type and capacity:
SELECT r1.rid AS room1, r2.rid AS room2,
       r1.type, r1.capacity
FROM room r1
JOIN room r2 ON r1.rid < r2.rid
           AND r1.type = r2.type
           AND r1.capacity = r2.capacity;

-- Pairs of faculty who can teach the same course:
SELECT q1.fid AS faculty1, q2.fid AS faculty2, q1.cid
FROM qualification q1
JOIN qualification q2 ON q1.cid = q2.cid AND q1.fid < q2.fid;`
  },

  {
    title: "19 · JOIN + GROUP BY",
    desc: "Combining JOIN and GROUP BY is one of the most powerful SQL patterns. JOIN brings together columns from multiple tables, then GROUP BY summarises them. Use LEFT JOIN when you want all rows to appear even if their group count is zero — otherwise those rows vanish with INNER JOIN.",
    tip: `-- Pattern: JOIN first to get columns from both tables, then GROUP BY to aggregate

-- Q: For each faculty member, how many courses can they teach?
SELECT f.fid, f.fname, COUNT(q.cid) AS courses
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
GROUP BY f.fid, f.fname;
-- LEFT JOIN ensures Ester (no qualifications) still shows up with 0`,
    query: `-- Each faculty member + number of courses they're qualified to teach:
SELECT f.fid, f.fname, COUNT(q.cid) AS courses_qualified
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
GROUP BY f.fid, f.fname
ORDER BY courses_qualified DESC;

-- Each course + how many students registered in semester I-2001:
SELECT c.cid, c.cname, COUNT(r.sid) AS students_i2001
FROM course c
LEFT JOIN registration r ON c.cid = r.cid AND r.semester = 'I-2001'
GROUP BY c.cid, c.cname
ORDER BY students_i2001 DESC;

-- Faculty who can teach BOTH 'ISM 3113' AND 'ISM 3112':
SELECT fid, COUNT(DISTINCT cid) AS matched
FROM qualification
WHERE cid IN ('ISM 3113','ISM 3112')
GROUP BY fid
HAVING matched = 2;`
  },

  {
    title: "20 · Subquery in WHERE",
    desc: "A subquery is a query inside another query. The inner query runs first, producing a value (or list), which the outer query uses. Think: 'first figure out X, then use X to find Y'.",
    tip: `SELECT sname FROM student
WHERE sid IN (
  SELECT sid FROM registration
  WHERE cid = 'ISM 4212'
);
-- Inner query runs first → gets a list of sids
-- Outer query uses that list`,
    query: `-- Which students are in the Database course?
SELECT sname FROM student
WHERE sid IN (
  SELECT sid FROM registration
  WHERE cid = 'ISM 4212'
);

-- Which faculty qualified after 1993?
SELECT fname FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification
  WHERE date_qualified >= '1993-01-01'
);`
  },

  {
    title: "21 · IN / NOT IN",
    desc: "IN checks if a value is in a list. NOT IN checks if it's NOT in a list. Very useful with subqueries to find things that exist or don't exist in another table.",
    tip: `-- Students who take Database AND Networking:
WHERE sid IN (... Database ...)
AND   sid IN (... Networking ...)

-- Students who DON'T take Database:
WHERE sid NOT IN (... Database ...)`,
    query: `-- Students who take BOTH Database AND Networking:
SELECT sid, sname FROM student
WHERE sid IN (
  SELECT sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Database'
)
AND sid IN (
  SELECT sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Networking'
);

-- Students who DON'T take any course:
SELECT sname FROM student
WHERE sid NOT IN (SELECT DISTINCT sid FROM registration);`
  },

  {
    title: "22 · Nested Aggregate Subquery",
    desc: "Sometimes you need to find the MAX of some computed value. You can't do MAX(COUNT(*)) directly — you need a subquery. The inner query computes per-group values, then the outer query finds the max.",
    tip: `-- Find the room type with most rooms:
SELECT type, COUNT(*) AS n
FROM room GROUP BY type
HAVING n = (
  SELECT MAX(cnt) FROM
    (SELECT COUNT(*) AS cnt FROM room GROUP BY type)
);`,
    query: `-- Which faculty is qualified to teach the MOST courses?
SELECT f.fname, COUNT(DISTINCT q.cid) AS courses
FROM faculty f JOIN qualification q ON f.fid = q.fid
GROUP BY f.fid, f.fname
HAVING courses = (
  SELECT MAX(c) FROM
    (SELECT COUNT(DISTINCT cid) AS c FROM qualification GROUP BY fid)
);`
  },

  {
    title: "23 · Subquery in HAVING",
    desc: "HAVING filters groups — and its condition can itself be a subquery. This lets you compare a group's aggregate to a dynamically computed value, like 'find students who registered ALL available courses'. The inner query runs first, producing a number that HAVING then compares against.",
    tip: `-- Pattern: HAVING COUNT(...) = (SELECT COUNT(*) FROM ...)
-- Read as: "keep groups whose count equals the subquery result"

SELECT sid, COUNT(DISTINCT cid) AS taken
FROM registration
GROUP BY sid
HAVING taken = (SELECT COUNT(*) FROM course);
-- The subquery (SELECT COUNT(*) FROM course) = 4
-- So this finds students who took all 4 courses`,
    query: `-- Students who registered ALL available courses:
SELECT r.sid, s.sname, COUNT(DISTINCT r.cid) AS courses_taken
FROM registration r
JOIN student s ON r.sid = s.sid
GROUP BY r.sid
HAVING courses_taken = (SELECT COUNT(*) FROM course);

-- Faculty who can teach the SAME number of courses as Prof. Berry (fid=3467):
SELECT fid, COUNT(cid) AS can_teach
FROM qualification
GROUP BY fid
HAVING can_teach = (
  SELECT COUNT(cid) FROM qualification WHERE fid = 3467
);`
  },

  {
    title: "24 · Subquery in FROM (Derived Table)",
    desc: "A subquery in FROM creates a temporary 'derived table'. The outer query treats it exactly like a real table. This is ideal for multi-step problems: compute something complex in the inner query, then filter or join that result in the outer query. The derived table MUST be given an alias.",
    tip: `-- Pattern: SELECT ... FROM (inner query) AS alias WHERE ...
-- The inner query runs FIRST and becomes a temporary table.

-- Step 1: build temp table of course counts per student per semester
SELECT sid, semester, COUNT(DISTINCT cid) AS n
FROM registration GROUP BY sid, semester;

-- Step 2: wrap it to find the max
SELECT sid FROM (
  SELECT sid, semester, COUNT(DISTINCT cid) AS n
  FROM registration GROUP BY sid, semester
) AS t                      -- ← alias is REQUIRED
WHERE n = (SELECT MAX(n) FROM (...) AS t2);`,
    query: `-- Find student(s) who registered the MOST courses in one semester:
SELECT s.sname, t.sid, t.semester, t.n AS max_courses
FROM (
  SELECT sid, semester, COUNT(DISTINCT cid) AS n
  FROM registration
  GROUP BY sid, semester
) AS t
JOIN student s ON s.sid = t.sid
WHERE t.n = (
  SELECT MAX(inner_t.n)
  FROM (
    SELECT COUNT(DISTINCT cid) AS n
    FROM registration
    GROUP BY sid, semester
  ) AS inner_t
);`
  },

  {
    title: "25 · CTE — WITH clause",
    desc: "A Common Table Expression (CTE) names a subquery using WITH, so you can refer to it by name throughout the main query. CTEs make complex queries far more readable than nested subqueries — you define the logic once at the top, then use it cleanly below. CTEs need MySQL 8.0 or later.",
    tip: `-- Pattern: WITH name AS (query), name2 AS (query2) SELECT ...
-- Define as many named sub-results as you need, then use their names.

WITH course_counts AS (
  SELECT sid, COUNT(DISTINCT cid) AS n
  FROM registration GROUP BY sid
)
-- Now use 'course_counts' like a real table:
SELECT s.sname, cc.n
FROM course_counts cc
JOIN student s ON s.sid = cc.sid
ORDER BY cc.n DESC;`,
    query: `-- CTE: find the top-registering student(s) across all semesters
WITH per_semester AS (
  SELECT sid, semester, COUNT(DISTINCT cid) AS n
  FROM registration
  GROUP BY sid, semester
),
peak AS (
  SELECT MAX(n) AS top FROM per_semester
)
SELECT s.sname, ps.sid, ps.semester, ps.n AS courses
FROM per_semester ps
JOIN peak ON ps.n = peak.top
JOIN student s ON s.sid = ps.sid;

-- CTE: for each course, show faculty count AND student count (I-2001)
WITH fac AS (
  SELECT cid, COUNT(*) AS fac_count FROM qualification GROUP BY cid
),
stu AS (
  SELECT cid, COUNT(DISTINCT sid) AS stu_count
  FROM registration WHERE semester = 'I-2001' GROUP BY cid
)
SELECT c.cid, c.cname,
       COALESCE(f.fac_count, 0) AS faculty,
       COALESCE(s.stu_count, 0) AS students
FROM course c
LEFT JOIN fac f ON c.cid = f.cid
LEFT JOIN stu s ON c.cid = s.cid;`
  },

  {
    title: "26 · Correlated Subquery",
    desc: "A correlated subquery references the outer query. It runs once per row of the outer query. Slower but very powerful — can answer questions about individual rows relative to the whole table.",
    tip: `-- Find students whose mark is above average for that course:
SELECT sid, cid, mark
FROM performance p
WHERE mark > (
  SELECT AVG(mark) FROM performance
  WHERE cid = p.cid  -- ← refers to outer query's cid
);`,
    query: `-- Students who scored ABOVE average for their course:
SELECT p.sid, p.cid, p.aid, p.mark
FROM performance p
WHERE p.mark > (
  SELECT AVG(mark)
  FROM performance
  WHERE cid = p.cid AND aid = p.aid
)
ORDER BY p.cid, p.aid;`
  },

  {
    title: "27 · UNION / UNION ALL",
    desc: "UNION stacks the results of two SELECT statements into one result set. UNION removes duplicate rows (slower — it has to check). UNION ALL keeps everything including duplicates (faster). Both require the same number of columns in each SELECT, with compatible data types.",
    tip: `-- UNION removes duplicates (like SELECT DISTINCT on the combined result):
SELECT col FROM table1
UNION
SELECT col FROM table2;

-- UNION ALL keeps ALL rows, including duplicates (usually faster):
SELECT col FROM table1
UNION ALL
SELECT col FROM table2;

-- Rules: same column count, compatible types, ORDER BY goes at the very end`,
    query: `-- UNION: combine student names and faculty names (remove any duplicates)
-- Note: both 'Ama' and 'Dave' appear in both tables!
SELECT sname AS name, 'Student' AS role FROM student
UNION
SELECT fname, 'Faculty' FROM faculty
ORDER BY name;

-- UNION ALL: shows duplicates (Ama appears twice — as student AND faculty)
SELECT sname AS name, 'Student' AS role FROM student
UNION ALL
SELECT fname, 'Faculty' FROM faculty
ORDER BY name;

-- Practical use: all names containing 'a' from both tables
SELECT sname AS name FROM student WHERE LOWER(sname) LIKE '%a%'
UNION
SELECT fname FROM faculty WHERE LOWER(fname) LIKE '%a%';`
  },

  {
    title: "28 · Date Functions",
    desc: "SQL has built-in date functions to pull the year, month or day out of a date column. EXTRACT(YEAR FROM date_col) is the exam syntax; YEAR(), MONTH() and DAY() are shortcuts.",
    tip: `EXTRACT(year  FROM date_qualified)
EXTRACT(month FROM date_qualified)
EXTRACT(day   FROM date_qualified)

YEAR(date_qualified)   -- shortcut`,
    query: `-- Qualifications from 1993 onwards
SELECT fid, cid, date_qualified
FROM qualification
WHERE EXTRACT(year FROM date_qualified) >= 1993;

-- Count qualifications per year:
SELECT YEAR(date_qualified) AS yr,
       COUNT(*) AS count
FROM qualification
GROUP BY yr
ORDER BY yr;

-- Qualifications in September (month = 9):
SELECT fid, cid, date_qualified
FROM qualification
WHERE EXTRACT(month FROM date_qualified) = 9;

-- Faculty qualified for ISM 3112 or ISM 3113 in September:
SELECT fid, cid, date_qualified
FROM qualification
WHERE cid IN ('ISM 3112','ISM 3113')
  AND EXTRACT(month FROM date_qualified) = 9;`
  },

  {
    title: "29 · CASE WHEN & IFNULL",
    desc: "CASE WHEN is SQL's if-then-else — it creates a computed column whose value depends on conditions. IFNULL (MySQL) / COALESCE (standard SQL) returns a fallback value when a column is NULL. Both are used in SELECT to transform data as it's retrieved.",
    tip: `-- CASE WHEN syntax:
CASE
  WHEN condition1 THEN result1
  WHEN condition2 THEN result2
  ELSE fallback
END AS alias_name

-- IFNULL (MySQL only):
IFNULL(expression, value_if_null)

-- COALESCE (standard SQL):
COALESCE(expression, value_if_null)`,
    query: `-- CASE WHEN: assign letter grades based on mark
SELECT sid, cid, mark,
  CASE
    WHEN mark >= 90 THEN 'A'
    WHEN mark >= 80 THEN 'B'
    WHEN mark >= 70 THEN 'C'
    WHEN mark >= 60 THEN 'D'
    ELSE 'F'
  END AS grade
FROM performance
ORDER BY cid, sid;

-- COALESCE: label rooms by size category
SELECT rid, type, capacity,
  CASE
    WHEN capacity >= 40 THEN 'Large'
    WHEN capacity >= 10 THEN 'Medium'
    ELSE 'Small'
  END AS size_category
FROM room
ORDER BY capacity DESC;`
  },

  {
    title: "30 · CREATE TABLE (DDL)",
    desc: "DDL (Data Definition Language) defines the structure of your database. CREATE TABLE specifies columns, their data types, and constraints. Parent tables (no foreign keys) must be created before child tables. Common constraints: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY.",
    tip: `-- Syntax:
CREATE TABLE table_name (
  col1  INT         NOT NULL,
  col2  VARCHAR(15) NOT NULL,
  col3  DATE,
  CONSTRAINT pk_name  PRIMARY KEY (col1),
  CONSTRAINT fk_name  FOREIGN KEY (col2) REFERENCES other_table(col)
);

-- Data types (MySQL / standard SQL):
-- INT / INTEGER    whole numbers
-- DECIMAL(m, d)    m total digits, d after decimal (e.g. 0.30)
-- CHAR(n)          fixed-length string (padded)
-- VARCHAR(n)       variable-length string (up to n chars)
-- DATE             date value in 'YYYY-MM-DD' format`,
    query: `-- Create a parent table (no foreign keys):
CREATE TABLE IF NOT EXISTS club (
  club_id   INTEGER NOT NULL,
  club_name TEXT    NOT NULL UNIQUE,
  max_size  INTEGER,
  CONSTRAINT club_pk PRIMARY KEY (club_id)
);

-- Create a child junction table (foreign keys to student and club):
CREATE TABLE IF NOT EXISTS club_membership (
  sid     INTEGER NOT NULL,
  club_id INTEGER NOT NULL,
  joined  TEXT,
  CONSTRAINT cm_pk  PRIMARY KEY (sid, club_id),
  CONSTRAINT cm_fk1 FOREIGN KEY (sid)     REFERENCES student(sid),
  CONSTRAINT cm_fk2 FOREIGN KEY (club_id) REFERENCES club(club_id)
);

-- Populate and query:
INSERT INTO club VALUES (1,'Coding Club',30),(2,'Chess Club',20);
INSERT INTO club_membership VALUES (38214,1,'2024-01-15');
INSERT INTO club_membership VALUES (54907,1,'2024-01-20');
INSERT INTO club_membership VALUES (54907,2,'2024-02-01');

SELECT s.sname, c.club_name, m.joined
FROM club_membership m
JOIN student s ON s.sid = m.sid
JOIN club    c ON c.club_id = m.club_id
ORDER BY s.sname;`
  },

  {
    title: "31 · ALTER TABLE",
    desc: "ALTER TABLE modifies an existing table's structure without dropping it. In MySQL you can add/drop columns, add/drop constraints, and rename columns. The playground demonstrates adding columns.",
    tip: `ALTER TABLE table ADD   col_name  type [NOT NULL];
ALTER TABLE table DROP  col_name;
ALTER TABLE table ADD   CONSTRAINT name FOREIGN KEY (col) REFERENCES ...;
ALTER TABLE table DROP  FOREIGN KEY constraint_name;

-- Order of creation matters: create parent tables first!
-- STUDENT, COURSE, FACULTY, ROOM, ASSESSMENT  → create first (no FK)
-- REGISTRATION, QUALIFICATION, PERFORMANCE    → create after parents`,
    query: `-- Create a demo table first:
CREATE TABLE IF NOT EXISTS demo_alter (
  id   INTEGER PRIMARY KEY,
  name VARCHAR(20) NOT NULL
);
INSERT INTO demo_alter VALUES (1,'Alpha'),(2,'Beta'),(3,'Gamma');

-- ADD a column:
ALTER TABLE demo_alter ADD COLUMN score INT;
ALTER TABLE demo_alter ADD COLUMN grade CHAR(1);

-- Now populate the new columns:
UPDATE demo_alter SET score = 88, grade = 'B' WHERE id = 1;
UPDATE demo_alter SET score = 95, grade = 'A' WHERE id = 2;
UPDATE demo_alter SET score = 72, grade = 'C' WHERE id = 3;

-- Query the modified table:
SELECT * FROM demo_alter;`
  },

  {
    title: "32 · Stored Procedures (MySQL)",
    desc: "A Stored Procedure is a named, saved block of SQL — like a function in programming. You CREATE it once, then CALL it whenever needed, optionally passing parameters. IN parameters supply input; OUT parameters return results. Multiple statements go inside BEGIN...END and require a temporary delimiter change in MySQL.",
    tip: `-- MySQL: CREATE PROCEDURE
DELIMITER $$
CREATE PROCEDURE GetStudentsByCourse(IN courseid CHAR(8))
BEGIN
  SELECT * FROM registration WHERE cid = courseid;
END$$
DELIMITER ;

-- Call it:
CALL GetStudentsByCourse('ISM 4212');

-- With OUT parameter:
CREATE PROCEDURE CountFaculty(IN courseid CHAR(8), OUT total INT)
  SELECT COUNT(*) INTO total FROM qualification WHERE cid = courseid;

CALL CountFaculty('ISM 3112', @total);
SELECT @total;`,
    query: `DELIMITER $$
CREATE PROCEDURE IF NOT EXISTS GetStudentsByCourse(IN courseid CHAR(8))
BEGIN
  SELECT * FROM registration WHERE cid = courseid;
END$$
DELIMITER ;

CALL GetStudentsByCourse('ISM 4212');`
  },

  {
    title: "33 · Triggers",
    desc: "A Trigger fires AUTOMATICALLY when a specific change (INSERT, UPDATE, or DELETE) occurs on a table — you never call it manually. Use BEFORE to validate/block the change; use AFTER to log it. In the trigger body, NEW.col refers to the incoming row (INSERT/UPDATE) and OLD.col refers to the row before the change (UPDATE/DELETE).",
    tip: `-- MySQL syntax:
DELIMITER $$
CREATE TRIGGER before_registration_insert
BEFORE INSERT ON registration FOR EACH ROW
BEGIN
  IF (SELECT COUNT(*) FROM registration
      WHERE sid=NEW.sid AND semester=NEW.semester) >= 5 THEN
    SIGNAL sqlstate '45000'
      SET message_text = 'Already in 5 courses this semester';
  END IF;
END$$
DELIMITER ;

-- OLD.col = value BEFORE change (UPDATE, DELETE)
-- NEW.col = value AFTER  change (INSERT, UPDATE)`,
    query: `-- STEP 1: Create an audit log table to capture mark changes
CREATE TABLE IF NOT EXISTS perf_audit (
  sid INT, cid CHAR(8), aid INT,
  old_mark INT, new_mark INT, changed_at DATETIME
);

-- STEP 2: Create AFTER UPDATE trigger on performance
DELIMITER $$
CREATE TRIGGER trg_after_perf_update
AFTER UPDATE ON performance FOR EACH ROW
BEGIN
  INSERT INTO perf_audit VALUES (
    OLD.sid, OLD.cid, OLD.aid,
    OLD.mark, NEW.mark, NOW()
  );
END$$
DELIMITER ;

-- STEP 3: Update a mark — trigger fires automatically!
UPDATE performance
SET mark = 100
WHERE sid = 54907 AND cid = 'ISM 4212' AND aid = 1;

-- STEP 4: Inspect the audit log — trigger inserted this row for us
SELECT * FROM perf_audit;

-- STEP 5: Confirm the performance table was updated
SELECT * FROM performance WHERE sid = 54907 AND cid = 'ISM 4212';`
  },

  {
    title: "34 · Equal Join & Not-Equal Join",
    desc: "The classic implicit join: list tables in FROM separated by commas, then link them with WHERE. A Not-Equal Join uses != to intentionally pair DIFFERENT values — great for finding all pairs of distinct items sharing a property.",
    tip: `-- Equal Join (implicit syntax):
FROM table1 a, table2 b WHERE a.key = b.key

-- Not-Equal Join (pair up DIFFERENT rows):
FROM t a, t b WHERE a.id != b.id AND a.id < b.id`,
    query: `-- Equal Join: students and their registered courses
SELECT s.sname, r.cid
FROM student s, registration r
WHERE s.sid = r.sid;

-- Not-Equal Join: every PAIR of different students in the SAME course
-- (a.sid < b.sid avoids duplicates like (A,B) and (B,A))
SELECT r1.sid AS student1, r2.sid AS student2, r1.cid
FROM registration r1, registration r2
WHERE r1.cid = r2.cid
  AND r1.sid != r2.sid
  AND r1.sid < r2.sid;`
  },

  {
    title: "35 · IF() Function",
    desc: "IF(condition, value_if_true, value_if_false) is MySQL's compact two-branch conditional. It's lighter than CASE WHEN for simple yes/no labels.",
    tip: `IF(mark >= 50, 'Pass', 'Fail')
IF(mark IS NULL, 0, mark)
COUNT(IF(mark >= 50, 1, NULL))  -- count only passes`,
    query: `-- Label each mark as Pass or Fail
SELECT sid, cid, mark,
       IF(mark >= 50, 'Pass', 'Fail') AS result
FROM performance;

-- Count passes and fails per course using IF inside COUNT
SELECT cid,
       COUNT(IF(mark >= 50, 1, NULL)) AS passes,
       COUNT(IF(mark <  50, 1, NULL)) AS fails
FROM performance
GROUP BY cid;`
  },

  {
    title: "36 · CURRENT_TIMESTAMP",
    desc: "CURRENT_TIMESTAMP (or NOW()) returns the current date and time in MySQL.",
    tip: `SELECT CURRENT_TIMESTAMP;
SELECT NOW();`,
    query: `-- Get the current timestamp
SELECT CURRENT_TIMESTAMP AS right_now;

-- Insert a row timestamped to right now
CREATE TABLE IF NOT EXISTS demo_log (
  msg TEXT, logged_at TEXT
);
INSERT INTO demo_log VALUES ('Hello from now!', CURRENT_TIMESTAMP);
SELECT * FROM demo_log;`
  },

];

export const SCHEMA = [
  {
    name: 'student',
    icon: '👤',
    cols: [
      { name: 'sid', type: 'INT', pk: true },
      { name: 'sname', type: 'VARCHAR(15)' }
    ]
  },
  {
    name: 'course',
    icon: '📚',
    cols: [
      { name: 'cid', type: 'CHAR(8)', pk: true },
      { name: 'cname', type: 'VARCHAR(15)' }
    ]
  },
  {
    name: 'registration',
    icon: '📝',
    cols: [
      { name: 'sid', type: 'INT', pk: true, fk: 'student' },
      { name: 'cid', type: 'CHAR(8)', pk: true, fk: 'course' },
      { name: 'semester', type: 'CHAR(6)', pk: true }
    ]
  },
  {
    name: 'faculty',
    icon: '🧑‍🏫',
    cols: [
      { name: 'fid', type: 'INT', pk: true },
      { name: 'fname', type: 'VARCHAR(15)' }
    ]
  },
  {
    name: 'qualification',
    icon: '🎓',
    cols: [
      { name: 'fid', type: 'INT', pk: true, fk: 'faculty' },
      { name: 'cid', type: 'CHAR(8)', pk: true, fk: 'course' },
      { name: 'date_qualified', type: 'DATE' }
    ]
  },
  {
    name: 'assessment',
    icon: '📊',
    cols: [
      { name: 'aid', type: 'INT', pk: true },
      { name: 'aname', type: 'VARCHAR(15)' },
      { name: 'weight', type: 'DECIMAL(3,2)' }
    ]
  },
  {
    name: 'performance',
    icon: '📈',
    cols: [
      { name: 'sid', type: 'INT', pk: true, fk: 'student' },
      { name: 'cid', type: 'CHAR(8)', pk: true, fk: 'course' },
      { name: 'aid', type: 'INT', pk: true, fk: 'assessment' },
      { name: 'mark', type: 'INT' }
    ]
  },
  {
    name: 'room',
    icon: '🏫',
    cols: [
      { name: 'rid', type: 'INT', pk: true },
      { name: 'type', type: 'VARCHAR(20)' },
      { name: 'capacity', type: 'INT' }
    ]
  }
];

export const INIT_SQL = `
CREATE TABLE student (sid INT PRIMARY KEY, sname VARCHAR(15));
CREATE TABLE course (cid CHAR(8) PRIMARY KEY, cname VARCHAR(15));
CREATE TABLE registration (sid INT, cid CHAR(8), semester CHAR(6), PRIMARY KEY(sid,cid));
CREATE TABLE faculty (fid INT PRIMARY KEY, fname VARCHAR(15));
CREATE TABLE qualification (fid INT, cid CHAR(8), date_qualified DATE, PRIMARY KEY(fid,cid));
CREATE TABLE assessment (aid INT PRIMARY KEY, aname VARCHAR(15), weight DECIMAL(3,2));
CREATE TABLE performance (sid INT, cid CHAR(8), aid INT, mark INT, PRIMARY KEY(sid,cid,aid));
CREATE TABLE room (rid INT PRIMARY KEY, type VARCHAR(20), capacity INT);

INSERT INTO student VALUES (38214,'Ama'),(54907,'Bob'),(66324,'Clark'),(70542,'Dave'),(15789,'Eme');
INSERT INTO course VALUES ('ISM 3113','Syst Analysis'),('ISM 3112','Syst Design'),('ISM 4212','Database'),('ISM 4930','Networking');
INSERT INTO registration VALUES
(38214,'ISM 4212','I-2001'),(54907,'ISM 4212','I-2001'),(54907,'ISM 4930','I-2001'),
(54907,'ISM 3112','I-2001'),(54907,'ISM 3113','I-2001'),(66324,'ISM 3113','I-2002'),
(66324,'ISM 3112','I-2001'),(70542,'ISM 3112','I-2001'),(70542,'ISM 4212','I-2002');
INSERT INTO faculty VALUES (2143,'Ama'),(3467,'Berry'),(4756,'Coke'),(5123,'Dave'),(1789,'Ester');
INSERT INTO qualification VALUES
(2143,'ISM 3112','1988-09-01'),(2143,'ISM 3113','1988-05-01'),(2143,'ISM 4212','1995-01-01'),
(2143,'ISM 4930','2000-11-25'),(3467,'ISM 4212','1995-06-01'),(3467,'ISM 4930','1996-09-01'),
(4756,'ISM 3113','1991-09-01'),(4756,'ISM 3112','1991-07-01'),(5123,'ISM 3112','1992-06-01');
INSERT INTO assessment VALUES (1,'Midterm Exam',0.3),(2,'Final Exam',0.4),(3,'Project',0.3);
INSERT INTO room VALUES
(1,'meeting room',6),(2,'class room',20),(3,'class room',20),(4,'meeting room',3),
(5,'class room',40),(6,'seminar room',50),(7,'seminar room',70),(8,'meeting room',3),(9,'study room',2);
INSERT INTO performance VALUES
(38214,'ISM 4212',1,64),(38214,'ISM 4212',2,79),(38214,'ISM 4212',3,80),
(54907,'ISM 4212',1,92),(54907,'ISM 4212',2,89),(54907,'ISM 4212',3,94),
(54907,'ISM 4930',1,60),(54907,'ISM 4930',2,72),(54907,'ISM 4930',3,68),
(54907,'ISM 3112',1,54),(54907,'ISM 3112',2,61),(54907,'ISM 3112',3,70),
(54907,'ISM 3113',1,88),(54907,'ISM 3113',2,93),(54907,'ISM 3113',3,98),
(66324,'ISM 3113',1,78),(66324,'ISM 3113',2,82),(66324,'ISM 3113',3,66),
(66324,'ISM 3112',1,67),(66324,'ISM 3112',2,72),(66324,'ISM 3112',3,70),
(70542,'ISM 3112',1,68),(70542,'ISM 3112',2,77),(70542,'ISM 3112',3,74),
(70542,'ISM 4212',1,84),(70542,'ISM 4212',2,78),(70542,'ISM 4212',3,65);
`;

export const THEORY = [
  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'Relational Databases',
    subtitle: 'Before writing a single line of SQL, understand what you\'re actually talking to.',
    practiceLesson: 0,
    tryButtons: [{label:'▶ Browse the student table', lessonIdx:0}],
    html: `
<div class="t-section">
  <div class="t-h2">What is a Table?</div>
  <p class="t-p">A relational database stores data in <strong>tables</strong> — like a spreadsheet with strict rules. Each table has a fixed set of <strong>columns</strong> (the structure) and any number of <strong>rows</strong> (the data).</p>
  <div class="tables-side-by-side">
    <div class="t-table-wrap">
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;font-weight:700;">student</div>
      <table class="t-mini-table">
        <tr><th>sid</th><th>sname</th></tr>
        <tr><td>38214</td><td>Ama</td></tr>
        <tr><td>54907</td><td>Bob</td></tr>
        <tr><td>66324</td><td>Clark</td></tr>
      </table>
    </div>
    <div class="t-table-wrap">
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;font-weight:700;">course</div>
      <table class="t-mini-table">
        <tr><th>cid</th><th>cname</th></tr>
        <tr><td>ISM 4212</td><td>Database</td></tr>
        <tr><td>ISM 4930</td><td>Networking</td></tr>
        <tr><td>ISM 3112</td><td>Syst Design</td></tr>
      </table>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Primary Keys</div>
  <p class="t-p">Every table needs a way to uniquely identify each row. This is the <strong>Primary Key (PK)</strong>. No two rows can have the same PK value, and it can never be NULL.</p>
  <ul class="t-rule-list">
    <li><code>student.sid</code> — each student has a unique ID number</li>
    <li><code>course.cid</code> — each course has a unique course code</li>
    <li><code>registration(sid, cid)</code> — <strong>composite PK</strong>: both columns together make it unique</li>
  </ul>
  <div class="t-callout info">💡 <strong>Composite Primary Key:</strong> The <code>registration</code> table uses <em>two</em> columns as its PK. One student can register for many courses, and one course can have many students — but a specific student-course pair must be unique.</div>
</div>

<div class="t-section">
  <div class="t-h2">Foreign Keys — How Tables Link</div>
  <p class="t-p">A <strong>Foreign Key (FK)</strong> is a column whose value must match an existing Primary Key in another table. This is what makes a database <em>relational</em> — tables are connected.</p>
  <div class="t-code">
    <div class="t-code-header">The link between registration and student</div>
    <div class="t-code-body"><span class="sql-cmt">-- registration.sid must exist in student.sid</span>
<span class="sql-cmt">-- You cannot register a student who doesn't exist!</span>

registration.sid  <span class="sql-alias">→</span>  student.sid    <span class="sql-cmt">(FK → PK)</span>
registration.cid  <span class="sql-alias">→</span>  course.cid     <span class="sql-cmt">(FK → PK)</span></div>
  </div>
  <div class="t-callout warn">⚠️ <strong>Referential Integrity:</strong> The database enforces these links. If you try to insert a registration for a student ID that doesn't exist in the student table, the database will reject it.</div>
</div>

<div class="t-section">
  <div class="t-h2">The University Schema</div>
  <p class="t-p">Your practice database has 8 tables. Here's how they all connect:</p>
  <div class="t-code">
    <div class="t-code-header">Relationship map</div>
    <div class="t-code-body">student ──────────── registration ──────────── course
   (sid)      sid↗     ↖cid      (cid)
                            │
                       qualification ─── faculty
                       (fid, cid)         (fid)

performance(sid, cid, aid) links to student, course, AND assessment
room is standalone (no FK relationships)</div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'SQL Execution Order',
    subtitle: 'SQL does NOT run in the order you write it. Understanding this is the #1 key to writing correct queries.',
    practiceLesson: 11,
    tryButtons: [{label:'▶ Try GROUP BY query', lessonIdx:11}, {label:'▶ Try HAVING filter', lessonIdx:12}],
    html: `
<div class="t-section">
  <div class="t-h2">The Order You Write vs The Order SQL Runs</div>
  <p class="t-p">You write SQL in this order: <code>SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY</code></p>
  <p class="t-p">But the database engine processes it in a completely different order:</p>
  <div class="exec-order">
    <div class="exec-step">
      <div class="exec-step-left"><div class="exec-num" style="background:rgba(88,166,255,0.2);color:var(--accent)">1</div><div class="exec-line"></div></div>
      <div class="exec-body"><div class="exec-clause" style="color:var(--accent)">FROM / JOIN</div><div class="exec-desc">Load the table(s) into memory. If there's a JOIN, combine the tables first into one big working set.</div></div>
    </div>
    <div class="exec-step">
      <div class="exec-step-left"><div class="exec-num" style="background:rgba(255,123,114,0.2);color:var(--orange)">2</div><div class="exec-line"></div></div>
      <div class="exec-body"><div class="exec-clause" style="color:var(--orange)">WHERE</div><div class="exec-desc">Filter individual rows. Rows that don't match the condition are discarded before anything else happens.</div></div>
    </div>
    <div class="exec-step">
      <div class="exec-step-left"><div class="exec-num" style="background:rgba(210,153,34,0.2);color:var(--yellow)">3</div><div class="exec-line"></div></div>
      <div class="exec-body"><div class="exec-clause" style="color:var(--yellow)">GROUP BY</div><div class="exec-desc">Collapse rows into groups. Each unique combination of GROUP BY columns becomes one group.</div></div>
    </div>
    <div class="exec-step">
      <div class="exec-step-left"><div class="exec-num" style="background:rgba(248,81,73,0.2);color:var(--red)">4</div><div class="exec-line"></div></div>
      <div class="exec-body"><div class="exec-clause" style="color:var(--red)">HAVING</div><div class="exec-desc">Filter groups (not rows). Groups that don't match are discarded.</div></div>
    </div>
    <div class="exec-step">
      <div class="exec-step-left"><div class="exec-num" style="background:rgba(188,140,255,0.2);color:var(--purple)">5</div><div class="exec-line"></div></div>
      <div class="exec-body"><div class="exec-clause" style="color:var(--purple)">SELECT</div><div class="exec-desc">Compute and choose which columns to output. Aggregate functions like MAX() and COUNT() run HERE.</div></div>
    </div>
    <div class="exec-step">
      <div class="exec-step-left"><div class="exec-num" style="background:rgba(63,185,80,0.2);color:var(--green)">6</div></div>
      <div class="exec-body"><div class="exec-clause" style="color:var(--green)">ORDER BY</div><div class="exec-desc">Sort the final result set. This is the very last thing that happens.</div></div>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Why This Matters — A Real Example</div>
  <p class="t-p">Trace this query step by step:</p>
  <div class="t-code">
    <div class="t-code-header">SQL</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid, <span class="sql-fn">MAX</span>(mark) <span class="sql-kw">AS</span> best_mark
<span class="sql-kw">FROM</span> performance
<span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> <span class="sql-str">'ISM 4212'</span>
<span class="sql-kw">GROUP BY</span> sid
<span class="sql-kw">HAVING</span> best_mark <span class="sql-kw">>=</span> <span class="sql-num">80</span>
<span class="sql-kw">ORDER BY</span> best_mark <span class="sql-kw">DESC</span>;</div>
  </div>
  <ul class="t-rule-list">
    <li><strong>Step 1 — FROM:</strong> Load all rows from the <code>performance</code> table (27 rows)</li>
    <li><strong>Step 2 — WHERE:</strong> Keep only rows where <code>cid = 'ISM 4212'</code> → 9 rows survive</li>
    <li><strong>Step 3 — GROUP BY:</strong> Group those 9 rows by <code>sid</code> → creates 3 groups</li>
    <li><strong>Step 4 — HAVING:</strong> Discard groups where best mark &lt; 80</li>
    <li><strong>Step 5 — SELECT:</strong> For each surviving group, compute <code>MAX(mark)</code></li>
    <li><strong>Step 6 — ORDER BY:</strong> Sort the final output descending</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">The #1 Mistake This Causes</div>
  <div class="t-callout danger">❌ <strong>You cannot use a SELECT alias in WHERE</strong> — because WHERE runs BEFORE SELECT!
<br><br>
<code>SELECT mark * 0.5 AS half_mark FROM performance WHERE half_mark > 40</code>
<br>— This fails because <code>half_mark</code> doesn't exist yet when WHERE runs.</div>
  <div class="t-callout success">✅ <strong>You CAN use a SELECT alias in HAVING and ORDER BY</strong> — because those run after SELECT.</div>
</div>`
  },

  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'Understanding NULL',
    subtitle: 'NULL is the most misunderstood concept in SQL. It doesn\'t mean zero, empty, or false — it means unknown.',
    practiceLesson: 10,
    tryButtons: [{label:'▶ See NULLs in LEFT JOIN', lessonIdx:14}],
    html: `
<div class="t-section">
  <div class="t-h2">NULL means "Unknown"</div>
  <p class="t-p">NULL is a special marker that means "this value is absent or unknown." It is <em>not</em> the number 0, it is <em>not</em> an empty string, and it is not false. It is the absence of a value.</p>
  <div class="t-callout warn">⚠️ <strong>NULL ≠ 0 and NULL ≠ '' (empty string)</strong><br>These are all different: NULL (unknown), 0 (the number zero), '' (a string with no characters).</div>
</div>

<div class="t-section">
  <div class="t-h2">Three-Valued Logic</div>
  <p class="t-p">Normally logic is binary: TRUE or FALSE. SQL uses <strong>three-valued logic</strong>: TRUE, FALSE, or <strong>UNKNOWN</strong>. Any comparison involving NULL produces UNKNOWN — not TRUE, not FALSE.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Expression</th><th>Result</th><th>Why</th></tr>
      <tr><td>NULL = NULL</td><td style="color:var(--yellow)">UNKNOWN</td><td style="color:var(--muted)">Can't compare two unknowns</td></tr>
      <tr><td>NULL = 5</td><td style="color:var(--yellow)">UNKNOWN</td><td style="color:var(--muted)">Unknown vs 5 → unknown</td></tr>
      <tr><td>NULL &lt;&gt; 5</td><td style="color:var(--yellow)">UNKNOWN</td><td style="color:var(--muted)">Still unknown</td></tr>
      <tr><td>NULL > 0</td><td style="color:var(--yellow)">UNKNOWN</td><td style="color:var(--muted)">Unknown cannot be compared</td></tr>
      <tr><td>IS NULL</td><td style="color:var(--green)">TRUE</td><td style="color:var(--muted)">The correct way to test for NULL</td></tr>
    </table>
  </div>
  <div class="t-callout danger">❌ <strong>WHERE sid = NULL</strong> — this never finds anything! UNKNOWN is treated like FALSE by WHERE.<br><br>
✅ <strong>WHERE sid IS NULL</strong> — this is the correct syntax.</div>
</div>

<div class="t-section">
  <div class="t-h2">NULLs and Aggregate Functions</div>
  <p class="t-p">Aggregate functions have a specific rule: <strong>all aggregates except COUNT(*) silently ignore NULLs</strong>.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Function</th><th>NULLs</th><th>Behaviour</th></tr>
      <tr><td>COUNT(*)</td><td style="color:var(--green)">Counted</td><td style="color:var(--muted)">Counts all rows, including those with NULLs</td></tr>
      <tr><td>COUNT(col)</td><td style="color:var(--red)">Ignored</td><td style="color:var(--muted)">Only counts non-NULL values in that column</td></tr>
      <tr><td>SUM, AVG, MIN, MAX</td><td style="color:var(--red)">Ignored</td><td style="color:var(--muted)">NULLs are excluded from the calculation</td></tr>
    </table>
  </div>
  <div class="t-callout info">💡 <strong>AVG pitfall:</strong> If a column has 5 rows but 2 are NULL, <code>AVG(col)</code> divides by 3 (not 5). This can produce a higher average than you expect!</div>
</div>

<div class="t-section">
  <div class="t-h2">NULLs in LEFT JOIN Results</div>
  <p class="t-p">When a LEFT JOIN finds no matching row on the right side, it fills all the right-side columns with <strong>NULL</strong>. This is how you can detect "faculty with no qualifications" — their qualification columns will be NULL.</p>
  <div class="t-code">
    <div class="t-code-header">Finding rows with no match (anti-join pattern)</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> f.fname
<span class="sql-kw">FROM</span> faculty f
<span class="sql-kw">LEFT JOIN</span> qualification q <span class="sql-kw">ON</span> f.fid <span class="sql-kw">=</span> q.fid
<span class="sql-kw">WHERE</span> q.fid <span class="sql-kw">IS NULL</span>;  <span class="sql-cmt">-- no qualification rows matched</span></div>
  </div>
</div>`
  },

  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'WHERE Clause Logic',
    subtitle: 'WHERE is your filter. Knowing all its operators and how they combine is essential.',
    practiceLesson: 2,
    tryButtons: [{label:'▶ Try WHERE filter', lessonIdx:3}, {label:'▶ Try LIKE pattern', lessonIdx:4}],
    html: `
<div class="t-section">
  <div class="t-h2">Comparison Operators</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Operator</th><th>Meaning</th><th>Example</th></tr>
      <tr><td>=</td><td style="color:var(--muted)">Equal to</td><td><code style="color:var(--accent);font-family:monospace">sid = 54907</code></td></tr>
      <tr><td>&lt;&gt; or !=</td><td style="color:var(--muted)">Not equal to</td><td><code style="color:var(--accent);font-family:monospace">cid &lt;&gt; 'ISM 4212'</code></td></tr>
      <tr><td>&lt; / &gt;</td><td style="color:var(--muted)">Less / Greater than</td><td><code style="color:var(--accent);font-family:monospace">capacity &gt; 20</code></td></tr>
      <tr><td>&lt;= / &gt;=</td><td style="color:var(--muted)">Less/Greater or equal</td><td><code style="color:var(--accent);font-family:monospace">mark &gt;= 70</code></td></tr>
      <tr><td>BETWEEN a AND b</td><td style="color:var(--muted)">Inclusive range</td><td><code style="color:var(--accent);font-family:monospace">mark BETWEEN 60 AND 80</code></td></tr>
      <tr><td>IN (list)</td><td style="color:var(--muted)">Matches any value in list</td><td><code style="color:var(--accent);font-family:monospace">type IN ('class room','seminar room')</code></td></tr>
      <tr><td>LIKE pattern</td><td style="color:var(--muted)">Pattern matching</td><td><code style="color:var(--accent);font-family:monospace">sname LIKE 'A%'</code></td></tr>
      <tr><td>IS NULL / IS NOT NULL</td><td style="color:var(--muted)">NULL check</td><td><code style="color:var(--accent);font-family:monospace">mark IS NOT NULL</code></td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">LIKE Wildcards</div>
  <p class="t-p">LIKE uses two special characters for pattern matching:</p>
  <ul class="t-rule-list">
    <li><code>%</code> — matches <strong>any sequence</strong> of characters (including zero characters)</li>
    <li><code>_</code> — matches <strong>exactly one</strong> character</li>
  </ul>
  <div class="t-code">
    <div class="t-code-header">LIKE pattern examples</div>
    <div class="t-code-body"><span class="sql-str">'A%'</span>     <span class="sql-cmt">→  starts with A: "Ama", "Amy", "Alex"</span>
<span class="sql-str">'%a%'</span>   <span class="sql-cmt">→  contains 'a' anywhere: "Ama", "Clark", "Dave"</span>
<span class="sql-str">'%y'</span>     <span class="sql-cmt">→  ends with y: "Berry", "Murray"</span>
<span class="sql-str">'ISM%'</span>  <span class="sql-cmt">→  starts with ISM: "ISM 4212", "ISM 3112"</span>
<span class="sql-str">'___'</span>    <span class="sql-cmt">→  exactly 3 characters: "Ama", "Bob"</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Combining Conditions: AND / OR / NOT</div>
  <p class="t-p">You can combine multiple conditions. <code>AND</code> requires both to be true. <code>OR</code> requires at least one to be true. <code>NOT</code> flips the condition.</p>
  <div class="t-callout warn">⚠️ <strong>AND has higher precedence than OR.</strong> This means <code>A OR B AND C</code> is read as <code>A OR (B AND C)</code>, not <code>(A OR B) AND C</code>. Always use parentheses when mixing AND and OR to be explicit.</div>
  <div class="t-code">
    <div class="t-code-header">AND / OR precedence</div>
    <div class="t-code-body"><span class="sql-cmt">-- These two queries are DIFFERENT:</span>
<span class="sql-kw">WHERE</span> capacity <span class="sql-kw">>=</span> <span class="sql-num">20</span> <span class="sql-kw">OR</span> type <span class="sql-kw">=</span> <span class="sql-str">'meeting room'</span> <span class="sql-kw">AND</span> capacity <span class="sql-kw">>=</span> <span class="sql-num">5</span>
<span class="sql-cmt">-- ↑ AND runs first, then OR — probably not what you meant!</span>

<span class="sql-kw">WHERE</span> (capacity <span class="sql-kw">>=</span> <span class="sql-num">20</span> <span class="sql-kw">OR</span> type <span class="sql-kw">=</span> <span class="sql-str">'meeting room'</span>) <span class="sql-kw">AND</span> capacity <span class="sql-kw">>=</span> <span class="sql-num">5</span>
<span class="sql-cmt">-- ↑ Parentheses make the intent clear</span></div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'Aggregate Functions',
    subtitle: 'Aggregates collapse many rows into a single value. Know their exact rules to avoid surprises.',
    practiceLesson: 10,
    tryButtons: [{label:'▶ Try COUNT', lessonIdx:9}, {label:'▶ Try MIN / MAX / AVG', lessonIdx:10}],
    html: `
<div class="t-section">
  <div class="t-h2">The Five Core Aggregates</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Function</th><th>What it returns</th><th>Ignores NULLs?</th></tr>
      <tr><td><code style="color:var(--func)">COUNT(*)</code></td><td style="color:var(--muted)">Number of rows (including NULLs)</td><td style="color:var(--red)">No</td></tr>
      <tr><td><code style="color:var(--func)">COUNT(col)</code></td><td style="color:var(--muted)">Number of non-NULL values in column</td><td style="color:var(--green)">Yes</td></tr>
      <tr><td><code style="color:var(--func)">SUM(col)</code></td><td style="color:var(--muted)">Total of all values</td><td style="color:var(--green)">Yes</td></tr>
      <tr><td><code style="color:var(--func)">AVG(col)</code></td><td style="color:var(--muted)">Average (sum ÷ non-null count)</td><td style="color:var(--green)">Yes</td></tr>
      <tr><td><code style="color:var(--func)">MIN(col)</code></td><td style="color:var(--muted)">Smallest value</td><td style="color:var(--green)">Yes</td></tr>
      <tr><td><code style="color:var(--func)">MAX(col)</code></td><td style="color:var(--muted)">Largest value</td><td style="color:var(--green)">Yes</td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">COUNT(*) vs COUNT(col) vs COUNT(DISTINCT col)</div>
  <div class="t-code">
    <div class="t-code-header">Three different COUNT behaviours</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span>
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>),             <span class="sql-cmt">-- total rows: 9 (includes all registrations)</span>
  <span class="sql-fn">COUNT</span>(sid),          <span class="sql-cmt">-- non-NULL sid values: also 9 here</span>
  <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> sid)  <span class="sql-cmt">-- unique students who registered: 4</span>
<span class="sql-kw">FROM</span> registration;</div>
  </div>
  <div class="t-callout info">💡 Use <code>COUNT(DISTINCT col)</code> when you want to know how many <em>unique</em> values appear, not how many rows exist.</div>
</div>

<div class="t-section">
  <div class="t-h2">The Golden Rule: No Mixing</div>
  <p class="t-p">You <strong>cannot</strong> mix an aggregate function with a plain column in SELECT — unless the plain column is in your GROUP BY clause.</p>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--red)">❌ Illegal</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> sid, <span class="sql-fn">MAX</span>(mark)
<span class="sql-kw">FROM</span> performance;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">sid isn't grouped — which sid should appear?</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">✅ Legal</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> sid, <span class="sql-fn">MAX</span>(mark)
<span class="sql-kw">FROM</span> performance
<span class="sql-kw">GROUP BY</span> sid;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Now each sid gets its own MAX</p>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Weighted Average — A Real Use Case</div>
  <p class="t-p">Your database has assessments with weights (Midterm 30%, Final 40%, Project 30%). To calculate a student's final grade, you use <code>SUM(weight × mark)</code> — a weighted sum:</p>
  <div class="t-code">
    <div class="t-code-header">Final grade calculation</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> p.sid, p.cid,
       <span class="sql-fn">ROUND</span>(<span class="sql-fn">SUM</span>(a.weight <span class="sql-kw">*</span> p.mark), <span class="sql-num">2</span>) <span class="sql-kw">AS</span> final_grade
<span class="sql-kw">FROM</span> performance p
<span class="sql-kw">JOIN</span> assessment a <span class="sql-kw">ON</span> p.aid <span class="sql-kw">=</span> a.aid
<span class="sql-kw">GROUP BY</span> p.sid, p.cid;

<span class="sql-cmt">-- For Bob (54907) in Database (ISM 4212):</span>
<span class="sql-cmt">-- Midterm: 0.30 × 92 = 27.6</span>
<span class="sql-cmt">-- Final:   0.40 × 89 = 35.6</span>
<span class="sql-cmt">-- Project: 0.30 × 94 = 28.2</span>
<span class="sql-cmt">-- Total:              = 91.4</span></div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'GROUP BY Mechanics',
    subtitle: 'GROUP BY is how you compute statistics "per group". Visualise it as sorting rows into piles.',
    practiceLesson: 11,
    tryButtons: [{label:'▶ Try GROUP BY', lessonIdx:11}],
    html: `
<div class="t-section">
  <div class="t-h2">The "Pile" Mental Model</div>
  <p class="t-p">When GROUP BY runs, imagine the database physically sorting all rows into separate piles — one pile per unique value of the GROUP BY column(s). Then aggregate functions run <em>inside each pile</em>.</p>
  <div class="t-table-wrap">
    <div style="font-size:12px;color:var(--muted);margin-bottom:8px">performance table → GROUP BY sid → 4 piles</div>
    <table class="t-mini-table">
      <tr><th>sid</th><th>cid</th><th>mark</th><th style="color:var(--yellow)">→ pile</th></tr>
      <tr class="highlight-row"><td>38214</td><td>ISM 4212</td><td>64</td><td style="color:var(--yellow)">pile A</td></tr>
      <tr class="highlight-row"><td>38214</td><td>ISM 4212</td><td>79</td><td style="color:var(--yellow)">pile A</td></tr>
      <tr><td>54907</td><td>ISM 4212</td><td>92</td><td style="color:var(--orange)">pile B</td></tr>
      <tr><td>54907</td><td>ISM 4212</td><td>89</td><td style="color:var(--orange)">pile B</td></tr>
      <tr><td>66324</td><td>ISM 3113</td><td>78</td><td style="color:var(--purple)">pile C</td></tr>
      <tr><td>66324</td><td>ISM 3113</td><td>82</td><td style="color:var(--purple)">pile C</td></tr>
    </table>
  </div>
  <p class="t-p">After grouping, each pile becomes <em>one output row</em>. The aggregate functions (<code>MAX</code>, <code>COUNT</code>, etc.) summarise each pile into a single number.</p>
</div>

<div class="t-section">
  <div class="t-h2">The SELECT Restriction</div>
  <p class="t-p">Once rows are grouped into piles, each pile is represented as <em>one row</em>. Any column in SELECT must either:</p>
  <ul class="t-rule-list">
    <li>Be in the <strong>GROUP BY list</strong> (same value for all rows in the pile), or</li>
    <li>Be wrapped in an <strong>aggregate function</strong> (e.g., MAX, COUNT, SUM)</li>
  </ul>
  <div class="t-callout danger">❌ <strong>Why can't you SELECT a non-grouped column?</strong><br>If you group by <code>sid</code>, each pile contains multiple <code>cid</code> values. The database can't pick just one cid to display — there's no right answer!</div>
</div>

<div class="t-section">
  <div class="t-h2">Multi-Column GROUP BY</div>
  <p class="t-p">You can GROUP BY multiple columns. A new pile is created for each <em>unique combination</em> of all the GROUP BY columns.</p>
  <div class="t-code">
    <div class="t-code-header">GROUP BY two columns</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid, cid, <span class="sql-fn">SUM</span>(a.weight <span class="sql-kw">*</span> p.mark) <span class="sql-kw">AS</span> final
<span class="sql-kw">FROM</span> performance p
<span class="sql-kw">JOIN</span> assessment a <span class="sql-kw">ON</span> p.aid <span class="sql-kw">=</span> a.aid
<span class="sql-kw">GROUP BY</span> sid, cid;   <span class="sql-cmt">-- one row per student-course combination</span>

<span class="sql-cmt">-- Bob (54907) taking 4 courses → 4 output rows</span>
<span class="sql-cmt">-- Ama (38214) taking 1 course  → 1 output row</span></div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'HAVING vs WHERE',
    subtitle: 'They both filter — but at completely different stages. WHERE filters rows. HAVING filters groups.',
    practiceLesson: 12,
    tryButtons: [{label:'▶ Try HAVING', lessonIdx:12}],
    html: `
<div class="t-section">
  <div class="t-h2">The Core Distinction</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">WHERE</div>
      <p style="font-size:13px;color:var(--muted);margin-bottom:10px;line-height:1.6">Runs in <strong style="color:var(--text)">Step 2</strong> — before grouping. Filters individual rows from the raw table.</p>
      <ul class="t-rule-list">
        <li>Works on raw column values</li>
        <li>Cannot reference aggregate functions</li>
        <li>Reduces rows before grouping</li>
      </ul>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--red)">HAVING</div>
      <p style="font-size:13px;color:var(--muted);margin-bottom:10px;line-height:1.6">Runs in <strong style="color:var(--text)">Step 4</strong> — after grouping. Filters entire groups based on aggregate results.</p>
      <ul class="t-rule-list">
        <li>Works on group-level results</li>
        <li>Can reference aggregate functions</li>
        <li>Reduces groups after grouping</li>
      </ul>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Using Both Together</div>
  <p class="t-p">WHERE and HAVING can appear in the same query, doing different things:</p>
  <div class="t-code">
    <div class="t-code-header">WHERE filters rows first, HAVING filters groups second</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid, <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> cid) <span class="sql-kw">AS</span> num_courses
<span class="sql-kw">FROM</span> registration
<span class="sql-kw">WHERE</span> semester <span class="sql-kw">=</span> <span class="sql-str">'I-2001'</span>      <span class="sql-cmt">-- Step 2: only look at semester I-2001</span>
<span class="sql-kw">GROUP BY</span> sid                       <span class="sql-cmt">-- Step 3: group by student</span>
<span class="sql-kw">HAVING</span> num_courses <span class="sql-kw">>=</span> <span class="sql-num">2</span>;          <span class="sql-cmt">-- Step 4: only students in 2+ courses</span></div>
  </div>
  <p class="t-p">Execution trace:</p>
  <ul class="t-rule-list">
    <li>WHERE removes rows from other semesters first</li>
    <li>GROUP BY groups the remaining I-2001 rows by sid</li>
    <li>COUNT runs per group</li>
    <li>HAVING removes groups (students) with fewer than 2 courses</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">The Classic Mistake</div>
  <div class="t-callout danger">❌ <strong>You cannot use an aggregate in WHERE</strong><br><code>WHERE COUNT(*) > 2</code> — this fails! COUNT() hasn't run yet when WHERE executes. Use HAVING instead.</div>
  <div class="t-callout warn">⚠️ <strong>Prefer WHERE over HAVING when possible.</strong><br>If a condition doesn't involve aggregates, put it in WHERE — it filters before grouping, which is faster (fewer rows to group).</div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'How JOINs Work',
    subtitle: 'JOINs combine rows from two tables. The engine compares every row in one table against every row in the other — then keeps only the pairs that match.',
    practiceLesson: 13,
    tryButtons: [{label:'▶ Try INNER JOIN', lessonIdx:13}],
    html: `
<div class="t-section">
  <div class="t-h2">The Cartesian Product (What Happens Internally)</div>
  <p class="t-p">Before filtering, a JOIN creates a <strong>Cartesian product</strong> — every row in table A is paired with every row in table B. With 5 students and 9 registrations, that's 45 raw combinations.</p>
  <div class="t-callout info">💡 Then the <strong>ON condition</strong> acts as a filter: it keeps only the pairs where <code>s.sid = r.sid</code>. This is what "matching" means in a JOIN.</div>
</div>

<div class="t-section">
  <div class="t-h2">Reading a JOIN</div>
  <div class="t-code">
    <div class="t-code-header">Anatomy of a JOIN</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> <span class="sql-alias">s</span>.sname, <span class="sql-alias">r</span>.cid, <span class="sql-alias">r</span>.semester
<span class="sql-kw">FROM</span>   <span class="sql-tbl">student</span>      <span class="sql-kw">AS</span> <span class="sql-alias">s</span>     <span class="sql-cmt">← left table, alias 's'</span>
<span class="sql-kw">INNER JOIN</span> <span class="sql-tbl">registration</span> <span class="sql-kw">AS</span> <span class="sql-alias">r</span>     <span class="sql-cmt">← right table, alias 'r'</span>
<span class="sql-kw">ON</span> <span class="sql-alias">s</span>.sid <span class="sql-kw">=</span> <span class="sql-alias">r</span>.sid;               <span class="sql-cmt">← the bridge: match on this column</span></div>
  </div>
  <ul class="t-rule-list">
    <li><strong>Aliases</strong> (<code>s</code>, <code>r</code>) are shorthand — they make long queries readable and disambiguate columns that appear in both tables</li>
    <li><strong>ON clause</strong> — almost always matches a foreign key to its primary key</li>
    <li><strong>Prefix columns</strong> with <code>alias.</code> when both tables have a column of the same name (e.g., <code>s.sid</code> vs <code>r.sid</code>)</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Chaining Multiple JOINs</div>
  <p class="t-p">Each JOIN adds a new table to the working set. The result of the first JOIN becomes the "left side" for the second JOIN:</p>
  <div class="t-code">
    <div class="t-code-header">Three-table JOIN</div>
    <div class="t-code-body"><span class="sql-kw">FROM</span>   <span class="sql-tbl">student</span>      <span class="sql-alias">s</span>
<span class="sql-kw">JOIN</span>   <span class="sql-tbl">registration</span> <span class="sql-alias">r</span>  <span class="sql-kw">ON</span> <span class="sql-alias">s</span>.sid <span class="sql-kw">=</span> <span class="sql-alias">r</span>.sid   <span class="sql-cmt">← combines student + registration</span>
<span class="sql-kw">JOIN</span>   <span class="sql-tbl">course</span>       <span class="sql-alias">c</span>  <span class="sql-kw">ON</span> <span class="sql-alias">r</span>.cid <span class="sql-kw">=</span> <span class="sql-alias">c</span>.cid   <span class="sql-cmt">← adds course to the mix</span>

<span class="sql-cmt">-- Now you can SELECT from any of the 3 tables:</span>
<span class="sql-kw">SELECT</span> <span class="sql-alias">s</span>.sname, <span class="sql-alias">c</span>.cname, <span class="sql-alias">r</span>.semester</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Filtering: ON vs WHERE</div>
  <p class="t-p">For INNER JOINs, conditions in ON and WHERE produce the same result — but conceptually they mean different things:</p>
  <ul class="t-rule-list">
    <li><strong>ON</strong> — defines <em>how</em> to join (what columns link the tables). Keep join conditions here.</li>
    <li><strong>WHERE</strong> — filters the joined result. Keep business filters here.</li>
  </ul>
  <div class="t-callout warn">⚠️ For LEFT JOINs, the difference matters! Putting a condition in WHERE can turn a LEFT JOIN into an INNER JOIN by filtering out the NULL rows.</div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'INNER vs LEFT / RIGHT JOIN',
    subtitle: 'INNER JOIN keeps only matched rows. LEFT JOIN keeps all left rows. RIGHT JOIN keeps all right rows — and is always rewritable as a LEFT JOIN.',
    practiceLesson: 14,
    tryButtons: [{label:'▶ Try INNER JOIN', lessonIdx:13}, {label:'▶ Try LEFT JOIN', lessonIdx:14}, {label:'▶ Try RIGHT JOIN', lessonIdx:15}],
    html: `
<div class="t-section">
  <div class="t-h2">Visual Comparison</div>
  <div class="join-diagram">
    <div class="join-card">
      <div class="join-card-title">INNER JOIN</div>
      <div style="text-align:center;padding:10px 0;font-size:28px">🔵⬤🟠</div>
      <div class="join-card-desc"><strong>Keeps:</strong> Only rows with a match in BOTH tables. Students with no registrations vanish. Registrations with no student vanish.</div>
    </div>
    <div class="join-card">
      <div class="join-card-title">LEFT JOIN</div>
      <div style="text-align:center;padding:10px 0;font-size:28px">🔵🔵⬤🟠</div>
      <div class="join-card-desc"><strong>Keeps:</strong> ALL rows from the LEFT table. Right-side columns are NULL where there's no match. Unregistered students still appear.</div>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Side-by-Side Example</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">INNER JOIN</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> f.fname, q.cid
<span class="sql-kw">FROM</span> faculty f
<span class="sql-kw">INNER JOIN</span> qualification q
  <span class="sql-kw">ON</span> f.fid <span class="sql-kw">=</span> q.fid;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Only faculty who teach something. Ester (1789) is missing — she has no qualifications.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--orange)">LEFT JOIN</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> f.fname, q.cid
<span class="sql-kw">FROM</span> faculty f
<span class="sql-kw">LEFT JOIN</span> qualification q
  <span class="sql-kw">ON</span> f.fid <span class="sql-kw">=</span> q.fid;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">All faculty appear. Ester's cid is NULL — she's still in the result, showing she teaches nothing.</p>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">The "Who Has Nothing" Pattern</div>
  <p class="t-p">LEFT JOIN + IS NULL is a classic pattern to find things that have <em>no</em> related records:</p>
  <div class="t-code">
    <div class="t-code-header">Find students with NO registrations</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> s.sname
<span class="sql-kw">FROM</span> student s
<span class="sql-kw">LEFT JOIN</span> registration r <span class="sql-kw">ON</span> s.sid <span class="sql-kw">=</span> r.sid
<span class="sql-kw">WHERE</span> r.sid <span class="sql-kw">IS NULL</span>;

<span class="sql-cmt">-- How it works:</span>
<span class="sql-cmt">-- LEFT JOIN: all students kept, r columns = NULL if no match</span>
<span class="sql-cmt">-- WHERE r.sid IS NULL: keeps only those with no match</span>
<span class="sql-cmt">-- Result: Eme (15789) — she has no registrations</span></div>
  </div>
  <div class="t-callout info">💡 This is called an <strong>"anti-join"</strong> pattern. It's equivalent to <code>WHERE sid NOT IN (SELECT sid FROM registration)</code> but often faster.</div>
</div>
<div class="t-section">
  <div class="t-h2">RIGHT JOIN — The Mirror of LEFT JOIN</div>
  <p class="t-p">RIGHT JOIN keeps ALL rows from the <strong>right</strong> table, filling left-side columns with NULL where no match exists. Every RIGHT JOIN is equivalent to a LEFT JOIN with the table order reversed — the output is identical.</p>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--orange)">RIGHT JOIN</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> f.fname, q.cid
<span class="sql-kw">FROM</span> qualification q
<span class="sql-kw">RIGHT JOIN</span> faculty f
  <span class="sql-kw">ON</span> q.fid <span class="sql-kw">=</span> f.fid;
<span class="sql-cmt">-- All 5 faculty appear</span>
<span class="sql-cmt">-- Ester: cid = NULL</span></div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">Equivalent LEFT JOIN</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> f.fname, q.cid
<span class="sql-kw">FROM</span> faculty f
<span class="sql-kw">LEFT JOIN</span> qualification q
  <span class="sql-kw">ON</span> f.fid <span class="sql-kw">=</span> q.fid;
<span class="sql-cmt">-- Identical output</span>
<span class="sql-cmt">-- Tables just swapped</span></div></div>
    </div>
  </div>
  <div class="t-callout info">💡 To convert: swap the two table names and change RIGHT JOIN to LEFT JOIN. The result is identical. Most teams adopt a LEFT-JOIN-only convention to keep code consistent.</div>
</div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'Keys & Relationships',
    subtitle: 'Primary keys, foreign keys, and referential integrity are what make a relational database relational.',
    practiceLesson: 13,
    tryButtons: [{label:'▶ Try 3-table JOIN', lessonIdx:16}],
    html: `
<div class="t-section">
  <div class="t-h2">Primary Key Rules</div>
  <p class="t-p">A Primary Key uniquely identifies each row in a table. The rules are strict:</p>
  <ul class="t-rule-list">
    <li><strong>Unique</strong> — no two rows can have the same PK value</li>
    <li><strong>Never NULL</strong> — a PK must always have a value</li>
    <li><strong>Stable</strong> — PKs shouldn't change (other tables reference them)</li>
    <li><strong>Minimal</strong> — use as few columns as necessary</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Composite Primary Keys</div>
  <p class="t-p">When no single column is unique enough, you combine multiple columns into one composite PK:</p>
  <div class="t-code">
    <div class="t-code-header">registration table — why a composite PK?</div>
    <div class="t-code-body"><span class="sql-cmt">-- One student can take many courses → sid alone is not unique</span>
<span class="sql-cmt">-- One course has many students    → cid alone is not unique</span>
<span class="sql-cmt">-- But (sid + cid) together IS unique — one student, one course</span>

<span class="sql-kw">PRIMARY KEY</span>(sid, cid)  <span class="sql-cmt">← both columns form the key together</span>

<span class="sql-cmt">-- This is why you can't register the same student twice</span>
<span class="sql-cmt">-- for the same course (duplicate PK = rejected)</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Foreign Key Relationships</div>
  <p class="t-p">A Foreign Key is a column whose values must match existing PK values in another table. This creates a link between tables and enforces <strong>referential integrity</strong>.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Table</th><th>Foreign Key</th><th>References</th><th>Meaning</th></tr>
      <tr><td>registration</td><td>sid</td><td>student.sid</td><td style="color:var(--muted)">Can only register existing students</td></tr>
      <tr><td>registration</td><td>cid</td><td>course.cid</td><td style="color:var(--muted)">Can only register existing courses</td></tr>
      <tr><td>qualification</td><td>fid</td><td>faculty.fid</td><td style="color:var(--muted)">Can only qualify existing faculty</td></tr>
      <tr><td>performance</td><td>sid, cid, aid</td><td>student, course, assessment</td><td style="color:var(--muted)">3 FKs in one table</td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">One-to-Many vs Many-to-Many</div>
  <ul class="t-rule-list">
    <li><strong>One-to-Many:</strong> One faculty member → many qualifications. The FK lives on the "many" side (<code>qualification.fid</code>)</li>
    <li><strong>Many-to-Many:</strong> Students ↔ Courses. Neither table holds the FK. Instead, a <strong>junction table</strong> (<code>registration</code>) connects them — it has FKs to both sides</li>
  </ul>
  <div class="t-callout info">💡 <strong>Junction tables</strong> (also called bridge or linking tables) are the standard solution for many-to-many relationships. <code>registration</code>, <code>qualification</code>, and <code>performance</code> are all junction tables in your schema.</div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Subquery Types',
    subtitle: 'A subquery is a query inside a query. The inner query runs first, producing a value that the outer query uses.',
    practiceLesson: 19,
    tryButtons: [{label:'▶ WHERE subquery', lessonIdx:19}, {label:'▶ IN / NOT IN', lessonIdx:20}, {label:'▶ Derived table', lessonIdx:23}],
    html: `
<div class="t-section">
  <div class="t-h2">How Subqueries Execute</div>
  <p class="t-p">A subquery is surrounded by parentheses. The database runs the inner query <em>first</em>, gets its result, then uses that result in the outer query.</p>
  <div class="t-code">
    <div class="t-code-header">Reading a subquery inside-out</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sname
<span class="sql-kw">FROM</span> student
<span class="sql-kw">WHERE</span> sid <span class="sql-kw">IN</span> (
    <span class="sql-kw">SELECT</span> sid              <span class="sql-cmt">← Step 1: this runs first</span>
    <span class="sql-kw">FROM</span> registration       <span class="sql-cmt">   Returns: {38214, 54907, 70542}</span>
    <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> <span class="sql-str">'ISM 4212'</span>
);                             <span class="sql-cmt">← Step 2: outer query uses that list</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Type 1: Scalar Subquery (returns one value)</div>
  <p class="t-p">Returns a single row, single column. Can be used anywhere a single value is expected — in WHERE, in SELECT, even in another calculation.</p>
  <div class="t-code">
    <div class="t-code-header">Scalar subquery — one number</div>
    <div class="t-code-body"><span class="sql-cmt">-- Find students with mark above the overall average:</span>
<span class="sql-kw">SELECT</span> sid, mark
<span class="sql-kw">FROM</span> performance
<span class="sql-kw">WHERE</span> mark <span class="sql-kw">></span> (<span class="sql-kw">SELECT</span> <span class="sql-fn">AVG</span>(mark) <span class="sql-kw">FROM</span> performance);
<span class="sql-cmt">--              ↑ returns one number, e.g. 75.3</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Type 2: List Subquery — IN / NOT IN</div>
  <p class="t-p">Returns multiple rows of a single column. Used with <code>IN</code> or <code>NOT IN</code> to check if a value is (or isn't) in that list.</p>
  <div class="t-code">
    <div class="t-code-header">IN — match any value in the list</div>
    <div class="t-code-body"><span class="sql-cmt">-- Students taking Database AND Networking:</span>
<span class="sql-kw">SELECT</span> sname <span class="sql-kw">FROM</span> student
<span class="sql-kw">WHERE</span> sid <span class="sql-kw">IN</span> (<span class="sql-kw">SELECT</span> sid <span class="sql-kw">FROM</span> registration <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> <span class="sql-str">'ISM 4212'</span>)
<span class="sql-kw">AND</span>   sid <span class="sql-kw">IN</span> (<span class="sql-kw">SELECT</span> sid <span class="sql-kw">FROM</span> registration <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> <span class="sql-str">'ISM 4930'</span>);

<span class="sql-cmt">-- NOT IN — students who take NO courses:</span>
<span class="sql-kw">SELECT</span> sname <span class="sql-kw">FROM</span> student
<span class="sql-kw">WHERE</span> sid <span class="sql-kw">NOT IN</span> (<span class="sql-kw">SELECT DISTINCT</span> sid <span class="sql-kw">FROM</span> registration);</div>
  </div>
  <div class="t-callout danger">⚠️ <strong>NOT IN + NULLs = trap!</strong> If the subquery returns any NULL, NOT IN returns no rows at all. Always check if NULLs are possible. Use a LEFT JOIN + IS NULL pattern as a safer alternative.</div>
</div>

<div class="t-section">
  <div class="t-h2">Type 3: Table Subquery (in FROM)</div>
  <p class="t-p">A subquery in the FROM clause acts as a temporary table — also called a <strong>derived table</strong>. You must give it an alias.</p>
  <div class="t-code">
    <div class="t-code-header">Derived table subquery</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> cid, <span class="sql-fn">MAX</span>(final_mark)
<span class="sql-kw">FROM</span> (
    <span class="sql-kw">SELECT</span> p.sid, p.cid, <span class="sql-fn">SUM</span>(a.weight <span class="sql-kw">*</span> p.mark) <span class="sql-kw">AS</span> final_mark
    <span class="sql-kw">FROM</span> performance p <span class="sql-kw">JOIN</span> assessment a <span class="sql-kw">ON</span> p.aid <span class="sql-kw">=</span> a.aid
    <span class="sql-kw">GROUP BY</span> p.sid, p.cid
) <span class="sql-kw">AS</span> grades            <span class="sql-cmt">← alias is required!</span>
<span class="sql-kw">GROUP BY</span> cid;</div>
  </div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Derived Tables & CTEs',
    subtitle: 'Two ways to create temporary named results that your main query can use — nested subqueries (derived tables) and the cleaner WITH clause (CTEs).',
    practiceLesson: 24,
    tryButtons: [{label:'▶ Try derived table', lessonIdx:23}, {label:'▶ Try CTE', lessonIdx:24}],
    html: `
<div class="t-section">
  <div class="t-h2">The Problem They Solve</div>
  <p class="t-p">Sometimes you need to compute something first — like "the number of courses each student is in" — and then filter or join based on that result. You can't reference an alias from SELECT inside WHERE. The solution: compute it in a subquery first.</p>
</div>

<div class="t-section">
  <div class="t-h2">Method 1: Derived Table (Subquery in FROM)</div>
  <p class="t-p">Embed the sub-query directly inside the FROM clause. It behaves like a temporary table. You must give it an alias.</p>
  <div class="t-code">
    <div class="t-code-header">Derived table</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> s.sname, t.course_count
<span class="sql-kw">FROM</span> student s
<span class="sql-kw">JOIN</span> (
    <span class="sql-kw">SELECT</span> sid, <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> cid) <span class="sql-kw">AS</span> course_count
    <span class="sql-kw">FROM</span> registration
    <span class="sql-kw">GROUP BY</span> sid
) <span class="sql-kw">AS</span> t <span class="sql-kw">ON</span> s.sid <span class="sql-kw">=</span> t.sid;  <span class="sql-cmt">← alias required!</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Method 2: CTE (WITH clause)</div>
  <p class="t-p">A CTE names the subquery at the top using <code>WITH name AS (...)</code>. The rest of the query can then reference it by name — much cleaner for complex multi-step queries.</p>
  <div class="t-code">
    <div class="t-code-header">CTE equivalent of the derived table above</div>
    <div class="t-code-body"><span class="sql-kw">WITH</span> t <span class="sql-kw">AS</span> (
    <span class="sql-kw">SELECT</span> sid, <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> cid) <span class="sql-kw">AS</span> course_count
    <span class="sql-kw">FROM</span> registration
    <span class="sql-kw">GROUP BY</span> sid
)
<span class="sql-kw">SELECT</span> s.sname, t.course_count
<span class="sql-kw">FROM</span> student s
<span class="sql-kw">JOIN</span> t <span class="sql-kw">ON</span> s.sid <span class="sql-kw">=</span> t.sid;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">When to Use Each</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--orange)">Derived Table</div>
      <ul class="t-rule-list">
        <li>Works in all MySQL versions</li>
        <li>Good for simple one-off subqueries</li>
        <li>Gets messy when deeply nested</li>
      </ul>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--purple)">CTE</div>
      <ul class="t-rule-list">
        <li>MySQL 8.0 or later</li>
        <li>Define once, reuse multiple times</li>
        <li>Much more readable for complex queries</li>
      </ul>
    </div>
  </div>
  <div class="t-callout success">✅ <strong>Pro tip:</strong> When you catch yourself copy-pasting the same subquery twice, refactor it into a CTE. You'll write it once and reference it by name everywhere.</div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Correlated Subqueries',
    subtitle: 'A correlated subquery references a column from the outer query. It re-executes once per outer row — this lets it answer per-row questions that a regular subquery cannot.',
    practiceLesson: 25,
    tryButtons: [{label:'▶ Try correlated subquery', lessonIdx:25}],
    html: `
<div class="t-section">
  <div class="t-h2">What Makes It Correlated</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">Non-Correlated</div>
      <p style="font-size:12px;color:var(--muted);margin-bottom:8px;line-height:1.6">Runs <strong>once</strong>. The result is the same for every outer row — it has no reference to the outer table.</p>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">WHERE</span> mark <span class="sql-kw">></span> (
  <span class="sql-kw">SELECT</span> <span class="sql-fn">AVG</span>(mark)
  <span class="sql-kw">FROM</span> performance
)
<span class="sql-cmt">-- One global average. Same number for every row.</span></div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--red)">Correlated</div>
      <p style="font-size:12px;color:var(--muted);margin-bottom:8px;line-height:1.6">Runs <strong>once per outer row</strong>. References an outer column, so the result changes per row.</p>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">WHERE</span> mark <span class="sql-kw">></span> (
  <span class="sql-kw">SELECT</span> <span class="sql-fn">AVG</span>(mark)
  <span class="sql-kw">FROM</span> performance
  <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> <span class="sql-alias">p</span>.cid  <span class="sql-cmt">← outer ref!</span>
)
<span class="sql-cmt">-- Different average per course. Personalised per row.</span></div></div>
    </div>
  </div>
  <div class="t-callout info">💡 <strong>The tell:</strong> spot a correlated subquery by finding the outer table's alias inside the inner WHERE. Without that reference it's a regular subquery.</div>
</div>

<div class="t-section">
  <div class="t-h2">Pattern 1 — Correlated in WHERE</div>
  <p class="t-p">The most common pattern. For each row in the outer query, the subquery runs against a related slice of another table.</p>
  <div class="t-code">
    <div class="t-code-header">Students who scored above their own course's average on assessment 1</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> p.sid, p.cid, p.mark
<span class="sql-kw">FROM</span> performance <span class="sql-alias">p</span>
<span class="sql-kw">WHERE</span> p.aid <span class="sql-kw">=</span> <span class="sql-num">1</span>
  <span class="sql-kw">AND</span> p.mark <span class="sql-kw">></span> (
    <span class="sql-kw">SELECT</span> <span class="sql-fn">AVG</span>(mark)
    <span class="sql-kw">FROM</span> performance
    <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> <span class="sql-alias">p</span>.cid  <span class="sql-cmt">← p.cid from outer row</span>
      <span class="sql-kw">AND</span> aid <span class="sql-kw">=</span> <span class="sql-num">1</span>
  );</div>
  </div>
  <ul class="t-rule-list">
    <li>Outer row: sid=38214, cid=ISM 4212, mark=64</li>
    <li>Subquery runs: <code>AVG(mark) WHERE cid='ISM 4212' AND aid=1</code> → averages 64, 92, 84 → 80</li>
    <li>Is 64 > 80? No → discard this row</li>
    <li>Repeat for every row in performance</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Pattern 2 — Correlated in HAVING</div>
  <p class="t-p">A more advanced pattern. The outer query groups rows and filters with HAVING. The correlated subquery peeks at a <strong>different aggregation</strong> of the same entity — something HAVING alone can't do because it only sees the current group's rows.</p>
  <div class="t-code">
    <div class="t-code-header">Faculty who teach exactly 1 of (Database, Syst Design) AND have ≥ 2 total qualifications</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> fid
<span class="sql-kw">FROM</span> qualification <span class="sql-alias">q</span>
<span class="sql-kw">JOIN</span> course c <span class="sql-kw">ON</span> c.cid <span class="sql-kw">=</span> q.cid
<span class="sql-kw">WHERE</span> c.cname <span class="sql-kw">IN</span> (<span class="sql-str">'Database'</span>, <span class="sql-str">'Syst Design'</span>)
<span class="sql-kw">GROUP BY</span> fid
<span class="sql-kw">HAVING</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> c.cid) <span class="sql-kw">=</span> <span class="sql-num">1</span>        <span class="sql-cmt">-- exactly 1 of those 2 courses</span>
  <span class="sql-kw">AND</span> (
    <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> cid)
    <span class="sql-kw">FROM</span> qualification q2
    <span class="sql-kw">WHERE</span> q2.fid <span class="sql-kw">=</span> <span class="sql-alias">q</span>.fid   <span class="sql-cmt">← references outer group's fid</span>
  ) <span class="sql-kw">>=</span> <span class="sql-num">2</span>;                            <span class="sql-cmt">-- but teaches ≥ 2 courses in total</span></div>
  </div>
  <div class="t-callout info">💡 <strong>Why the correlated subquery is needed here:</strong> the WHERE pre-filters to only Database and Syst Design rows. The outer HAVING can only count within those filtered rows. To check total qualifications across ALL courses, you need to break out of the current group's filter — that's exactly what the correlated subquery does by querying <code>qualification q2</code> fresh with only <code>q.fid</code> as the link.</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>fid</th><th>name</th><th>matches IN list</th><th>COUNT = 1?</th><th>total quals</th><th>result</th></tr>
      <tr><td>2143</td><td>Ama</td><td>Database + Syst Design (both)</td><td style="color:var(--red)">2 — fails</td><td>4</td><td style="color:var(--red)">excluded</td></tr>
      <tr><td>3467</td><td>Berry</td><td>Database only</td><td style="color:var(--green)">1 ✓</td><td>2 ✓</td><td style="color:var(--green)">included</td></tr>
      <tr><td>4756</td><td>Coke</td><td>Syst Design only</td><td style="color:var(--green)">1 ✓</td><td>2 ✓</td><td style="color:var(--green)">included</td></tr>
      <tr><td>5123</td><td>Dave</td><td>Syst Design only</td><td style="color:var(--green)">1 ✓</td><td style="color:var(--red)">1 — fails</td><td style="color:var(--red)">excluded</td></tr>
    </table>
  </div>
  <p class="t-p" style="margin-top:10px">Returns <strong>Berry and Coke</strong>.</p>
</div>

<div class="t-section">
  <div class="t-h2">Performance Note</div>
  <div class="t-callout warn">⚠️ <strong>Correlated subqueries re-execute once per outer row</strong> — on large tables this is slow. For pure WHERE-clause cases, a JOIN with GROUP BY is usually faster. The HAVING pattern above is harder to rewrite without the correlated subquery, so it's often the right tool for that job. Always favour readability first, then optimise if needed.</div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Reading Complex SQL',
    subtitle: 'A strategy for reverse-engineering any query you encounter, no matter how intimidating it looks.',
    practiceLesson: 34,
    tryButtons: [{label:'▶ Nested aggregate subquery', lessonIdx:21}, {label:'▶ HAVING subquery', lessonIdx:22}],
    html: `
<div class="t-section">
  <div class="t-h2">The Inside-Out Strategy</div>
  <p class="t-p">When you see a complex query with subqueries, always read from the <strong>innermost</strong> subquery outward. Each subquery produces a result that the next level uses.</p>
  <ul class="t-rule-list">
    <li><strong>Step 1:</strong> Find the innermost subquery (deepest parentheses)</li>
    <li><strong>Step 2:</strong> Ask: what does this return? (a number? a list? a table?)</li>
    <li><strong>Step 3:</strong> Replace the subquery mentally with its result</li>
    <li><strong>Step 4:</strong> Now read the outer query — it's simpler</li>
    <li><strong>Step 5:</strong> Repeat until you've read the whole thing</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Worked Example: Top Performer per Course</div>
  <div class="t-code">
    <div class="t-code-header">Complex query — break it down</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> f.cid, f.sid, ROUND(f.final_mark, <span class="sql-num">2</span>)
<span class="sql-kw">FROM</span> (
    <span class="sql-cmt">-- Level 2: compute final marks per student per course</span>
    <span class="sql-kw">SELECT</span> p.sid, p.cid, <span class="sql-fn">SUM</span>(a.weight <span class="sql-kw">*</span> p.mark) <span class="sql-kw">AS</span> final_mark
    <span class="sql-kw">FROM</span> performance p <span class="sql-kw">JOIN</span> assessment a <span class="sql-kw">ON</span> p.aid <span class="sql-kw">=</span> a.aid
    <span class="sql-kw">GROUP BY</span> p.sid, p.cid
) <span class="sql-kw">AS</span> f
<span class="sql-kw">WHERE</span> (f.cid, f.final_mark) <span class="sql-kw">IN</span> (
    <span class="sql-kw">SELECT</span> cid, <span class="sql-fn">MAX</span>(final_mark)   <span class="sql-cmt">-- Level 1: find max per course</span>
    <span class="sql-kw">FROM</span> (
        <span class="sql-kw">SELECT</span> p.sid, p.cid, <span class="sql-fn">SUM</span>(a.weight <span class="sql-kw">*</span> p.mark) <span class="sql-kw">AS</span> final_mark
        <span class="sql-kw">FROM</span> performance p <span class="sql-kw">JOIN</span> assessment a <span class="sql-kw">ON</span> p.aid <span class="sql-kw">=</span> a.aid
        <span class="sql-kw">GROUP BY</span> p.sid, p.cid      <span class="sql-cmt">← innermost: all final marks</span>
    ) <span class="sql-kw">AS</span> sub <span class="sql-kw">GROUP BY</span> cid
);</div>
  </div>
  <ul class="t-rule-list">
    <li><strong>Innermost subquery:</strong> computes SUM(weight × mark) for every student-course pair → produces a table of final marks</li>
    <li><strong>Middle subquery:</strong> finds MAX(final_mark) per cid → one row per course with the top score</li>
    <li><strong>Outer query:</strong> filters the full grades table to only rows where (cid, final_mark) matches a top score</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Quick Reference: What Goes Where</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Clause</th><th>Can contain subquery?</th><th>Subquery returns</th></tr>
      <tr><td>WHERE</td><td style="color:var(--green)">Yes</td><td style="color:var(--muted)">Scalar, list (with IN), or boolean (with EXISTS)</td></tr>
      <tr><td>FROM</td><td style="color:var(--green)">Yes</td><td style="color:var(--muted)">Table (derived table — must be aliased)</td></tr>
      <tr><td>HAVING</td><td style="color:var(--green)">Yes</td><td style="color:var(--muted)">Scalar or list</td></tr>
      <tr><td>SELECT</td><td style="color:var(--green)">Yes</td><td style="color:var(--muted)">Scalar only (one value per row)</td></tr>
      <tr><td>GROUP BY</td><td style="color:var(--red)">No</td><td style="color:var(--muted)">—</td></tr>
    </table>
  </div>
  <div class="t-callout success">✅ <strong>The universal rule:</strong> A subquery is just a query in parentheses. It runs first, produces a result, and that result is used exactly like a value, list, or table in the outer query.</div>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'UNION / UNION ALL',
    subtitle: 'UNION stacks results from two SELECT statements. UNION removes duplicates; UNION ALL keeps everything.',
    practiceLesson: 26,
    tryButtons: [{label:'▶ Try UNION / UNION ALL', lessonIdx:26}],
    html: `
<div class="t-section">
  <div class="t-h2">The Core Difference</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">UNION</div>
      <p style="font-size:13px;color:var(--muted);line-height:1.6">Combines rows from both SELECT results, then <strong>removes duplicates</strong>. Works like DISTINCT on the combined output. Slower because it must scan for duplicates.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--orange)">UNION ALL</div>
      <p style="font-size:13px;color:var(--muted);line-height:1.6">Combines rows from both SELECT results and <strong>keeps every row</strong>, including duplicates. Faster — no duplicate checking needed. Use when you know there are no duplicates or you want to count them.</p>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Rules: Both Sides Must Match</div>
  <ul class="t-rule-list">
    <li>Same <strong>number of columns</strong> in each SELECT</li>
    <li>Columns must be in the <strong>same order</strong> with <strong>compatible data types</strong></li>
    <li><strong>Column names</strong> come from the first SELECT statement</li>
    <li><strong>ORDER BY</strong> goes at the very end of the entire UNION — not inside each SELECT</li>
  </ul>
  <div class="t-code">
    <div class="t-code-header">Student and faculty names combined</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sname <span class="sql-kw">AS</span> name, <span class="sql-str">'Student'</span> <span class="sql-kw">AS</span> role <span class="sql-kw">FROM</span> student
<span class="sql-kw">UNION</span>
<span class="sql-kw">SELECT</span> fname,           <span class="sql-str">'Faculty'</span>               <span class="sql-kw">FROM</span> faculty
<span class="sql-kw">ORDER BY</span> name;   <span class="sql-cmt">← ORDER BY applies to the whole result</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Real Example: Spotting the Duplicate</div>
  <p class="t-p">Both Ama and Dave appear as students AND as faculty members. UNION collapses them to one row; UNION ALL shows both occurrences.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>UNION (no duplicates)</th><th>UNION ALL (keeps all)</th></tr>
      <tr><td>Ama — Student</td><td>Ama — Student</td></tr>
      <tr><td>Ama — Faculty</td><td>Ama — Faculty</td></tr>
      <tr><td style="color:var(--muted)">↑ Both kept: same name but different role column</td><td>Bob — Student</td></tr>
      <tr><td>Bob — Student</td><td>Dave — Student</td></tr>
      <tr><td>Dave — Student</td><td>Dave — Faculty</td></tr>
      <tr><td>Dave — Faculty</td><td>...</td></tr>
    </table>
  </div>
  <div class="t-callout info">💡 UNION compares the <em>entire row</em> for duplicates — all columns must match for a row to be considered a duplicate.</div>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'Date Functions',
    subtitle: 'SQL has built-in functions for extracting parts of a date. EXTRACT() is the exam syntax; YEAR() and MONTH() are shortcuts.',
    practiceLesson: 27,
    tryButtons: [{label:'▶ Try date functions', lessonIdx:27}],
    html: `
<div class="t-section">
  <div class="t-h2">EXTRACT in MySQL (Your Course)</div>
  <p class="t-p">MySQL uses the <code>EXTRACT(part FROM column)</code> function to pull one component out of a date:</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Part</th><th>MySQL Syntax</th><th>Returns</th></tr>
      <tr><td>Year</td><td><code>EXTRACT(year  FROM date_col)</code></td><td style="color:var(--muted)">e.g. 1995</td></tr>
      <tr><td>Month</td><td><code>EXTRACT(month FROM date_col)</code></td><td style="color:var(--muted)">1–12</td></tr>
      <tr><td>Day</td><td><code>EXTRACT(day   FROM date_col)</code></td><td style="color:var(--muted)">1–31</td></tr>
    </table>
  </div>
  <div class="t-code">
    <div class="t-code-header">MySQL example</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> fid, cid
<span class="sql-kw">FROM</span> qualification
<span class="sql-kw">WHERE</span> EXTRACT(<span class="sql-kw">year</span> <span class="sql-kw">FROM</span> date_qualified) <span class="sql-kw">>=</span> <span class="sql-num">1993</span>;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Shortcut Functions</div>
  <p class="t-p">MySQL also has one function per part, which gives the same result as <code>EXTRACT()</code>:</p>
  <div class="t-code">
    <div class="t-code-header">Same filters, shorter</div>
    <div class="t-code-body"><span class="sql-kw">WHERE</span> <span class="sql-fn">YEAR</span>(date_qualified) <span class="sql-kw">>=</span> <span class="sql-num">1993</span>

<span class="sql-kw">WHERE</span> <span class="sql-fn">MONTH</span>(date_qualified) <span class="sql-kw">=</span> <span class="sql-num">9</span></div>
  </div>
  <div class="t-callout info">💡 <strong>In your exams:</strong> write <code>EXTRACT()</code>.</div>
</div>

<div class="t-section">
  <div class="t-h2">Common Date Patterns</div>
  <ul class="t-rule-list">
    <li><strong>Filter by year:</strong> <code>EXTRACT(year FROM col) >= 1995</code></li>
    <li><strong>Filter by month:</strong> <code>EXTRACT(month FROM col) = 9</code> → September</li>
    <li><strong>Group by year:</strong> <code>GROUP BY EXTRACT(year FROM col)</code></li>
    <li><strong>Date format:</strong> MySQL recognises <code>'YYYY-MM-DD'</code> or <code>'YY-MM-DD'</code></li>
  </ul>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'CASE WHEN & IFNULL',
    subtitle: 'CASE WHEN is SQL\'s if-then-else. IFNULL (or COALESCE) handles NULL values gracefully.',
    practiceLesson: 28,
    tryButtons: [{label:'▶ Try CASE WHEN (grades)', lessonIdx:28}],
    html: `
<div class="t-section">
  <div class="t-h2">CASE WHEN — SQL's If-Else</div>
  <p class="t-p">CASE WHEN creates a computed column whose value depends on conditions. It runs inside SELECT and is evaluated row by row.</p>
  <div class="t-code">
    <div class="t-code-header">Syntax</div>
    <div class="t-code-body"><span class="sql-kw">CASE</span>
  <span class="sql-kw">WHEN</span> condition1 <span class="sql-kw">THEN</span> result1
  <span class="sql-kw">WHEN</span> condition2 <span class="sql-kw">THEN</span> result2
  <span class="sql-kw">ELSE</span> default_result
<span class="sql-kw">END</span> <span class="sql-kw">AS</span> alias_name</div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Grade letters example</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid, mark,
  <span class="sql-kw">CASE</span>
    <span class="sql-kw">WHEN</span> mark <span class="sql-kw">>=</span> <span class="sql-num">90</span> <span class="sql-kw">THEN</span> <span class="sql-str">'A'</span>
    <span class="sql-kw">WHEN</span> mark <span class="sql-kw">>=</span> <span class="sql-num">80</span> <span class="sql-kw">THEN</span> <span class="sql-str">'B'</span>
    <span class="sql-kw">WHEN</span> mark <span class="sql-kw">>=</span> <span class="sql-num">70</span> <span class="sql-kw">THEN</span> <span class="sql-str">'C'</span>
    <span class="sql-kw">ELSE</span> <span class="sql-str">'D/F'</span>
  <span class="sql-kw">END</span> <span class="sql-kw">AS</span> grade
<span class="sql-kw">FROM</span> performance;</div>
  </div>
  <div class="t-callout info">💡 MySQL also supports <code>IF(expr, true_val, false_val)</code> — a shorthand for simple two-branch CASE. CASE WHEN is preferred for readability and works in all SQL databases.</div>
</div>

<div class="t-section">
  <div class="t-h2">IFNULL / COALESCE — Handle NULLs</div>
  <p class="t-p"><code>IFNULL(expr, fallback)</code> returns <code>expr</code> if it's not NULL, otherwise returns <code>fallback</code>. <code>COALESCE</code> is the standard SQL equivalent.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Function</th><th>MySQL</th><th>Standard SQL</th></tr>
      <tr><td>Return fallback if NULL</td><td><code>IFNULL(col, 'N/A')</code></td><td><code>COALESCE(col, 'N/A')</code></td></tr>
      <tr><td>Two-branch if-else</td><td><code>IF(x &gt; 5, 'big', 'small')</code></td><td><code>CASE WHEN x &gt; 5 THEN 'big' ELSE 'small' END</code></td></tr>
    </table>
  </div>
  <div class="t-code">
    <div class="t-code-header">COALESCE with LEFT JOIN</div>
    <div class="t-code-body"><span class="sql-cmt">-- Show 0 instead of NULL for unqualified faculty:</span>
<span class="sql-kw">SELECT</span> f.fname,
       <span class="sql-fn">COALESCE</span>(<span class="sql-fn">COUNT</span>(q.cid), <span class="sql-num">0</span>) <span class="sql-kw">AS</span> courses_qualified
<span class="sql-kw">FROM</span> faculty f
<span class="sql-kw">LEFT JOIN</span> qualification q <span class="sql-kw">ON</span> f.fid <span class="sql-kw">=</span> q.fid
<span class="sql-kw">GROUP BY</span> f.fname;</div>
  </div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'CREATE TABLE & Data Types',
    subtitle: 'DDL (Data Definition Language) defines your database structure. CREATE TABLE specifies every column and its rules before any data can be inserted.',
    practiceLesson: 29,
    tryButtons: [{label:'▶ Try CREATE TABLE', lessonIdx:29}],
    html: `
<div class="t-section">
  <div class="t-h2">CREATE TABLE Syntax</div>
  <div class="t-code">
    <div class="t-code-header">Full structure</div>
    <div class="t-code-body"><span class="sql-kw">CREATE TABLE</span> table_name (
  col1  <span class="sql-fn">INT</span>          <span class="sql-kw">NOT NULL</span>,
  col2  <span class="sql-fn">VARCHAR</span>(<span class="sql-num">15</span>) <span class="sql-kw">NOT NULL</span>,
  col3  <span class="sql-fn">DATE</span>,
  col4  <span class="sql-fn">DECIMAL</span>(<span class="sql-num">3</span>,<span class="sql-num">2</span>),
  <span class="sql-kw">CONSTRAINT</span> pk_name  <span class="sql-kw">PRIMARY KEY</span> (col1),
  <span class="sql-kw">CONSTRAINT</span> fk_name  <span class="sql-kw">FOREIGN KEY</span> (col1) <span class="sql-kw">REFERENCES</span> other_table(col1)
);</div>
  </div>
  <ul class="t-rule-list">
    <li><code>NOT NULL</code> — this column must always have a value</li>
    <li><code>UNIQUE</code> — no two rows can have the same value in this column</li>
    <li>All constraint names within a schema must be unique</li>
    <li>Last column definition has no trailing comma</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Data Types</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Type</th><th>Description</th><th>Example</th></tr>
      <tr><td><code>INT</code></td><td style="color:var(--muted)">Whole number (−2³¹ to 2³¹−1)</td><td style="color:var(--muted)">38214, 0, −5</td></tr>
      <tr><td><code>DECIMAL(m,d)</code></td><td style="color:var(--muted)">m total digits, d after decimal</td><td style="color:var(--muted)">DECIMAL(3,2) → 0.30</td></tr>
      <tr><td><code>CHAR(n)</code></td><td style="color:var(--muted)">Fixed-length string, always n chars</td><td style="color:var(--muted)">'ISM 4212', 'I-2001'</td></tr>
      <tr><td><code>VARCHAR(n)</code></td><td style="color:var(--muted)">Variable-length string, up to n chars</td><td style="color:var(--muted)">'Ama', 'Database'</td></tr>
      <tr><td><code>DATE</code></td><td style="color:var(--muted)">Date: 'YYYY-MM-DD'</td><td style="color:var(--muted)">'1995-01-01'</td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Creation Order Matters</div>
  <p class="t-p">A table with a FOREIGN KEY can only be created after the table it references already exists. In the course schema:</p>
  <div class="t-code">
    <div class="t-code-header">Correct creation order</div>
    <div class="t-code-body"><span class="sql-cmt">-- Step 1: Parent tables (no foreign keys)</span>
<span class="sql-kw">CREATE TABLE</span> student ...
<span class="sql-kw">CREATE TABLE</span> course ...
<span class="sql-kw">CREATE TABLE</span> faculty ...
<span class="sql-kw">CREATE TABLE</span> room ...
<span class="sql-kw">CREATE TABLE</span> assessment ...

<span class="sql-cmt">-- Step 2: Child tables (have foreign keys → must come after parents)</span>
<span class="sql-kw">CREATE TABLE</span> registration ...   <span class="sql-cmt">← FK to student AND course</span>
<span class="sql-kw">CREATE TABLE</span> qualification ...  <span class="sql-cmt">← FK to faculty AND course</span>
<span class="sql-kw">CREATE TABLE</span> performance ...   <span class="sql-cmt">← FK to student, course, assessment</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">PRIMARY KEY Definitions</div>
  <div class="t-code">
    <div class="t-code-header">Simple PK (two equivalent ways)</div>
    <div class="t-code-body"><span class="sql-cmt">-- Inline (only for single-column PK):</span>
sid <span class="sql-fn">INT</span> <span class="sql-kw">NOT NULL PRIMARY KEY</span>

<span class="sql-cmt">-- Constraint style (works for both simple AND composite PK):</span>
<span class="sql-kw">CONSTRAINT</span> student_pk <span class="sql-kw">PRIMARY KEY</span> (sid)
<span class="sql-kw">CONSTRAINT</span> reg_pk     <span class="sql-kw">PRIMARY KEY</span> (sid, cid)  <span class="sql-cmt">← composite</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">AUTO_INCREMENT</div>
  <p class="t-p"><code>AUTO_INCREMENT</code> tells MySQL to automatically assign the next available integer value when a new row is inserted — no need to supply the value yourself. It's typically used on integer primary key columns.</p>
  <div class="t-code">
    <div class="t-code-header">Usage</div>
    <div class="t-code-body"><span class="sql-kw">CREATE TABLE</span> category (
  category_id  <span class="sql-fn">INT</span>          <span class="sql-kw">AUTO_INCREMENT</span>,
  category_name <span class="sql-fn">VARCHAR</span>(<span class="sql-num">30</span>) <span class="sql-kw">NOT NULL</span>,
  <span class="sql-kw">CONSTRAINT</span> category_pk <span class="sql-kw">PRIMARY KEY</span> (category_id)
);

<span class="sql-cmt">-- You don't supply category_id — MySQL fills it in:</span>
<span class="sql-kw">INSERT INTO</span> category (category_name) <span class="sql-kw">VALUES</span> (<span class="sql-str">'Food'</span>);   <span class="sql-cmt">-- gets id 1</span>
<span class="sql-kw">INSERT INTO</span> category (category_name) <span class="sql-kw">VALUES</span> (<span class="sql-str">'Transport'</span>); <span class="sql-cmt">-- gets id 2</span></div>
  </div>
  <ul class="t-rule-list">
    <li>Always pair <code>AUTO_INCREMENT</code> with <code>PRIMARY KEY</code> — it needs a unique index</li>
    <li>Starts at 1 by default and increases by 1 each insert</li>
    <li>Skip the column entirely in your INSERT (or use the column-list form) — MySQL handles it</li>
  </ul>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'ALTER TABLE',
    subtitle: 'ALTER TABLE modifies an existing table\'s structure — add/drop columns or constraints — without destroying and recreating it.',
    practiceLesson: 30,
    tryButtons: [{label:'▶ Try ALTER TABLE', lessonIdx:30}],
    html: `
<div class="t-section">
  <div class="t-h2">MySQL ALTER TABLE Commands</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Operation</th><th>MySQL Syntax</th></tr>
      <tr><td>Add column</td><td><code>ALTER TABLE t ADD col_name type [NOT NULL]</code></td></tr>
      <tr><td>Drop column</td><td><code>ALTER TABLE t DROP col_name</code></td></tr>
      <tr><td>Add FK constraint</td><td><code>ALTER TABLE t ADD CONSTRAINT fk FOREIGN KEY (col) REFERENCES other(col)</code></td></tr>
      <tr><td>Drop FK constraint</td><td><code>ALTER TABLE t DROP FOREIGN KEY constraint_name</code></td></tr>
    </table>
  </div>
  <div class="t-callout warn">⚠️ The playground demonstrates adding columns. For dropping columns and constraint changes, use the syntax above.</div>
</div>

<div class="t-section">
  <div class="t-h2">Adding a Column</div>
  <div class="t-code">
    <div class="t-code-header">Add a new column to student</div>
    <div class="t-code-body"><span class="sql-kw">ALTER TABLE</span> student <span class="sql-kw">ADD</span> email <span class="sql-fn">VARCHAR</span>(<span class="sql-num">50</span>);
<span class="sql-kw">ALTER TABLE</span> student <span class="sql-kw">ADD</span> gpa   <span class="sql-fn">DECIMAL</span>(<span class="sql-num">3</span>,<span class="sql-num">2</span>) <span class="sql-kw">NOT NULL</span>;</div>
  </div>
  <p class="t-p">Existing rows get NULL in the new column (or a DEFAULT value if specified).</p>
</div>

<div class="t-section">
  <div class="t-h2">Adding a Foreign Key</div>
  <div class="t-code">
    <div class="t-code-header">Add FK after both tables exist</div>
    <div class="t-code-body"><span class="sql-cmt">-- Add FK: registration.sid → student.sid</span>
<span class="sql-kw">ALTER TABLE</span> registration
<span class="sql-kw">ADD CONSTRAINT</span> reg_fk1
<span class="sql-kw">FOREIGN KEY</span> (sid) <span class="sql-kw">REFERENCES</span> student(sid);

<span class="sql-cmt">-- Drop that FK later:</span>
<span class="sql-kw">ALTER TABLE</span> registration <span class="sql-kw">DROP FOREIGN KEY</span> reg_fk1;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Referencing Composite Primary Keys</div>
  <p class="t-p">When the referenced PK spans multiple columns, the FK must reference all of them:</p>
  <div class="t-code">
    <div class="t-code-header">FK to composite PK</div>
    <div class="t-code-body"><span class="sql-cmt">-- performance.sid + performance.cid → registration's composite PK (sid, cid)</span>
<span class="sql-kw">ALTER TABLE</span> performance
<span class="sql-kw">ADD CONSTRAINT</span> perf_fk_reg
<span class="sql-kw">FOREIGN KEY</span> (sid, cid) <span class="sql-kw">REFERENCES</span> registration(sid, cid);</div>
  </div>
</div>`
  },

  {
    tag: 'proc', tagLabel: 'Proc & Triggers',
    title: 'Stored Procedures',
    subtitle: 'A stored procedure is a named, saved block of SQL — like a function you define once and call repeatedly. Supported in MySQL 5+.',
    practiceLesson: 31,
    tryButtons: [{label:'▶ Procedure example', lessonIdx:31}],
    html: `
<div class="t-section">
  <div class="t-h2">Why Use Stored Procedures?</div>
  <ul class="t-rule-list">
    <li><strong>Isolation of business logic</strong> — rules live in the database, not scattered across application code</li>
    <li><strong>Reduced network traffic</strong> — one CALL instead of many SQL statements sent over the network</li>
    <li><strong>Reusability</strong> — any application can call the same procedure; global enforcement without duplicating code</li>
    <li><strong>Easier maintenance</strong> — change the procedure in one place, all callers benefit immediately</li>
    <li><strong>Better performance in client/server environments</strong> — trigger logic runs on the database server</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Basic Syntax</div>
  <div class="t-code">
    <div class="t-code-header">Single-statement procedure — no delimiter change needed</div>
    <div class="t-code-body"><span class="sql-kw">CREATE PROCEDURE</span> GetAllStudents()
  <span class="sql-kw">SELECT</span> <span class="sql-kw">*</span> <span class="sql-kw">FROM</span> student;

<span class="sql-cmt">-- Invoke it (parentheses optional for no-param procedures):</span>
<span class="sql-kw">CALL</span> GetAllStudents();
<span class="sql-kw">CALL</span> GetAllStudents;  <span class="sql-cmt">-- also valid</span></div>
  </div>
  <div class="t-code">
    <div class="t-code-header">With an IN parameter — filter by input</div>
    <div class="t-code-body"><span class="sql-kw">CREATE PROCEDURE</span> GetStudentsByCourse(
    <span class="sql-kw">IN</span> courseid <span class="sql-fn">CHAR</span>(<span class="sql-num">8</span>)
)
  <span class="sql-kw">SELECT</span> <span class="sql-kw">*</span> <span class="sql-kw">FROM</span> registration <span class="sql-kw">WHERE</span> cid = courseid;

<span class="sql-cmt">-- Call it — value 'ISM 4212' is passed as courseid:</span>
<span class="sql-kw">CALL</span> GetStudentsByCourse(<span class="sql-str">'ISM 4212'</span>);</div>
  </div>
  <div class="t-code">
    <div class="t-code-header">With an OUT parameter — return a value to the caller</div>
    <div class="t-code-body"><span class="sql-kw">CREATE PROCEDURE</span> GetCountOfFaculty(
    <span class="sql-kw">IN</span>  courseid <span class="sql-fn">CHAR</span>(<span class="sql-num">8</span>),
    <span class="sql-kw">OUT</span> total   <span class="sql-fn">INT</span>
)
  <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>) <span class="sql-kw">INTO</span> total
  <span class="sql-kw">FROM</span> qualification <span class="sql-kw">WHERE</span> cid = courseid;

<span class="sql-cmt">-- @total is a user-defined variable (lives outside the procedure):</span>
<span class="sql-kw">CALL</span> GetCountOfFaculty(<span class="sql-str">'ISM 3112'</span>, @total);
<span class="sql-kw">SELECT</span> @total;  <span class="sql-cmt">-- → 3</span></div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Multi-statement procedure (needs BEGIN...END and delimiter change)</div>
    <div class="t-code-body"><span class="sql-kw">DELIMITER</span> $$
<span class="sql-kw">CREATE PROCEDURE</span> GetSumCourse(
    <span class="sql-kw">IN</span>  courseid <span class="sql-fn">CHAR</span>(<span class="sql-num">8</span>),
    <span class="sql-kw">OUT</span> total    <span class="sql-fn">INT</span>
)
<span class="sql-kw">BEGIN</span>
  <span class="sql-kw">DECLARE</span> facultyCount <span class="sql-fn">INT</span>;
  <span class="sql-kw">DECLARE</span> studentCount <span class="sql-fn">INT</span>;
  <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>) <span class="sql-kw">INTO</span> facultyCount <span class="sql-kw">FROM</span> qualification <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> courseid;
  <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>) <span class="sql-kw">INTO</span> studentCount <span class="sql-kw">FROM</span> registration  <span class="sql-kw">WHERE</span> cid <span class="sql-kw">=</span> courseid;
  <span class="sql-kw">SET</span> total <span class="sql-kw">=</span> facultyCount <span class="sql-kw">+</span> studentCount;
<span class="sql-kw">END</span>$$
<span class="sql-kw">DELIMITER</span> ;

<span class="sql-cmt">-- Call it:</span>
<span class="sql-kw">CALL</span> GetSumCourse(<span class="sql-str">'ISM 3112'</span>, @total);
<span class="sql-kw">SELECT</span> @total;  <span class="sql-cmt">-- → 6 (3 faculty + 3 students)</span></div>
  </div>
  <div class="t-callout warn">⚠️ <strong>Why DELIMITER $$?</strong> MySQL Workbench uses <code>;</code> as its statement separator. If your procedure body contains internal <code>;</code> statements, the editor would split the procedure at each one. Changing the delimiter to <code>$$</code> lets the entire procedure body be sent as one unit. Remember to change it back to <code>;</code> after.</div>
</div>

<div class="t-section">
  <div class="t-h2">Parameter Modes</div>
  <p class="t-p">Parameter format: <code>mode parameterName datatype(size)</code></p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Mode</th><th>Direction</th><th>Description</th></tr>
      <tr><td><code>IN</code></td><td style="color:var(--muted)">Input only</td><td style="color:var(--muted)">Value supplied by caller; procedure reads it but cannot change it. This is the default mode.</td></tr>
      <tr><td><code>OUT</code></td><td style="color:var(--muted)">Output only</td><td style="color:var(--muted)">Procedure sets this value; caller reads it via a user variable (@var) after CALL.</td></tr>
      <tr><td><code>INOUT</code></td><td style="color:var(--muted)">Both</td><td style="color:var(--muted)">Caller provides an initial value; procedure can also modify and return it.</td></tr>
    </table>
  </div>
  <div class="t-callout info">💡 <strong>Every OUT/INOUT parameter needs a matching @variable when calling.</strong> <code>CALL proc('ISM 3112', @total)</code> — the <code>@total</code> captures the output and can be read with <code>SELECT @total</code> afterwards.</div>
</div>

<div class="t-section">
  <div class="t-h2">Variables Inside Procedures</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Type</th><th>Syntax</th><th>Scope</th></tr>
      <tr><td>Local variable</td><td><code>DECLARE total INT;</code></td><td style="color:var(--muted)">Only inside the procedure. Reset to NULL on each CALL.</td></tr>
      <tr><td>User-defined variable</td><td><code>SET @total = 0;</code></td><td style="color:var(--muted)">Available after the procedure ends, until session closes.</td></tr>
    </table>
  </div>
  <div class="t-code">
    <div class="t-code-header">Two ways to assign a variable</div>
    <div class="t-code-body"><span class="sql-cmt">-- Method 1: assign a constant</span>
<span class="sql-kw">SET</span> counter = <span class="sql-num">0</span>;

<span class="sql-cmt">-- Method 2: assign the result of a SELECT (must return exactly one value)</span>
<span class="sql-kw">SET</span> max_mark = (<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(mark) <span class="sql-kw">FROM</span> performance);

<span class="sql-cmt">-- Method 3: SELECT ... INTO (equivalent to Method 2, more readable)</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(mark) <span class="sql-kw">INTO</span> max_mark <span class="sql-kw">FROM</span> performance;</div>
  </div>
  <div class="t-callout danger">❌ <strong>Never name a local variable the same as a column name.</strong> MySQL will silently prefer the column, causing subtle bugs that are very hard to trace.</div>
</div>

<div class="t-section">
  <div class="t-h2">Control Logic in Procedures</div>
  <div class="t-code">
    <div class="t-code-header">IF-ELSEIF-ELSE and WHILE</div>
    <div class="t-code-body"><span class="sql-cmt">-- IF-ELSEIF-ELSE:</span>
<span class="sql-kw">IF</span> condition <span class="sql-kw">THEN</span>
  statements;
<span class="sql-kw">ELSEIF</span> other_condition <span class="sql-kw">THEN</span>
  statements;
<span class="sql-kw">ELSE</span>
  statements;
<span class="sql-kw">END IF</span>;

<span class="sql-cmt">-- WHILE loop (used in Ex 7 sp_populate_finalmarks):</span>
<span class="sql-kw">WHILE</span> counter &lt; totalcount <span class="sql-kw">DO</span>
  <span class="sql-kw">SELECT</span> sid, cid <span class="sql-kw">INTO</span> tmpsid, tmpcid
  <span class="sql-kw">FROM</span> registration <span class="sql-kw">ORDER BY</span> sid, cid <span class="sql-kw">LIMIT</span> <span class="sql-num">1</span> <span class="sql-kw">OFFSET</span> counter;
  <span class="sql-kw">CALL</span> sp_get_SCfinalmarks(tmpsid, tmpcid, tmpmarks);
  <span class="sql-kw">SET</span> counter = counter + <span class="sql-num">1</span>;
<span class="sql-kw">END WHILE</span>;</div>
  </div>
</div>`
  },

  {
    tag: 'proc', tagLabel: 'Proc & Triggers',
    title: 'Triggers',
    subtitle: 'A trigger is a database object that fires automatically when a specific change (INSERT, UPDATE, DELETE) occurs on a table. You never call a trigger — it calls itself.',
    practiceLesson: 32,
    tryButtons: [{label:'▶ Try trigger (audit log)', lessonIdx:32}],
    html: `
<div class="t-section">
  <div class="t-h2">Why Use Triggers?</div>
  <ul class="t-rule-list">
    <li><strong>Enforce business rules globally</strong> — e.g. a student can't register for more than 5 courses per semester. Applied to all applications using the database automatically.</li>
    <li><strong>Validate input data</strong> — e.g. assessment weights must not exceed 100%</li>
    <li><strong>Keep an audit trail</strong> — e.g. log every mark change with a timestamp</li>
    <li><strong>Generate derived values</strong> — auto-compute a column (like final_mark) whenever source data changes</li>
    <li><strong>Faster application development</strong> — no need to code the same rule into every application that touches the database</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Trigger Syntax</div>
  <p class="t-p">Format: <code>trigger_time trigger_event ON table_name FOR EACH ROW</code></p>
  <div class="t-callout info">💡 <strong>Naming convention:</strong> Use <code>trigger_time + table_name + trigger_event</code> — e.g. <code>before_registration_insert</code>, <code>after_performance_update</code>. Makes trigger purpose obvious at a glance.</div>
  <div class="t-code">
    <div class="t-code-header">Example 1 — BEFORE INSERT to enforce a business rule</div>
    <div class="t-code-body"><span class="sql-kw">DELIMITER</span> $$
<span class="sql-kw">CREATE TRIGGER</span> before_registration_insert
  <span class="sql-kw">BEFORE INSERT ON</span> registration <span class="sql-kw">FOR EACH ROW</span>
<span class="sql-kw">BEGIN</span>
  <span class="sql-kw">DECLARE</span> course_count <span class="sql-fn">INT</span>;
  <span class="sql-kw">SET</span> course_count = (
    <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>) <span class="sql-kw">FROM</span> registration
    <span class="sql-kw">WHERE</span> sid <span class="sql-kw">=</span> NEW.sid <span class="sql-kw">AND</span> semester <span class="sql-kw">=</span> NEW.semester
  );
  <span class="sql-kw">IF</span> course_count <span class="sql-kw">=</span> <span class="sql-num">5</span> <span class="sql-kw">THEN</span>
    <span class="sql-kw">SIGNAL</span> sqlstate <span class="sql-str">'45000'</span>
      <span class="sql-kw">SET</span> message_text <span class="sql-kw">=</span> <span class="sql-str">'Trigger Error: student has already registered for 5 courses'</span>;
  <span class="sql-kw">END IF</span>;
<span class="sql-kw">END</span>$$
<span class="sql-kw">DELIMITER</span> ;</div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Example 2 — AFTER UPDATE to keep an audit trail</div>
    <div class="t-code-body"><span class="sql-cmt">-- First create the log table:</span>
<span class="sql-kw">CREATE TABLE</span> performance_log (
  sid <span class="sql-fn">INT</span>, cid <span class="sql-fn">CHAR</span>(<span class="sql-num">8</span>), aid <span class="sql-fn">INT</span>,
  OldMark <span class="sql-fn">INT</span>, UpdateDate <span class="sql-fn">DATETIME</span>
);

<span class="sql-kw">DELIMITER</span> $$
<span class="sql-kw">CREATE TRIGGER</span> after_performance_update
  <span class="sql-kw">AFTER UPDATE ON</span> performance <span class="sql-kw">FOR EACH ROW</span>
<span class="sql-kw">INSERT INTO</span> performance_log <span class="sql-kw">VALUES</span> (
  OLD.sid, OLD.cid, OLD.aid, OLD.mark, <span class="sql-fn">CURRENT_TIMESTAMP</span>
);
<span class="sql-cmt">-- Single statement: no BEGIN...END or delimiter change needed</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">NEW and OLD Keywords</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Event</th><th>OLD available?</th><th>NEW available?</th></tr>
      <tr><td>INSERT</td><td style="color:var(--red)">No (no old row)</td><td style="color:var(--green)">Yes — the row being inserted</td></tr>
      <tr><td>UPDATE</td><td style="color:var(--green)">Yes — row before change</td><td style="color:var(--green)">Yes — row after change</td></tr>
      <tr><td>DELETE</td><td style="color:var(--green)">Yes — row being deleted</td><td style="color:var(--red)">No (no new row)</td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">SIGNAL — Raising Errors</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Keyword</th><th>Meaning</th></tr>
      <tr><td><code>SIGNAL sqlstate '45000'</code></td><td style="color:var(--muted)">Raise a user-defined error. <code>'45000'</code> is the generic unhandled exception code.</td></tr>
      <tr><td><code>SET message_text = '...'</code></td><td style="color:var(--muted)">Custom error message (up to 128 characters) shown to the caller.</td></tr>
    </table>
  </div>
  <div class="t-callout info">💡 <strong>SIGNAL in a BEFORE trigger cancels the operation.</strong> When SIGNAL fires, the INSERT/UPDATE/DELETE is aborted and rolled back — the data change never happens.</div>
</div>

<div class="t-section">
  <div class="t-h2">Trigger Timing: BEFORE vs AFTER</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--orange)">BEFORE</div>
      <p style="font-size:12px;color:var(--muted);line-height:1.6">Runs before the data change is applied. Use to <strong>validate or reject</strong> incoming data. If you SIGNAL an error here, the INSERT/UPDATE/DELETE is cancelled entirely.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">AFTER</div>
      <p style="font-size:12px;color:var(--muted);line-height:1.6">Runs after the data change succeeds. Use to <strong>log changes, update summary tables</strong>, or cascade effects. The change has already happened — you cannot block it here.</p>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Viewing and Managing Triggers</div>
  <div class="t-code">
    <div class="t-code-header">MySQL management commands</div>
    <div class="t-code-body"><span class="sql-cmt">-- List all triggers in the schema:</span>
<span class="sql-kw">SHOW TRIGGERS</span>;

<span class="sql-cmt">-- View trigger code in MySQL Workbench:</span>
<span class="sql-cmt">-- Right-click table → Alter Table → Triggers tab</span>

<span class="sql-cmt">-- Drop a trigger:</span>
<span class="sql-kw">DROP TRIGGER</span> trigger_name;</div>
  </div>
</div>`
  },

  {
    tag: 'proc', tagLabel: 'Proc & Triggers',
    title: 'Proc vs Trigger',
    subtitle: 'Both are stored database objects that contain SQL logic — but they serve very different purposes and behave differently.',
    practiceLesson: 31,
    tryButtons: [{label:'▶ Trigger example', lessonIdx:32}, {label:'▶ Procedure example', lessonIdx:31}],
    html: `
<div class="t-section">
  <div class="t-h2">Side-by-Side Comparison</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Property</th><th style="color:var(--accent)">Stored Procedure</th><th style="color:var(--orange)">Trigger</th></tr>
      <tr><td>How it runs</td><td style="color:var(--muted)">Explicitly called with CALL</td><td style="color:var(--muted)">Fires automatically on INSERT/UPDATE/DELETE</td></tr>
      <tr><td>Can be called from app?</td><td style="color:var(--green)">Yes</td><td style="color:var(--red)">No — triggered by DB event only</td></tr>
      <tr><td>IN parameters</td><td style="color:var(--green)">Yes</td><td style="color:var(--red)">No parameters</td></tr>
      <tr><td>OUT parameters</td><td style="color:var(--green)">Yes</td><td style="color:var(--red)">No</td></tr>
      <tr><td>IF / WHILE logic</td><td style="color:var(--green)">Yes</td><td style="color:var(--green)">Yes</td></tr>
      <tr><td>Can reject a change?</td><td style="color:var(--muted)">n/a (called separately)</td><td style="color:var(--green)">Yes (BEFORE trigger + SIGNAL)</td></tr>
      <tr><td>Best for</td><td style="color:var(--muted)">Reusable business logic, reporting</td><td style="color:var(--muted)">Enforcing rules, audit trails</td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">When to Use Which</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">Use a Stored Procedure when…</div>
      <ul class="t-rule-list">
        <li>Multiple applications need to run the same logic</li>
        <li>You want to reduce repeated SQL across code scripts</li>
        <li>You need to accept input parameters or return values</li>
        <li>The operation is initiated by a user action</li>
      </ul>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--orange)">Use a Trigger when…</div>
      <ul class="t-rule-list">
        <li>A rule must ALWAYS be enforced, regardless of which app inserts data</li>
        <li>You need to log changes automatically without relying on application code</li>
        <li>The action must happen immediately when a table row changes</li>
        <li>You need to validate or block a data change before it's committed</li>
      </ul>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Viewing and Dropping Them</div>
  <div class="t-code">
    <div class="t-code-header">MySQL management commands</div>
    <div class="t-code-body"><span class="sql-cmt">-- List triggers in the current schema:</span>
<span class="sql-kw">SHOW TRIGGERS</span>;

<span class="sql-cmt">-- Drop a trigger:</span>
<span class="sql-kw">DROP TRIGGER</span> trigger_name;

<span class="sql-cmt">-- Drop a procedure:</span>
<span class="sql-kw">DROP PROCEDURE</span> procedure_name;</div>
  </div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'Equal & Not-Equal Join',
    subtitle: 'The implicit FROM/WHERE join syntax — and how to pair rows that intentionally differ.',
    practiceLesson: 33,
    tryButtons: [{label:'▶ Try equal join', lessonIdx:33}],
    html: `
<div class="t-section">
  <div class="t-h2">What Is an Equal Join?</div>
  <p class="t-p">An <strong>Equal Join</strong> (also called an implicit join or theta join) links two tables by listing them both in <code>FROM</code>, separated by a comma, then writing the link condition in <code>WHERE</code>.</p>
  <div class="t-callout info">💡 <strong>Same result as INNER JOIN</strong> — the comma syntax is older but you will see it frequently in IS112 exam questions. Both produce the same rows.</div>
  <div class="t-code">
    <div class="t-code-header">Syntax comparison</div>
    <div class="t-code-body"><span class="sql-cmt">-- Modern explicit syntax:</span>
<span class="sql-kw">SELECT</span> s.sname, r.cid
<span class="sql-kw">FROM</span> student s
<span class="sql-kw">JOIN</span> registration r <span class="sql-kw">ON</span> s.sid = r.sid;

<span class="sql-cmt">-- Equal Join (implicit) — identical result:</span>
<span class="sql-kw">SELECT</span> s.sname, r.cid
<span class="sql-kw">FROM</span> student s, registration r
<span class="sql-kw">WHERE</span> s.sid = r.sid;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">What Is a Not-Equal Join?</div>
  <p class="t-p">A <strong>Not-Equal Join</strong> uses <code>!=</code> (or <code>&lt;&gt;</code>) in the WHERE clause to pair rows that have <em>different</em> values for some column. The most common use: find all distinct pairs of items that share a property.</p>
  <div class="t-code">
    <div class="t-code-header">Find every pair of different students in the same course</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> r1.sid <span class="sql-kw">AS</span> student1, r2.sid <span class="sql-kw">AS</span> student2, r1.cid
<span class="sql-kw">FROM</span> registration r1, registration r2
<span class="sql-kw">WHERE</span> r1.cid = r2.cid       <span class="sql-cmt">-- same course</span>
  <span class="sql-kw">AND</span> r1.sid != r2.sid      <span class="sql-cmt">-- different students</span>
  <span class="sql-kw">AND</span> r1.sid &lt; r2.sid;     <span class="sql-cmt">-- prevent (A,B) + (B,A) duplicates</span></div>
  </div>
  <div class="t-callout warn">⚠️ <strong>Always add <code>a.id &lt; b.id</code></strong> when self-joining to find pairs — without it each pair appears twice: (A,B) and (B,A).</div>
</div>

<div class="t-section">
  <div class="t-h2">Quick Mental Model</div>
  <ul class="t-rule-list">
    <li><strong>Equal Join</strong> — "match these two tables on a shared key" (same as INNER JOIN)</li>
    <li><strong>Not-Equal Join</strong> — "give me all combinations where this column differs" (pair-finding)</li>
    <li>Both use the <code>FROM t1, t2 WHERE …</code> implicit syntax</li>
    <li>Always alias tables (<code>r1</code>, <code>r2</code>) when joining a table to itself</li>
  </ul>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'IF() Function',
    subtitle: 'MySQL\'s compact two-branch conditional — lighter than CASE WHEN for yes/no labels.',
    practiceLesson: 34,
    tryButtons: [{label:'▶ Try IF()', lessonIdx:34}],
    html: `
<div class="t-section">
  <div class="t-h2">Syntax</div>
  <p class="t-p"><code>IF(condition, value_if_true, value_if_false)</code> evaluates the condition and returns one of two values. Think of it as a ternary operator for SQL.</p>
  <div class="t-code">
    <div class="t-code-header">Basic usage</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid, mark,
       IF(mark &gt;= 50, <span class="sql-str">'Pass'</span>, <span class="sql-str">'Fail'</span>) <span class="sql-kw">AS</span> result
<span class="sql-kw">FROM</span> performance;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">IF() Inside Aggregate Functions</div>
  <p class="t-p">A powerful pattern: use <code>IF()</code> inside <code>COUNT()</code> or <code>SUM()</code> to count only rows that match a condition. When the condition is false, return <code>NULL</code> — and aggregates skip NULLs.</p>
  <div class="t-code">
    <div class="t-code-header">Count passes and fails per course in one query</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> cid,
       COUNT(IF(mark &gt;= 50, 1, <span class="sql-kw">NULL</span>)) <span class="sql-kw">AS</span> passes,
       COUNT(IF(mark &lt;  50, 1, <span class="sql-kw">NULL</span>)) <span class="sql-kw">AS</span> fails
<span class="sql-kw">FROM</span> performance
<span class="sql-kw">GROUP BY</span> cid;</div>
  </div>
  <div class="t-callout info">💡 <code>COUNT(NULL)</code> = 0 — NULLs are invisible to COUNT, so returning NULL for the "else" branch effectively skips those rows.</div>
</div>

<div class="t-section">
  <div class="t-h2">IF() vs CASE WHEN</div>
  <ul class="t-rule-list">
    <li>Use <code>IF()</code> for exactly two branches — it's concise</li>
    <li>Use <code>CASE WHEN</code> for three or more branches (A/B/C grades, ranges, etc.)</li>
    <li><code>IF()</code> is MySQL-specific; <code>CASE WHEN</code> is standard SQL</li>
  </ul>
</div>`
  },


  // ── INDEX 24 (ORDER BY) ───────────────────────────────────────────────────
  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'ORDER BY',
    subtitle: 'Sort your query results. Without ORDER BY, SQL makes no guarantee about row order.',
    practiceLesson: 4,
    tryButtons: [{label:'▶ Try ORDER BY', lessonIdx:5}],
    html: `
<div class="t-section">
  <div class="t-h2">Basic Syntax</div>
  <p class="t-p"><code>ORDER BY</code> is always the last clause in a SELECT statement. It sorts the final result — it runs after everything else including SELECT.</p>
  <div class="t-code">
    <div class="t-code-header">ASC and DESC</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sname, mark <span class="sql-kw">FROM</span> performance
<span class="sql-kw">ORDER BY</span> mark <span class="sql-kw">ASC</span>;   <span class="sql-cmt">-- smallest first (default if omitted)</span>

<span class="sql-kw">SELECT</span> sname, mark <span class="sql-kw">FROM</span> performance
<span class="sql-kw">ORDER BY</span> mark <span class="sql-kw">DESC</span>;  <span class="sql-cmt">-- largest first</span></div>
  </div>
  <ul class="t-rule-list">
    <li><code>ASC</code> — A→Z for text, 1→9 for numbers, earliest→latest for dates</li>
    <li><code>DESC</code> — Z→A, 9→1, latest→earliest</li>
    <li><strong>Default is ASC</strong> — omitting ASC/DESC sorts ascending</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Multi-Column Sorting</div>
  <p class="t-p">You can sort by more than one column. MySQL sorts by the first column; rows that tie on the first are then sorted by the second, and so on.</p>
  <div class="t-code">
    <div class="t-code-header">Highest mark first — alphabetical for ties</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sname, mark <span class="sql-kw">FROM</span> performance
<span class="sql-kw">ORDER BY</span> mark <span class="sql-kw">DESC</span>, sname <span class="sql-kw">ASC</span>;

<span class="sql-cmt">-- mark 90 → Alice, Bob (tied → sorted A→Z by name)
-- mark 75 → Clark
-- mark 60 → Dave</span></div>
  </div>
  <div class="t-callout info">💡 Each column in the list gets its own ASC/DESC independently.</div>
</div>

<div class="t-section">
  <div class="t-h2">Sorting by Aliases</div>
  <p class="t-p">ORDER BY runs after SELECT, so you can use aliases defined in SELECT — unlike WHERE and HAVING.</p>
  <div class="t-code">
    <div class="t-code-header">Alias in ORDER BY — valid</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> cid, <span class="sql-fn">MAX</span>(mark) <span class="sql-kw">AS</span> best_mark
<span class="sql-kw">FROM</span> performance
<span class="sql-kw">GROUP BY</span> cid
<span class="sql-kw">ORDER BY</span> best_mark <span class="sql-kw">DESC</span>;  <span class="sql-cmt">-- ✅ works because ORDER BY runs after SELECT</span></div>
  </div>
</div>`
  },

  // ── INDEX 26 ──────────────────────────────────────────────────────────────
  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'INSERT INTO',
    subtitle: 'Three forms of INSERT — and why the column-list form is the safest to use.',
    practiceLesson: 6,
    tryButtons: [{label:'▶ Try INSERT', lessonIdx:6}],
    html: `
<div class="t-section">
  <div class="t-h2">Three INSERT Forms</div>
  <div class="t-code">
    <div class="t-code-header">Form 1 — all columns, in table order</div>
    <div class="t-code-body"><span class="sql-kw">INSERT INTO</span> student <span class="sql-kw">VALUES</span> (<span class="sql-num">38214</span>, <span class="sql-str">'Ama'</span>);
<span class="sql-cmt">-- Values must match the exact column order the table was defined with</span></div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Form 2 — specify columns explicitly (recommended)</div>
    <div class="t-code-body"><span class="sql-kw">INSERT INTO</span> student (sid, sname) <span class="sql-kw">VALUES</span> (<span class="sql-num">38214</span>, <span class="sql-str">'Ama'</span>);
<span class="sql-cmt">-- The column list sets the order, not the table definition
-- Omitted columns receive their default value or NULL</span></div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Form 3 — multiple rows in one statement</div>
    <div class="t-code-body"><span class="sql-kw">INSERT INTO</span> student (sid, sname) <span class="sql-kw">VALUES</span>
  (<span class="sql-num">38214</span>, <span class="sql-str">'Ama'</span>),
  (<span class="sql-num">54907</span>, <span class="sql-str">'Bob'</span>),
  (<span class="sql-num">66324</span>, <span class="sql-str">'Clark'</span>);</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">AUTO_INCREMENT and Column-List INSERT</div>
  <p class="t-p">If a column is <code>AUTO_INCREMENT</code>, leave it out of the INSERT — MySQL assigns the next ID automatically. This requires the column-list form (Form 2/3), since Form 1 demands a value for every column.</p>
  <div class="t-code">
    <div class="t-code-header">Skipping the AUTO_INCREMENT column</div>
    <div class="t-code-body"><span class="sql-cmt">-- category_id is AUTO_INCREMENT — don't include it</span>
<span class="sql-kw">INSERT INTO</span> category (category_name) <span class="sql-kw">VALUES</span>
  (<span class="sql-str">'Food'</span>),         <span class="sql-cmt">-- gets id 1</span>
  (<span class="sql-str">'Transport'</span>),    <span class="sql-cmt">-- gets id 2</span>
  (<span class="sql-str">'Entertainment'</span>); <span class="sql-cmt">-- gets id 3</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Why Form 2 is Safer</div>
  <ul class="t-rule-list">
    <li><strong>Order-independent</strong> — if column order in the table ever changes, your INSERT still maps correctly</li>
    <li><strong>Handles AUTO_INCREMENT</strong> — you can cleanly skip auto-assigned columns</li>
    <li><strong>Self-documenting</strong> — the statement shows exactly which value maps to which column</li>
  </ul>
  <div class="t-callout warn">⚠️ Form 1 (no column list) breaks silently if the table's column order changes — values get mapped to the wrong columns.</div>
</div>`
  },

  // ── INDEX 27 ──────────────────────────────────────────────────────────────
  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'SQL Naming Conventions',
    subtitle: 'Rules for naming databases, tables, and columns in MySQL.',
    practiceLesson: 29,
    tryButtons: [],
    html: `
<div class="t-section">
  <div class="t-h2">The Rules</div>
  <ul class="t-rule-list">
    <li><strong>Allowed characters:</strong> letters (a–z, A–Z), digits (0–9), and underscores (<code>_</code>) only — no spaces or special characters</li>
    <li><strong>No SQL reserved keywords</strong> as names — don't name a column <code>SELECT</code>, <code>FROM</code>, <code>TABLE</code>, etc.</li>
    <li><strong>Max 64 characters</strong> per name in MySQL</li>
    <li><strong>Use snake_case</strong> for multi-word names: <code>account_name</code>, not <code>accountName</code> or <code>account name</code></li>
    <li><strong>Constraint names must be unique across the entire schema</strong>, not just within one table</li>
  </ul>
  <div class="t-callout info">💡 SQL keywords are conventionally written in UPPERCASE, names in lowercase. MySQL is case-insensitive for names, but consistent casing makes queries far easier to read.</div>
</div>

<div class="t-section">
  <div class="t-h2">Good vs Bad Names</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Bad</th><th>Problem</th><th>Good</th></tr>
      <tr><td><code>account name</code></td><td style="color:var(--muted)">Space in name</td><td><code>account_name</code></td></tr>
      <tr><td><code>SELECT</code></td><td style="color:var(--muted)">Reserved keyword</td><td><code>selected_option</code></td></tr>
      <tr><td><code>2ndRecord</code></td><td style="color:var(--muted)">Starts with digit</td><td><code>second_record</code></td></tr>
      <tr><td><code>pk</code> (reused)</td><td style="color:var(--muted)">Constraint names clash</td><td><code>category_pk</code>, <code>account_pk</code></td></tr>
    </table>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Naming Constraints</div>
  <p class="t-p">The standard pattern is <code>tablename_columnname_type</code> — it guarantees uniqueness and makes the constraint self-describing.</p>
  <div class="t-code">
    <div class="t-code-header">Consistent constraint naming</div>
    <div class="t-code-body"><span class="sql-kw">CONSTRAINT</span> student_pk          <span class="sql-kw">PRIMARY KEY</span> (sid)
<span class="sql-kw">CONSTRAINT</span> registration_pk     <span class="sql-kw">PRIMARY KEY</span> (sid, cid)
<span class="sql-kw">CONSTRAINT</span> registration_sid_fk  <span class="sql-kw">FOREIGN KEY</span> (sid) <span class="sql-kw">REFERENCES</span> student(sid)
<span class="sql-kw">CONSTRAINT</span> registration_cid_fk  <span class="sql-kw">FOREIGN KEY</span> (cid) <span class="sql-kw">REFERENCES</span> course(cid)</div>
  </div>
</div>`
  },

  // ── INDEX 28 ──────────────────────────────────────────────────────────────
  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'CREATE DATABASE & USE',
    subtitle: 'Before you can create tables in MySQL, you need a database to put them in.',
    practiceLesson: 29,
    tryButtons: [],
    html: `
<div class="t-section">
  <div class="t-h2">The Two Setup Commands</div>
  <p class="t-p">A MySQL server can hold many separate databases. You first create the database, then tell MySQL which one to use — all subsequent commands apply to that database until you switch.</p>
  <div class="t-code">
    <div class="t-code-header">Full setup sequence</div>
    <div class="t-code-body"><span class="sql-cmt">-- Step 1: Create the database</span>
<span class="sql-kw">CREATE DATABASE</span> my_finances;

<span class="sql-cmt">-- Step 2: Switch into it</span>
<span class="sql-kw">USE</span> my_finances;

<span class="sql-cmt">-- Step 3: All CREATE TABLE / INSERT / SELECT now apply here</span>
<span class="sql-kw">CREATE TABLE</span> account ( ... );</div>
  </div>
  <div class="t-callout warn">⚠️ Running <code>CREATE TABLE</code> without <code>USE</code> first causes an error — MySQL doesn't know which database to put the table in.</div>
</div>

<div class="t-section">
  <div class="t-h2">In the Playground vs MySQL Workbench</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th></th><th>Playground</th><th>MySQL Workbench / Exam</th></tr>
      <tr><td>Database setup</td><td style="color:var(--muted)">Auto-created on load</td><td><code>CREATE DATABASE</code> + <code>USE</code> required</td></tr>
      <tr><td>CREATE TABLE</td><td style="color:var(--muted)">Works immediately</td><td style="color:var(--muted)">Must USE a database first</td></tr>
    </table>
  </div>
  <p class="t-p" style="margin-top:12px">The playground already has its database selected — but you will need them when writing full schema creation scripts for assignments or exams.</p>
</div>`
  },

  // ── THEORY[28] ── Basic SELECT ──────────────────────────────────────────────
  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'Basic SELECT',
    subtitle: 'SELECT is the most fundamental SQL command. It asks the database: give me some data. Everything else — WHERE, GROUP BY, JOIN — is built on top of it.',
    practiceLesson: 0,
    tryButtons: [{label:'▶ Try SELECT *', lessonIdx:0}, {label:'▶ SELECT columns', lessonIdx:1}, {label:'▶ Try DISTINCT', lessonIdx:2}],
    html: `
<div class="t-section">
  <div class="t-h2">SELECT * — Get Everything</div>
  <p class="t-p">SELECT is how you ask the database for data. The <code>*</code> means "all columns". <code>FROM</code> tells SQL which table to look in.</p>
  <div class="t-code">
    <div class="t-code-header">Syntax</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> <span class="sql-kw">*</span>
<span class="sql-kw">FROM</span> student;
<span class="sql-cmt">-- Returns every row, every column from the student table</span></div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">SELECT Specific Columns</div>
  <p class="t-p">Instead of <code>*</code>, name exactly which columns you want. Only those columns appear in the result — useful when a table has many columns you don't need.</p>
  <div class="t-code">
    <div class="t-code-header">Pick your columns</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid, sname
<span class="sql-kw">FROM</span> student;   <span class="sql-cmt">-- only these two columns</span>

<span class="sql-kw">SELECT</span> cid, cname <span class="sql-kw">FROM</span> course;
<span class="sql-kw">SELECT</span> fid, fname <span class="sql-kw">FROM</span> faculty;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Column Aliases — AS</div>
  <p class="t-p">Rename a column in your output using <code>AS</code>. The alias only exists in the result — it doesn't change the table. Useful for computed columns and making output readable.</p>
  <div class="t-code">
    <div class="t-code-header">Column aliases</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> sid <span class="sql-kw">AS</span> student_id, sname <span class="sql-kw">AS</span> student_name
<span class="sql-kw">FROM</span> student;

<span class="sql-cmt">-- Useful with calculations:</span>
<span class="sql-kw">SELECT</span> mark <span class="sql-kw">*</span> <span class="sql-num">0.5</span> <span class="sql-kw">AS</span> half_mark <span class="sql-kw">FROM</span> performance;</div>
  </div>
  <div class="t-callout warn">⚠️ <strong>Aliases run late.</strong> SELECT executes after WHERE and HAVING, so you cannot reference a SELECT alias inside WHERE or HAVING at the same level. Wrap in a CTE or subquery instead.</div>
</div>

<div class="t-section">
  <div class="t-h2">DISTINCT — Remove Duplicates</div>
  <p class="t-p">Without DISTINCT, the same value can appear many times. Add DISTINCT right after SELECT to keep only unique rows.</p>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--red)">Without DISTINCT</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> cid <span class="sql-kw">FROM</span> registration;
<span class="sql-cmt">-- ISM 4212 appears 3×</span>
<span class="sql-cmt">-- ISM 3112 appears 4×</span></div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">With DISTINCT</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT DISTINCT</span> cid
<span class="sql-kw">FROM</span> registration;
<span class="sql-cmt">-- Each CID appears once</span></div></div>
    </div>
  </div>
  <div class="t-callout info">💡 DISTINCT applies to the <em>entire row</em>. <code>SELECT DISTINCT sid, cid</code> keeps rows where the <em>combination</em> of both columns is unique — not just the first column.</div>
</div>`
  },

  // ── THEORY[29] ── UPDATE & DELETE ───────────────────────────────────────────
  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'UPDATE & DELETE',
    subtitle: 'Two DML commands that modify existing data. Both are permanent — and both are catastrophic if you forget the WHERE clause.',
    practiceLesson: 7,
    tryButtons: [{label:'▶ Try UPDATE', lessonIdx:7}, {label:'▶ Try DELETE', lessonIdx:8}],
    html: `
<div class="t-section">
  <div class="t-h2">UPDATE — Changing Existing Data</div>
  <p class="t-p">UPDATE modifies values in existing rows. The <code>SET</code> clause says what to change. The <code>WHERE</code> clause says which rows to target.</p>
  <div class="t-code">
    <div class="t-code-header">Syntax</div>
    <div class="t-code-body"><span class="sql-kw">UPDATE</span> faculty
<span class="sql-kw">SET</span>    fname <span class="sql-kw">=</span> <span class="sql-str">'Collin'</span>
<span class="sql-kw">WHERE</span>  fid <span class="sql-kw">=</span> <span class="sql-num">4756</span>;
<span class="sql-cmt">-- ↑ table    ↑ what to change    ↑ which row(s)</span>

<span class="sql-cmt">-- Update multiple columns at once:</span>
<span class="sql-kw">UPDATE</span> student
<span class="sql-kw">SET</span>    sname <span class="sql-kw">=</span> <span class="sql-str">'Bob Jr'</span>
<span class="sql-kw">WHERE</span>  sid <span class="sql-kw">=</span> <span class="sql-num">54907</span>;</div>
  </div>
  <div class="t-callout danger">🚨 <strong>Always include WHERE.</strong> Without it, <em>every row</em> in the table is updated. <code>UPDATE faculty SET fname = 'Collin'</code> renames every faculty member.</div>
</div>

<div class="t-section">
  <div class="t-h2">DELETE — Removing Rows</div>
  <p class="t-p">DELETE removes entire rows from a table. Without WHERE, every row is gone.</p>
  <div class="t-code">
    <div class="t-code-header">Syntax</div>
    <div class="t-code-body"><span class="sql-kw">DELETE FROM</span> student
<span class="sql-kw">WHERE</span> sid <span class="sql-kw">=</span> <span class="sql-num">99999</span>;
<span class="sql-cmt">-- Removes only the row where sid = 99999</span>

<span class="sql-cmt">-- DANGER: no WHERE clause = wipes the entire table:</span>
<span class="sql-cmt">-- DELETE FROM student;  ← every student gone</span></div>
  </div>
  <div class="t-callout danger">🚨 <strong>DELETE FROM table (no WHERE)</strong> empties the table completely. It cannot be undone. The table structure still exists, but all data is gone.</div>
</div>

<div class="t-section">
  <div class="t-h2">The Safe Workflow</div>
  <p class="t-p">Before running UPDATE or DELETE, run a SELECT with the same WHERE clause first. If the SELECT returns exactly the rows you expect, then replace SELECT with UPDATE/DELETE.</p>
  <div class="t-code">
    <div class="t-code-header">Verify before you change</div>
    <div class="t-code-body"><span class="sql-cmt">-- Step 1: preview what you're about to change</span>
<span class="sql-kw">SELECT</span> <span class="sql-kw">*</span> <span class="sql-kw">FROM</span> faculty <span class="sql-kw">WHERE</span> fid <span class="sql-kw">=</span> <span class="sql-num">4756</span>;

<span class="sql-cmt">-- Step 2: only once you're confident, run the UPDATE</span>
<span class="sql-kw">UPDATE</span> faculty <span class="sql-kw">SET</span> fname <span class="sql-kw">=</span> <span class="sql-str">'Collin'</span> <span class="sql-kw">WHERE</span> fid <span class="sql-kw">=</span> <span class="sql-num">4756</span>;

<span class="sql-cmt">-- Step 3: verify the change</span>
<span class="sql-kw">SELECT</span> <span class="sql-kw">*</span> <span class="sql-kw">FROM</span> faculty <span class="sql-kw">WHERE</span> fid <span class="sql-kw">=</span> <span class="sql-num">4756</span>;</div>
  </div>
</div>`
  },

  // ── THEORY[30] ── CURRENT_TIMESTAMP ──────────────────────────────────────────
  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'CURRENT_TIMESTAMP',
    subtitle: 'Built-in functions that return the current date and time — useful for logging when a row was created or last modified.',
    practiceLesson: 35,
    tryButtons: [{label:'▶ Try CURRENT_TIMESTAMP', lessonIdx:35}],
    html: `
<div class="t-section">
  <div class="t-h2">Getting the Current Time</div>
  <p class="t-p">MySQL provides two equivalent ways to get the current timestamp. Both return the date and time at the moment the query runs.</p>
  <div class="t-code">
    <div class="t-code-header">MySQL syntax</div>
    <div class="t-code-body"><span class="sql-fn">CURRENT_TIMESTAMP</span>   <span class="sql-cmt">-- standard SQL</span>
<span class="sql-fn">NOW</span>()                  <span class="sql-cmt">-- MySQL shorthand, identical result</span>

<span class="sql-cmt">-- Example output: 2025-01-15 14:32:07</span></div>
  </div>
  <div class="t-callout info">💡 <code>CURRENT_TIMESTAMP</code> and <code>NOW()</code> give the same value.</div>
</div>

<div class="t-section">
  <div class="t-h2">Using Timestamps in Tables</div>
  <p class="t-p">The most common use is logging when a row was inserted — either by passing <code>CURRENT_TIMESTAMP</code> in an INSERT, or by giving the column a DEFAULT in the CREATE TABLE definition so it fills in automatically.</p>
  <div class="t-code">
    <div class="t-code-header">Create a table with a timestamp column</div>
    <div class="t-code-body"><span class="sql-kw">CREATE TABLE</span> event_log (
  event_id  <span class="sql-fn">INT</span>          <span class="sql-kw">NOT NULL</span>,
  message   <span class="sql-fn">TEXT</span>,
  logged_at <span class="sql-fn">DATETIME</span> <span class="sql-kw">DEFAULT</span> <span class="sql-fn">CURRENT_TIMESTAMP</span>
);

<span class="sql-cmt">-- Omit logged_at — filled in automatically:</span>
<span class="sql-kw">INSERT INTO</span> event_log (event_id, message)
<span class="sql-kw">VALUES</span> (<span class="sql-num">1</span>, <span class="sql-str">'User logged in'</span>);

<span class="sql-kw">SELECT</span> <span class="sql-kw">*</span> <span class="sql-kw">FROM</span> event_log;</div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">Triggers + CURRENT_TIMESTAMP</div>
  <p class="t-p">A common trigger pattern is recording <em>when</em> a change happened. The audit log trigger in the Triggers theory used <code>CURRENT_TIMESTAMP</code> to stamp each captured change — so you can see exactly when a mark was modified.</p>
  <div class="t-code">
    <div class="t-code-header">Audit log using CURRENT_TIMESTAMP</div>
    <div class="t-code-body"><span class="sql-kw">CREATE TRIGGER</span> trg_after_update
<span class="sql-kw">AFTER UPDATE ON</span> performance <span class="sql-kw">FOR EACH ROW</span>
<span class="sql-kw">BEGIN</span>
  <span class="sql-kw">INSERT INTO</span> audit_log
  <span class="sql-kw">VALUES</span> (OLD.sid, OLD.mark, NEW.mark, <span class="sql-fn">CURRENT_TIMESTAMP</span>);
<span class="sql-kw">END</span>;</div>
  </div>
</div>`
  },

];

export const EXERCISES = {
  ex4: {
    title: 'Extra Ex 4', subtitle: 'Basic SQL',
    qs: [
    { label: `a`, question: `Add a student with SID = 65798 and SNAME = 'Lopez' into the STUDENT table.`, starter: `INSERT INTO student VALUES (65798, 'Lopez');
SELECT * FROM student;`, solution: `INSERT INTO student VALUES (65798, 'Lopez');` },
    { label: `b`, question: `Remove student with SID = 65798 from the STUDENT table.`, starter: `-- First add them back, then delete:
INSERT INTO student VALUES (65798, 'Lopez');
DELETE FROM student WHERE sid = 65798;
SELECT * FROM student;`, solution: `DELETE FROM student WHERE sid = 65798;` },
    { label: `c`, question: `Change the name of the faculty with FID = 4756 from 'Coke' to 'Collin'.`, starter: `UPDATE faculty SET fname = 'Collin' WHERE fid = 4756;
SELECT * FROM faculty;`, solution: `UPDATE faculty SET fname = 'Collin' WHERE fid = 4756;` },
    { label: `d`, question: `Return ANAME of assessments with WEIGHT > 0.3.`, starter: `SELECT aname FROM assessment WHERE weight > 0.3;`, solution: `SELECT aname FROM assessment WHERE weight > 0.3;` },
    { label: `e`, question: `Return SID and SNAME of students having SID less than 50000.`, starter: `SELECT sid, sname FROM student WHERE sid < 50000;`, solution: `SELECT sid, sname FROM student WHERE sid < 50000;` },
    { label: `f`, question: `Return FNAME of the faculty member whose FID is 4756.`, starter: `SELECT fname FROM faculty WHERE fid = 4756;`, solution: `SELECT fname FROM faculty WHERE fid = 4756;` },
    { label: `g`, question: `Find the faculty members who have qualified to teach since year 1993 (inclusive). List FID, CID and DATE_QUALIFIED.`, starter: `SELECT fid, cid, date_qualified FROM qualification
WHERE EXTRACT(year FROM date_qualified) >= 1993;`, solution: `SELECT fid, cid, date_qualified FROM qualification
WHERE EXTRACT(year FROM date_qualified) >= 1993;` },
    { label: `h`, question: `Return FNAME of all faculty members with name containing the character 'a'.`, starter: `SELECT fname FROM faculty WHERE fname LIKE '%a%';`, solution: `SELECT fname FROM faculty WHERE fname LIKE '%a%';` },
    { label: `i`, question: `Display CID and CNAME for all courses with an 'ISM' prefix in the CID.`, starter: `SELECT cid, cname FROM course WHERE cid LIKE 'ISM%';`, solution: `SELECT cid, cname FROM course WHERE cid LIKE 'ISM%';` },
    { label: `j`, question: `Display the lowest assessment mark of student having SID = 54907.`, starter: `SELECT MIN(mark) AS lowest_mark FROM performance WHERE sid = 54907;`, solution: `SELECT MIN(mark) AS lowest_mark FROM performance WHERE sid = 54907;` },
    { label: `k`, question: `Return the number of students enrolled in course 'ISM 4212' in semester 'I-2001'.`, starter: `SELECT COUNT(*) AS enrolled
FROM registration
WHERE cid = 'ISM 4212' AND semester = 'I-2001';`, solution: `SELECT COUNT(*) AS enrolled FROM registration
WHERE cid = 'ISM 4212' AND semester = 'I-2001';` },
    { label: `l`, question: `Return the total number of DISTINCT students who registered in semester 'I-2001'.`, starter: `SELECT COUNT(DISTINCT sid) AS total_students
FROM registration WHERE semester = 'I-2001';`, solution: `SELECT COUNT(DISTINCT sid) AS total_students
FROM registration WHERE semester = 'I-2001';
-- COUNT(DISTINCT sid) not COUNT(*) — one student can register multiple courses` },
    { label: `m`, question: `List FID of faculty qualified to teach ISM 3112 or ISM 3113 with qualified date in September. Include CID and DATE_QUALIFIED.`, starter: `SELECT fid, cid, date_qualified FROM qualification
WHERE cid IN ('ISM 3112','ISM 3113')
  AND EXTRACT(month FROM date_qualified) = 9;`, solution: `SELECT fid, cid, date_qualified FROM qualification
WHERE cid IN ('ISM 3112','ISM 3113')
  AND EXTRACT(month FROM date_qualified) = 9;` },
    { label: `n`, question: `Display CID of courses offered in semester I-2001. List each course only once.`, starter: `SELECT DISTINCT cid FROM registration WHERE semester = 'I-2001';`, solution: `SELECT DISTINCT cid FROM registration WHERE semester = 'I-2001';` },
    { label: `o`, question: `List SID and SNAME of all students in alphabetical order by SNAME.`, starter: `SELECT sid, sname FROM student ORDER BY sname ASC;`, solution: `SELECT sid, sname FROM student ORDER BY sname ASC;` },
    { label: `p`, question: `For each student in PERFORMANCE, return SID and the highest mark in any assessment.`, starter: `SELECT sid, MAX(mark) AS best_mark FROM performance GROUP BY sid;`, solution: `SELECT sid, MAX(mark) AS best_mark FROM performance GROUP BY sid;` },
    { label: `q`, question: `For each room type, return TYPE and the total number of rooms of that type.`, starter: `SELECT type, COUNT(*) AS room_count FROM room GROUP BY type;`, solution: `SELECT type, COUNT(*) AS room_count FROM room GROUP BY type;` },
    { label: `r`, question: `For each course in QUALIFICATION, return CID and the number of qualified faculty.`, starter: `SELECT cid, COUNT(*) AS faculty_count FROM qualification GROUP BY cid;`, solution: `SELECT cid, COUNT(*) AS faculty_count FROM qualification GROUP BY cid;` },
    { label: `s`, question: `For each student in REGISTRATION, return SID and the number of courses registered.`, starter: `SELECT sid, COUNT(*) AS num_courses FROM registration GROUP BY sid;`, solution: `SELECT sid, COUNT(*) AS num_courses FROM registration GROUP BY sid;` },
    { label: `t`, question: `For assessments of course 'ISM 4212' in PERFORMANCE, return AID, min, max, and avg mark.`, starter: `SELECT aid, MIN(mark) AS min_mark, MAX(mark) AS max_mark, ROUND(AVG(mark),2) AS avg_mark
FROM performance
WHERE cid = 'ISM 4212'
GROUP BY aid;`, solution: `SELECT aid, MIN(mark), MAX(mark), ROUND(AVG(mark),2) AS avg_mark
FROM performance WHERE cid = 'ISM 4212' GROUP BY aid;` },
    { label: `u`, question: `For each course in PERFORMANCE, return CID, AID, min, max, and avg mark.`, starter: `SELECT cid, aid, MIN(mark), MAX(mark), ROUND(AVG(mark),2) AS avg_mark
FROM performance GROUP BY cid, aid
ORDER BY cid, aid;`, solution: `SELECT cid, aid, MIN(mark), MAX(mark), ROUND(AVG(mark),2) AS avg_mark
FROM performance GROUP BY cid, aid ORDER BY cid, aid;` },
    { label: `v`, question: `For each course in PERFORMANCE with CID ≠ 'ISM 4212', return CID, AID, min, max, avg mark.`, starter: `SELECT cid, aid, MIN(mark), MAX(mark), ROUND(AVG(mark),2) AS avg_mark
FROM performance
WHERE cid <> 'ISM 4212'
GROUP BY cid, aid;`, solution: `SELECT cid, aid, MIN(mark), MAX(mark), ROUND(AVG(mark),2) AS avg_mark
FROM performance WHERE cid <> 'ISM 4212' GROUP BY cid, aid;` },
    { label: `w`, question: `Display CID and total qualified faculty for all courses that can be taught by AT LEAST 2 faculty.`, starter: `SELECT cid, COUNT(*) AS qualified_faculty
FROM qualification
GROUP BY cid
HAVING qualified_faculty >= 2;`, solution: `SELECT cid, COUNT(*) AS qualified_faculty
FROM qualification GROUP BY cid HAVING qualified_faculty >= 2;` }
  ]
  },
  ex5: {
    title: 'Extra Ex 5', subtitle: 'Joins',
    qs: [
    { label: `a`, question: `For each student registered in semester 'I-2001', list SID, SNAME, and CID of their courses.`, starter: `SELECT s.sid, s.sname, r.cid
FROM student s
JOIN registration r ON s.sid = r.sid
WHERE r.semester = 'I-2001';`, solution: `SELECT s.sid, s.sname, r.cid
FROM student s
JOIN registration r ON s.sid = r.sid
WHERE r.semester = 'I-2001';` },
    { label: `b`, question: `Return FID and FNAME of all faculty qualified to teach in year 1995.`, starter: `SELECT DISTINCT f.fid, f.fname
FROM faculty f
JOIN qualification q ON f.fid = q.fid
WHERE EXTRACT(year FROM q.date_qualified) = 1995;`, solution: `SELECT DISTINCT f.fid, f.fname
FROM faculty f
JOIN qualification q ON f.fid = q.fid
WHERE EXTRACT(year FROM q.date_qualified) = 1995;` },
    { label: `c`, question: `Display CNAME and CID of courses Prof. Ama is qualified to teach. Order by CID descending.`, starter: `SELECT c.cname, q.cid
FROM qualification q
JOIN faculty f ON q.fid = f.fid
JOIN course c ON c.cid = q.cid
WHERE f.fname = 'Ama'
ORDER BY q.cid DESC;`, solution: `SELECT c.cname, q.cid
FROM qualification q
JOIN faculty f ON q.fid = f.fid
JOIN course c ON c.cid = q.cid
WHERE f.fname = 'Ama'
ORDER BY q.cid DESC;` },
    { label: `d`, question: `For each faculty in QUALIFICATION, return FID and FNAME. Order by FNAME ascending.`, starter: `SELECT DISTINCT f.fid, f.fname
FROM faculty f
JOIN qualification q ON f.fid = q.fid
ORDER BY f.fname ASC;`, solution: `SELECT DISTINCT f.fid, f.fname
FROM faculty f
JOIN qualification q ON f.fid = q.fid
ORDER BY f.fname ASC;` },
    { label: `e`, question: `Return SID of students enrolled in 'Syst Analysis' during semester I-2001.`, starter: `SELECT r.sid
FROM registration r
JOIN course c ON r.cid = c.cid
WHERE c.cname = 'Syst Analysis' AND r.semester = 'I-2001';`, solution: `SELECT r.sid FROM registration r
JOIN course c ON r.cid = c.cid
WHERE c.cname = 'Syst Analysis' AND r.semester = 'I-2001';` },
    { label: `f`, question: `Return SID and SNAME of students enrolled in 'Syst Analysis' during semester I-2001.`, starter: `SELECT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
JOIN course c ON r.cid = c.cid
WHERE c.cname = 'Syst Analysis' AND r.semester = 'I-2001';`, solution: `SELECT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
JOIN course c ON r.cid = c.cid
WHERE c.cname = 'Syst Analysis' AND r.semester = 'I-2001';` },
    { label: `g`, question: `Return CNAME, CID of courses registered by students whose names start with 'a'. Include SNAME.`, starter: `SELECT c.cname, c.cid, s.sname
FROM course c
JOIN registration r ON c.cid = r.cid
JOIN student s ON r.sid = s.sid
WHERE s.sname LIKE 'a%';`, solution: `SELECT c.cname, c.cid, s.sname
FROM course c
JOIN registration r ON c.cid = r.cid
JOIN student s ON r.sid = s.sid
WHERE s.sname LIKE 'a%';` },
    { label: `h`, question: `Return SID and SNAME of students enrolled in at least one course Prof. Berry can teach.`, starter: `SELECT DISTINCT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
JOIN qualification q ON q.cid = r.cid
JOIN faculty f ON f.fid = q.fid
WHERE f.fname = 'Berry';`, solution: `SELECT DISTINCT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
JOIN qualification q ON q.cid = r.cid
JOIN faculty f ON f.fid = q.fid
WHERE f.fname = 'Berry';` },
    { label: `i`, question: `Return FID and FNAME for ALL faculty. If they can teach, return CID of those courses too.`, starter: `SELECT f.fid, f.fname, q.cid
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid;`, solution: `SELECT f.fid, f.fname, q.cid
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid;
-- LEFT JOIN keeps faculty with no qualifications (Ester appears with NULL cid)` },
    { label: `j`, question: `Return FID and FNAME for ALL faculty. If they can teach, return CNAME of those courses too.`, starter: `SELECT f.fid, f.fname, c.cname
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
LEFT JOIN course c ON c.cid = q.cid;`, solution: `SELECT f.fid, f.fname, c.cname
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
LEFT JOIN course c ON c.cid = q.cid;` },
    { label: `k`, question: `Return FID and FNAME for ALL faculty. Display the number of courses each can teach.`, starter: `SELECT f.fid, f.fname, COUNT(DISTINCT q.cid) AS courses_can_teach
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
GROUP BY f.fid, f.fname;`, solution: `SELECT f.fid, f.fname, COUNT(DISTINCT q.cid) AS courses_can_teach
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
GROUP BY f.fid, f.fname;
-- LEFT JOIN ensures Ester shows 0 instead of disappearing` },
    { label: `l`, question: `Return SID and SNAME of ALL students. Show number of courses each registered in I-2002. ZERO for none.`, starter: `SELECT s.sid, s.sname, COUNT(DISTINCT r.cid) AS courses_i2002
FROM student s
LEFT JOIN registration r ON r.sid = s.sid AND r.semester = 'I-2002'
GROUP BY s.sid, s.sname;`, solution: `SELECT s.sid, s.sname, COUNT(DISTINCT r.cid) AS courses_i2002
FROM student s
LEFT JOIN registration r ON r.sid = s.sid AND r.semester = 'I-2002'
GROUP BY s.sid, s.sname;
-- The semester filter goes in ON, not WHERE — otherwise LEFT JOIN becomes INNER JOIN` },
    { label: `m`, question: `Return CID and CNAME of ALL courses. Show number of students registered in I-2002 per course.`, starter: `SELECT c.cid, c.cname, COUNT(r.sid) AS students
FROM course c
LEFT JOIN registration r ON c.cid = r.cid AND r.semester = 'I-2002'
GROUP BY c.cid, c.cname;`, solution: `SELECT c.cid, c.cname, COUNT(r.sid) AS students
FROM course c
LEFT JOIN registration r ON c.cid = r.cid AND r.semester = 'I-2002'
GROUP BY c.cid, c.cname;` },
    { label: `n`, question: `Find all pairs of student and faculty with the SAME name. Output: (SID, FID, NAME).`, starter: `SELECT s.sid, f.fid, s.sname AS name
FROM student s
JOIN faculty f ON s.sname = f.fname;`, solution: `SELECT s.sid, f.fid, s.sname AS name
FROM student s
JOIN faculty f ON s.sname = f.fname;
-- Non-equi join: the join condition uses = but matches on name, not a FK` },
    { label: `o`, question: `Find all pairs of student and faculty with DIFFERENT names. Output: (SID, SNAME, FID, FNAME).`, starter: `SELECT s.sid, s.sname, f.fid, f.fname
FROM student s
JOIN faculty f ON s.sname <> f.fname
ORDER BY s.sid, f.fid;`, solution: `SELECT s.sid, s.sname, f.fid, f.fname
FROM student s
JOIN faculty f ON s.sname <> f.fname
ORDER BY s.sid, f.fid;
-- Not-equal join: every student paired with every faculty whose name differs` },
    { label: `p`, question: `Show FINALMARK per student per course from PERFORMANCE. Output: (CID, SID, FINALMARK).
FINALMARK = SUM(weight × mark) across assessments.`, starter: `SELECT p.cid, p.sid, ROUND(SUM(a.weight * p.mark), 2) AS finalmark
FROM performance p
JOIN assessment a ON p.aid = a.aid
GROUP BY p.cid, p.sid
ORDER BY p.cid, p.sid;`, solution: `SELECT p.cid, p.sid, ROUND(SUM(a.weight * p.mark), 2) AS finalmark
FROM performance p
JOIN assessment a ON p.aid = a.aid
GROUP BY p.cid, p.sid
ORDER BY p.cid, p.sid;` },
    { label: `q`, question: `Return SID of students enrolled in BOTH 'Database' AND 'Networking'.`, starter: `SELECT sid
FROM registration r
JOIN course c ON c.cid = r.cid
WHERE c.cname IN ('Database','Networking')
GROUP BY sid
HAVING COUNT(DISTINCT c.cid) = 2;`, solution: `SELECT sid FROM registration r
JOIN course c ON c.cid = r.cid
WHERE c.cname IN ('Database','Networking')
GROUP BY sid HAVING COUNT(DISTINCT c.cid) = 2;` },
    { label: `r`, question: `Return FID of faculty who can teach 'Syst Analysis' OR 'Syst Design', but NOT both.`, starter: `SELECT fid
FROM qualification q
JOIN course c ON c.cid = q.cid
WHERE c.cname IN ('Syst Analysis','Syst Design')
GROUP BY fid
HAVING COUNT(DISTINCT c.cid) = 1;`, solution: `SELECT fid FROM qualification q
JOIN course c ON c.cid = q.cid
WHERE c.cname IN ('Syst Analysis','Syst Design')
GROUP BY fid HAVING COUNT(DISTINCT c.cid) = 1;
-- HAVING = 1 means only one matched → XOR (exclusive or)` },
    { label: `s`, question: `Find all pairs of faculty who can teach the SAME course. Output: (FID1, FID2, CNAME). No duplicates.`, starter: `SELECT q1.fid AS fid1, q2.fid AS fid2, c.cname
FROM qualification q1
JOIN qualification q2 ON q1.cid = q2.cid AND q1.fid < q2.fid
JOIN course c ON q1.cid = c.cid
ORDER BY c.cname, q1.fid;`, solution: `SELECT q1.fid AS fid1, q2.fid AS fid2, c.cname
FROM qualification q1
JOIN qualification q2 ON q1.cid = q2.cid AND q1.fid < q2.fid
JOIN course c ON q1.cid = c.cid
ORDER BY c.cname;
-- q1.fid < q2.fid ensures (A,B) not (B,A) — avoids duplicate pairs` },
    { label: `t`, question: `Find all pairs of rooms with same TYPE and same CAPACITY. Output: (RID1, RID2, TYPE, CAPACITY).`, starter: `SELECT r1.rid AS rid1, r2.rid AS rid2, r1.type, r1.capacity
FROM room r1
JOIN room r2 ON r1.rid < r2.rid AND r1.type = r2.type AND r1.capacity = r2.capacity;`, solution: `SELECT r1.rid AS rid1, r2.rid AS rid2, r1.type, r1.capacity
FROM room r1
JOIN room r2 ON r1.rid < r2.rid
  AND r1.type = r2.type
  AND r1.capacity = r2.capacity;
-- Self join: r1.rid < r2.rid prevents (1,2) and (2,1) both appearing` },
    { label: `u`, question: `Find all pairs of students who registered the same course in the same semester. Output: (SNAME1, SNAME2, CNAME, SEMESTER).`, starter: `SELECT s1.sname AS sname1, s2.sname AS sname2, c.cname, r1.semester
FROM student s1
JOIN registration r1 ON s1.sid = r1.sid
JOIN registration r2 ON r1.cid = r2.cid AND r1.semester = r2.semester
JOIN student s2 ON r2.sid = s2.sid AND s1.sid < s2.sid
JOIN course c ON r1.cid = c.cid
ORDER BY c.cname, r1.semester;`, solution: `SELECT s1.sname, s2.sname, c.cname, r1.semester
FROM student s1
JOIN registration r1 ON s1.sid = r1.sid
JOIN registration r2 ON r1.cid = r2.cid AND r1.semester = r2.semester
JOIN student s2 ON r2.sid = s2.sid AND s1.sid < s2.sid
JOIN course c ON r1.cid = c.cid
ORDER BY c.cname;` }
  ]
  },
  ex6: {
    title: 'Extra Ex 6', subtitle: 'Subqueries',
    qs: [
    { label: `a`, question: `Return SNAME of students enrolled in ISM 3113 during semester I-2001.`, starter: `SELECT sname FROM student
WHERE sid IN (
  SELECT sid FROM registration
  WHERE cid = 'ISM 3113' AND semester = 'I-2001'
);`, solution: `SELECT sname FROM student
WHERE sid IN (
  SELECT sid FROM registration
  WHERE cid = 'ISM 3113' AND semester = 'I-2001'
);` },
    { label: `b`, question: `Display FNAME and FID of faculty qualified to teach AT LEAST 2 courses.`, starter: `SELECT fname, fid FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification
  GROUP BY fid
  HAVING COUNT(DISTINCT cid) >= 2
);`, solution: `SELECT fname, fid FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification
  GROUP BY fid
  HAVING COUNT(DISTINCT cid) >= 2
);` },
    { label: `c`, question: `List FID (and FNAME) of faculty qualified to teach ≥2 courses OR qualified after year 1990.`, starter: `SELECT fid, fname FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification GROUP BY fid
  HAVING COUNT(DISTINCT cid) >= 2
)
OR fid IN (
  SELECT fid FROM qualification
  WHERE EXTRACT(year FROM date_qualified) > 1990
);`, solution: `SELECT fid, fname FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification GROUP BY fid
  HAVING COUNT(DISTINCT cid) >= 2
)
OR fid IN (
  SELECT fid FROM qualification
  WHERE EXTRACT(year FROM date_qualified) > 1990
);` },
    { label: `d`, question: `Display SID and SNAME of students who registered BOTH 'Database' and 'Networking'.`, starter: `SELECT sid, sname FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Database'
)
AND sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Networking'
);`, solution: `SELECT sid, sname FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Database'
)
AND sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Networking'
);` },
    { label: `e`, question: `Return SID and SNAME of students who registered 'Syst Analysis' OR 'Syst Design'.`, starter: `SELECT sid, sname FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname IN ('Syst Analysis','Syst Design')
);`, solution: `SELECT sid, sname FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname IN ('Syst Analysis','Syst Design')
);` },
    { label: `f`, question: `Return SID and SNAME of students who registered 'Syst Analysis' OR 'Syst Design', but NOT BOTH.`, starter: ``, solution: `SELECT sid, sname FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname IN ('Syst Analysis','Syst Design')
  GROUP BY r.sid
  HAVING COUNT(DISTINCT r.cid) = 1
);
-- HAVING COUNT = 1 means exactly one of the two matched → XOR
-- Cleaner than double IN / NOT IN which scans the same join twice` },
    { label: `g`, question: `Return SNAME and SID of students who ONLY registered for 'Database' (no other courses).`, starter: `SELECT sname, sid FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Database'
)
AND sid NOT IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname <> 'Database'
);`, solution: `SELECT sname, sid FROM student
WHERE sid IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname = 'Database'
)
AND sid NOT IN (
  SELECT r.sid FROM registration r JOIN course c ON r.cid=c.cid
  WHERE c.cname <> 'Database'
);
-- First subquery: takes Database. Second subquery: takes anything else. NOT IN removes those.` },
    { label: `h`, question: `Return FID and FNAME of faculty who are ONLY qualified to teach 'Syst Design'.`, starter: `SELECT fid, fname FROM faculty
WHERE fid IN (
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname = 'Syst Design'
)
AND fid NOT IN (
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname <> 'Syst Design'
);`, solution: `SELECT fid, fname FROM faculty
WHERE fid IN (
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname = 'Syst Design'
)
AND fid NOT IN (
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname <> 'Syst Design'
);` },
    { label: `i`, question: `Return CID and CNAME of courses that ONLY student Bob has registered (no other student).`, starter: `SELECT cid, cname FROM course
WHERE cid IN (
  SELECT r.cid FROM registration r JOIN student s ON r.sid=s.sid
  WHERE s.sname = 'Bob'
)
AND cid NOT IN (
  SELECT r.cid FROM registration r JOIN student s ON r.sid=s.sid
  WHERE s.sname <> 'Bob'
);`, solution: `SELECT cid, cname FROM course
WHERE cid IN (
  SELECT r.cid FROM registration r JOIN student s ON r.sid=s.sid
  WHERE s.sname = 'Bob'
)
AND cid NOT IN (
  SELECT r.cid FROM registration r JOIN student s ON r.sid=s.sid
  WHERE s.sname <> 'Bob'
);` },
    { label: `j`, question: `Return FID and FNAME of faculty who can teach ONLY 'Syst Analysis' AND 'Syst Design' (exactly those two, nothing else).`, starter: `SELECT fid, fname FROM faculty
WHERE fid IN (
  -- can teach both
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname IN ('Syst Analysis','Syst Design')
  GROUP BY q.fid HAVING COUNT(DISTINCT q.cid) = 2
)
AND fid NOT IN (
  -- but no other course
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname NOT IN ('Syst Analysis','Syst Design')
);`, solution: `SELECT fid, fname FROM faculty
WHERE fid IN (
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname IN ('Syst Analysis','Syst Design')
  GROUP BY q.fid HAVING COUNT(DISTINCT q.cid) = 2
)
AND fid NOT IN (
  SELECT q.fid FROM qualification q JOIN course c ON q.cid=c.cid
  WHERE c.cname NOT IN ('Syst Analysis','Syst Design')
);` },
    { label: `k`, question: `Return SNAME and SID of students who registered ALL available courses.`, starter: `SELECT sname, sid FROM student
WHERE sid IN (
  SELECT sid FROM registration
  GROUP BY sid
  HAVING COUNT(DISTINCT cid) = (SELECT COUNT(*) FROM course)
);`, solution: `SELECT sname, sid FROM student
WHERE sid IN (
  SELECT sid FROM registration
  GROUP BY sid
  HAVING COUNT(DISTINCT cid) = (SELECT COUNT(*) FROM course)
);` },
    { label: `l`, question: `Return RID and CAPACITY of rooms that can host ALL courses in semester I-2001.
(A room can host a course if capacity ≥ course enrollment.)`, starter: `-- Find rooms whose capacity >= the largest course enrollment in I-2001
SELECT rid, capacity FROM room
WHERE capacity >= (
  SELECT MAX(enrollment) FROM (
    SELECT cid, COUNT(DISTINCT sid) AS enrollment
    FROM registration WHERE semester = 'I-2001'
    GROUP BY cid
  ) AS t
);`, solution: `SELECT rid, capacity FROM room
WHERE capacity >= (
  SELECT MAX(enrollment) FROM (
    SELECT COUNT(DISTINCT sid) AS enrollment
    FROM registration WHERE semester = 'I-2001'
    GROUP BY cid
  ) AS t
);
-- If capacity >= the LARGEST course, it can host ALL courses` },
    { label: `m`, question: `Return FNAME and FID of faculty who can teach ALL courses Prof. Berry can teach. Exclude Berry.`, starter: `SELECT fname, fid FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification
  WHERE cid IN (
    SELECT q.cid FROM qualification q JOIN faculty f ON q.fid=f.fid
    WHERE f.fname = 'Berry'
  )
  GROUP BY fid
  HAVING COUNT(DISTINCT cid) = (
    SELECT COUNT(DISTINCT q.cid) FROM qualification q
    JOIN faculty f ON q.fid=f.fid WHERE f.fname='Berry'
  )
)
AND fname <> 'Berry';`, solution: `SELECT fname, fid FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification
  WHERE cid IN (
    SELECT q.cid FROM qualification q JOIN faculty f ON q.fid=f.fid
    WHERE f.fname = 'Berry'
  )
  GROUP BY fid
  HAVING COUNT(DISTINCT cid) = (
    SELECT COUNT(DISTINCT q.cid) FROM qualification q
    JOIN faculty f ON q.fid=f.fid WHERE f.fname='Berry'
  )
)
AND fname <> 'Berry';` },
    { label: `n`, question: `Return RID and CAPACITY of rooms that can host ALL courses Bob registered in I-2001.`, starter: `SELECT rid, capacity FROM room
WHERE capacity >= (
  SELECT MAX(enrollment) FROM (
    SELECT cid, COUNT(*) AS enrollment
    FROM registration
    WHERE semester = 'I-2001'
      AND cid IN (
        SELECT r.cid FROM registration r
        JOIN student s ON r.sid=s.sid
        WHERE s.sname='Bob' AND r.semester='I-2001'
      )
    GROUP BY cid
  ) AS t
);`, solution: `SELECT rid, capacity FROM room
WHERE capacity >= (
  SELECT MAX(enrollment) FROM (
    SELECT COUNT(*) AS enrollment FROM registration
    WHERE semester='I-2001'
      AND cid IN (
        SELECT r.cid FROM registration r JOIN student s ON r.sid=s.sid
        WHERE s.sname='Bob' AND r.semester='I-2001'
      )
    GROUP BY cid
  ) AS t
);` },
    { label: `o`, question: `For courses in semester I-2001, return CID of courses whose enrollment is BIGGER than 'Networking'.`, starter: `SELECT cid FROM registration WHERE semester = 'I-2001'
GROUP BY cid
HAVING COUNT(*) > (
  SELECT COUNT(*) FROM registration r
  JOIN course c ON r.cid=c.cid
  WHERE c.cname='Networking' AND r.semester='I-2001'
);`, solution: `SELECT cid FROM registration WHERE semester = 'I-2001'
GROUP BY cid
HAVING COUNT(*) > (
  SELECT COUNT(*) FROM registration r
  JOIN course c ON r.cid=c.cid
  WHERE c.cname='Networking' AND r.semester='I-2001'
);` },
    { label: `p`, question: `Return CNAME of the course with the MAXIMUM enrollment in semester I-2001.`, starter: ``, solution: `WITH enrollment AS (
  SELECT cid, COUNT(*) AS n
  FROM registration WHERE semester='I-2001'
  GROUP BY cid
)
SELECT cname FROM course
WHERE cid IN (
  SELECT cid FROM enrollment
  WHERE n = (SELECT MAX(n) FROM enrollment)
);
-- CTE computes enrollment once, referenced twice (WHERE + MAX)
-- Without CTE the same GROUP BY runs twice inside a nested subquery` },
    { label: `q`, question: `For each course in semester I-2001, return CID and the MAXIMUM finalmark.`, starter: `SELECT cid, MAX(finalmark) AS max_final
FROM (
  SELECT p.cid, p.sid, SUM(a.weight * p.mark) AS finalmark
  FROM registration r
  JOIN performance p ON r.sid=p.sid AND r.cid=p.cid
  JOIN assessment a ON p.aid=a.aid
  WHERE r.semester='I-2001'
  GROUP BY p.cid, p.sid
) AS t
GROUP BY cid;`, solution: `SELECT cid, ROUND(MAX(finalmark),2) AS max_final
FROM (
  SELECT p.cid, p.sid, SUM(a.weight * p.mark) AS finalmark
  FROM registration r
  JOIN performance p ON r.sid=p.sid AND r.cid=p.cid
  JOIN assessment a ON p.aid=a.aid
  WHERE r.semester='I-2001'
  GROUP BY p.cid, p.sid
) AS t
GROUP BY cid;` },
    { label: `r`, question: `For each course in semester I-2001, return CID, SID of the top student, and their finalmark.`, starter: `WITH finals AS (
  SELECT r.cid, r.sid, ROUND(SUM(a.weight*p.mark),2) AS fm
  FROM registration r
  JOIN performance p ON r.sid=p.sid AND r.cid=p.cid
  JOIN assessment a ON p.aid=a.aid
  WHERE r.semester='I-2001'
  GROUP BY r.cid, r.sid
)
SELECT f.cid, f.sid, f.fm AS finalmark
FROM finals f
WHERE (f.cid, f.fm) IN (
  SELECT cid, MAX(fm) FROM finals GROUP BY cid
);`, solution: `WITH finals AS (
  SELECT r.cid, r.sid, ROUND(SUM(a.weight*p.mark),2) AS fm
  FROM registration r
  JOIN performance p ON r.sid=p.sid AND r.cid=p.cid
  JOIN assessment a ON p.aid=a.aid
  WHERE r.semester='I-2001'
  GROUP BY r.cid, r.sid
)
SELECT f.cid, f.sid, f.fm AS finalmark
FROM finals f
WHERE (f.cid, f.fm) IN (
  SELECT cid, MAX(fm) FROM finals GROUP BY cid
);
-- CTE avoids repeating the finalmark subquery` },
    { label: `s`, question: `Return FNAME, FID of faculty qualified to teach the MOST courses. Include the count.`, starter: ``, solution: `WITH counts AS (
  SELECT fid, COUNT(DISTINCT cid) AS can_teach
  FROM qualification GROUP BY fid
)
SELECT f.fname, f.fid, c.can_teach
FROM faculty f JOIN counts c ON f.fid = c.fid
WHERE c.can_teach = (SELECT MAX(can_teach) FROM counts);
-- CTE computes the per-faculty count once, used twice (join + MAX)` },
    { label: `t`, question: `Return SNAME and SID of student(s) who registered the MOST courses within one semester.`, starter: ``, solution: `WITH counts AS (
  SELECT sid, semester, COUNT(DISTINCT cid) AS n
  FROM registration GROUP BY sid, semester
)
SELECT DISTINCT s.sname, c.sid
FROM student s JOIN counts c ON s.sid = c.sid
WHERE c.n = (SELECT MAX(n) FROM counts);
-- CTE computes per-student-semester count once, used twice (join + MAX)` },
    { label: `u`, question: `Among faculty who CAN teach, return FID and FNAME of those who can teach the MINIMUM number of courses.`, starter: ``, solution: `WITH counts AS (
  SELECT fid, COUNT(DISTINCT cid) AS n
  FROM qualification GROUP BY fid
)
SELECT f.fid, f.fname
FROM faculty f JOIN counts c ON f.fid = c.fid
WHERE c.n = (SELECT MIN(n) FROM counts);
-- Same CTE pattern as question s but using MIN instead of MAX` },
    { label: `v`, question: `Return CID and CNAME for ALL courses. If Dave registered it, show the semester.`, starter: `SELECT c.cid, c.cname, t.semester
FROM course c
LEFT JOIN (
  SELECT r.cid, r.semester FROM registration r
  JOIN student s ON r.sid=s.sid WHERE s.sname='Dave'
) AS t ON c.cid=t.cid;`, solution: `SELECT c.cid, c.cname, t.semester
FROM course c
LEFT JOIN (
  SELECT r.cid, r.semester FROM registration r
  JOIN student s ON r.sid=s.sid WHERE s.sname='Dave'
) AS t ON c.cid=t.cid;
-- LEFT JOIN keeps ALL courses; semester is NULL for those Dave didn't take` },
    { label: `w`, question: `Find pairs of courses sharing the same number of students in the same semester. Output: (CID1, CID2, SEMESTER, STUDENT_NO).`, starter: `WITH counts AS (
  SELECT cid, semester, COUNT(DISTINCT sid) AS n
  FROM registration GROUP BY cid, semester
)
SELECT t1.cid, t2.cid, t1.semester, t1.n AS student_no
FROM counts t1
JOIN counts t2 ON t1.cid < t2.cid
  AND t1.semester = t2.semester
  AND t1.n = t2.n;`, solution: `WITH counts AS (
  SELECT cid, semester, COUNT(DISTINCT sid) AS n
  FROM registration GROUP BY cid, semester
)
SELECT t1.cid, t2.cid, t1.semester, t1.n AS student_no
FROM counts t1 JOIN counts t2
  ON t1.cid < t2.cid AND t1.semester=t2.semester AND t1.n=t2.n;
-- CTE avoids copy-pasting the same subquery twice` },
    { label: `x`, question: `Find pairs of students who take the EXACT same set of courses in the same semester. Output: (SID1, SID2, SEMESTER).`, starter: `-- Step 1: count common courses between pairs
WITH pairs AS (
  SELECT r1.sid AS s1, r2.sid AS s2, r1.semester,
         COUNT(DISTINCT r1.cid) AS common
  FROM registration r1
  JOIN registration r2 ON r1.cid=r2.cid
    AND r1.semester=r2.semester AND r1.sid < r2.sid
  GROUP BY r1.sid, r2.sid, r1.semester
),
counts AS (
  SELECT sid, semester, COUNT(cid) AS total
  FROM registration GROUP BY sid, semester
)
SELECT p.s1, p.s2, p.semester
FROM pairs p
JOIN counts c1 ON p.s1=c1.sid AND p.semester=c1.semester
JOIN counts c2 ON p.s2=c2.sid AND p.semester=c2.semester
WHERE p.common=c1.total AND p.common=c2.total;`, solution: `WITH pairs AS (
  SELECT r1.sid AS s1, r2.sid AS s2, r1.semester, COUNT(DISTINCT r1.cid) AS common
  FROM registration r1 JOIN registration r2
    ON r1.cid=r2.cid AND r1.semester=r2.semester AND r1.sid < r2.sid
  GROUP BY r1.sid, r2.sid, r1.semester
),
counts AS (SELECT sid, semester, COUNT(cid) AS total FROM registration GROUP BY sid, semester)
SELECT p.s1, p.s2, p.semester FROM pairs p
JOIN counts c1 ON p.s1=c1.sid AND p.semester=c1.semester
JOIN counts c2 ON p.s2=c2.sid AND p.semester=c2.semester
WHERE p.common=c1.total AND p.common=c2.total;` }
  ]
  },

  sel: {
    title: '⭐ Selected', subtitle: 'Selected Questions',
    qs: [
      // ── Ex 4 ──────────────────────────────────────────────────────────────────
      { label: '4·L', question: 'Return the total number of DISTINCT students who registered in semester \'I-2001\'.',
        solution:
`-- One student can register multiple courses in a semester,
-- so COUNT(*) would count registrations, not people.
-- COUNT(DISTINCT sid) counts each student only once.
SELECT COUNT(DISTINCT sid) AS total_students
FROM registration
WHERE semester = 'I-2001';` },

      { label: '4·M', question: 'List FID of faculty qualified to teach ISM 3112 or ISM 3113 with DATE_QUALIFIED in September. Include CID and DATE_QUALIFIED.',
        solution:
`-- IN handles both courses cleanly in one condition.
-- Month filter: write EXTRACT(month FROM ...) on the exam — it's MySQL syntax.
SELECT fid, cid, date_qualified
FROM qualification
WHERE cid IN ('ISM 3112', 'ISM 3113')
  AND EXTRACT(month FROM date_qualified) = 9;` },

      { label: '4·Q', question: 'For each room type, return TYPE and the total number of rooms of that type.',
        solution:
`-- Straightforward GROUP BY — one row per type, COUNT(*) gives the count
SELECT type, COUNT(*) AS room_count
FROM room
GROUP BY type
ORDER BY type;` },

      { label: '4·V', question: 'For each course in PERFORMANCE with CID ≠ \'ISM 4212\', return CID, AID, min, max, and average mark.',
        solution:
`-- Use WHERE to exclude the CID before grouping (cheaper than HAVING).
-- HAVING is for filtering on aggregates; WHERE is for filtering raw rows.
SELECT cid, aid,
       MIN(mark)            AS min_mark,
       MAX(mark)            AS max_mark,
       ROUND(AVG(mark), 2) AS avg_mark
FROM performance
WHERE cid <> 'ISM 4212'
GROUP BY cid, aid
ORDER BY cid, aid;` },

      { label: '4·W', question: 'Display CID and total qualified faculty for all courses that can be taught by AT LEAST 2 faculty members.',
        solution:
`-- GROUP BY collapses qualification to one row per course.
-- HAVING filters to only keep courses with 2+ qualified faculty.
SELECT cid, COUNT(*) AS qualified_faculty
FROM qualification
GROUP BY cid
HAVING COUNT(*) >= 2
ORDER BY cid;` },

      // ── Ex 5 ──────────────────────────────────────────────────────────────────
      { label: '5·H', question: 'Return SID and SNAME of students enrolled in at least one course that Professor Berry can teach.',
        solution:
`-- Step 1 (inner): find all courses Berry is qualified to teach.
-- Step 2 (outer): find students registered in any of those courses.
-- DISTINCT stops a student appearing once per matching course.
SELECT DISTINCT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
WHERE r.cid IN (
    SELECT q.cid
    FROM qualification q
    JOIN faculty f ON q.fid = f.fid
    WHERE f.fname = 'Berry'
);` },

      { label: '5·J', question: 'Return FID and FNAME of ALL faculty. If a faculty member can teach, also show CNAME of each course they can teach.',
        solution:
`-- LEFT JOIN keeps every faculty row even when there is no matching qualification.
-- A second LEFT JOIN converts cid to cname; both are NULL for unqualified faculty.
SELECT f.fid, f.fname, c.cname
FROM faculty f
LEFT JOIN qualification q ON f.fid = q.fid
LEFT JOIN course c        ON q.cid  = c.cid
ORDER BY f.fname, c.cname;` },

      { label: '5·L', question: 'Return SID and SNAME of ALL students plus the number of courses each registered in semester I-2002. Show ZERO for students with no I-2002 registration.',
        solution:
`-- LEFT JOIN keeps students who never registered in I-2002.
-- The semester filter goes in the JOIN condition, NOT in WHERE,
-- because WHERE would turn the LEFT JOIN into an INNER JOIN and drop unmatched rows.
-- COUNT(r.cid) naturally returns 0 when r.cid is NULL (no matching rows).
SELECT s.sid, s.sname,
       COUNT(r.cid) AS courses_in_i2002
FROM student s
LEFT JOIN registration r
       ON s.sid     = r.sid
      AND r.semester = 'I-2002'
GROUP BY s.sid, s.sname
ORDER BY s.sid;` },

      { label: '5·P', question: 'Show the final mark per student per course. FINALMARK = accumulated (mark × weight) across all assessments. Format: (CID, SID, FINALMARK).',
        solution:
`-- Join performance to assessment to get each row's weight,
-- then SUM(mark * weight) collapses all assessments per student per course
-- into one weighted total.
SELECT p.cid, p.sid,
       ROUND(SUM(p.mark * a.weight), 2) AS finalmark
FROM performance p
JOIN assessment a ON p.aid = a.aid
GROUP BY p.cid, p.sid
ORDER BY p.cid, p.sid;` },

      { label: '5·S', question: 'Find all pairs of faculty who can teach the same course. Format: (FID1, FID2, CNAME). No duplicates.',
        solution:
`-- Self-join qualification on the same course.
-- Pair guard (fid < fid) ensures each pair appears exactly once —
-- without it you get both (A,B) and (B,A).
SELECT q1.fid AS fid1, q2.fid AS fid2, c.cname
FROM qualification q1
JOIN qualification q2
  ON  q1.cid = q2.cid   -- same course
 AND  q1.fid < q2.fid   -- pair guard: only (A,B), never (B,A)
JOIN course c ON q1.cid = c.cid
ORDER BY c.cname, q1.fid;` },

      { label: '5·U', question: 'Find all pairs of students who registered for the same course in the same semester. Format: (SNAME1, SNAME2, CNAME, SEMESTER). No duplicates.',
        solution:
`-- CTE pulls cname in directly so no JOIN to course is needed outside.
-- Self-join the CTE; pair guard (sname < sname) on the outer query only.
WITH temp AS (
    SELECT s.sname, c.cname, r.semester
    FROM student s
    JOIN registration r ON s.sid = r.sid
    JOIN course c ON r.cid = c.cid
)
SELECT t1.sname AS sname1, t2.sname AS sname2,
       t1.cname, t1.semester
FROM temp t1
JOIN temp t2
  ON  t1.cname    = t2.cname
 AND  t1.semester = t2.semester
 AND  t1.sname    < t2.sname
ORDER BY t1.cname, t1.sname;` },

      // ── Ex 6 ──────────────────────────────────────────────────────────────────
      { label: '6·C', question: 'List FID of faculty qualified to teach AT LEAST TWO courses, OR qualified for any course after year 1990 (exclusive). No duplicates.',
        solution:
`-- Compute both metrics (course count, latest year) per faculty in one CTE.
-- Then a single WHERE with OR replaces two separate queries — no UNION needed.
WITH faculty_stats AS (
    SELECT fid,
           COUNT(cid)                            AS num_courses,
           MAX(EXTRACT(year FROM date_qualified)) AS latest_year
    FROM qualification
    GROUP BY fid
)
SELECT fid
FROM faculty_stats
WHERE num_courses >= 2   -- qualifies under condition 1
   OR latest_year > 1990 -- qualifies under condition 2
ORDER BY fid;` },

      { label: '6·F', question: 'Return SID and SNAME of students registered for \'Syst Analysis\' OR \'Syst Design\', but NOT both.',
        solution:
`-- Keep only rows for either course, then group and count.
-- COUNT(DISTINCT cname) = 1 means they took exactly one of the two (XOR).
-- If they took both, the count would be 2 and HAVING rejects them.
SELECT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
JOIN course c ON r.cid = c.cid
WHERE c.cname IN ('Syst Analysis', 'Syst Design')
GROUP BY s.sid, s.sname
HAVING COUNT(DISTINCT c.cname) = 1;` },

      { label: '6·H', question: 'Return FID and FNAME of faculty ONLY qualified to teach \'Syst Design\' (no other courses).',
        solution:
`-- CTE pre-joins qualification with course once — both subqueries filter
-- the same CTE instead of each repeating the join independently.
WITH qc AS (
    SELECT q.fid, c.cname
    FROM qualification q
    JOIN course c ON q.cid = c.cid
)
SELECT f.fid, f.fname
FROM faculty f
WHERE f.fid IN     (SELECT fid FROM qc WHERE cname =  'Syst Design')
  AND f.fid NOT IN (SELECT fid FROM qc WHERE cname <> 'Syst Design');` },

      { label: '6·I', question: 'Return CID and CNAME of courses ONLY student Bob has ever registered for (no other student).',
        solution:
`-- CTE pre-joins student with registration once — both the main JOIN (Bob's
-- courses) and the NOT IN subquery (non-Bob courses) filter the same CTE.
WITH sr AS (
    SELECT s.sname, r.cid
    FROM student s
    JOIN registration r ON s.sid = r.sid
)
SELECT c.cid, c.cname
FROM course c
JOIN sr ON c.cid = sr.cid AND sr.sname = 'Bob'
WHERE c.cid NOT IN (SELECT cid FROM sr WHERE sname <> 'Bob');` },

      { label: '6·J', question: 'Return FID and FNAME of faculty who can teach ONLY \'Syst Analysis\' AND \'Syst Design\' — exactly those two courses, nothing more.',
        solution:
`-- CTE pre-joins qualification with course once — all three IN/NOT IN checks
-- then filter the same CTE instead of each repeating the join.
WITH qc AS (
    SELECT q.fid, c.cname
    FROM qualification q
    JOIN course c ON q.cid = c.cid
)
SELECT f.fid, f.fname
FROM faculty f
WHERE f.fid IN     (SELECT fid FROM qc WHERE cname = 'Syst Analysis')
  AND f.fid IN     (SELECT fid FROM qc WHERE cname = 'Syst Design')
  AND f.fid NOT IN (SELECT fid FROM qc WHERE cname NOT IN ('Syst Analysis', 'Syst Design'));` },

      { label: '6·M', question: 'Return FNAME and FID of faculty who can teach ALL courses that Prof. Berry can teach.',
        solution:
`-- CTE names Berry's course list once.
-- Relational division logic: for each other faculty, count how many of Berry's
-- courses they can also teach. If that count equals Berry's total, they cover all of them.
WITH berry_courses AS (
    SELECT q.cid
    FROM qualification q
    JOIN faculty f ON q.fid = f.fid
    WHERE f.fname = 'Berry'
)
SELECT f.fname, f.fid
FROM faculty f
JOIN qualification q ON f.fid = q.fid
WHERE q.cid IN (SELECT cid FROM berry_courses)  -- only count overlapping courses
  AND f.fname <> 'Berry'                         -- exclude Berry herself
GROUP BY f.fid, f.fname
HAVING COUNT(DISTINCT q.cid) = (SELECT COUNT(*) FROM berry_courses);` },

      { label: '6·N', question: 'Return RID and CAPACITY of rooms that can host ALL courses Bob registered in semester I-2001. A room qualifies if its capacity ≥ enrollment of each course.',
        solution:
`-- A room must fit every course → it must fit the largest one.
-- CTE 1: Bob's I-2001 courses.
-- CTE 2: enrollment (head count) of each of those courses in I-2001.
-- Final: rooms whose capacity >= the largest enrollment.
WITH bob_courses AS (
    SELECT r.cid
    FROM registration r
    JOIN student s ON r.sid = s.sid
    WHERE s.sname = 'Bob' AND r.semester = 'I-2001'
),
enrollments AS (
    SELECT cid, COUNT(*) AS enroll
    FROM registration
    WHERE semester = 'I-2001'
      AND cid IN (SELECT cid FROM bob_courses)
    GROUP BY cid
)
SELECT r.rid, r.capacity
FROM room r
WHERE r.capacity >= (SELECT MAX(enroll) FROM enrollments)
ORDER BY r.capacity;` },

      { label: '6·P', question: 'Return CNAME of the course with the highest enrollment in semester I-2001.',
        solution:
`-- CTE computes enrollment per course once.
-- It is then referenced twice in the outer query:
--   once in the JOIN to attach the count, and once in WHERE to find the max.
-- Without the CTE you would need a nested derived table, which is harder to read.
WITH enroll AS (
    SELECT cid, COUNT(*) AS cnt
    FROM registration
    WHERE semester = 'I-2001'
    GROUP BY cid
)
SELECT c.cname
FROM course c
JOIN enroll e ON c.cid = e.cid
WHERE e.cnt = (SELECT MAX(cnt) FROM enroll);` },

      { label: '6·R', question: 'For each course offered in semester I-2001, return CID, the SID of the best student, and their Finalmark.',
        solution:
`-- CTE 1 (finalmarks): weighted final mark per student per I-2001 course.
-- CTE 2 (best): the highest finalmark per course.
-- Final join: keeps only the row(s) where a student matches the best mark.
WITH finalmarks AS (
    SELECT p.cid, p.sid,
           ROUND(SUM(p.mark * a.weight), 2) AS finalmark
    FROM registration r
    JOIN performance p ON r.sid = p.sid AND r.cid = p.cid
    JOIN assessment a ON p.aid = a.aid
    WHERE r.semester = 'I-2001'
    GROUP BY p.cid, p.sid
),
best AS (
    SELECT cid, MAX(finalmark) AS top_mark
    FROM finalmarks
    GROUP BY cid
)
SELECT f.cid, f.sid, f.finalmark
FROM finalmarks f
JOIN best b ON f.cid = b.cid AND f.finalmark = b.top_mark
ORDER BY f.cid;` },

      { label: '6·S', question: 'Return FNAME and FID of the faculty qualified to teach the MOST courses. Also return the number of courses.',
        solution:
`-- CTE counts courses per faculty once.
-- The outer query compares each faculty's count to the overall maximum —
-- the CTE is referenced twice, which is the exact scenario where CTEs pay off.
WITH course_counts AS (
    SELECT fid, COUNT(*) AS n
    FROM qualification
    GROUP BY fid
)
SELECT f.fname, f.fid, cc.n AS num_courses
FROM faculty f
JOIN course_counts cc ON f.fid = cc.fid
WHERE cc.n = (SELECT MAX(n) FROM course_counts);` },

      { label: '6·V', question: 'Return CID and CNAME for ALL courses. If student Dave has registered for a course, also show the semester.',
        solution:
`-- LEFT JOIN keeps every course row even when Dave has not registered for it.
-- The semester condition goes in the JOIN ON clause (not WHERE) so unregistered
-- courses still appear with a NULL semester rather than being dropped entirely.
SELECT c.cid, c.cname, r.semester
FROM course c
LEFT JOIN registration r
       ON c.cid = r.cid
      AND r.sid = (SELECT sid FROM student WHERE sname = 'Dave')
ORDER BY c.cid;` },

      { label: '6·W', question: 'Find all pairs of courses sharing the same number of students in the same semester. Format: (CID1, CID2, SEMESTER, STUDENT_NO).',
        solution:
`-- CTE computes enrollment per course per semester once.
-- Self-join the CTE to find pairs with matching counts.
-- Pair guard (cid < cid) ensures each pair appears exactly once.
WITH enroll AS (
    SELECT cid, semester, COUNT(DISTINCT sid) AS student_no
    FROM registration
    GROUP BY cid, semester
)
SELECT e1.cid AS cid1, e2.cid AS cid2,
       e1.semester, e1.student_no
FROM enroll e1
JOIN enroll e2
  ON  e1.semester   = e2.semester     -- same semester
 AND  e1.student_no = e2.student_no   -- same head count
 AND  e1.cid        < e2.cid          -- pair guard
ORDER BY e1.semester, e1.cid;` },

      { label: '6·X', question: 'Find all pairs of students taking the EXACT same set of courses in the same semester. Format: (SID1, SID2, SEMESTER).',
        solution:
`-- Three-number argument: if shared courses = s1 total = s2 total,
-- neither student has a course the other doesn't → sets are identical.
-- CTE pre-computes each student's course count per semester so HAVING can use it.
WITH counts AS (
    SELECT sid, semester, COUNT(cid) AS n
    FROM registration
    GROUP BY sid, semester
)
SELECT r1.sid AS sid1, r2.sid AS sid2, r1.semester
FROM registration r1
JOIN registration r2
  ON  r1.cid      = r2.cid        -- shared course
 AND  r1.semester = r2.semester   -- same semester
 AND  r1.sid      < r2.sid        -- pair guard
JOIN counts c1 ON c1.sid = r1.sid AND c1.semester = r1.semester
JOIN counts c2 ON c2.sid = r2.sid AND c2.semester = r2.semester
GROUP BY r1.sid, r2.sid, r1.semester, c1.n, c2.n
HAVING COUNT(*) = c1.n   -- shared count equals s1's total
   AND c1.n     = c2.n;  -- both totals equal → sets must be identical` }
    ]
  }

};

export const PRACTICE_QUESTIONS = [
  // ── HARD AGGREGATES ───────────────────────────────────────────────────────
  { cat: '🟡 Aggregates', q: `[💡 CTE] For each course and semester, return CID, SEMESTER and the average final mark (weighted: SUM(mark*weight)). Only show course-semesters where the average final mark is above 70.`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid,
    SUM(p.mark * a.weight) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
)
SELECT r.cid, r.semester,
  ROUND(AVG(fm), 2) AS avg_final
FROM registration r
JOIN finals ON finals.sid = r.sid AND finals.cid = r.cid
GROUP BY r.cid, r.semester
HAVING avg_final > 70;` },

  { cat: '🟡 Aggregates', q: `Return each faculty member's FID, FNAME and the number of courses they are qualified to teach. Only include faculty who can teach MORE courses than the average faculty member.`,
sol: `WITH qual_counts AS (
  SELECT fid, COUNT(cid) AS n FROM qualification GROUP BY fid
)
SELECT f.fid, f.fname, qc.n AS num_courses
FROM faculty f
JOIN qual_counts qc ON f.fid = qc.fid
WHERE qc.n > (SELECT AVG(n) FROM qual_counts);` },

  { cat: '🟡 Aggregates', q: `[💡 CTE] For each student, compute their weighted final mark per course. Return SID, CID and final mark. Only show rows where the student's final mark is BELOW the average final mark for that course across all students.`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid,
    ROUND(SUM(p.mark * a.weight), 2) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
),
course_avg AS (
  SELECT cid, AVG(fm) AS avg_fm FROM finals GROUP BY cid
)
SELECT f.sid, f.cid, f.fm
FROM finals f
JOIN course_avg ca ON f.cid = ca.cid
WHERE f.fm < ca.avg_fm;
-- Two CTEs: course_avg builds on finals. Without CTE you'd repeat the whole finals subquery twice.` },

  { cat: '🟡 Aggregates', q: `Return the course(s) with the highest number of distinct students registered across ALL semesters. Show CID and the count.`,
sol: `WITH enroll AS (
  SELECT cid, COUNT(DISTINCT sid) AS student_count
  FROM registration GROUP BY cid
)
SELECT cid, student_count
FROM enroll
WHERE student_count = (SELECT MAX(student_count) FROM enroll);` },

  { cat: '🟡 Aggregates', q: `[💡 CTE] For each course offered in semester 'I-2001', return CID and the number of students who passed (final mark >= 50). A final mark is SUM(mark * weight).`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid,
    SUM(p.mark * a.weight) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
)
SELECT r.cid, COUNT(*) AS passed
FROM registration r
JOIN finals ON finals.sid = r.sid AND finals.cid = r.cid
WHERE r.semester = 'I-2001' AND finals.fm >= 50
GROUP BY r.cid;` },

  { cat: '🟡 Aggregates', q: `Return each assessment (AID, ANAME) where the average mark scored is LOWER than the average mark across ALL assessments globally.`,
sol: `SELECT a.aid, a.aname,
  ROUND(AVG(p.mark), 2) AS avg_mark
FROM assessment a
JOIN performance p ON p.aid = a.aid
GROUP BY a.aid
HAVING avg_mark < (SELECT AVG(mark) FROM performance);` },

  { cat: '🟡 Aggregates', q: `For each semester, return SEMESTER, total number of registrations, and total number of distinct students. Order by semester.`,
sol: `SELECT semester,
  COUNT(*) AS total_registrations,
  COUNT(DISTINCT sid) AS distinct_students
FROM registration
GROUP BY semester
ORDER BY semester;` },

  // ── COMPLEX SUBQUERIES ────────────────────────────────────────────────────
  { cat: '🔴 Subqueries', q: `Return SID and SNAME of students who are registered for ALL courses that faculty member 4756 is qualified to teach.`,
sol: `-- IS112 approach: HAVING COUNT = number of courses fid 4756 qualifies for
SELECT sid, sname FROM student
WHERE sid IN (
  SELECT sid FROM registration
  WHERE cid IN (SELECT cid FROM qualification WHERE fid = 4756)
  GROUP BY sid
  HAVING COUNT(DISTINCT cid) = (SELECT COUNT(*) FROM qualification WHERE fid = 4756)
);` },

  { cat: '🔴 Subqueries', q: `[💡 CTE] Return SID and SNAME of students registered in semester 'I-2001' who scored above the average mark in EVERY assessment they sat that semester.`,
sol: `WITH avg_marks AS (
  SELECT cid, aid, AVG(mark) AS avg_mark
  FROM performance
  GROUP BY cid, aid
),
below_avg AS (
  SELECT DISTINCT p.sid
  FROM performance p
  JOIN registration r ON p.sid = r.sid AND p.cid = r.cid
  JOIN avg_marks am ON p.cid = am.cid AND p.aid = am.aid
  WHERE r.semester = 'I-2001' AND p.mark < am.avg_mark
)
SELECT DISTINCT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
WHERE r.semester = 'I-2001'
AND s.sid NOT IN (SELECT sid FROM below_avg);` },

  { cat: '🔴 Subqueries', q: `Find all pairs of faculty members (FID1, FID2) who are qualified to teach EXACTLY the same set of courses. Avoid duplicates (FID1 < FID2).`,
sol: `SELECT q1.fid AS fid1, q2.fid AS fid2
FROM qualification q1
JOIN qualification q2
  ON q1.cid = q2.cid AND q1.fid < q2.fid
GROUP BY q1.fid, q2.fid
HAVING COUNT(*) = (SELECT COUNT(*) FROM qualification WHERE fid = q1.fid)
   AND COUNT(*) = (SELECT COUNT(*) FROM qualification WHERE fid = q2.fid);` },

  { cat: '🔴 Subqueries', q: `[💡 CTE] For each course, return CID and the SID of the student with the highest weighted final mark. If there is a tie, return all tied students.`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid,
    ROUND(SUM(p.mark * a.weight), 2) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
)
SELECT f.cid, f.sid, f.fm
FROM finals f
WHERE (f.cid, f.fm) IN (
  SELECT cid, MAX(fm) FROM finals GROUP BY cid
);
-- CTE used twice: once in FROM, once inside WHERE subquery` },

  { cat: '🔴 Subqueries', q: `Return FID and FNAME of faculty who are qualified to teach at least one course that NO student has ever registered for.`,
sol: `SELECT DISTINCT f.fid, f.fname
FROM faculty f
JOIN qualification q ON f.fid = q.fid
WHERE q.cid NOT IN (
  SELECT DISTINCT cid FROM registration
);` },

  { cat: '🔴 Subqueries', q: `Return SID and SNAME of students who registered for more courses in semester 'I-2001' than the average number of courses per student in that semester.`,
sol: `WITH i2001 AS (
  SELECT sid, COUNT(cid) AS cnt
  FROM registration WHERE semester = 'I-2001'
  GROUP BY sid
)
SELECT s.sid, s.sname
FROM student s
JOIN i2001 r ON s.sid = r.sid
WHERE r.cnt > (SELECT AVG(cnt) FROM i2001);` },

  { cat: '🔴 Subqueries', q: `[💡 CTE] For student Bob, list CID, CNAME and SEMESTER for all courses Bob took, along with his weighted final mark (BobPerformance) and the class average final mark for that course-semester (AvgPerformance).`,
sol: `WITH t1 AS (
  SELECT p.sid, p.cid, r.semester,
    SUM(p.mark * a.weight) AS final
  FROM performance p, assessment a, registration r
  WHERE p.aid = a.aid AND p.sid = r.sid AND p.cid = r.cid
  GROUP BY p.sid, p.cid, r.semester
),
t2 AS (
  SELECT cid, semester, AVG(final) AS avgfinal
  FROM t1 GROUP BY cid, semester
)
SELECT t1.cid, c.cname, t1.semester,
  ROUND(t1.final, 2) AS BobPerformance,
  ROUND(t2.avgfinal, 2) AS AvgPerformance
FROM student s, course c, t1, t2
WHERE s.sname = 'Bob' AND s.sid = t1.sid
  AND t1.cid = t2.cid AND t1.semester = t2.semester
  AND t1.cid = c.cid;
-- t2 is built from t1 — chained CTEs. Without CTE you'd have a nested FROM subquery inside another nested FROM subquery.` },

  // ── RELATIONAL DIVISION ────────────────────────────────────────────────────
  { cat: '⚗️ Relational Division', q: `Return SID and SNAME of students who have registered for EVERY course in the database (across any semester).`,
sol: `-- IS112 approach: count courses registered = total courses available
SELECT sname, sid FROM student
WHERE sid IN (
  SELECT sid FROM registration
  GROUP BY sid
  HAVING COUNT(DISTINCT cid) = (SELECT COUNT(*) FROM course)
);` },

  { cat: '⚗️ Relational Division', q: `Return FID and FNAME of faculty who are qualified to teach EVERY course that has ever been offered (i.e. appears in registration).`,
sol: `SELECT fid, fname FROM faculty
WHERE fid IN (
  SELECT fid FROM qualification
  WHERE cid IN (SELECT DISTINCT cid FROM registration)
  GROUP BY fid
  HAVING COUNT(DISTINCT cid) = (SELECT COUNT(DISTINCT cid) FROM registration)
);` },

  { cat: '⚗️ Relational Division', q: `Return SID and SNAME of students who have a performance record for ALL assessments in course 'ISM 4212'.`,
sol: `SELECT s.sid, s.sname
FROM student s
WHERE s.sid IN (
  SELECT sid FROM performance
  WHERE cid = 'ISM 4212'
  GROUP BY sid
  HAVING COUNT(DISTINCT aid) = (
    SELECT COUNT(DISTINCT aid) FROM performance WHERE cid = 'ISM 4212'
  )
);` },

  { cat: '⚗️ Relational Division', q: `Return pairs of students (SID1, SID2) who registered for EXACTLY the same set of courses (across all semesters). Avoid duplicate pairs (SID1 < SID2).`,
sol: `SELECT r1.sid AS sid1, r2.sid AS sid2
FROM registration r1
JOIN registration r2 ON r1.cid = r2.cid AND r1.sid < r2.sid
GROUP BY r1.sid, r2.sid
HAVING COUNT(DISTINCT r1.cid) = (SELECT COUNT(DISTINCT cid) FROM registration WHERE sid = r1.sid)
   AND COUNT(DISTINCT r1.cid) = (SELECT COUNT(DISTINCT cid) FROM registration WHERE sid = r2.sid);` },

  { cat: '⚗️ Relational Division', q: `Return CID and CNAME of courses that have been registered by ALL students in the database (across any semester).`,
sol: `SELECT c.cid, c.cname FROM course c
WHERE c.cid IN (
  SELECT cid FROM registration
  GROUP BY cid
  HAVING COUNT(DISTINCT sid) = (SELECT COUNT(*) FROM student)
);` },

  // ── SELF JOINS ────────────────────────────────────────────────────────────
  { cat: '🔵 Joins & Pairs', q: `Find all students who have a higher SID than student 'Bob'. Return their SID and SNAME.`,
sol: `SELECT s1.sid, s1.sname
FROM student s1, student s2
WHERE s2.sname = 'Bob' AND s1.sid > s2.sid;` },

  { cat: '🔵 Joins & Pairs', q: `Find pairs of qualifications where the same faculty member is qualified to teach two different courses, and the qualification years differ by more than 5. Show FID, CID1, CID2, DATE1, DATE2.`,
sol: `SELECT q1.fid, q1.cid AS cid1, q2.cid AS cid2,
  q1.date_qualified AS date1, q2.date_qualified AS date2
FROM qualification q1, qualification q2
WHERE q1.fid = q2.fid AND q1.cid < q2.cid
  AND ABS(
    EXTRACT(year FROM q1.date_qualified) -
    EXTRACT(year FROM q2.date_qualified)
  ) > 5;` },

  { cat: '🔵 Joins & Pairs', q: `For each course in semester 'I-2001', find pairs of students who scored the same mark in assessment 1. Show CID, SID1, SID2, MARK.`,
sol: `WITH i2001_perf AS (
  SELECT p.sid, p.cid, p.mark
  FROM performance p
  JOIN registration r ON p.sid = r.sid AND p.cid = r.cid
  WHERE r.semester = 'I-2001' AND p.aid = 1
)
SELECT p1.cid, p1.sid AS sid1, p2.sid AS sid2, p1.mark
FROM i2001_perf p1, i2001_perf p2
WHERE p1.cid = p2.cid AND p1.mark = p2.mark AND p1.sid < p2.sid;` },

  // ── CASE WHEN & OUTPUT ────────────────────────────────────────────────────
  { cat: '🎨 Output & Conditionals', q: `For each student, show SID, SNAME and a grade label based on their overall average mark: A (>=80), B (>=65), C (>=50), F (below 50).`,
sol: `SELECT s.sid, s.sname,
  ROUND(AVG(p.mark), 2) AS avg_mark,
  CASE
    WHEN AVG(p.mark) >= 80 THEN 'A'
    WHEN AVG(p.mark) >= 65 THEN 'B'
    WHEN AVG(p.mark) >= 50 THEN 'C'
    ELSE 'F'
  END AS grade
FROM student s
JOIN performance p ON s.sid = p.sid
GROUP BY s.sid;` },

  { cat: '🎨 Output & Conditionals', q: `For each course, show CID, CNAME and whether it is 'Popular' (5+ distinct registered students ever), 'Moderate' (3-4), or 'Niche' (fewer than 3).`,
sol: `SELECT c.cid, c.cname,
  CASE
    WHEN COUNT(DISTINCT r.sid) >= 5 THEN 'Popular'
    WHEN COUNT(DISTINCT r.sid) >= 3 THEN 'Moderate'
    ELSE 'Niche'
  END AS popularity
FROM course c
LEFT JOIN registration r ON c.cid = r.cid
GROUP BY c.cid;` },

  { cat: '🎨 Output & Conditionals', q: `Produce a combined list of all people in the database (students and faculty). Show a 'type' column ('Student' or 'Faculty') and their name. Order by name.`,
sol: `SELECT sname AS name, 'Student' AS type FROM student
UNION
SELECT fname AS name, 'Faculty' AS type FROM faculty
ORDER BY name;` },

  { cat: '🎨 Output & Conditionals', q: `[💡 CTE] For each registration, show SID, CID, SEMESTER, and whether the student's weighted final mark is 'Pass' (>=50), 'Fail' (<50), or 'No Data' (no performance records).`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid,
    SUM(p.mark * a.weight) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
)
SELECT r.sid, r.cid, r.semester,
  CASE
    WHEN f.fm IS NULL THEN 'No Data'
    WHEN f.fm >= 50   THEN 'Pass'
    ELSE 'Fail'
  END AS result
FROM registration r
LEFT JOIN finals f ON f.sid = r.sid AND f.cid = r.cid;` },

  // ── EXAM MIX ──────────────────────────────────────────────────────────────
  { cat: '📝 Exam Mix', q: `List SID and SNAME of students who registered for at least 2 different courses in semester 'I-2001'.`,
sol: `SELECT s.sid, s.sname
FROM student s
JOIN registration r ON s.sid = r.sid
WHERE r.semester = 'I-2001'
GROUP BY s.sid
HAVING COUNT(DISTINCT r.cid) >= 2;` },

  { cat: '📝 Exam Mix', q: `Return CID and CNAME of courses that were offered in semester 'I-2001' but NOT in semester 'I-2002'.`,
sol: `SELECT c.cid, c.cname FROM course c
WHERE c.cid IN (SELECT cid FROM registration WHERE semester = 'I-2001')
  AND c.cid NOT IN (SELECT cid FROM registration WHERE semester = 'I-2002');` },

  { cat: '📝 Exam Mix', q: `For each student registered in 'I-2001', return SID, SNAME, number of courses registered, and their average mark across all assessments in those courses. Order by average mark descending.`,
sol: `SELECT s.sid, s.sname,
  COUNT(DISTINCT r.cid) AS num_courses,
  ROUND(AVG(p.mark), 2) AS avg_mark
FROM student s
JOIN registration r ON s.sid = r.sid AND r.semester = 'I-2001'
LEFT JOIN performance p ON p.sid = s.sid AND p.cid = r.cid
GROUP BY s.sid
ORDER BY avg_mark DESC;` },

  { cat: '📝 Exam Mix', q: `Return the FID and FNAME of faculty qualified to teach the most courses. Return all tied faculty if there is a tie.`,
sol: `WITH qual_counts AS (
  SELECT fid, COUNT(cid) AS num_courses FROM qualification GROUP BY fid
)
SELECT f.fid, f.fname, qc.num_courses
FROM faculty f
JOIN qual_counts qc ON f.fid = qc.fid
WHERE qc.num_courses = (SELECT MAX(num_courses) FROM qual_counts);` },

  { cat: '📝 Exam Mix', q: `Return SID, SNAME and total distinct courses registered for the student(s) who registered the most courses overall.`,
sol: `WITH reg_counts AS (
  SELECT sid, COUNT(DISTINCT cid) AS total_courses FROM registration GROUP BY sid
)
SELECT s.sid, s.sname, rc.total_courses
FROM student s
JOIN reg_counts rc ON s.sid = rc.sid
WHERE rc.total_courses = (SELECT MAX(total_courses) FROM reg_counts);` },

  { cat: '📝 Exam Mix', q: `For each course, show CID, CNAME, total distinct students registered, and total qualified faculty. Order by student count descending.`,
sol: `SELECT c.cid, c.cname,
  COUNT(DISTINCT r.sid) AS students,
  COUNT(DISTINCT q.fid) AS qualified_faculty
FROM course c
LEFT JOIN registration r ON c.cid = r.cid
LEFT JOIN qualification q ON c.cid = q.cid
GROUP BY c.cid
ORDER BY students DESC;` },

  { cat: '📝 Exam Mix', q: `[💡 CTE] Find pairs of students who have the same average mark (to 2 dp) across all their assessments. Return SID1, SID2 and the shared average.`,
sol: `WITH avgs AS (
  SELECT sid, ROUND(AVG(mark), 2) AS avg_mark
  FROM performance GROUP BY sid
)
SELECT a1.sid AS sid1, a2.sid AS sid2, a1.avg_mark
FROM avgs a1, avgs a2
WHERE a1.avg_mark = a2.avg_mark AND a1.sid < a2.sid;
-- CTE used twice as a1 and a2 — without CTE you'd repeat the same subquery twice in FROM` },

  { cat: '📝 Exam Mix', q: `Return CID of courses where the same student holds both the highest mark in assessment 1 AND the highest mark in assessment 2.`,
sol: `SELECT p1.cid
FROM performance p1, performance p2
WHERE p1.sid = p2.sid AND p1.cid = p2.cid
  AND p1.aid = 1 AND p2.aid = 2
  AND (p1.cid, p1.mark) IN (SELECT cid, MAX(mark) FROM performance WHERE aid = 1 GROUP BY cid)
  AND (p2.cid, p2.mark) IN (SELECT cid, MAX(mark) FROM performance WHERE aid = 2 GROUP BY cid);` },

  { cat: '📝 Exam Mix', q: `[💡 CTE] Find students who are above the course average final mark in ALL courses they took. Return SID and SNAME.`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid,
    ROUND(SUM(p.mark * a.weight), 2) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
),
cavg AS (
  SELECT cid, AVG(fm) AS avg_fm FROM finals GROUP BY cid
),
below AS (
  SELECT DISTINCT f.sid
  FROM finals f
  JOIN cavg c ON f.cid = c.cid
  WHERE f.fm < c.avg_fm
)
SELECT DISTINCT f.sid, s.sname
FROM finals f
JOIN student s ON f.sid = s.sid
WHERE f.sid NOT IN (SELECT sid FROM below);` },

  // ── CTE FOCUS ─────────────────────────────────────────────────────────────
  { cat: '📋 CTEs', q: `Return CID and CNAME for ALL courses. If student Dave registered for a course, also show the semester. (Hint: compute Dave's registrations as a named table first, then LEFT JOIN with course.)`,
sol: `-- Classic CTE use case from lecture slides: the derived table is reused in a LEFT JOIN
WITH dave_courses AS (
  SELECT r.cid, r.semester
  FROM registration r, student s
  WHERE r.sid = s.sid AND s.sname = 'Dave'
)
SELECT c.cid, c.cname, d.semester
FROM course c
LEFT JOIN dave_courses d ON c.cid = d.cid;` },

  { cat: '📋 CTEs', q: `Return SID and SNAME of the student(s) who registered the MAXIMUM number of courses within a single semester. (Hint: compute per-student-semester counts as a CTE, then find the max from the same CTE.)`,
sol: `-- CTE used twice: once in FROM to get each student's count, once in WHERE to get the max
WITH courses_taken AS (
  SELECT sid, semester, COUNT(DISTINCT cid) AS coursestaken
  FROM registration
  GROUP BY sid, semester
)
SELECT s.sid, s.sname
FROM student s, courses_taken t
WHERE s.sid = t.sid
  AND t.coursestaken = (SELECT MAX(coursestaken) FROM courses_taken);` },

  { cat: '📋 CTEs', q: `Find pairs of courses that have the same number of students enrolled within the same semester. Return (CID1, CID2, SEMESTER, STUDENT_NO). (Hint: compute enrollment counts once as a CTE, then self-join it.)`,
sol: `-- CTE used twice as t1 and t2 — the key reason to use CTE here
WITH counts AS (
  SELECT cid, semester, COUNT(DISTINCT sid) AS student_no
  FROM registration
  GROUP BY cid, semester
)
SELECT t1.cid, t2.cid, t1.semester, t1.student_no
FROM counts t1, counts t2
WHERE t1.cid < t2.cid
  AND t1.semester = t2.semester
  AND t1.student_no = t2.student_no;` },

  { cat: '📋 CTEs', q: `For each assessment (AID), return the CID and average mark of the course with the HIGHEST average mark for that assessment. Show AID, CID, AVG_PERFORMANCE. (Hint: compute all (aid, cid) averages as a CTE, then find the max per aid from the same CTE.)`,
sol: `-- CTE used twice: once to compute averages, once inside WHERE to find the max per aid
WITH avg_per_course AS (
  SELECT aid, cid, AVG(mark) AS avg_mark
  FROM performance
  GROUP BY aid, cid
)
SELECT a1.aid, a1.cid, ROUND(a1.avg_mark, 2) AS avg_performance
FROM avg_per_course a1
WHERE (a1.aid, a1.avg_mark) IN (
  SELECT aid, MAX(avg_mark) FROM avg_per_course GROUP BY aid
);` },

  { cat: '📋 CTEs', q: `Return SID and SNAME for ALL students, together with the total number of courses they have registered (across all semesters). Students with no registrations should show 0.`,
sol: `WITH reg_counts AS (
  SELECT sid, COUNT(DISTINCT cid) AS course_count
  FROM registration
  GROUP BY sid
)
SELECT s.sid, s.sname,
  COALESCE(rc.course_count, 0) AS course_count
FROM student s
LEFT JOIN reg_counts rc ON s.sid = rc.sid;` },

  { cat: '📋 CTEs', q: `Return SID and SNAME for ALL students, along with their average number of courses per semester (only counting semesters in which they took at least one course). Students with no registrations should show 0.`,
sol: `WITH per_sem AS (
  SELECT sid, semester, COUNT(DISTINCT cid) AS courses_taken
  FROM registration
  GROUP BY sid, semester
)
SELECT s.sid, s.sname,
  COALESCE(ROUND(AVG(ps.courses_taken), 2), 0) AS avg_per_semester
FROM student s
LEFT JOIN per_sem ps ON s.sid = ps.sid
GROUP BY s.sid;` },

  { cat: '📋 CTEs', q: `Return CID and enrollment count for all courses offered in semester 'I-2001' that had MORE students than the average enrollment across all courses in that semester. (Hint: compute enrollments as a CTE, then compare each row against AVG of the same CTE.)`,
sol: `-- CTE referenced twice: in FROM and inside WHERE subquery
WITH enrollments AS (
  SELECT cid, COUNT(DISTINCT sid) AS enrollment
  FROM registration
  WHERE semester = 'I-2001'
  GROUP BY cid
)
SELECT cid, enrollment
FROM enrollments
WHERE enrollment > (SELECT AVG(enrollment) FROM enrollments);` },

  { cat: '📋 CTEs', q: `Return CID and CNAME of the course(s) in REGISTRATION with the MAXIMUM total enrollment across all semesters combined. (Hint: compute total enrollment per course as a CTE, then find the max from that same CTE.)`,
sol: `WITH totals AS (
  SELECT cid, COUNT(DISTINCT sid) AS total_enrolled
  FROM registration
  GROUP BY cid
)
SELECT c.cid, c.cname, t.total_enrolled
FROM course c
JOIN totals t ON c.cid = t.cid
WHERE t.total_enrolled = (SELECT MAX(total_enrolled) FROM totals);` },

  // ── EQUAL JOIN & NOT-EQUAL JOIN ───────────────────────────────────────────
  { cat: '🔵 Joins & Pairs', q: `Using the implicit FROM/WHERE (equal join) syntax, list every student's SNAME alongside the CID of each course they are registered for.`,
sol: `SELECT s.sname, r.cid
FROM student s, registration r
WHERE s.sid = r.sid
ORDER BY s.sname;` },

  { cat: '🔵 Joins & Pairs', q: `Using equal join syntax, find every student who has at least one mark recorded in PERFORMANCE. Return SNAME and SID (no duplicates).`,
sol: `SELECT DISTINCT s.sid, s.sname
FROM student s, performance p
WHERE s.sid = p.sid
ORDER BY s.sname;` },

  { cat: '🔵 Joins & Pairs', q: `[Not-Equal Join] Find every pair of DIFFERENT faculty members who are both qualified to teach the SAME course. Return FID1, FID2, and CID. Avoid reversed duplicates.`,
sol: `SELECT q1.fid AS fid1, q2.fid AS fid2, q1.cid
FROM qualification q1, qualification q2
WHERE q1.cid = q2.cid
  AND q1.fid != q2.fid
  AND q1.fid < q2.fid
ORDER BY q1.cid;` },

  { cat: '🔵 Joins & Pairs', q: `[Not-Equal Join] Find pairs of students who took the SAME course in the SAME semester. Return both SIDs, CID, and semester. Avoid duplicate pairs.`,
sol: `SELECT r1.sid AS sid1, r2.sid AS sid2, r1.cid, r1.semester
FROM registration r1, registration r2
WHERE r1.cid = r2.cid
  AND r1.semester = r2.semester
  AND r1.sid < r2.sid;` },

  // ── IF / CASE OUTPUT ──────────────────────────────────────────────────────
  { cat: '🎨 Output & Conditionals', q: `For every row in PERFORMANCE, return SID, CID, AID, MARK, and a column GRADE: 'A' if mark >= 80, 'B' if >= 65, 'C' if >= 50, 'F' otherwise.`,
sol: `SELECT sid, cid, aid, mark,
  CASE
    WHEN mark >= 80 THEN 'A'
    WHEN mark >= 65 THEN 'B'
    WHEN mark >= 50 THEN 'C'
    ELSE 'F'
  END AS grade
FROM performance;` },

  { cat: '🎨 Output & Conditionals', q: `Using IF(), return each student's SID and whether they have 'Registered' (appears in REGISTRATION) or 'Not Registered' (does not appear). Return all students.`,
sol: `SELECT s.sid, s.sname,
  IF(r.sid IS NOT NULL, 'Registered', 'Not Registered') AS status
FROM student s
LEFT JOIN registration r ON s.sid = r.sid
GROUP BY s.sid, s.sname;` },

  { cat: '🎨 Output & Conditionals', q: `Per course, count how many assessments have weight > 0.4 (label 'heavy') vs <= 0.4 (label 'light'). Return CID, heavy_count, light_count using IF() inside COUNT().`,
sol: `SELECT p.cid,
  COUNT(DISTINCT IF(a.weight > 0.4, a.aid, NULL)) AS heavy_count,
  COUNT(DISTINCT IF(a.weight <= 0.4, a.aid, NULL)) AS light_count
FROM performance p
JOIN assessment a ON p.aid = a.aid
GROUP BY p.cid;` },

  { cat: '🎨 Output & Conditionals', q: `Return SNAME and a PERFORMANCE_LABEL: 'High Achiever' if average mark across all assessments is >= 75, 'Average' if >= 55, 'At Risk' otherwise. Students with no marks should be excluded.`,
sol: `SELECT s.sname,
  CASE
    WHEN AVG(p.mark) >= 75 THEN 'High Achiever'
    WHEN AVG(p.mark) >= 55 THEN 'Average'
    ELSE 'At Risk'
  END AS performance_label
FROM student s
JOIN performance p ON s.sid = p.sid
GROUP BY s.sid, s.sname;` },

  // ── NEW QUESTIONS ─────────────────────────────────────────────────────────

  // ── EXAM MIX ─────────────────────────────────────────────────────────────
  { cat: '📝 Exam Mix', q: `Return SID and SNAME of students who enrolled in ONLY 'Database' (no other courses at all).`,
sol: `SELECT sid, sname FROM student
WHERE sid IN (
  SELECT sid FROM registration
  GROUP BY sid
  HAVING COUNT(DISTINCT cid) = 1
    AND MAX(cid) = (SELECT cid FROM course WHERE cname = 'Database')
);
-- HAVING COUNT = 1 ensures no other course. MAX(cid) confirms that one course is Database.
-- Pre-filtering in JOIN/WHERE would destroy the total count — must use HAVING.` },

  { cat: '📝 Exam Mix', q: `Return FID and FNAME of faculty who can teach courses that overlap with Berry's courses, but who are NOT Berry.`,
sol: `WITH berry_courses AS (
  SELECT q.cid FROM qualification q
  JOIN faculty f ON q.fid = f.fid
  WHERE f.fname = 'Berry'
)
SELECT DISTINCT f.fid, f.fname
FROM faculty f
JOIN qualification q ON f.fid = q.fid
WHERE q.cid IN (SELECT cid FROM berry_courses)
  AND f.fname <> 'Berry';` },

  { cat: '📝 Exam Mix', q: `For each course, return CID, CNAME, and number of faculty qualified to teach it. Only show courses where MORE THAN ONE faculty is qualified.`,
sol: `SELECT c.cid, c.cname, COUNT(q.fid) AS num_faculty
FROM course c
JOIN qualification q ON c.cid = q.cid
GROUP BY c.cid, c.cname
HAVING num_faculty > 1
ORDER BY num_faculty DESC;` },

  { cat: '📝 Exam Mix', q: `Return SID and SNAME of students whose average mark across ALL their assessments is higher than 75.`,
sol: `SELECT s.sid, s.sname
FROM student s
JOIN performance p ON s.sid = p.sid
GROUP BY s.sid, s.sname
HAVING AVG(p.mark) > 75;` },

  { cat: '📝 Exam Mix', q: `[💡 CTE] Return CID, SID and FINALMARK of the top-scoring student per course (highest weighted final mark). Handle ties — return all tied students.`,
sol: `WITH finals AS (
  SELECT p.cid, p.sid,
    ROUND(SUM(p.mark * a.weight), 2) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.cid, p.sid
)
SELECT f.cid, f.sid, f.fm AS finalmark
FROM finals f
WHERE (f.cid, f.fm) IN (
  SELECT cid, MAX(fm) FROM finals GROUP BY cid
);
-- CTE referenced twice: once in FROM, once in the WHERE subquery.
-- Without CTE you'd have to write the weighted-sum subquery twice.` },

  { cat: '📝 Exam Mix', q: `Return SNAME of students who have taken a course in EVERY semester that appears in the registration table.`,
sol: `SELECT s.sname FROM student s
WHERE s.sid IN (
  SELECT sid FROM registration
  GROUP BY sid
  HAVING COUNT(DISTINCT semester) = (SELECT COUNT(DISTINCT semester) FROM registration)
);` },

  // ── NEW CTEs ─────────────────────────────────────────────────────────────
  { cat: '📋 CTEs', q: `[💡 CTE] For each course, compute the average final mark per semester. Return CID, SEMESTER and AVG_FINAL. Only show rows where the average is above 70.`,
sol: `WITH finals AS (
  SELECT p.sid, p.cid, SUM(p.mark * a.weight) AS fm
  FROM performance p
  JOIN assessment a ON p.aid = a.aid
  GROUP BY p.sid, p.cid
)
SELECT r.cid, r.semester, ROUND(AVG(f.fm), 2) AS avg_final
FROM registration r
JOIN finals f ON r.sid = f.sid AND r.cid = f.cid
GROUP BY r.cid, r.semester
HAVING avg_final > 70;` },

  { cat: '📋 CTEs', q: `[💡 CTE] Find the faculty member(s) with the most qualifications. Return FID, FNAME, and their count. Handle ties.`,
sol: `WITH counts AS (
  SELECT fid, COUNT(DISTINCT cid) AS n
  FROM qualification GROUP BY fid
)
SELECT f.fid, f.fname, c.n
FROM faculty f JOIN counts c ON f.fid = c.fid
WHERE c.n = (SELECT MAX(n) FROM counts);
-- CTE computed once, referenced twice (join + MAX subquery)` },

  // ── NEW AGGREGATES ────────────────────────────────────────────────────────
  { cat: '🟡 Aggregates', q: `For each room type, return TYPE, number of rooms, and the average capacity. Order by average capacity descending.`,
sol: `SELECT type,
  COUNT(*) AS num_rooms,
  ROUND(AVG(capacity), 1) AS avg_capacity
FROM room
GROUP BY type
ORDER BY avg_capacity DESC;` },

  { cat: '🟡 Aggregates', q: `Return each assessment (AID, ANAME, WEIGHT) along with the highest mark any student scored on it, and the lowest.`,
sol: `SELECT a.aid, a.aname, a.weight,
  MAX(p.mark) AS highest,
  MIN(p.mark) AS lowest
FROM assessment a
JOIN performance p ON a.aid = p.aid
GROUP BY a.aid, a.aname, a.weight
ORDER BY a.aid;` },

  // ── NEW JOINS & PAIRS ─────────────────────────────────────────────────────
  { cat: '🔵 Joins & Pairs', q: `Find all pairs of students who share the same surname initial (first letter of sname). Show SID1, SNAME1, SID2, SNAME2. No duplicate pairs.`,
sol: `SELECT s1.sid AS sid1, s1.sname AS sname1,
       s2.sid AS sid2, s2.sname AS sname2
FROM student s1
JOIN student s2 ON SUBSTR(s1.sname,1,1) = SUBSTR(s2.sname,1,1)
  AND s1.sid < s2.sid
ORDER BY s1.sid;
-- MySQL: use SUBSTRING(sname,1,1) or LEFT(sname,1)` },

  { cat: '🔵 Joins & Pairs', q: `Return pairs of faculty members who share at least one course they are both qualified to teach. Show FID1, FID2, CNAME. No duplicate pairs.`,
sol: `SELECT q1.fid AS fid1, q2.fid AS fid2, c.cname
FROM qualification q1
JOIN qualification q2 ON q1.cid = q2.cid AND q1.fid < q2.fid
JOIN course c ON q1.cid = c.cid
ORDER BY c.cname, q1.fid;` },

  // ── 🔧 Stored Procedures & Triggers ──
  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_count_registrations(IN studentID INT, OUT cnt2001 INT, OUT cnt2002 INT) that returns how many registrations the student has in semester 'I-2001' and how many in 'I-2002'. Test it with student 54907 and display the counts as columns I-2001 and I-2002.`,
    sol: `DELIMITER $
CREATE PROCEDURE sp_count_registrations(IN studentID INT, OUT cnt2001 INT, OUT cnt2002 INT)
BEGIN
  SELECT COUNT(*) INTO cnt2001
  FROM registration
  WHERE sid = studentID AND semester = 'I-2001';

  SELECT COUNT(*) INTO cnt2002
  FROM registration
  WHERE sid = studentID AND semester = 'I-2002';
END$
DELIMITER ;

CALL sp_count_registrations(54907, @a, @b);
SELECT @a AS 'I-2001', @b AS 'I-2002';

-- Key concepts:
-- IN supplies the student; each OUT parameter gets its own SELECT ... INTO.
-- Read the OUT values back through user variables (@a, @b) after the CALL.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `ALTER the student table to add two columns, passes INT DEFAULT 0 and fails INT DEFAULT 0. Create an AFTER INSERT trigger trg_after_perf_insert on performance: when a mark is inserted, add 1 to the student's passes if the mark is 50 or more, otherwise add 1 to fails. Test by inserting marks 45 and 82 for student 15789 (who has no marks yet) in course 'ISM 4930' (assessments 1 and 2) and checking the student row.`,
    sol: `ALTER TABLE student ADD passes int DEFAULT 0;
ALTER TABLE student ADD fails  int DEFAULT 0;

DELIMITER $
CREATE TRIGGER trg_after_perf_insert
AFTER INSERT ON performance FOR EACH ROW
BEGIN
  IF NEW.mark >= 50 THEN
    UPDATE student SET passes = passes + 1 WHERE sid = NEW.sid;
  ELSE
    UPDATE student SET fails = fails + 1 WHERE sid = NEW.sid;
  END IF;
END$
DELIMITER ;

INSERT INTO performance VALUES (15789, 'ISM 4930', 1, 45);
INSERT INTO performance VALUES (15789, 'ISM 4930', 2, 82);
SELECT sid, sname, passes, fails FROM student WHERE sid = 15789;

-- Key concepts:
-- NEW.mark is the mark in the row just inserted; the trigger runs once per row.
-- IF ... ELSE picks which counter to update.
-- Only rows inserted after the trigger exists are counted.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Create a table deleted_student(sid INT, sname VARCHAR(15), removed_date DATETIME). Then create a BEFORE DELETE trigger trg_before_student_delete on student that (a) deletes the student's rows from performance and registration, and (b) inserts a copy of the student into deleted_student with the current date and time. Test by inserting a dummy student 99999 with one registration, deleting the student, and checking deleted_student.`,
    sol: `CREATE TABLE deleted_student (
  sid INT,
  sname VARCHAR(15),
  removed_date DATETIME
);

DELIMITER $
CREATE TRIGGER trg_before_student_delete
BEFORE DELETE ON student FOR EACH ROW
BEGIN
  DELETE FROM performance  WHERE sid = OLD.sid;
  DELETE FROM registration WHERE sid = OLD.sid;

  INSERT INTO deleted_student
  VALUES (OLD.sid, OLD.sname, NOW());
END$
DELIMITER ;

INSERT INTO student (sid, sname) VALUES (99999, 'Dummy');
INSERT INTO registration VALUES (99999, 'ISM 4212', 'I-2002');
DELETE FROM student WHERE sid = 99999;

SELECT * FROM deleted_student;
SELECT COUNT(*) AS registrations_left FROM registration WHERE sid = 99999;

-- Key concepts:
-- OLD.sid is the student being deleted; BEFORE DELETE lets you remove child rows first.
-- NOW() stamps the audit row with the time of the delete.
-- If trg_after_perf_insert exists it only fires on inserts, so it is not triggered here.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a BEFORE INSERT trigger trg_reg_limit on registration. If the student already has 3 or more registrations, raise an error with message 'Registration fail: student already has 3 or more courses' and block the insert. Test with student 54907 (should fail) and student 38214 (should succeed).`,
    sol: `DELIMITER $
CREATE TRIGGER trg_reg_limit
BEFORE INSERT ON registration FOR EACH ROW
BEGIN
  DECLARE reg_count int;

  SELECT COUNT(*) INTO reg_count
  FROM registration
  WHERE sid = NEW.sid;

  IF reg_count >= 3 THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Registration fail: student already has 3 or more courses';
  END IF;
END$
DELIMITER ;

-- 54907 already has 4 registrations: this fails
INSERT INTO registration VALUES (54907, 'ISM 4212', 'I-2002');

-- 38214 has 1 registration: this succeeds
INSERT INTO registration VALUES (38214, 'ISM 3112', 'I-2002');

-- Key concepts:
-- BEFORE INSERT runs before the row is written, so SIGNAL can stop the insert.
-- NEW.sid is the student in the row being inserted; the count does not include it yet.
-- SQLSTATE '45000' is the generic code for a user-defined error.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a BEFORE UPDATE trigger trg_mark_no_decrease on performance. If the new mark is lower than the old mark, raise an error with message 'Mark cannot be decreased' and block the update. Test by raising one mark and then trying to lower it.`,
    sol: `DELIMITER $
CREATE TRIGGER trg_mark_no_decrease
BEFORE UPDATE ON performance FOR EACH ROW
BEGIN
  IF NEW.mark < OLD.mark THEN
    SIGNAL SQLSTATE '45000'
    SET MESSAGE_TEXT = 'Mark cannot be decreased';
  END IF;
END$
DELIMITER ;

-- allowed: the mark goes up
UPDATE performance SET mark = mark + 5
WHERE sid = 38214 AND cid = 'ISM 4212' AND aid = 1;

-- blocked: the mark goes down, the row stays unchanged
UPDATE performance SET mark = 10
WHERE sid = 38214 AND cid = 'ISM 4212' AND aid = 1;

SELECT * FROM performance WHERE sid = 38214 AND cid = 'ISM 4212' AND aid = 1;

-- Key concepts:
-- OLD.mark is the value now in the table; NEW.mark is the value the UPDATE wants to write.
-- Use BEFORE to validate and block; use AFTER to log or cascade.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_students_in_course(IN courseID CHAR(8)) that lists the SID and SNAME of every student registered in that course, ordered by SNAME. Test it with 'ISM 4212'.`,
    sol: `DELIMITER $
CREATE PROCEDURE sp_students_in_course(IN courseID CHAR(8))
BEGIN
  SELECT s.sid, s.sname
  FROM student s
  JOIN registration r ON s.sid = r.sid
  WHERE r.cid = courseID
  ORDER BY s.sname;
END$
DELIMITER ;

CALL sp_students_in_course('ISM 4212');

-- Key concepts:
-- A SELECT with no INTO inside a procedure sends its rows to the caller as a result set.
-- Name the parameter differently from any column (courseID, not cid) so it is not confused with one.` }

];

export const PQ_CATS = [
  '🔵 Joins & Pairs',
  '🟡 Aggregates',
  '🔴 Subqueries',
  '📋 CTEs',
  '⚗️ Relational Division',
  '🎨 Output & Conditionals',
  '📝 Exam Mix',
  '🔧 Stored Procedures & Triggers'
];

export const THEORY_ICONS = ["🏗️","⚙️","❓","🔍","📊","📦","🚦","🔗","↔️","🔑","🪆","📋","🔄","🧠","↕️","📅","🔀","🔨","🔨","📦","⚡","⚖️","⚡","🔀","🔢","➕","📛","🗄️","🔎","✏️","🕐"];

export const THEORY_GROUPS = [{"t":"Foundations","ns":[1,29,3,4,25]},{"t":"Aggregation","ns":[5,6,7,2]},{"t":"Joins","ns":[8,9,10,23]},{"t":"Subqueries","ns":[11,12,13,14]},{"t":"Advanced SQL","ns":[15,16,31,17,24]},{"t":"DDL","ns":[27,28,18,26,30,19]},{"t":"Proc & Triggers","ns":[20,21,22]}];

export const BEST_PRACTICES = "    <div class=\"bp-page-title\">📐 Best Practices — IS112 Quick Reference &nbsp;·&nbsp; <span style=\"font-weight:400;letter-spacing:0\">click any card to see code examples</span></div>\n    <div class=\"bp-grid\">\n\n      <div class=\"bp-section-header\">🔵 Fundamentals</div>\n\n      <!-- NULL Safety -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">NULL Safety</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">NULL means \"unknown\". SQL treats it differently from zero or empty string — it breaks comparisons in surprising ways.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>NOT IN breaks silently when the subquery contains a NULL.</strong> SQL can't confirm that a value is \"not equal\" to an unknown, so the whole result returns empty. Use <code>NOT EXISTS</code> instead.</li>\n            <li><strong>Any comparison with NULL — even <code>NULL = NULL</code> — returns UNKNOWN, not TRUE or FALSE.</strong> Use <code>IS NULL</code> or <code>IS NOT NULL</code> to check for NULL explicitly.</li>\n            <li class=\"green\"><code>COUNT(DISTINCT col)</code> automatically skips NULLs, so it's always safe to use.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">NULL Safety — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">NOT IN silently returns nothing when NULLs exist</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ If registration.sid has any NULL → 0 rows returned</span>\n<span class=\"bp-code-kw\">SELECT</span> sname <span class=\"bp-code-kw\">FROM</span> student\n<span class=\"bp-code-kw\">WHERE</span> sid <span class=\"bp-code-kw\">NOT IN</span> (<span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration);\n\n<span class=\"bp-code-cmt\">-- ✅ NOT EXISTS handles NULLs correctly</span>\n<span class=\"bp-code-kw\">SELECT</span> sname <span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">WHERE NOT EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-num\">1</span> <span class=\"bp-code-kw\">FROM</span> registration r\n  <span class=\"bp-code-kw\">WHERE</span> r.sid = s.sid\n);\n\n<span class=\"bp-code-cmt\">-- ✅ Quick fix if you must use NOT IN</span>\n<span class=\"bp-code-kw\">WHERE</span> sid <span class=\"bp-code-kw\">NOT IN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration\n  <span class=\"bp-code-kw\">WHERE</span> sid <span class=\"bp-code-kw\">IS NOT NULL</span>\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- WHERE vs HAVING -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">WHERE vs HAVING</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both filter rows, but they run at different stages — choosing the wrong one gives wrong answers.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"yellow\"><strong>Involves COUNT, SUM, AVG, etc.?</strong> — use <code>HAVING</code>. These aggregates don't exist yet when WHERE runs.</li>\n            <li><strong>Filtering a plain column value?</strong> — use <code>WHERE</code>. It runs before grouping, which is faster.</li>\n            <li class=\"red\"><strong>Never put a HAVING condition inside JOIN ON</strong> — ON runs before grouping, so it removes rows before counts are calculated.</li>\n            <li class=\"orange\"><strong>Watch out with ONLY logic</strong> — \"students who registered for only course X\" needs the full count per student, so you can't pre-filter with WHERE or JOIN ON.</li>\n            <li class=\"red\"><strong>ONLY logic trap:</strong> doing <code>JOIN course c ON r.cid = c.cid AND c.cname = 'Database'</code> removes all non-Database rows before GROUP BY runs — every remaining student trivially has exactly one row, so <code>HAVING COUNT = 1</code> is always true.</li>\n            <li class=\"green\"><strong>BOTH logic is the exception</strong> — pre-filtering is safe when the question is \"registered for both X and Y\", because you only care about the rows that remain after filtering.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">WHERE vs HAVING — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">ONLY logic — the classic trap</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Wrong: pre-filter destroys the group counts</span>\n<span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration r\n<span class=\"bp-code-kw\">JOIN</span> course c <span class=\"bp-code-kw\">ON</span> r.cid = c.cid <span class=\"bp-code-kw\">AND</span> c.cname = <span class=\"bp-code-str\">'Database'</span>\n<span class=\"bp-code-kw\">GROUP BY</span> sid <span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) = <span class=\"bp-code-num\">1</span>; <span class=\"bp-code-cmt\">-- always true!</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Right: keep all rows, prune only in HAVING</span>\n<span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">GROUP BY</span> sid\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> cid) = <span class=\"bp-code-num\">1</span>\n  <span class=\"bp-code-kw\">AND</span> <span class=\"bp-code-fn\">MAX</span>(cid) = <span class=\"bp-code-str\">'ISM 4212'</span>;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">BOTH logic — pre-filtering is fine here</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ✅ \"Students in both ISM 3112 AND ISM 4212\"</span>\n<span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">WHERE</span> cid <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-str\">'ISM 3112'</span>, <span class=\"bp-code-str\">'ISM 4212'</span>)\n<span class=\"bp-code-kw\">GROUP BY</span> sid\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> cid) = <span class=\"bp-code-num\">2</span>;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Counting -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Counting</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Four different COUNT patterns — each answers a different question.</div>\n          <ul class=\"bp-rules\">\n            <li><code>COUNT(DISTINCT col)</code> — how many unique values? Use when rows can repeat (e.g. how many distinct courses a student took).</li>\n            <li><code>COUNT(*)</code> — how many rows total? Includes duplicates and NULLs.</li>\n            <li class=\"yellow\"><code>COUNT(col)</code> — how many non-NULL values? Silently skips NULLs, unlike <code>COUNT(*)</code>.</li>\n            <li class=\"orange\"><code>COUNT(IF(cond, 1, NULL))</code> — how many rows match a condition? The NULL branch gets skipped by COUNT, so only matching rows are counted.</li>\n            <li class=\"red\"><strong>You cannot write <code>MAX(COUNT(...))</code> directly.</strong> MySQL throws a syntax error — two aggregates cannot be directly nested. Always wrap the inner aggregate first in a derived table or CTE, then take MAX of that result. The same rule applies to <code>MIN(AVG(...))</code> and any other nested aggregate.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Counting — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Nested aggregates — the fix</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Cannot nest aggregates directly</span>\n<span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">MAX</span>(<span class=\"bp-code-fn\">COUNT</span>(*)) <span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> cid;\n\n<span class=\"bp-code-cmt\">-- ✅ Wrap inner aggregate first</span>\n<span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">MAX</span>(n) <span class=\"bp-code-kw\">FROM</span> (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n  <span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> cid\n) <span class=\"bp-code-kw\">AS</span> t;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Conditional count with IF()</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> cid,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-fn\">IF</span>(mark &gt;= <span class=\"bp-code-num\">50</span>, <span class=\"bp-code-num\">1</span>, <span class=\"bp-code-kw\">NULL</span>)) <span class=\"bp-code-kw\">AS</span> passes,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-fn\">IF</span>(mark &lt; <span class=\"bp-code-num\">50</span>,  <span class=\"bp-code-num\">1</span>, <span class=\"bp-code-kw\">NULL</span>)) <span class=\"bp-code-kw\">AS</span> fails\n<span class=\"bp-code-kw\">FROM</span> performance\n<span class=\"bp-code-kw\">GROUP BY</span> cid;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- GROUP BY Hidden Column Trap -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">GROUP BY — Hidden Column Trap</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">MySQL lets you SELECT columns that aren't in GROUP BY and aren't aggregated. It silently returns an arbitrary row's value — no error, just quietly wrong data.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>Every non-aggregated column in SELECT must appear in GROUP BY.</strong> If it doesn't, MySQL picks a random value from the group. You won't see an error — you'll just get wrong answers.</li>\n            <li class=\"green\"><strong>Quick scan rule:</strong> for each item in your SELECT list, ask — is it inside an aggregate (<code>COUNT</code>, <code>SUM</code>, <code>MAX</code>…), or is it in GROUP BY? If neither, it's a bug.</li>\n            <li class=\"yellow\"><strong>MySQL's default mode silently allows this.</strong> <code>ONLY_FULL_GROUP_BY</code> mode (the SQL standard) makes it error properly — but you can't rely on that being enabled.</li>\n            <li class=\"orange\"><strong>Classic trap:</strong> <code>SELECT sname, COUNT(*) FROM student JOIN registration … GROUP BY sid</code> — <code>sname</code> isn't grouped, so MySQL picks any sname for that sid. Works by accident until two students share a sid prefix.</li>\n            <li><strong>Fix:</strong> either add the column to GROUP BY, or pull it in via a JOIN after aggregation using a subquery or CTE.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">GROUP BY Hidden Column — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ sname not in GROUP BY → silent arbitrary value</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> sname, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> s.sid = r.sid\n<span class=\"bp-code-kw\">GROUP BY</span> s.sid;\n<span class=\"bp-code-cmt\">-- sname not aggregated, not grouped → random pick</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 1 — add sname to GROUP BY</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> s.sid, s.sname, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> s.sid = r.sid\n<span class=\"bp-code-kw\">GROUP BY</span> s.sid, s.sname;  <span class=\"bp-code-cmt\">-- both non-aggregated cols grouped</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 2 — aggregate first, look up name after</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> s.sname, t.n\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">JOIN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n  <span class=\"bp-code-kw\">FROM</span> registration\n  <span class=\"bp-code-kw\">GROUP BY</span> sid\n) <span class=\"bp-code-kw\">AS</span> t <span class=\"bp-code-kw\">ON</span> s.sid = t.sid;\n<span class=\"bp-code-cmt\">-- aggregate in isolation → JOIN for display columns</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- DISTINCT vs GROUP BY -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DISTINCT vs GROUP BY</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">They overlap for simple deduplication — but they are not the same tool. DISTINCT removes duplicate rows. GROUP BY collapses rows into groups so you can aggregate and filter by group size.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Just want unique values, no aggregation?</strong> → <code>SELECT DISTINCT col</code> is cleaner and more explicit about intent.</li>\n            <li class=\"yellow\"><strong>Need COUNT, SUM, AVG, or to filter by group size?</strong> → GROUP BY is the only option. DISTINCT can't do this.</li>\n            <li class=\"red\"><strong>Common mistake:</strong> trying to use DISTINCT with a WHERE condition on an aggregate. <code>SELECT DISTINCT sid FROM registration WHERE COUNT(*) &gt; 2</code> errors — WHERE runs before rows are grouped, so there's nothing to count yet.</li>\n            <li class=\"purple\"><strong>DISTINCT applies to the entire row, not one column.</strong> <code>SELECT DISTINCT sid, cid</code> deduplicates <em>(sid, cid) pairs</em>, not just sids. If you want unique sids only, group by sid.</li>\n            <li><code>GROUP BY col</code> with no aggregate columns produces the same result as <code>SELECT DISTINCT col</code> — but writing DISTINCT is clearer when that's all you want.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DISTINCT vs GROUP BY — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">DISTINCT — simple deduplication, no aggregation needed</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Which courses has any student taken? (unique cids only)</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> cid <span class=\"bp-code-kw\">FROM</span> registration;\n\n<span class=\"bp-code-cmt\">-- ⚠️ This deduplicates (sid, cid) pairs — not just sids</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> sid, cid <span class=\"bp-code-kw\">FROM</span> registration;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">GROUP BY + HAVING — what DISTINCT can never do</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Students registered in MORE than 2 courses</span>\n<span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">GROUP BY</span> sid\n<span class=\"bp-code-kw\">HAVING</span> n &gt; <span class=\"bp-code-num\">2</span>;\n\n<span class=\"bp-code-cmt\">-- ❌ DISTINCT cannot filter by group size</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> sid <span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">WHERE</span> <span class=\"bp-code-fn\">COUNT</span>(*) &gt; <span class=\"bp-code-num\">2</span>;  <span class=\"bp-code-cmt\">-- ERROR: aggregate in WHERE</span></div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🟠 Joins</div>\n\n      <!-- Joins -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Joins</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A JOIN links two tables on a shared value. Get the condition wrong and your result set explodes or shrinks unexpectedly.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Which table owns the column you want to display?</strong> That table must appear in FROM or be joined in. The join key determines linking; the SELECT determines what shows.</li>\n            <li class=\"yellow\"><strong>Each extra JOIN condition narrows the result.</strong> Adding <code>AND r.semester = 'I-2001'</code> removes all other semesters from the join.</li>\n            <li class=\"red\"><strong>Forgetting the join condition creates a cartesian product</strong> — every row in table A paired with every row in table B. Usually thousands of wrong rows.</li>\n            <li><strong>Self-joins always need two different aliases</strong> (<code>r1</code>, <code>r2</code>). Without them, SQL doesn't know which \"copy\" of the table each column refers to.</li>\n            <li class=\"red\"><strong>LEFT JOIN + WHERE on the right table = accidental INNER JOIN.</strong> If you want ALL rows from the left table but only some from the right, the filter must go in <code>ON</code>, not <code>WHERE</code>. A WHERE on the right side discards NULLs, losing anyone with zero matches.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Joins — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Cartesian product vs proper join</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ No join condition → every student × every registration</span>\n<span class=\"bp-code-kw\">SELECT</span> s.sname, r.cid\n<span class=\"bp-code-kw\">FROM</span> student s, registration r;\n\n<span class=\"bp-code-cmt\">-- ✅ Joined on shared key</span>\n<span class=\"bp-code-kw\">SELECT</span> s.sname, r.cid\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> s.sid = r.sid;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">LEFT JOIN — filter in ON, not WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ WHERE kills the LEFT JOIN — students with no I-2002 rows disappear</span>\n<span class=\"bp-code-kw\">SELECT</span> s.sid, s.sname, <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> r.cid)\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">LEFT JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> r.sid = s.sid\n<span class=\"bp-code-kw\">WHERE</span> r.semester = <span class=\"bp-code-str\">'I-2002'</span>  <span class=\"bp-code-cmt\">-- discards NULL rows → no 0 counts</span>\n<span class=\"bp-code-kw\">GROUP BY</span> s.sid, s.sname;\n\n<span class=\"bp-code-cmt\">-- ✅ Filter in ON — students with no I-2002 rows stay as NULL → COUNT = 0</span>\n<span class=\"bp-code-kw\">SELECT</span> s.sid, s.sname, <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> r.cid) <span class=\"bp-code-kw\">AS</span> courses_i2002\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">LEFT JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> r.sid = s.sid\n  <span class=\"bp-code-kw\">AND</span> r.semester = <span class=\"bp-code-str\">'I-2002'</span>  <span class=\"bp-code-cmt\">-- scoped to the join only</span>\n<span class=\"bp-code-kw\">GROUP BY</span> s.sid, s.sname;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Self-join must use two aliases</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ SQL doesn't know which copy of the table</span>\n<span class=\"bp-code-kw\">SELECT</span> sid1, sid2 <span class=\"bp-code-kw\">FROM</span> registration, registration\n<span class=\"bp-code-kw\">WHERE</span> cid = cid; <span class=\"bp-code-cmt\">-- ambiguous!</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Two aliases, one table</span>\n<span class=\"bp-code-kw\">SELECT</span> r1.sid, r2.sid\n<span class=\"bp-code-kw\">FROM</span> registration r1, registration r2\n<span class=\"bp-code-kw\">WHERE</span> r1.cid = r2.cid <span class=\"bp-code-kw\">AND</span> r1.sid &lt; r2.sid;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Pairs and Duplicates -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Pairs &amp; Duplicates</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Self-joins produce pair results — but without a guard condition every pair appears twice.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Use <code>a.id &lt; b.id</code> to kill mirror pairs at generation</strong> — not after. This prevents (A,B) and (B,A) both appearing in the result.</li>\n            <li><strong>UNION removes exact duplicate rows</strong> — but it will NOT remove mirror pairs because (A,B) and (B,A) are not identical rows.</li>\n            <li class=\"yellow\"><strong>Always alias both copies</strong> when self-joining — SQL cannot distinguish <code>r</code> from <code>r</code> without aliases like <code>r1</code> and <code>r2</code>.</li>\n            <li class=\"purple\"><strong>Self-joining a multi-table result?</strong> — pre-join into a CTE first, then self-join the CTE. The pair guard (<code>a.name &lt; b.name</code>) still goes on the self-join, not inside the CTE.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Pairs and Duplicates — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Eliminating mirror pairs</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Returns (A,B) AND (B,A) — double the results</span>\n<span class=\"bp-code-kw\">SELECT</span> r1.sid, r2.sid\n<span class=\"bp-code-kw\">FROM</span> registration r1, registration r2\n<span class=\"bp-code-kw\">WHERE</span> r1.cid = r2.cid\n  <span class=\"bp-code-kw\">AND</span> r1.sid != r2.sid;\n\n<span class=\"bp-code-cmt\">-- ✅ Less-than keeps only (A,B), drops (B,A)</span>\n<span class=\"bp-code-kw\">WHERE</span> r1.cid = r2.cid\n  <span class=\"bp-code-kw\">AND</span> r1.sid &lt; r2.sid;\n\n<span class=\"bp-code-cmt\">-- ✅ Works for any pair (students, faculty, courses)</span>\n<span class=\"bp-code-kw\">SELECT</span> q1.fid <span class=\"bp-code-kw\">AS</span> fid1, q2.fid <span class=\"bp-code-kw\">AS</span> fid2, q1.cid\n<span class=\"bp-code-kw\">FROM</span> qualification q1, qualification q2\n<span class=\"bp-code-kw\">WHERE</span> q1.cid = q2.cid <span class=\"bp-code-kw\">AND</span> q1.fid &lt; q2.fid;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- JOIN vs Subquery -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">JOIN vs Subquery</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both can link tables, but they're suited to different jobs.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Need columns from both tables in your SELECT?</strong> — use JOIN. It's the right tool for combining data side by side.</li>\n            <li><strong>Just checking whether something exists or filtering by a condition?</strong> — a subquery is cleaner and more direct.</li>\n            <li class=\"yellow\"><strong>For \"does not exist\" questions</strong> (students not registered anywhere), use NOT EXISTS or NOT IN — not LEFT JOIN … WHERE col IS NULL.</li>\n            <li>When unsure: <em>JOIN fetches data, subquery filters it.</em></li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">JOIN vs Subquery — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">When each is the right tool</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- JOIN: need data from both tables in SELECT</span>\n<span class=\"bp-code-kw\">SELECT</span> s.sname, r.cid, r.semester\n<span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> s.sid = r.sid;\n\n<span class=\"bp-code-cmt\">-- Subquery: just filtering, don't need join columns</span>\n<span class=\"bp-code-kw\">SELECT</span> sname <span class=\"bp-code-kw\">FROM</span> student\n<span class=\"bp-code-kw\">WHERE</span> sid <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration);\n\n<span class=\"bp-code-cmt\">-- \"Does not exist\" — don't use LEFT JOIN + IS NULL</span>\n<span class=\"bp-code-cmt\">-- ❌ Awkward and prone to errors</span>\n<span class=\"bp-code-kw\">SELECT</span> s.sname <span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">LEFT JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> s.sid = r.sid\n<span class=\"bp-code-kw\">WHERE</span> r.sid <span class=\"bp-code-kw\">IS NULL</span>;\n\n<span class=\"bp-code-cmt\">-- ✅ Clean and correct</span>\n<span class=\"bp-code-kw\">SELECT</span> sname <span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">WHERE NOT EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-num\">1</span> <span class=\"bp-code-kw\">FROM</span> registration r <span class=\"bp-code-kw\">WHERE</span> r.sid = s.sid\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🔴 Subqueries &amp; CTEs</div>\n\n      <!-- Subqueries -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Subqueries</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A subquery is a SELECT inside another SELECT. The shape of what it returns tells you how to use it.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Returns exactly one value?</strong> — compare with <code>=</code> (scalar subquery).</li>\n            <li><strong>Returns a list of values?</strong> — use <code>IN</code> to check membership.</li>\n            <li class=\"green\"><strong>Only care whether rows exist, not what they are?</strong> — use <code>EXISTS</code>. It stops checking as soon as it finds the first match.</li>\n            <li class=\"yellow\"><strong>Prefer HAVING COUNT over NOT IN</strong> when checking \"all\" conditions — it's less code and avoids NULL traps.</li>\n            <li><strong>Read inside-out</strong> — the innermost subquery runs first. Start there when tracing what a query does.</li>\n            <li class=\"red\"><strong>You cannot embed a WHERE clause inside a HAVING expression.</strong> <code>HAVING COUNT(...) = (COUNT(...) WHERE fname = 'Berry')</code> is not valid SQL. Use a scalar subquery instead: <code>HAVING COUNT(...) = (SELECT COUNT(...) FROM ... WHERE ...)</code>.</li>\n            <li class=\"red\"><strong>Column aliases defined in SELECT cannot be reused in WHERE or HAVING</strong> at the same query level. Wrap the whole thing in an outer query or CTE.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Subqueries — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">HAVING cannot contain an inline WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Invalid SQL</span>\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) = (<span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">WHERE</span> fname = <span class=\"bp-code-str\">'Berry'</span>)\n\n<span class=\"bp-code-cmt\">-- ✅ Use a scalar subquery</span>\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">FROM</span> qualification\n  <span class=\"bp-code-kw\">WHERE</span> fid = <span class=\"bp-code-num\">4756</span>\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">SELECT alias not reusable in HAVING</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ n is not yet defined when HAVING runs</span>\n<span class=\"bp-code-kw\">SELECT</span> cid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> cid\n<span class=\"bp-code-kw\">HAVING</span> n &gt; <span class=\"bp-code-num\">2</span>;\n\n<span class=\"bp-code-cmt\">-- ✅ Repeat the expression in HAVING</span>\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) &gt; <span class=\"bp-code-num\">2</span>;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- IN vs EXISTS -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">IN vs EXISTS</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both test membership — but they behave differently with large sets and NULLs.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>IN</strong> — simple list membership; works well with small, NULL-free result sets.</li>\n            <li class=\"green\"><strong>EXISTS</strong> — short-circuits on the first match; better when the inner query returns a large set. Use when you only care whether rows exist, not what they are.</li>\n            <li class=\"yellow\"><strong>NOT IN</strong> — dangerous if the subquery can return NULL. SQL can't confirm that a value is \"not equal\" to an unknown, so the entire outer query returns zero rows silently.</li>\n            <li class=\"red\"><strong>NOT EXISTS is always the safer choice</strong> — it handles NULLs correctly and is the idiomatic way to find \"things with no matching row\".</li>\n            <li class=\"orange\"><strong>Quick fix for NOT IN + NULLs:</strong> add <code>WHERE col IS NOT NULL</code> inside the subquery — but switching to NOT EXISTS is cleaner.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">IN vs EXISTS — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Side-by-side comparison</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- IN: fine for small, null-free sets</span>\n<span class=\"bp-code-kw\">SELECT</span> sname <span class=\"bp-code-kw\">FROM</span> student\n<span class=\"bp-code-kw\">WHERE</span> sid <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-num\">38214</span>, <span class=\"bp-code-num\">54907</span>);\n\n<span class=\"bp-code-cmt\">-- EXISTS: stops at first match → faster on large sets</span>\n<span class=\"bp-code-kw\">SELECT</span> sname <span class=\"bp-code-kw\">FROM</span> student s\n<span class=\"bp-code-kw\">WHERE EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-num\">1</span> <span class=\"bp-code-kw\">FROM</span> registration r\n  <span class=\"bp-code-kw\">WHERE</span> r.sid = s.sid\n);\n\n<span class=\"bp-code-cmt\">-- ❌ NOT IN: silent empty result if NULLs present</span>\n<span class=\"bp-code-kw\">WHERE</span> sid <span class=\"bp-code-kw\">NOT IN</span> (<span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration);\n\n<span class=\"bp-code-cmt\">-- ✅ NOT EXISTS: always correct</span>\n<span class=\"bp-code-kw\">WHERE NOT EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-num\">1</span> <span class=\"bp-code-kw\">FROM</span> registration r\n  <span class=\"bp-code-kw\">WHERE</span> r.sid = s.sid\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Correlated Subquery -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Correlated Subquery</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A correlated subquery re-runs once per outer row. Use it when the inner check depends on which row you're currently looking at.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Spot it by the outer alias inside the inner WHERE.</strong> If the inner query references <code>p.cid</code> or <code>q.fid</code> from the outer table, it's correlated. Without that reference it's a plain subquery.</li>\n            <li class=\"yellow\"><strong>In WHERE — compare a row against its own contextual aggregate.</strong> \"Is this student's mark above the average <em>for their specific course</em>?\" The answer changes per row, so the subquery must re-run per row.</li>\n            <li class=\"green\"><strong>In HAVING — peek outside the current group's filter.</strong> When WHERE has already narrowed the rows, HAVING can only aggregate what remains. A correlated subquery lets you query the unfiltered table using only the group's key as a link — the only way to cross-check two different aggregation scopes.</li>\n            <li class=\"red\"><strong>In WHERE, prefer a JOIN + GROUP BY for large tables.</strong> The correlated version re-executes once per row and is slow. The HAVING pattern is harder to rewrite and is often the right tool regardless.</li>\n            <li class=\"orange\"><strong>Annotate the outer reference with a comment.</strong> It's the hardest thing to spot on first read — a single comment saves minutes of confusion.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Correlated Subquery — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">In WHERE — row vs its own contextual aggregate</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Students who scored above their OWN course's average on assessment 1</span>\n<span class=\"bp-code-kw\">SELECT</span> p.sid, p.cid, p.mark\n<span class=\"bp-code-kw\">FROM</span> performance p\n<span class=\"bp-code-kw\">WHERE</span> p.aid = <span class=\"bp-code-num\">1</span>\n  <span class=\"bp-code-kw\">AND</span> p.mark > (\n    <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">AVG</span>(mark) <span class=\"bp-code-kw\">FROM</span> performance\n    <span class=\"bp-code-kw\">WHERE</span> cid = p.cid  <span class=\"bp-code-cmt\">← outer ref: this course only</span>\n      <span class=\"bp-code-kw\">AND</span> aid = <span class=\"bp-code-num\">1</span>\n  );</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">In HAVING — two aggregation scopes at once</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Faculty who teach exactly 1 of (Database, Syst Design)</span>\n<span class=\"bp-code-cmt\">-- AND have ≥ 2 total qualifications across ALL courses</span>\n<span class=\"bp-code-kw\">SELECT</span> fid\n<span class=\"bp-code-kw\">FROM</span> qualification q\n<span class=\"bp-code-kw\">JOIN</span> course c <span class=\"bp-code-kw\">ON</span> c.cid = q.cid\n<span class=\"bp-code-kw\">WHERE</span> c.cname <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-str\">'Database'</span>, <span class=\"bp-code-str\">'Syst Design'</span>)\n<span class=\"bp-code-kw\">GROUP BY</span> fid\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> c.cid) = <span class=\"bp-code-num\">1</span>   <span class=\"bp-code-cmt\">-- count within filtered rows</span>\n  <span class=\"bp-code-kw\">AND</span> (\n    <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> cid)\n    <span class=\"bp-code-kw\">FROM</span> qualification q2\n    <span class=\"bp-code-kw\">WHERE</span> q2.fid = q.fid  <span class=\"bp-code-cmt\">← outer ref: escape the filter</span>\n  ) >= <span class=\"bp-code-num\">2</span>;              <span class=\"bp-code-cmt\">-- count across ALL courses</span>\n<span class=\"bp-code-cmt\">-- → returns Berry (fid 3467) and Coke (fid 4756)</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- CTEs vs Derived Tables -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTEs vs Derived Tables</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both let you name a subquery result and use it in your main query. The question is which to reach for.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"yellow\"><strong>Need the same subquery more than once?</strong> — use a CTE. Copy-pasting the same derived table twice is a red flag.</li>\n            <li><strong>Subquery used once and it's simple?</strong> — inline it as a derived table. A CTE would be overkill.</li>\n            <li class=\"green\"><strong>Query nesting more than 2 levels deep?</strong> — break it into CTEs. Deeply nested subqueries are hard to read and debug.</li>\n            <li class=\"red\"><strong>MySQL requires an alias on every derived table</strong> — even if you never use the alias name. Forgetting it causes a syntax error.</li>\n            <li>CTEs are a readability tool, not a speed boost — MySQL executes them the same way as derived tables.</li>\n            <li><strong>CTEs run top to bottom.</strong> Each CTE can reference the ones defined above it, but not below.</li>\n            <li class=\"orange\"><strong>Name your CTEs after what they represent</strong>, not how they're built — <code>enrollment</code> is clear; <code>count_result</code> tells you nothing.</li>\n            <li class=\"purple\"><strong>Self-joining a multi-table result?</strong> — pre-join into a CTE once, then self-join the CTE. Repeating a 3-table JOIN on both sides of a self-join is a red flag.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTEs vs Derived Tables — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Derived table (once, simple — inline it)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> * <span class=\"bp-code-kw\">FROM</span> (\n  <span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n  <span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> sid\n) <span class=\"bp-code-kw\">AS</span> t  <span class=\"bp-code-cmt\">-- ← alias required in MySQL!</span>\n<span class=\"bp-code-kw\">WHERE</span> n &gt; <span class=\"bp-code-num\">2</span>;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">CTE (referenced twice — classic use case)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WITH</span> enrollment <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n  <span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> sid\n)\n<span class=\"bp-code-kw\">SELECT</span> * <span class=\"bp-code-kw\">FROM</span> enrollment\n<span class=\"bp-code-kw\">WHERE</span> n &gt; (<span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">AVG</span>(n) <span class=\"bp-code-kw\">FROM</span> enrollment);\n<span class=\"bp-code-cmt\">-- enrollment referenced twice → CTE pays off</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- CTE as Named View — Taming Self-Joins -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTE as Named View — Taming Self-Joins</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Pairs questions sometimes need a multi-table JOIN just to set up the self-join. Writing that JOIN chain twice is messy and error-prone. A CTE names the pre-joined result once — then you self-join the CTE.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Define the \"unit of comparison\" as a CTE.</strong> What does one row represent? A student's course-enrolment in a semester. Name it <code>student_courses</code>, build it once, then ask: which two units share the same course and semester?</li>\n            <li class=\"yellow\"><strong>The pair guard (<code>sc1.sname &lt; sc2.sname</code>) lives on the self-join</strong>, not inside the CTE. The CTE just produces clean, flat rows — the comparison logic belongs in the outer query.</li>\n            <li class=\"red\"><strong>Without the CTE, each side of the self-join repeats the full 3-table chain.</strong> That's six tables in one query, double the aliases to keep straight, and twice the places to introduce a bug.</li>\n            <li class=\"purple\"><strong>The CTE makes the query read in two clear stages:</strong> (1) build the flat view, (2) find pairs within it. Deeply nested self-joins collapse these stages into one unreadable mess.</li>\n            <li class=\"orange\"><strong>Name the CTE after what each row represents</strong>, not what the query does — <code>student_courses</code> tells you each row is one student+course pairing; <code>join_result</code> tells you nothing.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTE as Named View — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Without CTE — repeated 3-table JOIN on each side of the self-join</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> s1.sname <span class=\"bp-code-kw\">AS</span> SNAME1, s2.sname <span class=\"bp-code-kw\">AS</span> SNAME2, c1.cname, r1.semester\n<span class=\"bp-code-kw\">FROM</span> student s1\n<span class=\"bp-code-kw\">JOIN</span> registration r1 <span class=\"bp-code-kw\">ON</span> s1.sid = r1.sid\n<span class=\"bp-code-kw\">JOIN</span> course c1       <span class=\"bp-code-kw\">ON</span> r1.cid = c1.cid\n<span class=\"bp-code-kw\">JOIN</span> student s2      <span class=\"bp-code-kw\">ON</span> s2.sid != s1.sid   <span class=\"bp-code-cmt\">-- ← second student</span>\n<span class=\"bp-code-kw\">JOIN</span> registration r2 <span class=\"bp-code-kw\">ON</span> s2.sid = r2.sid\n<span class=\"bp-code-kw\">JOIN</span> course c2       <span class=\"bp-code-kw\">ON</span> r2.cid = c2.cid\n<span class=\"bp-code-kw\">WHERE</span> r1.cid = r2.cid <span class=\"bp-code-kw\">AND</span> r1.semester = r2.semester\n  <span class=\"bp-code-kw\">AND</span> s1.sname &lt; s2.sname\n<span class=\"bp-code-kw\">ORDER BY</span> c1.cname;\n<span class=\"bp-code-cmt\">-- 6 tables, 6 aliases — easy to mismatch c1 vs c2</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ With CTE — join once, pair twice</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WITH</span> student_courses <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-cmt\">-- Each row: one student's enrolment in one course+semester</span>\n  <span class=\"bp-code-kw\">SELECT</span> s.sname, r.cid, r.semester\n  <span class=\"bp-code-kw\">FROM</span> student s\n  <span class=\"bp-code-kw\">JOIN</span> registration r <span class=\"bp-code-kw\">ON</span> s.sid = r.sid\n  <span class=\"bp-code-kw\">JOIN</span> course c       <span class=\"bp-code-kw\">ON</span> r.cid = c.cid\n)\n<span class=\"bp-code-kw\">SELECT</span>\n  sc1.sname    <span class=\"bp-code-kw\">AS</span> SNAME1,\n  sc2.sname    <span class=\"bp-code-kw\">AS</span> SNAME2,\n  c.cname      <span class=\"bp-code-kw\">AS</span> CNAME,\n  sc1.semester <span class=\"bp-code-kw\">AS</span> SEMESTER\n<span class=\"bp-code-kw\">FROM</span> student_courses sc1\n<span class=\"bp-code-kw\">JOIN</span> student_courses sc2\n  <span class=\"bp-code-kw\">ON</span>  sc1.cid      = sc2.cid\n  <span class=\"bp-code-kw\">AND</span> sc1.semester = sc2.semester\n  <span class=\"bp-code-kw\">AND</span> sc1.sname    &lt; sc2.sname   <span class=\"bp-code-cmt\">-- ← pair guard here, not in CTE</span>\n<span class=\"bp-code-kw\">JOIN</span> course c <span class=\"bp-code-kw\">ON</span> sc1.cid = c.cid\n<span class=\"bp-code-kw\">ORDER BY</span> c.cname;\n<span class=\"bp-code-cmt\">-- 3 tables defined once → self-join reads as 2 clean aliases</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Relational Division -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Relational Division</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">\"Find all students who are registered in every course\" — this pattern needs special treatment. A simple JOIN won't work.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Recognise the pattern:</strong> \"ALL\", \"every\", \"for each\" in the question usually signals relational division.</li>\n            <li class=\"yellow\"><strong>COUNT method:</strong> group by the subject, then check <code>HAVING COUNT(DISTINCT y) = (SELECT COUNT(*) FROM Y)</code>. If the counts match, the subject covers all items.</li>\n            <li class=\"purple\"><strong>Double NOT EXISTS method:</strong> \"there is no Y for which this X is absent\" — two nested NOT EXISTS subqueries.</li>\n            <li class=\"red\"><strong>Easy to mix up with \"at least one\"</strong> — re-read the question. \"Registered in a course\" vs \"registered in all courses\" are completely different problems.</li>\n            <li class=\"orange\"><strong>Count match ≠ content match.</strong> A faculty member qualified for any 2 courses passes <code>HAVING COUNT = 2</code> even if those 2 courses are completely different from the target set. When the question is \"qualified in the same courses as X\", restrict which courses are counted first, then check the count.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Relational Division — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">COUNT method — \"students in every course\"</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> sid <span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">GROUP BY</span> sid\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> cid) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">FROM</span> course\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Count match ≠ content match trap</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Finds fid with same NUMBER of courses as fid 4756</span>\n<span class=\"bp-code-cmt\">-- but those courses could be entirely different!</span>\n<span class=\"bp-code-kw\">SELECT</span> fid <span class=\"bp-code-kw\">FROM</span> qualification\n<span class=\"bp-code-kw\">GROUP BY</span> fid\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(cid) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">FROM</span> qualification <span class=\"bp-code-kw\">WHERE</span> fid = <span class=\"bp-code-num\">4756</span>\n);\n\n<span class=\"bp-code-cmt\">-- ✅ Restrict to SAME courses first, then check count</span>\n<span class=\"bp-code-kw\">SELECT</span> fid <span class=\"bp-code-kw\">FROM</span> qualification\n<span class=\"bp-code-kw\">WHERE</span> cid <span class=\"bp-code-kw\">IN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> cid <span class=\"bp-code-kw\">FROM</span> qualification <span class=\"bp-code-kw\">WHERE</span> fid = <span class=\"bp-code-num\">4756</span>\n)\n<span class=\"bp-code-kw\">GROUP BY</span> fid\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> cid) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">FROM</span> qualification <span class=\"bp-code-kw\">WHERE</span> fid = <span class=\"bp-code-num\">4756</span>\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🟣 Expressions &amp; Structure</div>\n\n      <!-- CASE WHEN vs IF() -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CASE WHEN vs IF()</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both produce conditional output columns. Pick based on how many outcomes you need.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Exactly two outcomes</strong> (pass/fail, yes/no)? — <code>IF(condition, value_if_true, value_if_false)</code> is the compact choice.</li>\n            <li><strong>Three or more outcomes</strong> (A/B/C/F grades, categories)? — use <code>CASE WHEN … THEN … ELSE … END</code>.</li>\n            <li>Both work anywhere in a query: SELECT, HAVING, ORDER BY, and inside aggregate functions.</li>\n            <li class=\"orange\"><strong>Counting by condition:</strong> <code>COUNT(IF(mark &gt;= 50, 1, NULL))</code> — returning NULL for the false branch makes COUNT skip it, so only matching rows are counted.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CASE WHEN vs IF() — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Two outcomes → IF(), three or more → CASE WHEN</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- IF(): two branches only</span>\n<span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">IF</span>(mark &gt;= <span class=\"bp-code-num\">50</span>, <span class=\"bp-code-str\">'Pass'</span>, <span class=\"bp-code-str\">'Fail'</span>) <span class=\"bp-code-kw\">AS</span> result\n<span class=\"bp-code-kw\">FROM</span> performance;\n\n<span class=\"bp-code-cmt\">-- CASE WHEN: three or more outcomes</span>\n<span class=\"bp-code-kw\">SELECT</span> sid,\n  <span class=\"bp-code-kw\">CASE</span>\n    <span class=\"bp-code-kw\">WHEN</span> mark &gt;= <span class=\"bp-code-num\">80</span> <span class=\"bp-code-kw\">THEN</span> <span class=\"bp-code-str\">'A'</span>\n    <span class=\"bp-code-kw\">WHEN</span> mark &gt;= <span class=\"bp-code-num\">65</span> <span class=\"bp-code-kw\">THEN</span> <span class=\"bp-code-str\">'B'</span>\n    <span class=\"bp-code-kw\">WHEN</span> mark &gt;= <span class=\"bp-code-num\">50</span> <span class=\"bp-code-kw\">THEN</span> <span class=\"bp-code-str\">'C'</span>\n    <span class=\"bp-code-kw\">ELSE</span> <span class=\"bp-code-str\">'F'</span>\n  <span class=\"bp-code-kw\">END</span> <span class=\"bp-code-kw\">AS</span> grade\n<span class=\"bp-code-kw\">FROM</span> performance;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- DDL & Data Entry -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Alias Scope — Where Can You Use a SELECT Alias?</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A SELECT alias is created during the SELECT phase — but SQL clauses run in a fixed order. Knowing when your alias exists tells you exactly where it's valid and where it'll throw an error.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>❌ WHERE — alias doesn't exist yet.</strong> WHERE runs before SELECT, so <code>WHERE total &gt; 5</code> will error if <code>total</code> is a SELECT alias. Repeat the expression, or wrap in a subquery/CTE.</li>\n            <li class=\"red\"><strong>❌ JOIN ON — same problem.</strong> The ON condition runs during FROM, before SELECT evaluates any aliases.</li>\n            <li class=\"green\"><strong>✅ ORDER BY — alias works fine.</strong> ORDER BY runs after SELECT, so <code>ORDER BY total DESC</code> is valid and clean.</li>\n            <li class=\"yellow\"><strong>✅ HAVING — MySQL allows it (non-standard extension).</strong> Standard SQL says HAVING runs before SELECT, but MySQL evaluates SELECT aliases early so you can write <code>HAVING total &gt; 5</code>. This won't work in PostgreSQL or Oracle.</li>\n            <li class=\"orange\"><strong>Fix for WHERE:</strong> either repeat the full expression — <code>WHERE COUNT(*) &gt; 5</code> — or wrap the whole query in a subquery/CTE and filter the alias in the outer WHERE.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Alias Scope — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Alias in WHERE — errors in all databases</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">WHERE</span> total &gt; <span class=\"bp-code-num\">2</span>   <span class=\"bp-code-cmt\">-- ❌ ERROR: 'total' unknown at WHERE stage</span>\n<span class=\"bp-code-kw\">GROUP BY</span> sid;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 1 — use HAVING (correct tool for post-group filtering)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">GROUP BY</span> sid\n<span class=\"bp-code-kw\">HAVING</span> total &gt; <span class=\"bp-code-num\">2</span>;  <span class=\"bp-code-cmt\">-- ✅ MySQL allows alias in HAVING</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 2 — wrap in subquery to filter alias in outer WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> * <span class=\"bp-code-kw\">FROM</span> (\n  <span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n  <span class=\"bp-code-kw\">FROM</span> registration\n  <span class=\"bp-code-kw\">GROUP BY</span> sid\n) <span class=\"bp-code-kw\">AS</span> t\n<span class=\"bp-code-kw\">WHERE</span> t.total &gt; <span class=\"bp-code-num\">2</span>;  <span class=\"bp-code-cmt\">-- outer WHERE sees alias as a real column</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ ORDER BY alias — always valid</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> sid, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> registration\n<span class=\"bp-code-kw\">GROUP BY</span> sid\n<span class=\"bp-code-kw\">ORDER BY</span> total <span class=\"bp-code-kw\">DESC</span>;  <span class=\"bp-code-cmt\">-- ORDER BY runs after SELECT ✅</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- DDL & Data Entry (original) -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DDL &amp; Data Entry</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Rules that prevent silent bugs when creating tables and inserting data.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Always use the column-list form for INSERT.</strong> <code>INSERT INTO t(col1, col2) VALUES (...)</code> is safe even if the table's column order changes later. <code>INSERT INTO t VALUES (...)</code> breaks silently.</li>\n            <li><strong>AUTO_INCREMENT columns should be omitted from INSERT entirely</strong> — MySQL fills them in. This is another reason the column-list form is required.</li>\n            <li class=\"red\"><strong>Constraint names must be unique across the entire schema</strong>, not just within one table. Use the pattern <code>tablename_columnname_type</code> (e.g. <code>registration_sid_fk</code>).</li>\n            <li class=\"yellow\"><strong>Create parent tables before child tables.</strong> A table with a FOREIGN KEY cannot be created before the table it references exists.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DDL &amp; Data Entry — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Named vs positional INSERT</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Positional: silently wrong if columns reorder</span>\n<span class=\"bp-code-kw\">INSERT INTO</span> student <span class=\"bp-code-kw\">VALUES</span> (<span class=\"bp-code-num\">99999</span>, <span class=\"bp-code-str\">'Test'</span>);\n\n<span class=\"bp-code-cmt\">-- ✅ Named: always maps to the right column</span>\n<span class=\"bp-code-kw\">INSERT INTO</span> student(sid, sname) <span class=\"bp-code-kw\">VALUES</span> (<span class=\"bp-code-num\">99999</span>, <span class=\"bp-code-str\">'Test'</span>);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Constraint naming pattern</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Reused name clashes across tables</span>\n<span class=\"bp-code-kw\">CONSTRAINT</span> pk <span class=\"bp-code-kw\">PRIMARY KEY</span> (sid),   <span class=\"bp-code-cmt\">-- student</span>\n<span class=\"bp-code-kw\">CONSTRAINT</span> pk <span class=\"bp-code-kw\">PRIMARY KEY</span> (fid),   <span class=\"bp-code-cmt\">-- faculty: ERROR!</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Unique names: tablename_column_type</span>\n<span class=\"bp-code-kw\">CONSTRAINT</span> student_pk          <span class=\"bp-code-kw\">PRIMARY KEY</span> (sid),\n<span class=\"bp-code-kw\">CONSTRAINT</span> faculty_pk          <span class=\"bp-code-kw\">PRIMARY KEY</span> (fid),\n<span class=\"bp-code-kw\">CONSTRAINT</span> registration_sid_fk <span class=\"bp-code-kw\">FOREIGN KEY</span> (sid)\n  <span class=\"bp-code-kw\">REFERENCES</span> student(sid);</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Finding the Row That Owns a MAX — entirely new card from v1 -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Finding the Row That Owns a MAX</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Getting the maximum value is one operation. Getting the full row that owns it is a second, separate operation — you cannot do both in a single GROUP BY pass.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>You cannot SELECT a non-grouped column alongside MAX.</strong> <code>SELECT cid, sid, MAX(final_mark) … GROUP BY cid</code> fails because SQL cannot know which <code>sid</code> owns the MAX — it's neither aggregated nor in GROUP BY.</li>\n            <li class=\"yellow\"><strong>Always two passes.</strong> Pass 1: find the max value per group. Pass 2: join that result back to the original data to retrieve the full row.</li>\n            <li class=\"green\"><strong>Standard pattern — derived table or CTE:</strong> <code>WITH maxes AS (SELECT cid, MAX(final_mark) AS top … GROUP BY cid)</code> then <code>JOIN maxes ON t.cid = maxes.cid AND t.final_mark = maxes.top</code>.</li>\n            <li><strong>Ties are returned automatically</strong> — if two students share the same max mark, both rows match in the join and both appear in the result. This is usually the correct behaviour.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Finding the Row That Owns a MAX — examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">The two-pass pattern</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Cannot SELECT sid alongside MAX — not in GROUP BY</span>\n<span class=\"bp-code-kw\">SELECT</span> cid, sid, <span class=\"bp-code-fn\">MAX</span>(final_mark)\n<span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> cid; <span class=\"bp-code-cmt\">-- ERROR</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Pass 1: find the max per group</span>\n<span class=\"bp-code-kw\">WITH</span> maxes <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> cid, <span class=\"bp-code-fn\">MAX</span>(final_mark) <span class=\"bp-code-kw\">AS</span> top\n  <span class=\"bp-code-kw\">FROM</span> registration\n  <span class=\"bp-code-kw\">GROUP BY</span> cid\n)\n<span class=\"bp-code-cmt\">-- ✅ Pass 2: join back to get full rows</span>\n<span class=\"bp-code-kw\">SELECT</span> r.cid, r.sid, r.final_mark\n<span class=\"bp-code-kw\">FROM</span> registration r\n<span class=\"bp-code-kw\">JOIN</span> maxes <span class=\"bp-code-kw\">ON</span> r.cid = maxes.cid\n         <span class=\"bp-code-kw\">AND</span> r.final_mark = maxes.top;\n<span class=\"bp-code-cmt\">-- Tied rows both appear automatically ✓</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Same pattern with a derived table</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> r.cid, r.sid, r.final_mark\n<span class=\"bp-code-kw\">FROM</span> registration r\n<span class=\"bp-code-kw\">JOIN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> cid, <span class=\"bp-code-fn\">MAX</span>(final_mark) <span class=\"bp-code-kw\">AS</span> top\n  <span class=\"bp-code-kw\">FROM</span> registration <span class=\"bp-code-kw\">GROUP BY</span> cid\n) <span class=\"bp-code-kw\">AS</span> maxes <span class=\"bp-code-kw\">ON</span> r.cid = maxes.cid\n           <span class=\"bp-code-kw\">AND</span> r.final_mark = maxes.top;</div>\n          </div>\n        </div>\n      </div>\n\n    </div>";
