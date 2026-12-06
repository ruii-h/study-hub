// IS112 Data Management content (AdSphere advertising platform, fictional data). Edit here.

export const LESSONS = [
  {
    title: "01 · SELECT * — Get Everything",
    desc: "SELECT is how you ask the database for data. The * means 'all columns'. Think of it as: show me EVERYTHING in this table.",
    tip: `SELECT * FROM advertiser;`,
    query: `-- SELECT * means "give me all columns"
SELECT * FROM advertiser;

--------------------

-- Try: SELECT * FROM campaign;

--------------------

-- Try: SELECT * FROM publisher;`
  },
  {
    title: "02 · SELECT Specific Columns",
    desc: "You can choose which columns to show. List the column names separated by commas.",
    tip: `SELECT advertiserName, country, indCategory
FROM advertiser;`,
    query: `SELECT advertiserName, country, indCategory
FROM advertiser;

--------------------

SELECT campaignID, budget, strategyType FROM campaign;`
  },
  {
    title: "03 · DISTINCT — Remove Duplicates",
    desc: "DISTINCT removes duplicate rows. Useful when the same value appears many times.",
    tip: `SELECT DISTINCT country FROM advertiser;`,
    query: `-- Without DISTINCT (duplicates shown):
SELECT country FROM advertiser;

--------------------

-- With DISTINCT (each unique country once):
SELECT DISTINCT country FROM advertiser;

--------------------

SELECT DISTINCT strategyType FROM campaign;`
  },
  {
    title: "04 · WHERE — Filter Rows",
    desc: "WHERE is your filter. It keeps only the rows where the condition is TRUE.",
    tip: `SELECT * FROM campaign WHERE budget > 25000;
SELECT * FROM advertiser WHERE country = 'Singapore';`,
    query: `SELECT * FROM campaign WHERE budget > 25000;

--------------------

SELECT advertiserID, advertiserName FROM advertiser
WHERE country = 'Singapore';

--------------------

SELECT campaignID, budget FROM campaign
WHERE strategyType = 'M';`
  },
  {
    title: "05 · LIKE — Pattern Matching",
    desc: "LIKE lets you search for partial matches. % is a wildcard — it matches ANY text.",
    tip: `WHERE name LIKE '%Ad%'         -- contains 'Ad'
WHERE advertiserName LIKE 'A%'  -- starts with 'A'`,
    query: `SELECT * FROM publisher WHERE name LIKE '%Ad%';

--------------------

SELECT advertiserName, country FROM advertiser
WHERE advertiserName LIKE 'S%';

--------------------

SELECT campaignID, budget FROM campaign
WHERE campaignID LIKE 'C0_';`
  },
  {
    title: "06 · Understanding NULL",
    desc: "NULL means unknown — not zero, not empty. SQL treats it differently from every other value. IS NULL and IS NOT NULL are the only safe ways to test for it.",
    tip: `-- Find unpaid bills (dateOfPayment IS NULL):
SELECT * FROM bill WHERE dateOfPayment IS NULL;

-- ❌ This never works — = NULL is always FALSE:
SELECT * FROM bill WHERE dateOfPayment = NULL;`,
    query: `-- ① NULL rows in bill — unpaid bills have no payment date
SELECT advertiserID, billDate, dateOfPayment
FROM bill
WHERE advertiserID = 'A011';

--------------------

-- ② IS NULL — only correct way to find NULLs
SELECT advertiserID, billDate
FROM bill
WHERE dateOfPayment IS NULL
ORDER BY advertiserID, billDate;

--------------------

-- ③ IS NOT NULL — paid bills only
SELECT advertiserID, billDate, dateOfPayment
FROM bill
WHERE dateOfPayment IS NOT NULL
ORDER BY advertiserID, billDate
LIMIT 15;

--------------------

-- ④ COUNT(*) vs COUNT(col) — NULLs are skipped by COUNT(col)
SELECT
  COUNT(*) AS total_bills,
  COUNT(dateOfPayment) AS paid_bills,
  COUNT(*) - COUNT(dateOfPayment) AS unpaid_bills
FROM bill;

--------------------

-- ⑤ NULL in aggregates — AVG ignores NULLs automatically
-- This counts only rows where dateOfPayment is not null
SELECT advertiserID,
  COUNT(*) AS total,
  COUNT(dateOfPayment) AS paid,
  COUNT(*) - COUNT(dateOfPayment) AS unpaid
FROM bill
GROUP BY advertiserID
HAVING unpaid > 0;`
  },

  {
    title: "07 · ORDER BY — Sort Results",
    desc: "ORDER BY sorts your results. ASC = smallest first. DESC = largest first.",
    tip: `ORDER BY budget DESC
ORDER BY country, advertiserName`,
    query: `SELECT campaignID, advertiserID, budget
FROM campaign
ORDER BY budget DESC;

--------------------

SELECT advertiserName, country, indCategory
FROM advertiser
ORDER BY country ASC, advertiserName ASC;`
  },
  {
    title: "08 · COUNT — Count Rows",
    desc: "COUNT(*) counts how many rows. COUNT(DISTINCT x) counts unique values.",
    tip: `SELECT COUNT(*) FROM advertiser;
SELECT COUNT(DISTINCT country) FROM advertiser;`,
    query: `SELECT COUNT(*) AS total_advertisers FROM advertiser;

--------------------

SELECT COUNT(*) AS mass_campaigns FROM campaign WHERE strategyType = 'M';

--------------------

SELECT COUNT(DISTINCT country) AS unique_countries FROM advertiser;`
  },
  {
    title: "09 · MIN / MAX / AVG / SUM",
    desc: "Aggregate functions compute math over a column — collapsing many rows into one number.",
    tip: `SELECT MIN(budget), MAX(budget), AVG(budget), SUM(budget) FROM campaign;`,
    query: `SELECT
  MIN(budget) AS lowest_budget,
  MAX(budget) AS highest_budget,
  ROUND(AVG(budget), 0) AS avg_budget,
  SUM(budget) AS total_budget
FROM campaign;

--------------------

SELECT MIN(budget), MAX(budget), ROUND(AVG(budget),0)
FROM campaign WHERE strategyType = 'M';`
  },
  {
    title: "10 · GROUP BY — Stats Per Group",
    desc: "GROUP BY splits rows into groups and applies aggregate functions to each group separately.",
    tip: `SELECT advertiserID, COUNT(*) AS num_campaigns
FROM campaign
GROUP BY advertiserID;`,
    query: `SELECT advertiserID, SUM(budget) AS total_budget
FROM campaign
GROUP BY advertiserID
ORDER BY total_budget DESC;

--------------------

SELECT strategyType, COUNT(*) AS num_campaigns
FROM campaign GROUP BY strategyType;

--------------------

SELECT country, COUNT(*) AS num_advertisers
FROM advertiser GROUP BY country ORDER BY num_advertisers DESC;`
  },
  {
    title: "11 · HAVING — Filter Groups",
    desc: "HAVING is like WHERE but for GROUP BY. WHERE filters rows BEFORE grouping. HAVING filters groups AFTER grouping.",
    tip: `SELECT advertiserID, COUNT(*) AS n
FROM campaign GROUP BY advertiserID
HAVING n >= 3;`,
    query: `SELECT advertiserID, COUNT(*) AS num_campaigns
FROM campaign
GROUP BY advertiserID
HAVING num_campaigns >= 3;

--------------------

SELECT country, COUNT(*) AS num_advertisers
FROM advertiser
GROUP BY country
HAVING num_advertisers > 1;`
  },
  {
    title: "12 · INNER JOIN — Combine Tables",
    desc: "JOIN combines rows from two tables where a condition matches. INNER JOIN only keeps rows that match in BOTH tables.",
    tip: `SELECT a.advertiserName, c.campaignID, c.budget
FROM advertiser a
INNER JOIN campaign c ON a.advertiserID = c.advertiserID;`,
    query: `SELECT a.advertiserName, c.campaignID, c.budget, c.strategyType
FROM advertiser a
INNER JOIN campaign c ON a.advertiserID = c.advertiserID
ORDER BY a.advertiserName;

--------------------

SELECT a.advertiserName, a.country, c.campaignID, c.budget
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
WHERE c.budget > 30000
ORDER BY c.budget DESC;`
  },
  {
    title: "13 · LEFT JOIN & RIGHT JOIN",
    desc: "LEFT JOIN keeps ALL rows from the left table — unmatched right columns show NULL. RIGHT JOIN is the mirror: ALL rows from the right table are kept.",
    tip: `-- LEFT JOIN: all advertisers, even those with no campaigns
SELECT a.advertiserID, a.advertiserName, c.campaignID
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID;

-- RIGHT JOIN: same result, tables swapped
SELECT a.advertiserID, a.advertiserName, c.campaignID
FROM campaign c
RIGHT JOIN advertiser a ON c.advertiserID = a.advertiserID;`,
    query: `-- LEFT JOIN: keep all advertisers even if no campaign
SELECT a.advertiserID, a.advertiserName, c.campaignID, c.budget
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID;

--------------------

-- Advertisers with zero campaigns show num_campaigns = 0
SELECT a.advertiserID, a.advertiserName,
       COUNT(c.campaignID) AS num_campaigns
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.advertiserID, a.advertiserName
ORDER BY num_campaigns;

--------------------

-- RIGHT JOIN: mirror of LEFT JOIN (tables swapped)
SELECT a.advertiserID, a.advertiserName, c.campaignID
FROM campaign c
RIGHT JOIN advertiser a ON c.advertiserID = a.advertiserID
ORDER BY a.advertiserID;`,
  },
    {
    title: "14 · 3-Table JOIN",
    desc: "You can join multiple tables by chaining JOIN clauses. Here we trace bill → pubBill → publisher.",
    tip: `FROM bill b
JOIN pubBill pb ON b.advertiserID = pb.advertiserID
               AND b.billDate = pb.billDate
JOIN publisher p ON pb.publisherID = p.publisherID`,
    query: `SELECT b.advertiserID, b.billDate, p.name AS publisher
FROM bill b
JOIN pubBill pb ON b.advertiserID = pb.advertiserID
               AND b.billDate = pb.billDate
JOIN publisher p ON pb.publisherID = p.publisherID
ORDER BY b.advertiserID, b.billDate
LIMIT 20;

--------------------

SELECT a.advertiserName, b.billDate, p.name AS publisher
FROM advertiser a
JOIN bill b ON a.advertiserID = b.advertiserID
JOIN pubBill pb ON b.advertiserID = pb.advertiserID AND b.billDate = pb.billDate
JOIN publisher p ON pb.publisherID = p.publisherID
LIMIT 20;`
  },
  {
    title: "15 · Self JOIN — Table Joins Itself",
    desc: "A self join joins a table to itself using aliases. Useful for finding pairs within the same table.",
    tip: `SELECT a1.advertiserID, a2.advertiserID, a1.country
FROM advertiser a1, advertiser a2
WHERE a1.country = a2.country
  AND a1.advertiserID < a2.advertiserID;`,
    query: `SELECT a1.advertiserName AS adv1, a2.advertiserName AS adv2,
       a1.country
FROM advertiser a1
JOIN advertiser a2 ON a1.country = a2.country
                  AND a1.advertiserID < a2.advertiserID
ORDER BY a1.country, a1.advertiserName;

--------------------

SELECT c1.campaignID AS camp1, c2.campaignID AS camp2, c1.budget
FROM campaign c1
JOIN campaign c2 ON c1.budget = c2.budget AND c1.campaignID < c2.campaignID;`
  },
  {
    title: "16 · JOIN + GROUP BY",
    desc: "Combining JOIN and GROUP BY is one of the most powerful SQL patterns.",
    tip: `SELECT a.country, SUM(c.budget) AS total
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.country;`,
    query: `SELECT a.country, COUNT(c.campaignID) AS campaigns,
       SUM(c.budget) AS total_budget
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.country
ORDER BY total_budget DESC;

--------------------

SELECT p.name, COUNT(*) AS transactions
FROM publisher p
JOIN pubBill pb ON p.publisherID = pb.publisherID
GROUP BY p.publisherID, p.name
ORDER BY transactions DESC;`
  },
  {
    title: "17 · Equal Join & Not-Equal Join",
    desc: "Implicit join syntax: tables listed in FROM, condition in WHERE. Not-equal join finds pairs sharing a property.",
    tip: `-- Equal: FROM advertiser a, campaign c WHERE a.advertiserID = c.advertiserID
-- Not-equal pair guard: AND a1.advertiserID < a2.advertiserID`,
    query: `SELECT a.advertiserName, c.campaignID, c.budget
FROM advertiser a, campaign c
WHERE a.advertiserID = c.advertiserID
ORDER BY a.advertiserName;

--------------------

SELECT c1.campaignID AS camp1, c2.campaignID AS camp2,
       c1.advertiserID, c1.strategyType AS type1, c2.strategyType AS type2
FROM campaign c1, campaign c2
WHERE c1.advertiserID = c2.advertiserID
  AND c1.campaignID != c2.campaignID
  AND c1.campaignID < c2.campaignID
LIMIT 10;`
  },
  {
    title: "18 · Subquery in WHERE",
    desc: "A subquery is a query inside another query. The inner query runs first, producing a value the outer query uses.",
    tip: `SELECT campaignID, budget FROM campaign
WHERE budget > (SELECT AVG(budget) FROM campaign);`,
    query: `SELECT campaignID, advertiserID, budget
FROM campaign
WHERE budget > (SELECT AVG(budget) FROM campaign)
ORDER BY budget DESC;

--------------------

SELECT advertiserName, country FROM advertiser
WHERE advertiserID IN (SELECT DISTINCT advertiserID FROM campaign);`
  },
  {
    title: "19 · IN / NOT IN",
    desc: "IN checks if a value is in a list. NOT IN checks if it's NOT in a list.",
    tip: `WHERE country IN ('China', 'Japan')
WHERE advertiserID NOT IN (SELECT advertiserID FROM campaign)`,
    query: `SELECT advertiserID, advertiserName, indCategory, country
FROM advertiser
WHERE indCategory IN ('Phone', 'Automotive');

--------------------

SELECT publisherID, name FROM publisher
WHERE publisherID NOT IN (SELECT DISTINCT publisherID FROM pubBill);

--------------------

SELECT advertiserID, advertiserName FROM advertiser
WHERE advertiserID NOT IN (SELECT DISTINCT advertiserID FROM campaign);`
  },
  {
    title: "20 · Nested Aggregate Subquery",
    desc: "You can't do MAX(SUM()) directly. Wrap in a subquery to compute per-group totals first, then find the max.",
    tip: `SELECT advertiserID, SUM(budget) AS total
FROM campaign GROUP BY advertiserID
HAVING total = (
  SELECT MAX(s) FROM
    (SELECT SUM(budget) AS s FROM campaign GROUP BY advertiserID)
);`,
    query: `SELECT advertiserID, SUM(budget) AS total_budget
FROM campaign
GROUP BY advertiserID
HAVING total_budget = (
  SELECT MAX(s) FROM
    (SELECT SUM(budget) AS s FROM campaign GROUP BY advertiserID)
);

--------------------

SELECT publisherID, COUNT(*) AS cnt
FROM pubBill GROUP BY publisherID
HAVING cnt = (
  SELECT MAX(c) FROM (SELECT COUNT(*) AS c FROM pubBill GROUP BY publisherID)
);`
  },
  {
    title: "21 · Subquery in HAVING",
    desc: "HAVING can use subqueries to compare a group's aggregate to a dynamically computed value.",
    tip: `HAVING total > (SELECT AVG(budget) FROM campaign)`,
    query: `SELECT advertiserID, SUM(budget) AS total_budget
FROM campaign
GROUP BY advertiserID
HAVING total_budget > (SELECT AVG(budget) FROM campaign)
ORDER BY total_budget DESC;

--------------------

SELECT advertiserID, SUM(budget) AS total
FROM campaign
GROUP BY advertiserID
HAVING total > (SELECT SUM(budget) FROM campaign WHERE advertiserID = 'A001');`
  },
  {
    title: "22 · Subquery in FROM (Derived Table)",
    desc: "A subquery in FROM creates a temporary 'derived table'. It must always have an alias.",
    tip: `SELECT ... FROM (inner query) AS alias`,
    query: `SELECT advertiserID, total_budget
FROM (
  SELECT advertiserID, SUM(budget) AS total_budget
  FROM campaign
  GROUP BY advertiserID
) AS budgets
WHERE total_budget > (SELECT AVG(budget) FROM campaign)
ORDER BY total_budget DESC;

--------------------

SELECT publisher_name, num_advertisers
FROM (
  SELECT p.name AS publisher_name,
         COUNT(DISTINCT pb.advertiserID) AS num_advertisers
  FROM publisher p
  JOIN pubBill pb ON p.publisherID = pb.publisherID
  GROUP BY p.publisherID, p.name
) AS pub_stats
WHERE num_advertisers > 1
ORDER BY num_advertisers DESC;`
  },
  {
    title: "23 · CTE — WITH clause",
    desc: "A CTE (Common Table Expression) is a named temporary view. Define it with WITH, then use it like a regular table.",
    tip: `WITH total_spend AS (
  SELECT advertiserID, SUM(budget) AS total
  FROM campaign GROUP BY advertiserID
)
SELECT a.advertiserName, ts.total
FROM advertiser a
JOIN total_spend ts ON a.advertiserID = ts.advertiserID
WHERE ts.total > 50000;`,
    query: `WITH total_spend AS (
  SELECT advertiserID, SUM(budget) AS total
  FROM campaign
  GROUP BY advertiserID
)
SELECT a.advertiserName, a.country, ts.total AS total_budget
FROM advertiser a
JOIN total_spend ts ON a.advertiserID = ts.advertiserID
WHERE ts.total > 50000
ORDER BY ts.total DESC;

--------------------

WITH unpaid AS (
  SELECT advertiserID, COUNT(*) AS unpaid_count
  FROM bill WHERE dateOfPayment IS NULL
  GROUP BY advertiserID
)
SELECT a.advertiserName, u.unpaid_count
FROM advertiser a JOIN unpaid u ON a.advertiserID = u.advertiserID;`
  },
  {
    title: "24 · Correlated Subquery",
    desc: "A correlated subquery references a column from the outer query. It re-runs once per outer row.",
    tip: `SELECT campaignID, advertiserID, budget
FROM campaign c
WHERE budget > (
  SELECT AVG(budget)
  FROM campaign
  WHERE advertiserID = c.advertiserID
);`,
    query: `SELECT c.campaignID, c.advertiserID, c.budget
FROM campaign c
WHERE c.budget > (
  SELECT AVG(budget) FROM campaign
  WHERE advertiserID = c.advertiserID
)
ORDER BY c.advertiserID, c.budget DESC;`
  },
  {
    title: "25 · UNION / UNION ALL",
    desc: "UNION stacks two SELECT results. UNION removes duplicates. UNION ALL keeps everything including duplicates (faster).",
    tip: `-- UNION: advertisers using Mass OR Contextual (deduped)
SELECT DISTINCT advertiserID FROM campaign WHERE strategyType = 'M'
UNION
SELECT DISTINCT advertiserID FROM campaign WHERE strategyType = 'C';`,
    query: `-- UNION: each advertiserID appears only once even if they use both strategies
SELECT DISTINCT advertiserID FROM campaign WHERE strategyType = 'M'
UNION
SELECT DISTINCT advertiserID FROM campaign WHERE strategyType = 'C'
ORDER BY advertiserID;

--------------------

-- UNION ALL: all advertiser names + all publisher names, duplicates kept
SELECT advertiserName AS entity_name, 'Advertiser' AS type
FROM advertiser
UNION ALL
SELECT name, 'Publisher'
FROM publisher
ORDER BY entity_name;`
  },
  {
    title: "26 · Date Functions",
    desc: "SQL has built-in date functions. MySQL exam uses EXTRACT(). Both EXTRACT() and the YEAR() / MONTH() shortcuts work here.",
    tip: `EXTRACT(year FROM startDate)
YEAR(startDate)   -- same result, shorter`,
    query: `SELECT campaignID, startDate, budget
FROM campaign
WHERE EXTRACT(year FROM startDate) = 2025;

--------------------

SELECT EXTRACT(year FROM startDate) AS yr, COUNT(*) AS cnt
FROM campaign
GROUP BY yr ORDER BY yr;

--------------------

SELECT advertiserID, billDate
FROM bill
WHERE dateOfPayment IS NULL
  AND EXTRACT(year FROM billDate) = 2026;`
  },
  {
    title: "27 · CURRENT_TIMESTAMP",
    desc: "CURRENT_TIMESTAMP (or NOW()) returns the current date and time.",
    tip: `SELECT CURRENT_TIMESTAMP;
SELECT NOW();`,
    query: `SELECT CURRENT_TIMESTAMP AS right_now;

--------------------

CREATE TABLE IF NOT EXISTS bill_log (
  advertiserID CHAR(4), action VARCHAR(40), logged_at DATETIME
);

--------------------

INSERT INTO bill_log VALUES ('A001', 'new bill created', CURRENT_TIMESTAMP);

--------------------

SELECT * FROM bill_log;`
  },
  {
    title: "28 · CASE WHEN & IF()",
    desc: "CASE WHEN is SQL's if-then-else for computed columns. IF() is MySQL's compact two-branch shorthand. Both produce a new column whose value depends on a condition.",
    tip: `-- CASE WHEN (standard SQL — any number of branches):
CASE strategyType
  WHEN 'M' THEN 'Mass Media'
  WHEN 'C' THEN 'Contextual'
  ELSE 'Unknown'
END AS strategy_label

-- IF() (MySQL shorthand — exactly two outcomes):
IF(strategyType = 'M', 'Mass Media', 'Contextual')`,
    query: `-- ① CASE WHEN (simple) — match one column to fixed values
SELECT campaignID, advertiserID, budget,
  CASE strategyType
    WHEN 'M' THEN 'Mass Media'
    WHEN 'C' THEN 'Contextual'
    ELSE 'Unknown'
  END AS strategy_label
FROM campaign
ORDER BY budget DESC;

--------------------

-- ② CASE WHEN (searched) — range conditions
SELECT campaignID, budget,
  CASE
    WHEN budget >= 35000 THEN 'Premium'
    WHEN budget >= 20000 THEN 'Standard'
    WHEN budget >= 10000 THEN 'Basic'
    ELSE 'Economy'
  END AS budget_tier
FROM campaign
ORDER BY budget DESC;

--------------------

-- ③ IF() — compact two-branch version of the same thing
SELECT campaignID, budget,
  IF(strategyType = 'M', 'Mass Media', 'Contextual') AS type_label,
  IF(budget >= 20000, 'High', 'Low') AS budget_class
FROM campaign
ORDER BY budget DESC;

--------------------

-- ④ Conditional counting with IF() inside COUNT
-- COUNT skips NULLs — so IF(cond, 1, NULL) counts only TRUE rows
SELECT advertiserID,
  COUNT(IF(strategyType = 'M', 1, NULL)) AS mass_campaigns,
  COUNT(IF(strategyType = 'C', 1, NULL)) AS contextual_campaigns
FROM campaign
GROUP BY advertiserID
ORDER BY advertiserID;`
  },

  {
    title: "29 · IFNULL & COALESCE",
    desc: "IFNULL(expr, fallback) returns the fallback when expr is NULL. COALESCE(a, b, c...) returns the first non-NULL value — the portable, multi-arg equivalent.",
    tip: `-- IFNULL (MySQL):
IFNULL(dateOfPayment, 'UNPAID')

-- COALESCE (standard SQL, any database):
COALESCE(dateOfPayment, 'UNPAID')`,
    query: `-- ① IFNULL — replace NULL with 'UNPAID'
SELECT advertiserID, billDate,
  IFNULL(dateOfPayment, 'UNPAID') AS payment_status
FROM bill
WHERE advertiserID = 'A011';

--------------------

-- ② COALESCE — same result, portable across all databases
SELECT advertiserID, billDate,
  COALESCE(dateOfPayment, 'UNPAID') AS payment_status
FROM bill
WHERE dateOfPayment IS NULL
ORDER BY billDate;

--------------------

-- ③ COALESCE with multiple fallbacks (returns first non-NULL)
-- Useful when you have a chain of possible sources
SELECT advertiserID, billDate,
  COALESCE(dateOfPayment, '(not yet paid)') AS status
FROM bill
ORDER BY advertiserID, billDate;

--------------------

-- ④ COALESCE with COUNT — NULL check in aggregation
SELECT advertiserID,
  COUNT(*) AS total_bills,
  COUNT(dateOfPayment) AS paid_bills,
  COUNT(*) - COUNT(dateOfPayment) AS unpaid_bills
FROM bill
GROUP BY advertiserID
ORDER BY unpaid_bills DESC;`
  },

  {
    title: "30 · CREATE TABLE (DDL)",
    desc: "CREATE TABLE defines the structure of your database — columns, data types, and constraints.",
    tip: `CREATE TABLE table_name (
  col1 CHAR(4) NOT NULL,
  CONSTRAINT pk_name PRIMARY KEY (col1),
  CONSTRAINT fk_name FOREIGN KEY (col1) REFERENCES other(col1)
);`,
    query: `CREATE TABLE IF NOT EXISTS placement (
  placementID  INT      NOT NULL,
  campaignID   CHAR(4)  NOT NULL,
  publisherID  CHAR(5)  NOT NULL,
  impressions  INT,
  clicks       INT,
  placedDate   DATE,
  CONSTRAINT placement_pk  PRIMARY KEY (placementID),
  CONSTRAINT placement_c_fk FOREIGN KEY (campaignID)  REFERENCES campaign(campaignID),
  CONSTRAINT placement_p_fk FOREIGN KEY (publisherID) REFERENCES publisher(publisherID)
);

--------------------

INSERT INTO placement VALUES (1,'C001','P0009',50000,2300,'2025-01-15');

--------------------

INSERT INTO placement VALUES (2,'C001','P0012',30000,1800,'2025-01-15');

--------------------

SELECT * FROM placement;`
  },
  {
    title: "31 · ALTER TABLE",
    desc: "ALTER TABLE modifies an existing table's structure — add or drop columns or constraints.",
    tip: `ALTER TABLE campaign ADD COLUMN notes VARCHAR(100);
ALTER TABLE campaign DROP COLUMN notes;`,
    query: `ALTER TABLE campaign ADD COLUMN notes VARCHAR(100);

--------------------

DESCRIBE campaign;

--------------------

UPDATE campaign SET notes = 'Priority campaign' WHERE budget >= 40000;

--------------------

SELECT campaignID, budget, notes FROM campaign WHERE notes IS NOT NULL;`
  },
  {
    title: "32 · Stored Procedures (MySQL)",
    desc: "A stored procedure is a named, saved block of SQL — like a function you define once and call repeatedly.",
    tip: `DELIMITER $$
CREATE PROCEDURE sp_advertiser_spend(IN p_id CHAR(4))
BEGIN
  SELECT SUM(budget) AS total FROM campaign
  WHERE advertiserID = p_id;
END$$
DELIMITER ;
CALL sp_advertiser_spend('A001');`,
    query: `DELIMITER $$
CREATE PROCEDURE IF NOT EXISTS sp_advertiser_spend(IN p_id CHAR(4))
BEGIN
  SELECT
    advertiserID,
    COUNT(*) AS num_campaigns,
    SUM(budget) AS total_budget,
    MIN(startDate) AS first_campaign,
    MAX(endDate) AS last_campaign
  FROM campaign
  WHERE advertiserID = p_id
  GROUP BY advertiserID;
END$$
DELIMITER ;

--------------------

CALL sp_advertiser_spend('A001');

--------------------

CALL sp_advertiser_spend('A014');`
  },
  {
    title: "33 · Triggers",
    desc: "A trigger fires AUTOMATICALLY when something happens to a table — INSERT, UPDATE, or DELETE.",
    tip: `CREATE TRIGGER trg_campaign_budget_change
AFTER UPDATE ON campaign FOR EACH ROW
BEGIN
  INSERT INTO budget_audit VALUES(OLD.campaignID, OLD.budget, NEW.budget, NOW());
END;`,
    query: `CREATE TABLE IF NOT EXISTS budget_audit (
  campaignID CHAR(4), old_budget INT, new_budget INT, changed_at DATETIME
);

--------------------

DELIMITER $$
CREATE TRIGGER trg_budget_change
AFTER UPDATE ON campaign FOR EACH ROW
BEGIN
  INSERT INTO budget_audit VALUES(
    OLD.campaignID, OLD.budget, NEW.budget, NOW()
  );
END$$
DELIMITER ;

--------------------

UPDATE campaign SET budget = 99999 WHERE campaignID = 'C008';

--------------------

SELECT * FROM budget_audit;`
  },
  {
    title: "34 · INSERT — Add a Row",
    desc: "INSERT adds new rows to a table.",
    tip: `INSERT INTO advertiser VALUES
  ('A017','Nike','Apparel','Sports Way',
   '10001','USA','John Doe');`,
    query: `INSERT INTO advertiser VALUES
('A017','Nike','Apparel','Sports Way','10001','USA','John Doe');

--------------------

SELECT * FROM advertiser WHERE advertiserID = 'A017';`
  },
  {
    title: "35 · UPDATE — Change Data",
    desc: "UPDATE changes existing data. ALWAYS use WHERE — otherwise you'll update EVERY row!",
    tip: `UPDATE campaign
SET budget = 30000
WHERE campaignID = 'C008';`,
    query: `UPDATE campaign SET budget = 30000 WHERE campaignID = 'C008';

--------------------

SELECT campaignID, budget FROM campaign WHERE campaignID = 'C008';`
  },
  {
    title: "36 · DELETE — Remove Rows",
    desc: "DELETE removes rows. ALWAYS use WHERE — without it you delete EVERYTHING!",
    tip: `DELETE FROM campaign WHERE campaignID = 'C099';`,
    query: `INSERT INTO campaign VALUES
('C099','2025-01-01','2025-03-31',5000,'M','A001');

--------------------

SELECT * FROM campaign WHERE campaignID = 'C099';

--------------------

DELETE FROM campaign WHERE campaignID = 'C099';

--------------------

SELECT * FROM campaign WHERE campaignID = 'C099';`
  }
];

export const SCHEMA = [
  {
    name: 'advertiser',
    icon: '🏢',
    cols: [
      { name: 'advertiserID', type: 'CHAR(4)', pk: true },
      { name: 'advertiserName', type: 'VARCHAR(30)' },
      { name: 'indCategory', type: 'VARCHAR(30)' },
      { name: 'street', type: 'VARCHAR(30)' },
      { name: 'zip', type: 'CHAR(6)' },
      { name: 'country', type: 'VARCHAR(20)' },
      { name: 'contactPersonName', type: 'VARCHAR(20)' }
    ]
  },
  {
    name: 'additionalCategory',
    icon: '🏷️',
    cols: [
      { name: 'advertiserID', type: 'CHAR(4)', pk: true, fk: 'advertiser' },
      { name: 'indCategory', type: 'VARCHAR(30)', pk: true }
    ]
  },
  {
    name: 'campaign',
    icon: '📢',
    cols: [
      { name: 'campaignID', type: 'CHAR(4)', pk: true },
      { name: 'startDate', type: 'DATE' },
      { name: 'endDate', type: 'DATE' },
      { name: 'budget', type: 'INT' },
      { name: 'strategyType', type: 'CHAR(1)' },
      { name: 'advertiserID', type: 'CHAR(4)', fk: 'advertiser' }
    ]
  },
  {
    name: 'publisher',
    icon: '📡',
    cols: [
      { name: 'publisherID', type: 'CHAR(5)', pk: true },
      { name: 'name', type: 'VARCHAR(30)' }
    ]
  },
  {
    name: 'bill',
    icon: '🧾',
    cols: [
      { name: 'advertiserID', type: 'CHAR(4)', pk: true, fk: 'advertiser' },
      { name: 'billDate', type: 'DATE', pk: true },
      { name: 'dateOfPayment', type: 'DATE' }
    ]
  },
  {
    name: 'pubBill',
    icon: '💳',
    cols: [
      { name: 'advertiserID', type: 'CHAR(4)', pk: true, fk: 'bill' },
      { name: 'billDate', type: 'DATE', pk: true, fk: 'bill' },
      { name: 'publisherID', type: 'CHAR(5)', pk: true, fk: 'publisher' },
      { name: 'transferDatetime', type: 'DATETIME' }
    ]
  }
];

export const INIT_SQL = `
CREATE TABLE advertiser (
  advertiserID CHAR(4) PRIMARY KEY,
  advertiserName VARCHAR(30),
  indCategory VARCHAR(30) NOT NULL,
  street VARCHAR(30),
  zip CHAR(6),
  country VARCHAR(20),
  contactPersonName VARCHAR(20)
);
CREATE TABLE additionalCategory (
  advertiserID CHAR(4),
  indCategory VARCHAR(30),
  PRIMARY KEY(advertiserID, indCategory),
  FOREIGN KEY(advertiserID) REFERENCES advertiser(advertiserID)
);
CREATE TABLE campaign (
  campaignID CHAR(4) PRIMARY KEY,
  startDate DATE,
  endDate DATE,
  budget INT,
  strategyType CHAR(1) NOT NULL,
  advertiserID CHAR(4) NOT NULL,
  FOREIGN KEY(advertiserID) REFERENCES advertiser(advertiserID)
);
CREATE TABLE publisher (
  publisherID CHAR(5) PRIMARY KEY,
  name VARCHAR(30)
);
CREATE TABLE bill (
  advertiserID CHAR(4),
  billDate DATE,
  dateOfPayment DATE,
  PRIMARY KEY(advertiserID, billDate),
  FOREIGN KEY(advertiserID) REFERENCES advertiser(advertiserID)
);
CREATE TABLE pubBill (
  advertiserID CHAR(4),
  billDate DATE,
  publisherID CHAR(5),
  transferDatetime DATETIME,
  PRIMARY KEY(advertiserID, billDate, publisherID),
  FOREIGN KEY(advertiserID, billDate) REFERENCES bill(advertiserID, billDate),
  FOREIGN KEY(publisherID) REFERENCES publisher(publisherID)
);

INSERT INTO advertiser VALUES
('A001','BYD','Automotive','Electric Avenue','55000','China','Wang Fu'),
('A002','Midea','Appliance','Sea Drive','35001','China','He Jian'),
('A003','Vivo','Phone','Star Road','53010','China','Brandon Lim'),
('A004','Xiaomi CN','Phone','Sun Boulevard','85000','China','Lei Jun'),
('A005','Mahindra','Automotive','Double Way','75005','India','Anish Shah'),
('A006','Sony','TV','Ume Lane','110101','Japan','Shin Chan'),
('A007','Samsung','Phone','Ocean Street','94151','Korea','Jim Lee'),
('A008','AirAsia','Airline','Jalan Terbang','64000','Malaysia','Zahid Yusof'),
('A009','Creative','Audio','Sound Road','609921','Singapore','Fred Sim'),
('A010','Grab','Ride Hailing','Media Close','138498','Singapore','Tony Tan'),
('A011','Singapore Airlines','Airline','Airline Road','819829','Singapore','Don Goh'),
('A012','Xiaomi SG','Phone','Moon Road','230041','Singapore','Kin Lim'),
('A013','Swatch','Watch','Mountain Path','36912','Switzerland','Nick Hayek'),
('A014','Apple','Phone','Orchard Way','95014','USA','Tim Cook'),
('A015','Tesla','Automotive','Self Drive','73301','USA','Elon Musk'),
('A016','WPP','TV','Sunset Rise','93121','Korea','Ga Young');

INSERT INTO additionalCategory VALUES
('A004','Appliance'),('A004','Automotive'),
('A006','Camera'),('A006','Game'),
('A007','Appliance'),('A007','Semiconductor'),('A007','TV'),('A007','Wearable'),
('A008','Ride Hailing'),
('A010','Food Delivery'),('A010','Payment'),
('A012','Appliance'),('A012','Smart Home'),('A012','Wearable'),
('A014','Computer'),('A014','Wearable'),
('A016','Game');

INSERT INTO campaign VALUES
('C001','2024-11-01','2025-01-31',15000,'M','A001'),
('C009','2025-02-01','2025-04-30',25000,'M','A001'),
('C018','2025-05-01','2025-07-31',18000,'M','A001'),
('C036','2025-10-01','2025-12-31',40000,'M','A001'),
('C006','2024-12-15','2025-02-28',12000,'C','A002'),
('C014','2025-03-15','2025-05-31',20000,'M','A002'),
('C022','2025-06-15','2025-08-31',16000,'C','A002'),
('C002','2024-11-20','2025-02-20',22000,'M','A003'),
('C012','2025-03-01','2025-05-31',28000,'M','A003'),
('C021','2025-06-01','2025-08-31',35000,'M','A003'),
('C007','2025-01-10','2025-03-31',10000,'M','A004'),
('C016','2025-04-15','2025-06-15',18000,'C','A004'),
('C025','2025-07-01','2025-09-30',25000,'M','A004'),
('C003','2024-11-25','2025-01-25',30000,'C','A005'),
('C010','2025-02-10','2025-04-10',22000,'C','A005'),
('C019','2025-05-01','2025-07-31',40000,'M','A005'),
('C035','2025-10-01','2025-11-28',38000,'M','A005'),
('C004','2024-12-05','2025-02-28',15000,'C','A006'),
('C038','2025-07-01','2025-08-31',35000,'C','A006'),
('C039','2025-10-01','2025-11-30',35000,'C','A006'),
('C017','2025-04-20','2025-06-20',20000,'C','A008'),
('C024','2025-06-25','2025-08-25',18000,'C','A010'),
('C033','2026-01-02','2026-04-10',23000,'M','A010'),
('C005','2024-12-10','2025-02-10',25000,'C','A011'),
('C029','2026-01-10','2026-03-31',10000,'C','A011'),
('C031','2026-02-01','2026-04-20',25000,'M','A011'),
('C032','2026-03-15','2026-08-15',18000,'C','A011'),
('C013','2025-03-01','2025-05-31',15000,'C','A012'),
('C023','2025-06-15','2025-08-15',20000,'M','A012'),
('C026','2025-07-01','2025-09-30',30000,'M','A012'),
('C030','2026-01-21','2026-03-20',18000,'C','A012'),
('C008','2026-01-20','2026-03-20',12000,'C','A013'),
('C015','2025-04-01','2025-06-30',28000,'C','A014'),
('C027','2025-07-01','2025-09-30',25000,'M','A014'),
('C028','2025-10-01','2025-12-31',22000,'C','A014'),
('C034','2026-01-19','2026-03-31',19000,'C','A007'),
('C011','2025-02-15','2025-04-15',45000,'M','A015'),
('C020','2025-05-15','2025-07-15',38000,'C','A015'),
('C037','2025-10-01','2025-12-31',30000,'C','A015'),
('C040','2025-09-01','2025-12-31',38000,'C','A016'),
('C041','2026-01-02','2026-03-30',38000,'M','A016');

INSERT INTO publisher VALUES
('P0001','Google AdSense'),('P0002','Media.net'),('P0003','PropellerAds'),
('P0004','Amazon'),('P0005','Ezoic'),('P0006','PubMatic'),
('P0007','Snap'),('P0008','YouTube'),('P0009','Meta'),
('P0010','Outbrain'),('P0011','Innocean Worldwide'),('P0012','Tencent'),
('P0013','Baidu Advertising'),('P0014','RevContent'),('P0015','TikTok'),
('P0016','Duolingo'),('P0017','Pinterest'),('P0018','Alibaba'),
('P0019','APS');

INSERT INTO bill VALUES
('A001','2024-11-15','2024-11-19'),
('A001','2024-12-02','2024-12-06'),
('A001','2024-12-17','2024-12-22'),
('A001','2025-01-03','2025-01-06'),
('A001','2025-01-17','2025-01-21'),
('A001','2025-02-03','2025-02-06'),
('A001','2025-02-17','2025-02-19'),
('A001','2025-03-07','2025-03-10'),
('A001','2025-03-27','2025-03-31'),
('A001','2025-04-17','2025-04-21'),
('A001','2025-05-01','2025-05-05'),
('A001','2025-06-02','2025-06-03'),
('A001','2025-07-02','2025-07-03'),
('A001','2025-08-01','2025-08-04'),
('A002','2025-01-02','2025-01-03'),
('A002','2025-02-06','2025-02-07'),
('A002','2025-03-03','2025-03-04'),
('A002','2025-03-28','2025-03-31'),
('A002','2025-04-03','2025-04-04'),
('A002','2025-05-01','2025-05-02'),
('A002','2025-06-02','2025-06-03'),
('A002','2025-06-30','2025-07-01'),
('A002','2025-08-04','2025-08-06'),
('A002','2025-09-01','2025-09-03'),
('A003','2024-12-10','2024-12-11'),
('A003','2024-12-30','2024-12-31'),
('A003','2025-01-20','2025-01-21'),
('A003','2025-02-10','2025-02-11'),
('A003','2025-02-21','2025-02-24'),
('A003','2025-03-21','2025-03-24'),
('A003','2025-04-10','2025-04-11'),
('A003','2025-04-30','2025-05-01'),
('A003','2025-05-20','2025-05-21'),
('A003','2025-06-02','2025-06-03'),
('A003','2025-07-02','2025-07-03'),
('A003','2025-08-04','2025-08-05'),
('A003','2025-09-01','2025-09-02'),
('A004','2025-01-17','2025-01-20'),
('A004','2025-02-10','2025-02-11'),
('A004','2025-03-03','2025-03-04'),
('A004','2025-04-01','2025-04-04'),
('A004','2025-07-17','2025-07-18'),
('A004','2025-08-11','2025-08-12'),
('A004','2025-09-05','2025-09-08'),
('A004','2025-10-01','2025-10-02'),
('A004','2025-05-09','2025-05-12'),
('A004','2025-06-16','2025-06-17'),
('A005','2024-12-10','2024-12-13'),
('A005','2025-01-03','2025-01-06'),
('A005','2025-01-27','2025-01-30'),
('A005','2025-02-26','2025-02-28'),
('A005','2025-03-24','2025-03-27'),
('A005','2025-04-11','2025-04-14'),
('A005','2025-06-10','2025-06-12'),
('A005','2025-07-07','2025-07-09'),
('A005','2025-08-01','2025-08-11'),
('A006','2024-12-20','2024-12-23'),
('A006','2025-01-17','2025-01-20'),
('A006','2025-02-10','2025-02-11'),
('A006','2025-03-03','2025-03-06'),
('A008','2025-05-05','2025-05-06'),
('A008','2025-05-30','2025-06-02'),
('A008','2025-06-23','2025-06-24'),
('A010','2025-07-10','2025-07-14'),
('A010','2025-08-04','2025-08-07'),
('A010','2025-08-27','2025-09-04'),
('A011','2024-12-26','2024-12-27'),
('A011','2025-01-20','2025-01-21'),
('A011','2025-02-17','2025-02-18'),
('A011','2026-01-26','2026-01-27'),
('A011','2026-02-20','2026-02-23'),
('A011','2026-03-20',null),
('A012','2025-03-17','2025-03-18'),
('A012','2025-04-14','2025-04-15'),
('A012','2025-05-05','2025-05-06'),
('A012','2025-06-02','2025-06-03'),
('A012','2025-06-30','2025-07-01'),
('A012','2025-07-25','2025-07-28'),
('A012','2025-08-18','2025-08-19'),
('A012','2025-09-05','2025-09-08'),
('A012','2025-10-02','2025-10-03'),
('A012','2026-02-05','2026-02-06'),
('A012','2026-03-02','2026-03-03'),
('A012','2026-03-23',null),
('A014','2025-04-16','2025-04-17'),
('A014','2025-05-12','2025-05-13'),
('A014','2025-06-06','2025-06-09'),
('A014','2025-07-01','2025-07-02'),
('A014','2025-07-21','2025-07-22'),
('A014','2025-08-11','2025-08-12'),
('A014','2025-09-01','2025-09-02'),
('A014','2025-10-01','2025-10-02'),
('A014','2025-10-16','2025-10-22'),
('A014','2025-11-10','2025-11-14'),
('A014','2025-12-05','2025-12-10'),
('A014','2026-01-02','2026-01-07'),
('A015','2025-03-03','2025-03-04'),
('A015','2025-03-31','2025-04-01'),
('A015','2025-04-16','2025-04-22'),
('A015','2025-06-16','2025-06-20'),
('A015','2025-07-16','2025-07-18'),
('A013','2026-02-05','2026-02-06'),
('A013','2026-03-02','2026-03-03'),
('A013','2026-03-23',null),
('A001','2025-10-22','2025-10-24'),
('A001','2025-11-24','2025-11-25'),
('A001','2026-01-02','2026-01-05'),
('A015','2025-10-22','2025-10-24'),
('A015','2025-11-24','2025-11-25'),
('A015','2026-01-02','2026-01-05'),
('A006','2025-08-04','2025-08-08'),
('A006','2025-09-01','2025-09-05'),
('A006','2025-10-31','2025-11-10'),
('A006','2025-12-01','2025-12-08'),
('A016','2025-10-02','2025-10-06'),
('A016','2025-11-05','2025-11-10'),
('A016','2025-12-03','2025-12-08'),
('A016','2026-01-02','2026-01-06'),
('A016','2026-02-02','2026-02-06'),
('A016','2026-03-04','2026-03-12');

INSERT INTO pubBill VALUES
('A001','2024-11-15','P0012','2024-11-23'),
('A001','2024-11-15','P0013','2024-11-23'),
('A001','2024-12-02','P0013','2024-12-10'),
('A001','2024-12-17','P0012','2024-12-26'),
('A001','2024-12-17','P0013','2024-12-26'),
('A001','2025-01-03','P0012','2025-01-10'),
('A001','2025-01-03','P0013','2025-01-10'),
('A001','2025-01-17','P0012','2025-01-24'),
('A001','2025-01-17','P0013','2025-01-24'),
('A001','2025-02-03','P0012','2025-02-09'),
('A001','2025-02-03','P0013','2025-02-09'),
('A001','2025-02-17','P0012','2025-02-21'),
('A001','2025-02-17','P0015','2025-02-21'),
('A001','2025-02-17','P0018','2025-02-21'),
('A001','2025-03-07','P0012','2025-03-12'),
('A001','2025-03-07','P0015','2025-03-12'),
('A001','2025-03-07','P0018','2025-03-12'),
('A001','2025-03-27','P0012','2025-04-02'),
('A001','2025-03-27','P0015','2025-04-02'),
('A001','2025-03-27','P0018','2025-04-02'),
('A001','2025-04-17','P0018','2025-04-23'),
('A001','2025-04-17','P0012','2025-04-23'),
('A001','2025-05-01','P0018','2025-05-07'),
('A001','2025-05-01','P0012','2025-05-07'),
('A001','2025-06-02','P0012','2025-06-04'),
('A001','2025-06-02','P0015','2025-06-04'),
('A001','2025-07-02','P0012','2025-07-05'),
('A001','2025-07-02','P0015','2025-07-05'),
('A001','2025-08-01','P0015','2025-08-07'),
('A001','2025-08-01','P0012','2025-08-07'),
('A002','2025-01-02','P0001','2025-01-04'),
('A002','2025-01-02','P0004','2025-01-05'),
('A002','2025-02-06','P0001','2025-02-09'),
('A002','2025-02-06','P0004','2025-02-09'),
('A002','2025-03-03','P0001','2025-03-06'),
('A002','2025-03-03','P0004','2025-03-06'),
('A002','2025-03-28','P0004','2025-04-01'),
('A002','2025-04-03','P0004','2025-04-05'),
('A002','2025-05-01','P0004','2025-05-03'),
('A002','2025-06-02','P0004','2025-06-04'),
('A002','2025-06-30','P0017','2025-07-03'),
('A002','2025-06-30','P0006','2025-07-03'),
('A002','2025-08-04','P0017','2025-08-08'),
('A002','2025-08-04','P0006','2025-08-08'),
('A002','2025-09-01','P0017','2025-09-05'),
('A003','2024-12-10','P0018','2024-12-12'),
('A003','2024-12-30','P0018','2025-01-01'),
('A003','2025-01-20','P0018','2025-01-22'),
('A003','2025-02-10','P0018','2025-02-12'),
('A003','2025-02-21','P0018','2025-02-25'),
('A003','2025-03-21','P0018','2025-03-25'),
('A003','2025-04-10','P0018','2025-04-12'),
('A003','2025-04-30','P0018','2025-05-02'),
('A003','2025-05-20','P0018','2025-05-22'),
('A003','2025-06-02','P0018','2025-06-04'),
('A003','2025-07-02','P0018','2025-07-04'),
('A003','2025-08-04','P0018','2025-08-06'),
('A003','2025-09-01','P0018','2025-09-03'),
('A004','2025-01-17','P0012','2025-01-21'),
('A004','2025-02-10','P0012','2025-02-12'),
('A004','2025-03-03','P0012','2025-03-05'),
('A004','2025-04-01','P0012','2025-04-05'),
('A004','2025-07-17','P0018','2025-07-19'),
('A004','2025-08-11','P0018','2025-08-13'),
('A004','2025-09-05','P0018','2025-09-09'),
('A004','2025-10-01','P0018','2025-10-03'),
('A004','2025-05-09','P0012','2025-05-14'),
('A004','2025-05-09','P0015','2025-05-14'),
('A004','2025-06-16','P0012','2025-06-19'),
('A004','2025-06-16','P0015','2025-06-19'),
('A005','2024-12-10','P0001','2024-12-16'),
('A005','2025-01-03','P0001','2025-01-07'),
('A005','2025-01-27','P0001','2025-01-31'),
('A005','2025-02-26','P0004','2025-03-03'),
('A005','2025-03-24','P0004','2025-03-28'),
('A005','2025-04-11','P0004','2025-04-15'),
('A005','2025-06-10','P0004','2025-06-13'),
('A005','2025-06-10','P0001','2025-06-13'),
('A005','2025-07-07','P0001','2025-07-11'),
('A005','2025-07-07','P0004','2025-07-11'),
('A005','2025-08-01','P0004','2025-08-12'),
('A005','2025-08-01','P0001','2025-08-12'),
('A006','2024-12-20','P0001','2024-12-25'),
('A006','2024-12-20','P0004','2024-12-25'),
('A006','2024-12-20','P0005','2024-12-25'),
('A006','2025-01-17','P0001','2025-01-22'),
('A006','2025-01-17','P0004','2025-01-22'),
('A006','2025-01-17','P0005','2025-01-22'),
('A006','2025-02-10','P0001','2025-02-13'),
('A006','2025-02-10','P0004','2025-02-13'),
('A006','2025-02-10','P0005','2025-02-13'),
('A006','2025-03-03','P0001','2025-03-08'),
('A006','2025-03-03','P0004','2025-03-08'),
('A006','2025-03-03','P0005','2025-03-08'),
('A008','2025-05-05','P0011','2025-05-07'),
('A008','2025-05-30','P0011','2025-06-03'),
('A008','2025-06-23','P0011','2025-06-25'),
('A010','2025-07-10','P0002','2025-07-14'),
('A010','2025-08-04','P0002','2025-08-07'),
('A010','2025-08-27','P0002','2025-09-04'),
('A011','2024-12-26','P0001','2024-12-28'),
('A011','2025-01-20','P0001','2025-01-23'),
('A011','2025-02-17','P0001','2025-02-20'),
('A011','2026-01-26','P0009','2026-01-29'),
('A011','2026-01-26','P0017','2026-01-29'),
('A011','2026-01-26','P0001','2026-01-29'),
('A011','2026-02-20','P0001','2026-02-25'),
('A011','2026-02-20','P0009','2026-02-25'),
('A011','2026-02-20','P0017','2026-02-25'),
('A012','2025-03-17','P0001','2025-03-20'),
('A012','2025-03-17','P0008','2025-03-20'),
('A012','2025-03-17','P0009','2025-03-20'),
('A012','2025-04-14','P0001','2025-04-17'),
('A012','2025-04-14','P0008','2025-04-17'),
('A012','2025-04-14','P0009','2025-04-17'),
('A012','2025-05-05','P0001','2025-05-08'),
('A012','2025-05-05','P0008','2025-05-08'),
('A012','2025-05-05','P0009','2025-05-08'),
('A012','2025-06-02','P0001','2025-06-05'),
('A012','2025-06-02','P0008','2025-06-05'),
('A012','2025-06-02','P0009','2025-06-05'),
('A012','2025-06-30','P0012','2025-07-03'),
('A012','2025-06-30','P0018','2025-07-03'),
('A012','2025-07-25','P0018','2025-07-30'),
('A012','2025-07-25','P0012','2025-07-30'),
('A012','2025-08-18','P0012','2025-08-21'),
('A012','2025-08-18','P0018','2025-08-21'),
('A012','2025-07-25','P0007','2025-07-30'),
('A012','2025-07-25','P0009','2025-07-30'),
('A012','2025-08-18','P0007','2025-08-21'),
('A012','2025-08-18','P0009','2025-08-21'),
('A012','2025-09-05','P0007','2025-09-10'),
('A012','2025-09-05','P0009','2025-09-10'),
('A012','2025-10-02','P0009','2025-10-06'),
('A012','2025-10-02','P0007','2025-10-06'),
('A012','2026-02-05','P0015','2026-02-09'),
('A012','2026-03-02','P0015','2026-03-04'),
('A014','2025-04-16','P0004','2025-04-19'),
('A014','2025-04-16','P0011','2025-04-19'),
('A014','2025-04-16','P0017','2025-04-19'),
('A014','2025-05-12','P0011','2025-05-15'),
('A014','2025-05-12','P0017','2025-05-15'),
('A014','2025-06-06','P0004','2025-06-11'),
('A014','2025-06-06','P0011','2025-06-11'),
('A014','2025-06-06','P0017','2025-06-11'),
('A014','2025-07-01','P0004','2025-07-04'),
('A014','2025-07-01','P0017','2025-07-04'),
('A014','2025-07-21','P0007','2025-07-24'),
('A014','2025-07-21','P0008','2025-07-24'),
('A014','2025-08-11','P0007','2025-08-14'),
('A014','2025-09-01','P0007','2025-09-04'),
('A014','2025-09-01','P0008','2025-09-04'),
('A014','2025-10-01','P0007','2025-10-03'),
('A014','2025-10-16','P0002','2025-10-24'),
('A014','2025-11-10','P0002','2025-11-17'),
('A014','2025-12-05','P0002','2025-12-12'),
('A014','2026-01-02','P0002','2026-01-09'),
('A015','2025-03-03','P0009','2025-03-06'),
('A015','2025-03-31','P0009','2025-04-03'),
('A015','2025-04-16','P0009','2025-04-24'),
('A015','2025-06-16','P0009','2025-06-23'),
('A015','2025-07-16','P0009','2025-07-21'),
('A013','2026-02-05','P0004','2026-02-09'),
('A013','2026-03-02','P0004','2026-03-04'),
('A001','2025-10-22','P0004','2025-10-27'),
('A001','2025-11-24','P0004','2025-11-26'),
('A001','2026-01-02','P0004','2026-01-06'),
('A015','2025-10-22','P0001','2025-10-27'),
('A015','2025-11-24','P0001','2025-11-26'),
('A015','2026-01-02','P0001','2026-01-06'),
('A006','2025-08-04','P0013','2025-08-11'),
('A006','2025-08-04','P0001','2025-08-11'),
('A006','2025-09-01','P0013','2025-09-08'),
('A006','2025-09-01','P0001','2025-09-08'),
('A006','2025-10-31','P0007','2025-11-11'),
('A006','2025-10-31','P0013','2025-11-11'),
('A006','2025-12-01','P0007','2025-12-09'),
('A016','2025-10-02','P0013','2025-10-07'),
('A016','2025-10-02','P0005','2025-10-07'),
('A016','2025-11-05','P0013','2025-11-11'),
('A016','2025-11-05','P0005','2025-11-11'),
('A016','2025-12-03','P0013','2025-12-09'),
('A016','2025-12-03','P0005','2025-12-09'),
('A016','2026-01-02','P0013','2026-01-07'),
('A016','2026-01-02','P0005','2026-01-07'),
('A016','2026-02-02','P0002','2026-02-06'),
('A016','2026-02-02','P0007','2026-02-06'),
('A016','2026-03-04','P0002','2026-03-13'),
('A016','2026-03-04','P0007','2026-03-13'),
('A001','2024-11-15','P0018','2024-11-23'),
('A001','2024-12-02','P0018','2024-12-10'),
('A001','2024-12-17','P0018','2024-12-26'),
('A001','2025-01-03','P0018','2025-01-10'),
('A001','2025-01-17','P0018','2025-01-24'),
('A001','2025-02-03','P0018','2025-02-09'),
('A001','2025-06-02','P0018','2025-06-04'),
('A001','2025-07-02','P0018','2025-07-05'),
('A001','2025-08-01','P0018','2025-08-07'),
('A011','2024-12-26','P0008','2024-12-28'),
('A011','2025-01-20','P0008','2025-01-23'),
('A011','2025-02-17','P0008','2025-02-20'),
('A004','2025-01-17','P0018','2025-01-21'),
('A004','2025-02-10','P0018','2025-02-12'),
('A004','2025-03-03','P0018','2025-03-05'),
('A004','2025-04-01','P0018','2025-04-05');
`;

export const SCHEMA_NOTES = {
  advertiser: {
    desc: 'The root entity of the platform. Every campaign, bill, and publisher payment ultimately traces back to an advertiser who has signed a contract with AdSphere.',
    relationships: [
      { color: '', text: '<strong>1 advertiser → many campaigns</strong> — an advertiser can run multiple campaigns simultaneously (<code>campaign.advertiserID</code>).' },
      { color: '', text: '<strong>1 advertiser → many additionalCategories</strong> — extra industry tags beyond the primary one (<code>additionalCategory.advertiserID</code>).' },
      { color: '', text: '<strong>1 advertiser → many bills</strong> — AdSphere issues a new bill after each billing period (<code>bill.advertiserID</code>).' },
    ],
    rules: [
      { color: 'yellow', text: '<code>indCategory</code> is the <strong>primary</strong> industry category stored directly on this table. Extra categories live in <code>additionalCategory</code>.' },
      { color: 'green',  text: 'Each advertiser has exactly one <code>contactPersonName</code> — the representative who deals with AdSphere.' },
    ]
  },
  additionalCategory: {
    desc: 'Extends an advertiser\'s industry profile. When an advertiser belongs to more than one industry, the primary goes in advertiser.indCategory — every additional one gets its own row here.',
    relationships: [
      { color: '', text: '<strong>many additionalCategories → 1 advertiser</strong> — FK <code>advertiserID → advertiser</code>; a category cannot exist without a valid advertiser.' },
    ],
    rules: [
      { color: 'yellow', text: '<strong>Composite PK</strong> (advertiserID, indCategory) — prevents the same extra category appearing twice for one advertiser.' },
      { color: 'red',    text: 'The main category is <strong>not</strong> duplicated here — it lives only in <code>advertiser.indCategory</code>. Do not JOIN both sources without awareness of this split.' },
    ]
  },
  campaign: {
    desc: 'An advertising initiative created by one advertiser. Tracks the campaign\'s schedule, budget, and bidding strategy. Campaigns are matched with ad slots that accept the same strategy type.',
    relationships: [
      { color: '', text: '<strong>many campaigns → 1 advertiser</strong> — FK <code>advertiserID → advertiser</code>; every campaign belongs to exactly one advertiser.' },
      { color: '', text: '<strong>campaign spend is billed via bill → pubBill</strong> — advertiser bills aggregate costs from campaigns won in auctions during the billing period.' },
    ],
    rules: [
      { color: 'yellow', text: '<code>strategyType</code>: <strong>\'M\'</strong> = Mass Media · <strong>\'C\'</strong> = Contextual. Once set it cannot change.' },
      { color: 'green',  text: '<code>budget</code> is the total spending cap. Actual spend is tracked separately and cannot exceed the budget.' },
      { color: 'orange', text: 'A campaign is pre-selected for specific websites before it starts. Only those websites may serve the campaign\'s ads.' },
    ]
  },
  publisher: {
    desc: 'Ad space providers on the platform. Publishers host ad slots and receive payment from AdSphere after each advertiser billing cycle — minus a fixed 10% commission kept by AdSphere.',
    relationships: [
      { color: '', text: '<strong>1 publisher → many pubBill rows</strong> — each row records one payment transfer to this publisher for one bill (<code>pubBill.publisherID</code>).' },
    ],
    rules: [
      { color: 'yellow', text: 'Minimal record stored here — just <code>publisherID</code> and <code>name</code>. Contact persons and owned websites are outside this schema.' },
      { color: 'green',  text: '<strong>Payment flow:</strong> advertiser pays bill → AdSphere transfers publisher\'s share (90%) via a <code>pubBill</code> row within 7 days.' },
    ]
  },
  bill: {
    desc: 'A financial record issued by AdSphere to one advertiser, covering a billing period. Tracks whether the advertiser has paid. One advertiser accumulates many bills over time.',
    relationships: [
      { color: '', text: '<strong>many bills → 1 advertiser</strong> — FK <code>advertiserID → advertiser</code>; a bill cannot exist without the advertiser it charges.' },
      { color: '', text: '<strong>1 bill → many pubBill rows</strong> — after payment, AdSphere creates one <code>pubBill</code> row per publisher involved in this billing period.' },
    ],
    rules: [
      { color: 'yellow', text: '<strong>Composite PK</strong> (advertiserID, billDate) — one advertiser can have many bills, but only one per calendar date.' },
      { color: 'red',    text: '<code>dateOfPayment</code> is <strong>NULL</strong> until the bill is paid in full — partial payments are not accepted.' },
      { color: 'orange', text: 'Billing periods must span <strong>10–60 days</strong>. Advertiser has 7 days to pay; late payment bars all their campaigns from auctions.' },
    ]
  },
  pubBill: {
    desc: 'The bridge between a bill and the publishers who get paid from it. Each row represents one publisher\'s payment transfer for one specific bill — recording the exact datetime AdSphere sent the money.',
    relationships: [
      { color: '', text: '<strong>many pubBill → 1 bill</strong> — composite FK (advertiserID, billDate) → bill; a pubBill row cannot exist without its parent bill.' },
      { color: '', text: '<strong>many pubBill → 1 publisher</strong> — FK <code>publisherID → publisher</code>; identifies who receives this transfer.' },
    ],
    rules: [
      { color: 'yellow', text: '<strong>Composite PK</strong> (advertiserID, billDate, publisherID) — one transfer per publisher per bill; no duplicate payments.' },
      { color: 'green',  text: '<code>transferDatetime</code> records the exact moment AdSphere sent the transfer. Multiple publishers on the same bill may be paid at different times.' },
      { color: 'purple', text: 'AdSphere retains a <strong>10% commission</strong>. The remaining 90% is distributed among the publishers who served ads in that billing period.' },
    ]
  }
};

export const THEORY = [
  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'Relational Databases',
    subtitle: 'Before writing SQL, understand what the AdSphere advertising platform is actually storing.',
    practiceLesson: 0,
    tryButtons: [{label:'▶ Browse advertisers', lessonIdx:0}],
    html: `
<div class="t-section">
  <div class="t-h2">What is a Table?</div>
  <p class="t-p">AdSphere is a digital advertising platform. It stores data in <strong>tables</strong> — like spreadsheets with strict rules. Each table has a fixed set of <strong>columns</strong> (structure) and any number of <strong>rows</strong> (data).</p>
  <div class="tables-side-by-side">
    <div class="t-table-wrap">
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;font-weight:700;">advertiser</div>
      <table class="t-mini-table">
        <tr><th>advertiserID</th><th>advertiserName</th><th>indCategory</th><th>country</th></tr>
        <tr><td>A001</td><td>BYD</td><td>Automotive</td><td>China</td></tr>
        <tr><td>A014</td><td>Apple</td><td>Phone</td><td>USA</td></tr>
        <tr><td>A015</td><td>Tesla</td><td>Automotive</td><td>USA</td></tr>
      </table>
    </div>
    <div class="t-table-wrap">
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;font-weight:700;">campaign</div>
      <table class="t-mini-table">
        <tr><th>campaignID</th><th>budget</th><th>strategyType</th><th>advertiserID</th></tr>
        <tr><td>C001</td><td>15000</td><td>M</td><td>A001</td></tr>
        <tr><td>C011</td><td>45000</td><td>M</td><td>A015</td></tr>
        <tr><td>C015</td><td>28000</td><td>C</td><td>A014</td></tr>
      </table>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Primary Keys</div>
  <p class="t-p">Every table needs a way to uniquely identify each row — the <strong>Primary Key (PK)</strong>. No two rows can have the same PK value, and it can never be NULL.</p>
  <ul class="t-rule-list">
    <li><code>advertiser.advertiserID</code> — unique 4-char ID (A001–A016)</li>
    <li><code>campaign.campaignID</code> — unique campaign ID (C001–C041)</li>
    <li><code>bill(advertiserID, billDate)</code> — <strong>composite PK</strong>: one advertiser can have many bills, but only one per date</li>
    <li><code>pubBill(advertiserID, billDate, publisherID)</code> — three-column composite PK</li>
  </ul>
  <div class="t-callout info">💡 <strong>Composite PK:</strong> <code>bill</code> and <code>pubBill</code> use multiple columns together as the PK — no single column is unique enough alone.</div>
</div>
<div class="t-section">
  <div class="t-h2">Foreign Keys — How Tables Link</div>
  <div class="t-code">
    <div class="t-code-header">The link between campaign and advertiser</div>
    <div class="t-code-body"><span class="sql-cmt">-- campaign.advertiserID must exist in advertiser.advertiserID</span>
campaign.advertiserID  <span class="sql-alias">→</span>  advertiser.advertiserID  <span class="sql-cmt">(FK → PK)</span></div>
  </div>
  <div class="t-callout warn">⚠️ <strong>Referential Integrity:</strong> You cannot insert a campaign for advertiserID 'A999' if that advertiser doesn't exist.</div>
</div>
<div class="t-section">
  <div class="t-h2">The AdSphere Schema</div>
  <div class="t-code">
    <div class="t-code-header">Relationship map</div>
    <div class="t-code-body">advertiser ─── campaign           (one advertiser → many campaigns)
advertiser ─── additionalCategory  (one advertiser → many extra categories)
advertiser ─── bill ─── pubBill ─── publisher
               (billing: advertiser billed → publishers paid)</div>
  </div>
  <div class="t-callout info">💡 <code>pubBill</code> is a <em>junction table</em> linking <code>bill</code> to <code>publisher</code> in a many-to-many relationship.</div>
</div>`
  },

  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'Basic SELECT',
    subtitle: 'SELECT retrieves data from tables. The foundation of every SQL query.',
    practiceLesson: 0,
    tryButtons: [{label:'▶ Try SELECT', lessonIdx:0}, {label:'▶ Try specific columns', lessonIdx:1}, {label:'▶ Try DISTINCT', lessonIdx:2}],
    html: `
<div class="t-section">
  <div class="t-h2">SELECT Syntax</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- All columns:</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> advertiser;
<span class="sql-cmt">-- Specific columns:</span>
<span class="sql-kw">SELECT</span> advertiserID, advertiserName, country <span class="sql-kw">FROM</span> advertiser;
<span class="sql-cmt">-- With aliases:</span>
<span class="sql-kw">SELECT</span> advertiserName <span class="sql-kw">AS</span> name, country <span class="sql-kw">AS</span> location <span class="sql-kw">FROM</span> advertiser;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Table Aliases</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> a.advertiserID, a.advertiserName, c.budget
<span class="sql-kw">FROM</span> advertiser a  <span class="sql-cmt">← 'a' aliases advertiser</span>
<span class="sql-kw">JOIN</span> campaign c    <span class="sql-cmt">← 'c' aliases campaign</span>
  <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">DISTINCT — Remove Duplicate Rows</div>
  <p class="t-p">Add <code>DISTINCT</code> immediately after <code>SELECT</code> to collapse identical rows into one. Without it, the same value can appear many times — once per row in the table.</p>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--muted)">Without DISTINCT</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> country <span class="sql-kw">FROM</span> advertiser;
<span class="sql-cmt">-- China appears 4 times,</span>
<span class="sql-cmt">-- Korea appears 2 times, etc.</span></div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">With DISTINCT</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT DISTINCT</span> country <span class="sql-kw">FROM</span> advertiser;
<span class="sql-cmt">-- Each country appears once.</span>
<span class="sql-cmt">-- 7 unique countries returned.</span></div></div>
    </div>
  </div>
  <div class="t-callout warn">⚠️ <strong>DISTINCT applies to the full row, not one column.</strong> <code>SELECT DISTINCT advertiserID, country FROM advertiser</code> deduplicates <em>(advertiserID, country) pairs</em> — not just countries. Since advertiserID is the PK, every row is already unique and DISTINCT has no effect.</div>
  <div class="t-code">
    <div class="t-code-header">Common uses of DISTINCT in AdSphere</div>
    <div class="t-code-body"><span class="sql-cmt">-- How many unique countries do advertisers come from?</span>
<span class="sql-kw">SELECT DISTINCT</span> country <span class="sql-kw">FROM</span> advertiser;

<span class="sql-cmt">-- What strategy types exist?</span>
<span class="sql-kw">SELECT DISTINCT</span> strategyType <span class="sql-kw">FROM</span> campaign;

<span class="sql-cmt">-- Which advertisers have at least one campaign?</span>
<span class="sql-kw">SELECT DISTINCT</span> advertiserID <span class="sql-kw">FROM</span> campaign;</div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'SQL Execution Order',
    subtitle: "SQL does NOT run in the order you write it. Understanding this is the #1 key to writing correct queries.",
    practiceLesson: 8,
    tryButtons: [{label:'▶ Try GROUP BY', lessonIdx:9}, {label:'▶ Try HAVING', lessonIdx:10}],
    html: `
<div class="t-section">
  <div class="t-h2">The Order You Write vs The Order SQL Runs</div>
  <p class="t-p">You write SQL in this order: <code>SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY</code></p>
  <p class="t-p">But the database engine processes it in a completely different order:</p>
  <div class="exec-order">
    <div class="exec-step"><div class="exec-step-left"><div class="exec-num" style="background:rgba(88,166,255,0.2);color:var(--accent)">1</div><div class="exec-line"></div></div><div class="exec-body"><div class="exec-clause" style="color:var(--accent)">FROM / JOIN</div><div class="exec-desc">Load the table(s). If there's a JOIN, combine tables into one working set first.</div></div></div>
    <div class="exec-step"><div class="exec-step-left"><div class="exec-num" style="background:rgba(210,153,34,0.2);color:var(--yellow)">2</div><div class="exec-line"></div></div><div class="exec-body"><div class="exec-clause" style="color:var(--yellow)">WHERE</div><div class="exec-desc">Filter individual rows. Rows that don't match are discarded. Aggregates don't exist here yet — can't use them.</div></div></div>
    <div class="exec-step"><div class="exec-step-left"><div class="exec-num" style="background:rgba(63,185,80,0.2);color:var(--green)">3</div><div class="exec-line"></div></div><div class="exec-body"><div class="exec-clause" style="color:var(--green)">GROUP BY</div><div class="exec-desc">Collapse rows into groups. Each unique combination of GROUP BY columns becomes one group.</div></div></div>
    <div class="exec-step"><div class="exec-step-left"><div class="exec-num" style="background:rgba(248,81,73,0.2);color:var(--red)">4</div><div class="exec-line"></div></div><div class="exec-body"><div class="exec-clause" style="color:var(--red)">HAVING</div><div class="exec-desc">Filter groups (not rows). Groups that don't match are discarded. CAN use aggregates — groups now exist.</div></div></div>
    <div class="exec-step"><div class="exec-step-left"><div class="exec-num" style="background:rgba(188,140,255,0.2);color:var(--purple)">5</div><div class="exec-line"></div></div><div class="exec-body"><div class="exec-clause" style="color:var(--purple)">SELECT</div><div class="exec-desc">Pick columns and compute expressions. Aggregate functions like MAX() and COUNT() run HERE. Aliases are created here.</div></div></div>
    <div class="exec-step"><div class="exec-step-left"><div class="exec-num" style="background:rgba(255,123,114,0.2);color:var(--orange)">6</div></div><div class="exec-body"><div class="exec-clause" style="color:var(--orange)">ORDER BY</div><div class="exec-desc">Sort the final result. Runs last — SELECT aliases are safe to use here.</div></div></div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Step-by-Step Trace (AdSphere)</div>
  <p class="t-p">Trace this query step by step:</p>
  <div class="t-code">
    <div class="t-code-header">Total budget per advertiser (Mass Media only) — those above 30,000</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span>   advertiserID, <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total_budget
<span class="sql-kw">FROM</span>     campaign
<span class="sql-kw">WHERE</span>    strategyType = <span class="sql-str">'M'</span>
<span class="sql-kw">GROUP BY</span> advertiserID
<span class="sql-kw">HAVING</span>   <span class="sql-fn">SUM</span>(budget) > <span class="sql-num">30000</span>
<span class="sql-kw">ORDER BY</span> total_budget <span class="sql-kw">DESC</span>;</div>
  </div>
  <ul class="t-rule-list">
    <li><strong>Step 1 — FROM:</strong> Load all rows from <code>campaign</code> (41 rows)</li>
    <li><strong>Step 2 — WHERE:</strong> Keep only rows where <code>strategyType = 'M'</code> → fewer rows survive</li>
    <li><strong>Step 3 — GROUP BY:</strong> Group the remaining rows by <code>advertiserID</code> → one group per advertiser</li>
    <li><strong>Step 4 — HAVING:</strong> Discard groups where total budget ≤ 30,000</li>
    <li><strong>Step 5 — SELECT:</strong> For each surviving group, compute <code>SUM(budget)</code> and create the alias <code>total_budget</code></li>
    <li><strong>Step 6 — ORDER BY:</strong> Sort descending — alias <code>total_budget</code> is safe here ✅</li>
  </ul>
</div>
<div class="t-section">
  <div class="t-h2">The #1 Mistake This Causes</div>
  <div class="t-callout danger">❌ <strong>You cannot use a SELECT alias in WHERE</strong> — because WHERE runs BEFORE SELECT!
<br><br>
<code>SELECT SUM(budget) AS total_budget FROM campaign WHERE total_budget > 30000</code>
<br>— This fails because <code>total_budget</code> doesn't exist yet when WHERE runs.</div>
  <div class="t-callout success">✅ <strong>You CAN use a SELECT alias in HAVING (MySQL) and ORDER BY</strong> — because those run after SELECT.</div>
</div>`
  },

  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'Understanding NULL',
    subtitle: "NULL means unknown — not zero, not empty. It follows special rules that trip up every SQL learner.",
    practiceLesson: 3,
    tryButtons: [{label:'▶ Try NULL queries', lessonIdx:5}],
    html: `
<div class="t-section">
  <div class="t-h2">NULL means "Unknown"</div>
  <p class="t-p">In AdSphere, <code>bill.dateOfPayment</code> is NULL when a bill has been issued but not yet paid. NULL is a special marker that means "this value is absent or unknown." It is <em>not</em> the number 0, it is <em>not</em> an empty string, and it is not false. It is the absence of a value.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>advertiserID</th><th>billDate</th><th>dateOfPayment</th></tr>
      <tr><td>A011</td><td>2026-01-26</td><td>2026-01-27</td></tr>
      <tr><td>A011</td><td>2026-02-20</td><td>2026-02-23</td></tr>
      <tr class="highlight-row"><td>A011</td><td>2026-03-20</td><td>NULL</td></tr>
    </table>
  </div>
  <div class="t-callout warn">⚠️ <strong>NULL ≠ 0 and NULL ≠ '' (empty string)</strong><br>These are all different: NULL (unknown), 0 (the number zero), '' (a string with no characters).</div>
</div>
<div class="t-section">
  <div class="t-h2">Three-Valued Logic</div>
  <p class="t-p">Normal logic is binary: TRUE or FALSE. SQL uses <strong>three-valued logic</strong>: TRUE, FALSE, or <strong>UNKNOWN</strong>. Any comparison involving NULL produces UNKNOWN — not TRUE, not FALSE. WHERE treats UNKNOWN as FALSE, so the row is filtered out.</p>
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
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- ❌ Always returns zero rows — = NULL is never TRUE</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> bill <span class="sql-kw">WHERE</span> dateOfPayment = <span class="sql-kw">NULL</span>;
<span class="sql-cmt">-- ✅ Correct: use IS NULL / IS NOT NULL</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> bill <span class="sql-kw">WHERE</span> dateOfPayment <span class="sql-kw">IS NULL</span>;
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> bill <span class="sql-kw">WHERE</span> dateOfPayment <span class="sql-kw">IS NOT NULL</span>;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">NULLs and Aggregate Functions</div>
  <p class="t-p">Aggregate functions have a specific rule: <strong>all aggregates except COUNT(*) silently ignore NULLs</strong>.</p>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Function</th><th>NULLs</th><th>Behaviour</th></tr>
      <tr><td>COUNT(*)</td><td style="color:var(--green)">Counted</td><td style="color:var(--muted)">Counts all rows, including those with NULLs</td></tr>
      <tr><td>COUNT(col)</td><td style="color:var(--red)">Ignored</td><td style="color:var(--muted)">Only counts non-NULL values in that column</td></tr>
      <tr><td>SUM, MIN, MAX</td><td style="color:var(--red)">Ignored</td><td style="color:var(--muted)">NULLs are excluded from the calculation</td></tr>
      <tr><td>AVG(col)</td><td style="color:var(--red)">Ignored</td><td style="color:var(--muted)">Divides by number of non-NULL rows only — see pitfall below</td></tr>
    </table>
  </div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span>
  <span class="sql-fn">COUNT</span>(*) <span class="sql-kw">AS</span> total_bills,           <span class="sql-cmt">-- counts ALL rows (incl. unpaid)</span>
  <span class="sql-fn">COUNT</span>(dateOfPayment) <span class="sql-kw">AS</span> paid_bills, <span class="sql-cmt">-- skips NULLs → only paid</span>
  <span class="sql-fn">COUNT</span>(*) - <span class="sql-fn">COUNT</span>(dateOfPayment) <span class="sql-kw">AS</span> unpaid_bills
<span class="sql-kw">FROM</span> bill;</div>
  </div>
  <div class="t-callout warn">⚠️ <strong>AVG pitfall:</strong> If a bill column has 10 rows but 3 are NULL, <code>AVG(col)</code> divides by 7 (not 10). This can produce a higher average than you expect — the NULLs are silently excluded from both the sum and the denominator.</div>
</div>
<div class="t-section">
  <div class="t-h2">NULLs in LEFT JOIN Results</div>
  <p class="t-p">When a LEFT JOIN finds no matching row on the right side, it fills all right-side columns with <strong>NULL</strong>. This is how you detect "advertisers with no campaigns" — their campaign columns will be NULL.</p>
  <div class="t-code">
    <div class="t-code-header">Anti-join: find advertisers with no campaigns</div>
    <div class="t-code-body"><span class="sql-kw">SELECT</span> a.advertiserName
<span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">LEFT JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID
<span class="sql-kw">WHERE</span> c.advertiserID <span class="sql-kw">IS NULL</span>;  <span class="sql-cmt">-- no campaign row matched → NULL</span></div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">COALESCE — NULL Fallback</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserID, billDate,
  <span class="sql-fn">COALESCE</span>(dateOfPayment, <span class="sql-str">'UNPAID'</span>) <span class="sql-kw">AS</span> payment_status
<span class="sql-kw">FROM</span> bill <span class="sql-kw">WHERE</span> advertiserID <span class="sql-kw">IN</span> (<span class="sql-str">'A011'</span>, <span class="sql-str">'A012'</span>, <span class="sql-str">'A013'</span>);</div>
  </div>
</div>`
  },

  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'WHERE Clause Logic',
    subtitle: 'WHERE is your filter. Master all its operators and how they combine.',
    practiceLesson: 3,
    tryButtons: [{label:'▶ Try WHERE', lessonIdx:3}, {label:'▶ Try LIKE', lessonIdx:4}],
    html: `
<div class="t-section">
  <div class="t-h2">Comparison Operators</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Operator</th><th>Meaning</th><th>AdSphere Example</th></tr>
      <tr><td>=</td><td>Equal</td><td><code>WHERE strategyType = 'M'</code></td></tr>
      <tr><td>!= or &lt;&gt;</td><td>Not equal</td><td><code>WHERE country &lt;&gt; 'China'</code></td></tr>
      <tr><td>&lt; / &gt;</td><td>Less/Greater</td><td><code>WHERE budget &gt; 30000</code></td></tr>
      <tr><td>BETWEEN</td><td>Range (inclusive)</td><td><code>WHERE budget BETWEEN 20000 AND 35000</code></td></tr>
      <tr><td>LIKE</td><td>Pattern match</td><td><code>WHERE name LIKE '%Ad%'</code></td></tr>
      <tr><td>IN</td><td>In a list</td><td><code>WHERE country IN ('China','Japan')</code></td></tr>
      <tr><td>IS NULL</td><td>Is NULL</td><td><code>WHERE dateOfPayment IS NULL</code></td></tr>
    </table>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">AND / OR / NOT Combine Conditions</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- AND: both must be true</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> strategyType = <span class="sql-str">'M'</span> <span class="sql-kw">AND</span> budget > <span class="sql-num">25000</span>;
<span class="sql-cmt">-- OR: either can be true</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> advertiser <span class="sql-kw">WHERE</span> country = <span class="sql-str">'China'</span> <span class="sql-kw">OR</span> country = <span class="sql-str">'Japan'</span>;
<span class="sql-cmt">-- BETWEEN: inclusive range</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> budget <span class="sql-kw">BETWEEN</span> <span class="sql-num">20000</span> <span class="sql-kw">AND</span> <span class="sql-num">30000</span>;</div>
  </div>
  <div class="t-callout warn">⚠️ AND has higher precedence than OR. Always use parentheses when mixing them.</div>
</div>
<div class="t-section">
  <div class="t-h2">LIKE Pattern Matching</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">WHERE</span> name <span class="sql-kw">LIKE</span> <span class="sql-str">'%Ad%'</span>  <span class="sql-cmt">-- contains Ad: Google AdSense, Baidu Advertising</span>
<span class="sql-kw">WHERE</span> name <span class="sql-kw">LIKE</span> <span class="sql-str">'G%'</span>    <span class="sql-cmt">-- starts with G</span>
<span class="sql-kw">WHERE</span> name <span class="sql-kw">LIKE</span> <span class="sql-str">'___'</span>   <span class="sql-cmt">-- exactly 3 characters</span></div>
  </div>
  <div class="t-callout info">💡 <strong>% = any sequence of characters. _ = exactly one character.</strong></div>
</div>`
  },

  {
    tag: 'blue', tagLabel: 'Foundations',
    title: 'ORDER BY',
    subtitle: 'ORDER BY sorts results. ASC = smallest first. DESC = largest first.',
    practiceLesson: 5,
    tryButtons: [{label:'▶ Try ORDER BY', lessonIdx:6}],
    html: `
<div class="t-section">
  <div class="t-h2">ORDER BY Syntax</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Highest budget first:</span>
<span class="sql-kw">SELECT</span> campaignID, budget <span class="sql-kw">FROM</span> campaign <span class="sql-kw">ORDER BY</span> budget <span class="sql-kw">DESC</span>;
<span class="sql-cmt">-- Country A→Z, then name A→Z within country:</span>
<span class="sql-kw">SELECT</span> advertiserName, country <span class="sql-kw">FROM</span> advertiser
<span class="sql-kw">ORDER BY</span> country <span class="sql-kw">ASC</span>, advertiserName <span class="sql-kw">ASC</span>;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Key Rules</div>
  <ul class="t-rule-list">
    <li>Default is ASC — you don't need to write it explicitly</li>
    <li>ORDER BY runs last — SELECT aliases are safe to use</li>
    <li>NULL sorts LAST in ASC, FIRST in DESC (MySQL default)</li>
  </ul>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Alias safe in ORDER BY (runs after SELECT):</span>
<span class="sql-kw">SELECT</span> advertiserID, <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total_budget
<span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID
<span class="sql-kw">ORDER BY</span> total_budget <span class="sql-kw">DESC</span>;  <span class="sql-cmt">← alias works ✅</span></div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'Aggregate Functions',
    subtitle: 'Aggregates collapse many rows into a single value. Know their exact rules to avoid surprises.',
    practiceLesson: 7,
    tryButtons: [{label:'▶ Try COUNT', lessonIdx:7}, {label:'▶ Try MIN / MAX / AVG / SUM', lessonIdx:8}],
    html: `
<div class="t-section">
  <div class="t-h2">The Five Core Aggregates</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Function</th><th>Returns</th><th>AdSphere Example</th></tr>
      <tr><td>COUNT(*)</td><td>Row count (incl. NULLs)</td><td><code>COUNT(*) FROM campaign</code> → 41</td></tr>
      <tr><td>COUNT(col)</td><td>Non-NULL value count</td><td><code>COUNT(dateOfPayment) FROM bill</code></td></tr>
      <tr><td>SUM(col)</td><td>Total (ignores NULLs)</td><td><code>SUM(budget)</code></td></tr>
      <tr><td>AVG(col)</td><td>Average (ignores NULLs)</td><td><code>AVG(budget)</code></td></tr>
      <tr><td>MIN/MAX(col)</td><td>Smallest/Largest</td><td><code>MAX(budget)</code> → 45,000</td></tr>
    </table>
  </div>
  <div class="t-callout warn">⚠️ All aggregates skip NULL — except <code>COUNT(*)</code>. Critical for <code>bill.dateOfPayment</code> which has NULL rows for unpaid bills.</div>
</div>
<div class="t-section">
  <div class="t-h2">DISTINCT Inside Aggregates</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Count total pubBill rows for A001:</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(*) <span class="sql-kw">FROM</span> pubBill <span class="sql-kw">WHERE</span> advertiserID = <span class="sql-str">'A001'</span>;
<span class="sql-cmt">-- Count distinct publishers used by A001:</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> publisherID) <span class="sql-kw">FROM</span> pubBill
<span class="sql-kw">WHERE</span> advertiserID = <span class="sql-str">'A001'</span>;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Cannot Nest Aggregates</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- ❌ MAX(SUM(...)) errors in MySQL</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(<span class="sql-fn">SUM</span>(budget)) <span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID;
<span class="sql-cmt">-- ✅ Wrap in subquery:</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(total) <span class="sql-kw">FROM</span> (
  <span class="sql-kw">SELECT</span> <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total <span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID
) <span class="sql-kw">AS</span> t;</div>
  </div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'GROUP BY Mechanics',
    subtitle: "GROUP BY computes statistics 'per group'. Each unique value becomes one output row.",
    practiceLesson: 8,
    tryButtons: [{label:'▶ Try GROUP BY', lessonIdx:9}],
    html: `
<div class="t-section">
  <div class="t-h2">The "Pile" Mental Model</div>
  <p class="t-p">When GROUP BY runs, imagine the database physically sorting all campaign rows into separate piles — one pile per unique advertiserID. Then aggregate functions run <em>inside each pile</em>.</p>
  <div class="t-table-wrap">
    <div style="font-size:12px;color:var(--muted);margin-bottom:8px">campaign table → GROUP BY advertiserID → one pile per advertiser</div>
    <table class="t-mini-table">
      <tr><th>advertiserID</th><th>campaignID</th><th>budget</th><th style="color:var(--yellow)">→ pile</th></tr>
      <tr class="highlight-row"><td>A001</td><td>C001</td><td>20000</td><td style="color:var(--yellow)">pile A001</td></tr>
      <tr class="highlight-row"><td>A001</td><td>C002</td><td>25000</td><td style="color:var(--yellow)">pile A001</td></tr>
      <tr><td>A002</td><td>C003</td><td>15000</td><td style="color:var(--orange)">pile A002</td></tr>
      <tr><td>A003</td><td>C004</td><td>45000</td><td style="color:var(--purple)">pile A003</td></tr>
      <tr><td>A003</td><td>C005</td><td>30000</td><td style="color:var(--purple)">pile A003</td></tr>
    </table>
  </div>
  <p class="t-p">After grouping, each pile becomes <em>one output row</em>. The aggregate functions (<code>SUM</code>, <code>COUNT</code>, etc.) summarise each pile into a single number.</p>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--muted)">Without GROUP BY</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">FROM</span> campaign;
<span class="sql-cmt">-- One row: grand total across all campaigns</span></div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">With GROUP BY</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserID, <span class="sql-fn">SUM</span>(budget)
<span class="sql-kw">FROM</span> campaign
<span class="sql-kw">GROUP BY</span> advertiserID;
<span class="sql-cmt">-- One row per advertiser (their total)</span></div></div>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">The SELECT Restriction — and Why It Exists</div>
  <p class="t-p">Once rows are grouped into piles, each pile is represented as <em>one row</em>. Any column in SELECT must either:</p>
  <ul class="t-rule-list">
    <li>Be in the <strong>GROUP BY list</strong> (same value for all rows in the pile), or</li>
    <li>Be wrapped in an <strong>aggregate function</strong> (e.g., MAX, COUNT, SUM)</li>
  </ul>
  <div class="t-callout danger">❌ <strong>Why can't you SELECT a non-grouped column?</strong><br>If you group by <code>advertiserID</code>, pile A001 contains campaigns C001 and C002 — two different campaignIDs. The database can't pick just one campaignID to display — there's no right answer!<br><br>MySQL silently picks an arbitrary value. Other databases error. Both outcomes are wrong.</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- ❌ advertiserName not grouped → MySQL picks random value</span>
<span class="sql-kw">SELECT</span> a.advertiserID, a.advertiserName, <span class="sql-fn">COUNT</span>(*)
<span class="sql-kw">FROM</span> advertiser a <span class="sql-kw">JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID
<span class="sql-kw">GROUP BY</span> a.advertiserID;
<span class="sql-cmt">-- ✅ Include advertiserName in GROUP BY</span>
<span class="sql-kw">SELECT</span> a.advertiserID, a.advertiserName, <span class="sql-fn">COUNT</span>(*)
<span class="sql-kw">FROM</span> advertiser a <span class="sql-kw">JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID
<span class="sql-kw">GROUP BY</span> a.advertiserID, a.advertiserName;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Multi-Column GROUP BY</div>
  <p class="t-p">You can GROUP BY multiple columns. A new pile is created for each <em>unique combination</em> of all GROUP BY columns.</p>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Budget stats per country per strategy type</span>
<span class="sql-kw">SELECT</span> a.country, c.strategyType,
  <span class="sql-fn">COUNT</span>(*) <span class="sql-kw">AS</span> campaigns, <span class="sql-fn">SUM</span>(c.budget) <span class="sql-kw">AS</span> total
<span class="sql-kw">FROM</span> advertiser a <span class="sql-kw">JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID
<span class="sql-kw">GROUP BY</span> a.country, c.strategyType;</div>
  </div>
  <div class="t-callout info">💡 Two GROUP BY columns → one row per unique <em>combination</em> of both values. China + M is one group; China + C is a different group.</div>
</div>`
  },

  {
    tag: 'yellow', tagLabel: 'Aggregation',
    title: 'HAVING vs WHERE',
    subtitle: 'They both filter — but at completely different stages. WHERE filters rows. HAVING filters groups.',
    practiceLesson: 9,
    tryButtons: [{label:'▶ Try HAVING', lessonIdx:10}],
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
        <li>Reduces rows before grouping (faster)</li>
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
    <div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserID, <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total_budget
<span class="sql-kw">FROM</span> campaign
<span class="sql-kw">WHERE</span>    strategyType = <span class="sql-str">'M'</span>      <span class="sql-cmt">-- Step 2: only look at Mass Media rows</span>
<span class="sql-kw">GROUP BY</span> advertiserID              <span class="sql-cmt">-- Step 3: group by advertiser</span>
<span class="sql-kw">HAVING</span>   total_budget > <span class="sql-num">30000</span>;   <span class="sql-cmt">-- Step 4: only high-spend advertisers</span></div>
  </div>
  <p class="t-p">Execution trace:</p>
  <ul class="t-rule-list">
    <li>WHERE removes all non-Mass-Media rows first</li>
    <li>GROUP BY groups the remaining M rows by advertiserID</li>
    <li>SUM runs per group</li>
    <li>HAVING removes groups (advertisers) with total ≤ 30,000</li>
  </ul>
</div>
<div class="t-section">
  <div class="t-h2">The Classic Mistake</div>
  <div class="t-callout danger">❌ <strong>You cannot use an aggregate in WHERE</strong><br><code>WHERE SUM(budget) > 30000</code> — this fails! SUM() hasn't run yet when WHERE executes. Use HAVING instead.</div>
  <div class="t-callout warn">⚠️ <strong>Prefer WHERE over HAVING when possible.</strong><br>If a condition doesn't involve aggregates, put it in WHERE — it filters before grouping, which means fewer rows to group and faster execution.</div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'How JOINs Work',
    subtitle: 'JOINs combine rows from two tables. The ON condition keeps only the pairs that match.',
    practiceLesson: 10,
    tryButtons: [{label:'▶ Try INNER JOIN', lessonIdx:11}],
    html: `
<div class="t-section">
  <div class="t-h2">Anatomy of a JOIN</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">FROM</span> advertiser a         <span class="sql-cmt">← left table</span>
<span class="sql-kw">JOIN</span> campaign c            <span class="sql-cmt">← right table</span>
  <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID  <span class="sql-cmt">← the bridge: FK = PK</span></div>
  </div>
  <div class="t-callout danger">🔴 Forgetting ON creates a cartesian product — 16 advertisers × 41 campaigns = 656 wrong rows, with no errors.</div>
</div>
<div class="t-section">
  <div class="t-h2">INNER JOIN — Only Matching Pairs</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> a.advertiserName, c.campaignID, c.budget
<span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">INNER JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID <span class="sql-kw">=</span> c.advertiserID;
<span class="sql-cmt">-- Creative (A009) disappears — it has no campaigns!</span></div>
  </div>
  <div class="t-callout warn">⚠️ INNER JOIN drops advertisers with zero campaigns. Use LEFT JOIN if you need to keep them.</div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'INNER vs LEFT / RIGHT JOIN',
    subtitle: 'INNER keeps only matched rows. LEFT keeps all left rows. RIGHT keeps all right rows.',
    practiceLesson: 11,
    tryButtons: [{label:'▶ Try LEFT/RIGHT JOIN', lessonIdx:12}, {label:'▶ Try JOIN + GROUP BY', lessonIdx:15}],
    html: `
<div class="t-section">
  <div class="t-h2">Side-by-Side Example</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">INNER JOIN</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">FROM</span> advertiser a <span class="sql-kw">INNER JOIN</span> campaign c
  <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Only advertisers with at least one campaign appear.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">LEFT JOIN</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">FROM</span> advertiser a <span class="sql-kw">LEFT JOIN</span> campaign c
  <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">ALL advertisers appear. No-campaign advertisers get NULL in campaignID.</p>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Anti-Join: Find Advertisers with No Campaigns</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> a.advertiserName
<span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">LEFT JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID <span class="sql-kw">=</span> c.advertiserID
<span class="sql-kw">WHERE</span> c.advertiserID <span class="sql-kw">IS NULL</span>;  <span class="sql-cmt">-- no match found</span></div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">LEFT JOIN Filter: ON vs WHERE</div>
  <div class="t-callout warn">⚠️ Putting a right-table filter in WHERE turns your LEFT JOIN into an INNER JOIN — NULL rows are discarded by WHERE.</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- ❌ WHERE discards NULL rows → no 0-count advertisers</span>
<span class="sql-kw">LEFT JOIN</span> campaign c <span class="sql-kw">ON</span> c.advertiserID = a.advertiserID
<span class="sql-kw">WHERE</span> c.strategyType = <span class="sql-str">'M'</span>
<span class="sql-cmt">-- ✅ ON scopes filter to join only — 0-count rows preserved</span>
<span class="sql-kw">LEFT JOIN</span> campaign c <span class="sql-kw">ON</span> c.advertiserID = a.advertiserID
  <span class="sql-kw">AND</span> c.strategyType = <span class="sql-str">'M'</span></div>
  </div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'Keys & Relationships',
    subtitle: 'Primary keys, foreign keys, and composite keys hold relational data together. Master them to join correctly every time.',
    practiceLesson: 12,
    tryButtons: [{label:'▶ Try 3-table JOIN', lessonIdx:13}, {label:'▶ Try Self JOIN', lessonIdx:14}],
    html: `
<div class="t-section">
  <div class="t-h2">PK vs FK</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Concept</th><th>Definition</th><th>AdSphere Example</th></tr>
      <tr><td>Primary Key</td><td>Uniquely identifies each row</td><td><code>advertiser.advertiserID</code></td></tr>
      <tr><td>Foreign Key</td><td>References a PK in another table</td><td><code>campaign.advertiserID → advertiser.advertiserID</code></td></tr>
      <tr><td>Composite PK</td><td>Multiple columns form the unique ID</td><td><code>bill(advertiserID, billDate)</code></td></tr>
    </table>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Joining on Composite Keys</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> b.advertiserID, b.billDate, pb.publisherID
<span class="sql-kw">FROM</span> bill b <span class="sql-kw">JOIN</span> pubBill pb
  <span class="sql-kw">ON</span> b.advertiserID = pb.advertiserID
  <span class="sql-kw">AND</span> b.billDate = pb.billDate;   <span class="sql-cmt">← must match ALL composite key columns</span></div>
  </div>
  <div class="t-callout danger">🔴 Joining only on <code>advertiserID</code> without <code>billDate</code> creates wrong many-to-many matches across different billing dates.</div>
</div>
<div class="t-section">
  <div class="t-h2">Full Billing Chain (4 Tables)</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> a.advertiserName, b.billDate, p.name <span class="sql-kw">AS</span> publisher
<span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">JOIN</span> bill b <span class="sql-kw">ON</span> a.advertiserID = b.advertiserID
<span class="sql-kw">JOIN</span> pubBill pb <span class="sql-kw">ON</span> b.advertiserID = pb.advertiserID <span class="sql-kw">AND</span> b.billDate = pb.billDate
<span class="sql-kw">JOIN</span> publisher p <span class="sql-kw">ON</span> pb.publisherID = p.publisherID;</div>
  </div>
</div>`
  },

  {
    tag: 'orange', tagLabel: 'Joins',
    title: 'Equal & Not-Equal Join',
    subtitle: 'Implicit join syntax. Not-equal joins find pairs sharing a property — pair guard prevents duplicates.',
    practiceLesson: 15,
    tryButtons: [{label:'▶ Try equal/not-equal join', lessonIdx:16}],
    html: `
<div class="t-section">
  <div class="t-h2">Equal Join (Implicit Syntax)</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--muted)">Implicit (old style)</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">FROM</span> advertiser a, campaign c
<span class="sql-kw">WHERE</span> a.advertiserID = c.advertiserID;</div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">Explicit JOIN (preferred)</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">JOIN</span> campaign c <span class="sql-kw">ON</span> a.advertiserID = c.advertiserID;</div></div>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Not-Equal Join (Pair Guard)</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Pairs of advertisers from the same country</span>
<span class="sql-kw">SELECT</span> a1.advertiserName, a2.advertiserName, a1.country
<span class="sql-kw">FROM</span> advertiser a1, advertiser a2
<span class="sql-kw">WHERE</span> a1.country = a2.country
  <span class="sql-kw">AND</span> a1.advertiserID &lt; a2.advertiserID;  <span class="sql-cmt">← pair guard</span></div>
  </div>
  <div class="t-callout warn">⚠️ Without the &lt; guard, you get both (BYD, Vivo) AND (Vivo, BYD). The guard ensures only unique pairs appear.</div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Subquery Types',
    subtitle: 'A subquery is a SELECT inside another SELECT. Three placements: in WHERE, FROM, or SELECT.',
    practiceLesson: 16,
    tryButtons: [{label:'▶ Try subquery in WHERE', lessonIdx:17}, {label:'▶ Try IN / NOT IN', lessonIdx:18}],
    html: `
<div class="t-section">
  <div class="t-h2">Subquery in WHERE</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> campaignID, budget <span class="sql-kw">FROM</span> campaign
<span class="sql-kw">WHERE</span> budget > (<span class="sql-kw">SELECT</span> <span class="sql-fn">AVG</span>(budget) <span class="sql-kw">FROM</span> campaign);
<span class="sql-cmt">-- Inner runs first → returns ~25317; outer uses that number</span></div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Subquery in FROM (Derived Table)</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserID, total_budget <span class="sql-kw">FROM</span> (
  <span class="sql-kw">SELECT</span> advertiserID, <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total_budget
  <span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID
) <span class="sql-kw">AS</span> budgets   <span class="sql-cmt">← alias required!</span>
<span class="sql-kw">WHERE</span> total_budget > <span class="sql-num">50000</span>;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">IN / NOT IN</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserName <span class="sql-kw">FROM</span> advertiser
<span class="sql-kw">WHERE</span> advertiserID <span class="sql-kw">IN</span> (<span class="sql-kw">SELECT DISTINCT</span> advertiserID <span class="sql-kw">FROM</span> campaign);
<span class="sql-kw">SELECT</span> advertiserName <span class="sql-kw">FROM</span> advertiser
<span class="sql-kw">WHERE</span> advertiserID <span class="sql-kw">NOT IN</span> (<span class="sql-kw">SELECT DISTINCT</span> advertiserID <span class="sql-kw">FROM</span> campaign);</div>
  </div>
  <div class="t-callout warn">⚠️ NOT IN breaks if the subquery returns any NULL. Prefer NOT EXISTS for safety.</div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Derived Tables & CTEs',
    subtitle: 'Two ways to name a subquery result and reuse it. Derived tables go in FROM. CTEs go in WITH.',
    practiceLesson: 21,
    tryButtons: [{label:'▶ Try derived table', lessonIdx:21}, {label:'▶ Try CTE', lessonIdx:22}],
    html: `
<div class="t-section">
  <div class="t-h2">Derived Table</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> publisher_name, num_advertisers <span class="sql-kw">FROM</span> (
  <span class="sql-kw">SELECT</span> p.name <span class="sql-kw">AS</span> publisher_name,
         <span class="sql-fn">COUNT</span>(<span class="sql-kw">DISTINCT</span> pb.advertiserID) <span class="sql-kw">AS</span> num_advertisers
  <span class="sql-kw">FROM</span> publisher p <span class="sql-kw">JOIN</span> pubBill pb <span class="sql-kw">ON</span> p.publisherID = pb.publisherID
  <span class="sql-kw">GROUP BY</span> p.publisherID, p.name
) <span class="sql-kw">AS</span> pub_stats
<span class="sql-kw">WHERE</span> num_advertisers > <span class="sql-num">1</span>;</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">CTE — WITH Clause</div>
  <p class="t-p">Use CTEs when the same subquery is needed more than once — avoids repetition and improves readability.</p>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">WITH</span> total_spend <span class="sql-kw">AS</span> (
  <span class="sql-kw">SELECT</span> advertiserID, <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total
  <span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID
)
<span class="sql-kw">SELECT</span> a.advertiserName, ts.total
<span class="sql-kw">FROM</span> advertiser a <span class="sql-kw">JOIN</span> total_spend ts <span class="sql-kw">ON</span> a.advertiserID = ts.advertiserID
<span class="sql-kw">WHERE</span> ts.total = (<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(total) <span class="sql-kw">FROM</span> total_spend);</div>
  </div>
  <div class="t-callout info">💡 CTE referenced twice — avoids repeating the GROUP BY subquery.</div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Correlated Subqueries',
    subtitle: 'A correlated subquery references a column from the outer query. It re-runs once per outer row.',
    practiceLesson: 22,
    tryButtons: [{label:'▶ Try correlated subquery', lessonIdx:23}],
    html: `
<div class="t-section">
  <div class="t-h2">What Makes It Correlated</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> c.campaignID, c.advertiserID, c.budget
<span class="sql-kw">FROM</span> campaign c
<span class="sql-kw">WHERE</span> c.budget > (
  <span class="sql-kw">SELECT</span> <span class="sql-fn">AVG</span>(budget) <span class="sql-kw">FROM</span> campaign
  <span class="sql-kw">WHERE</span> advertiserID = c.advertiserID  <span class="sql-cmt">← outer reference!</span>
);
<span class="sql-cmt">-- For each outer row, inner query computes THAT advertiser's average</span></div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">EXISTS / NOT EXISTS</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserName <span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">WHERE EXISTS</span> (
  <span class="sql-kw">SELECT</span> <span class="sql-num">1</span> <span class="sql-kw">FROM</span> campaign c <span class="sql-kw">WHERE</span> c.advertiserID = a.advertiserID
);
<span class="sql-kw">SELECT</span> advertiserName <span class="sql-kw">FROM</span> advertiser a
<span class="sql-kw">WHERE NOT EXISTS</span> (
  <span class="sql-kw">SELECT</span> <span class="sql-num">1</span> <span class="sql-kw">FROM</span> campaign c <span class="sql-kw">WHERE</span> c.advertiserID = a.advertiserID
);</div>
  </div>
</div>`
  },

  {
    tag: 'red', tagLabel: 'Subqueries',
    title: 'Reading Complex SQL',
    subtitle: "Faced with a multi-layered query, read from the inside out — innermost subquery first.",
    practiceLesson: 21,
    tryButtons: [{label:'▶ Try nested subquery', lessonIdx:20}, {label:'▶ Try nested aggregate', lessonIdx:19}],
    html: `
<div class="t-section">
  <div class="t-h2">Inside-Out Strategy</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserID, <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> total <span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID
<span class="sql-kw">HAVING</span> <span class="sql-fn">SUM</span>(budget) = (
  <span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(s) <span class="sql-kw">FROM</span> (       <span class="sql-cmt">← Step 2: MAX of all totals</span>
    <span class="sql-kw">SELECT</span> <span class="sql-fn">SUM</span>(budget) <span class="sql-kw">AS</span> s  <span class="sql-cmt">← Step 1: each advertiser's total</span>
    <span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> advertiserID
  ) <span class="sql-kw">AS</span> totals
);</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">AND/OR Subquery Pattern</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Advertisers using BOTH Mass AND Contextual strategies</span>
<span class="sql-kw">SELECT</span> advertiserID <span class="sql-kw">FROM</span> advertiser
<span class="sql-kw">WHERE</span> advertiserID <span class="sql-kw">IN</span> (<span class="sql-kw">SELECT</span> advertiserID <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> strategyType=<span class="sql-str">'M'</span>)
<span class="sql-kw">AND</span>  advertiserID <span class="sql-kw">IN</span> (<span class="sql-kw">SELECT</span> advertiserID <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> strategyType=<span class="sql-str">'C'</span>);</div>
  </div>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'UNION / UNION ALL',
    subtitle: 'UNION stacks two result sets vertically. UNION removes duplicates; UNION ALL keeps everything.',
    practiceLesson: 23,
    tryButtons: [{label:'▶ Try UNION / UNION ALL', lessonIdx:24}],
    html: `
<div class="t-section">
  <div class="t-h2">UNION vs UNION ALL</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">UNION (deduplicates)</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserID <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> strategyType=<span class="sql-str">'M'</span>
<span class="sql-kw">UNION</span>
<span class="sql-kw">SELECT</span> advertiserID <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> strategyType=<span class="sql-str">'C'</span>;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Each advertiserID appears once even if they use both strategies.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">UNION ALL (keeps dupes)</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">SELECT</span> advertiserName, <span class="sql-str">'Advertiser'</span> <span class="sql-kw">AS</span> type <span class="sql-kw">FROM</span> advertiser
<span class="sql-kw">UNION ALL</span>
<span class="sql-kw">SELECT</span> name, <span class="sql-str">'Publisher'</span> <span class="sql-kw">FROM</span> publisher;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">16 advertisers + 19 publishers = 35 rows total.</p>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">The Rules</div>
  <ul class="t-rule-list">
    <li><strong>Same number of columns</strong> in both SELECT statements</li>
    <li><strong>Column names</strong> come from the FIRST SELECT</li>
    <li><strong>ORDER BY</strong> goes at the very end only</li>
    <li>UNION ALL is faster — no deduplication work</li>
  </ul>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'Date Functions',
    subtitle: 'Extract year, month, or day from date columns. EXTRACT() is the exam syntax; YEAR() and MONTH() are shortcuts.',
    practiceLesson: 24,
    tryButtons: [{label:'▶ Try date functions', lessonIdx:25}],
    html: `
<div class="t-section">
  <div class="t-h2">Two Ways to Write It</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">EXTRACT (exam syntax)</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-fn">EXTRACT</span>(year <span class="sql-kw">FROM</span> startDate)
<span class="sql-fn">EXTRACT</span>(month <span class="sql-kw">FROM</span> billDate)</div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--yellow)">Shortcut functions</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-fn">YEAR</span>(startDate)
<span class="sql-fn">MONTH</span>(billDate)</div></div>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Common Patterns</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Campaigns starting in 2025:</span>
<span class="sql-kw">WHERE</span> <span class="sql-fn">EXTRACT</span>(year <span class="sql-kw">FROM</span> startDate) = <span class="sql-num">2025</span>
<span class="sql-cmt">-- Bills in March:</span>
<span class="sql-kw">WHERE</span> <span class="sql-fn">EXTRACT</span>(month <span class="sql-kw">FROM</span> billDate) = <span class="sql-num">3</span>
<span class="sql-cmt">-- Count campaigns per year:</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">EXTRACT</span>(year <span class="sql-kw">FROM</span> startDate) <span class="sql-kw">AS</span> yr, <span class="sql-fn">COUNT</span>(*) <span class="sql-kw">AS</span> campaigns
<span class="sql-kw">FROM</span> campaign <span class="sql-kw">GROUP BY</span> yr <span class="sql-kw">ORDER BY</span> yr;</div>
  </div>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'CURRENT_TIMESTAMP',
    subtitle: "CURRENT_TIMESTAMP / NOW() returns the current date and time.",
    practiceLesson: 25,
    tryButtons: [{label:'▶ Try CURRENT_TIMESTAMP', lessonIdx:26}],
    html: `
<div class="t-section">
  <div class="t-h2">Two Ways to Write It</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">Keyword</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-fn">CURRENT_TIMESTAMP</span></div></div>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--yellow)">Function</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-fn">NOW</span>()</div></div>
    </div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Common Uses</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">INSERT INTO</span> bill_log <span class="sql-kw">VALUES</span>(<span class="sql-str">'A001'</span>, <span class="sql-str">'new bill'</span>, <span class="sql-fn">CURRENT_TIMESTAMP</span>);
<span class="sql-cmt">-- In a trigger: log moment of budget change</span>
<span class="sql-kw">VALUES</span>(OLD.campaignID, OLD.budget, NEW.budget, <span class="sql-fn">CURRENT_TIMESTAMP</span>);</div>
  </div>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'CASE WHEN & IF()',
    subtitle: "Two ways to build conditional logic in SQL. CASE WHEN is the standard multi-branch form. IF() is MySQL's compact shorthand for exactly two outcomes.",
    practiceLesson: 26,
    tryButtons: [{label:'▶ Try CASE WHEN & IF()', lessonIdx:27}, {label:'▶ Try IFNULL & COALESCE', lessonIdx:28}],
    html: `
<div class="t-section">
  <div class="t-h2">CASE WHEN — Two Forms</div>
  <p class="t-p">CASE WHEN is SQL's if-then-else. It creates a computed column whose value depends on conditions.</p>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">Simple CASE — exact value match</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">CASE</span> strategyType
  <span class="sql-kw">WHEN</span> <span class="sql-str">'M'</span> <span class="sql-kw">THEN</span> <span class="sql-str">'Mass Media'</span>
  <span class="sql-kw">WHEN</span> <span class="sql-str">'C'</span> <span class="sql-kw">THEN</span> <span class="sql-str">'Contextual'</span>
  <span class="sql-kw">ELSE</span> <span class="sql-str">'Unknown'</span>
<span class="sql-kw">END</span> <span class="sql-kw">AS</span> strategy_label</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Tests one column against fixed values. Clean when checking the same column multiple times.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">Searched CASE — any condition</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-kw">CASE</span>
  <span class="sql-kw">WHEN</span> budget >= <span class="sql-num">35000</span> <span class="sql-kw">THEN</span> <span class="sql-str">'Premium'</span>
  <span class="sql-kw">WHEN</span> budget >= <span class="sql-num">20000</span> <span class="sql-kw">THEN</span> <span class="sql-str">'Standard'</span>
  <span class="sql-kw">ELSE</span> <span class="sql-str">'Economy'</span>
<span class="sql-kw">END</span> <span class="sql-kw">AS</span> budget_tier</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Each WHEN is an independent condition — use for ranges, multiple columns, or complex logic.</p>
    </div>
  </div>
  <div class="t-callout info">💡 <strong>ELSE is optional</strong> but recommended. Without it, unmatched rows silently return NULL.</div>
</div>

<div class="t-section">
  <div class="t-h2">IF() — MySQL's Two-Branch Shorthand</div>
  <p class="t-p"><code>IF(expression, value_if_true, value_if_false)</code> — takes one expression as input. If the expression evaluates to TRUE it returns <code>value_if_true</code>, otherwise <code>value_if_false</code>.</p>
  <div class="t-code">
    <div class="t-code-header">IF() examples</div>
    <div class="t-code-body"><span class="sql-cmt">-- Label strategy (two outcomes → perfect for IF):</span>
<span class="sql-fn">IF</span>(strategyType = <span class="sql-str">'M'</span>, <span class="sql-str">'Mass Media'</span>, <span class="sql-str">'Contextual'</span>)

<span class="sql-cmt">-- Check payment status:</span>
<span class="sql-fn">IF</span>(dateOfPayment <span class="sql-kw">IS NULL</span>, <span class="sql-str">'UNPAID'</span>, <span class="sql-str">'PAID'</span>)

<span class="sql-cmt">-- Conditional count — count only Mass campaigns:</span>
<span class="sql-fn">COUNT</span>(<span class="sql-fn">IF</span>(strategyType = <span class="sql-str">'M'</span>, <span class="sql-num">1</span>, <span class="sql-kw">NULL</span>))
<span class="sql-cmt">-- COUNT skips NULLs → only TRUE rows counted</span></div>
  </div>
  <div class="t-callout warn">⚠️ <strong>IF() is MySQL-specific.</strong> In Oracle, SQL Server, or PostgreSQL you must use CASE WHEN. On exams, default to CASE WHEN which works everywhere unless the question specifically asks for IF().</div>
</div>

<div class="t-section">
  <div class="t-h2">When to Use Which</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Situation</th><th>Use</th><th>Why</th></tr>
      <tr><td>Two outcomes (yes/no, pass/fail)</td><td><code>IF()</code></td><td>Shorter and easier to read</td></tr>
      <tr><td>Three or more outcomes (Premium/Standard/Economy)</td><td><code>CASE WHEN</code></td><td>IF() doesn't support multiple branches</td></tr>
      <tr><td>Conditional counting: <code>COUNT(IF(cond, 1, NULL))</code></td><td>Either</td><td><code>IF()</code> is the MySQL idiom</td></tr>
      <tr><td>Portable / exam SQL</td><td><code>CASE WHEN</code></td><td>Standard SQL — works on all databases</td></tr>
    </table>
  </div>
  <div class="t-code">
    <div class="t-code-header">Same result — two ways to write it</div>
    <div class="t-code-body"><span class="sql-cmt">-- Using IF():</span>
<span class="sql-fn">COUNT</span>(<span class="sql-fn">IF</span>(dateOfPayment <span class="sql-kw">IS NOT NULL</span>, <span class="sql-num">1</span>, <span class="sql-kw">NULL</span>)) <span class="sql-kw">AS</span> paid,
<span class="sql-fn">COUNT</span>(<span class="sql-fn">IF</span>(dateOfPayment <span class="sql-kw">IS NULL</span>, <span class="sql-num">1</span>, <span class="sql-kw">NULL</span>)) <span class="sql-kw">AS</span> unpaid

<span class="sql-cmt">-- Using CASE WHEN (equivalent, standard SQL):</span>
<span class="sql-fn">COUNT</span>(<span class="sql-kw">CASE WHEN</span> dateOfPayment <span class="sql-kw">IS NOT NULL THEN</span> <span class="sql-num">1</span> <span class="sql-kw">END</span>) <span class="sql-kw">AS</span> paid,
<span class="sql-fn">COUNT</span>(<span class="sql-kw">CASE WHEN</span> dateOfPayment <span class="sql-kw">IS NULL THEN</span> <span class="sql-num">1</span> <span class="sql-kw">END</span>) <span class="sql-kw">AS</span> unpaid</div>
  </div>
</div>`
  },

  {
    tag: 'purple', tagLabel: 'Advanced SQL',
    title: 'IFNULL & COALESCE',
    subtitle: "IFNULL replaces a NULL with a fallback value. COALESCE is the standard SQL equivalent that works across all databases.",
    practiceLesson: 26,
    tryButtons: [{label:'▶ Try IFNULL / COALESCE', lessonIdx:28}],
    html: `
<div class="t-section">
  <div class="t-h2">IFNULL — MySQL's NULL Replacer</div>
  <p class="t-p"><code>IFNULL(expression1, expression2)</code> takes two inputs. If <code>expression1</code> is <strong>not NULL</strong> it returns <code>expression1</code>. Otherwise it returns <code>expression2</code>.</p>
  <div class="t-code">
    <div class="t-code-header">IFNULL on bill.dateOfPayment — the NULL column in AdSphere</div>
    <div class="t-code-body"><span class="sql-cmt">-- Without IFNULL: NULL shows up blank in results</span>
<span class="sql-kw">SELECT</span> advertiserID, billDate, dateOfPayment
<span class="sql-kw">FROM</span> bill <span class="sql-kw">WHERE</span> advertiserID = <span class="sql-str">'A011'</span>;

<span class="sql-cmt">-- With IFNULL: NULL becomes the string 'UNPAID'</span>
<span class="sql-kw">SELECT</span> advertiserID, billDate,
  <span class="sql-fn">IFNULL</span>(dateOfPayment, <span class="sql-str">'UNPAID'</span>) <span class="sql-kw">AS</span> payment_status
<span class="sql-kw">FROM</span> bill <span class="sql-kw">WHERE</span> advertiserID = <span class="sql-str">'A011'</span>;

<span class="sql-cmt">-- Also works on any nullable column:</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">IFNULL</span>(advertiserName, <span class="sql-str">'unknown name'</span>) <span class="sql-kw">FROM</span> advertiser;</div>
  </div>
  <div class="t-callout warn">⚠️ <strong>IFNULL is MySQL-specific.</strong> Not available in Oracle (use <code>NVL</code>) or SQL Server (use <code>COALESCE</code>). For portable code, use COALESCE.</div>
</div>

<div class="t-section">
  <div class="t-h2">IFNULL vs IS NULL — Don't Confuse Them</div>
  <div class="t-compare">
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--accent)">IS NULL — filter rows</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-cmt">-- Used in WHERE to keep/exclude rows</span>
<span class="sql-kw">SELECT</span> * <span class="sql-kw">FROM</span> bill
<span class="sql-kw">WHERE</span> dateOfPayment <span class="sql-kw">IS NULL</span>;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Returns only unpaid bills. Rows are filtered out.</p>
    </div>
    <div class="t-compare-card">
      <div class="t-compare-label" style="color:var(--green)">IFNULL — display replacement</div>
      <div class="t-code"><div class="t-code-body"><span class="sql-cmt">-- Used in SELECT to replace NULL in output</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">IFNULL</span>(dateOfPayment, <span class="sql-str">'UNPAID'</span>)
<span class="sql-kw">FROM</span> bill;</div></div>
      <p style="font-size:12px;color:var(--muted);margin-top:8px">Returns all bills; NULL becomes 'UNPAID' in display.</p>
    </div>
  </div>
</div>

<div class="t-section">
  <div class="t-h2">COALESCE — The Standard SQL Version</div>
  <p class="t-p"><code>COALESCE(val1, val2, val3, …)</code> returns the <strong>first non-NULL value</strong> in the list. With two arguments it behaves identically to IFNULL.</p>
  <div class="t-code">
    <div class="t-code-header">COALESCE with two arguments = IFNULL</div>
    <div class="t-code-body"><span class="sql-cmt">-- These two are equivalent in MySQL:</span>
<span class="sql-fn">IFNULL</span>(dateOfPayment, <span class="sql-str">'UNPAID'</span>)
<span class="sql-fn">COALESCE</span>(dateOfPayment, <span class="sql-str">'UNPAID'</span>)

<span class="sql-cmt">-- COALESCE can take more than 2 args (IFNULL cannot):</span>
<span class="sql-fn">COALESCE</span>(dateOfPayment, billDate, <span class="sql-str">'NO DATE'</span>)
<span class="sql-cmt">-- Returns dateOfPayment if not NULL, else billDate, else 'NO DATE'</span></div>
  </div>
  <div class="t-callout info">💡 <strong>COALESCE works on all major databases</strong> — MySQL, Oracle, SQL Server, PostgreSQL. Note: COALESCE is not a key focus of this syllabus but you should recognise it.</div>
</div>

<div class="t-section">
  <div class="t-h2">Quick Reference</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Function</th><th>Syntax</th><th>Available in</th></tr>
      <tr><td><code>IFNULL</code></td><td><code>IFNULL(expr, fallback)</code></td><td>MySQL only</td></tr>
      <tr><td><code>COALESCE</code></td><td><code>COALESCE(a, b, c, …)</code></td><td>All databases (standard SQL)</td></tr>
      <tr><td><code>NVL</code></td><td><code>NVL(expr, fallback)</code></td><td>Oracle only</td></tr>
    </table>
  </div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'Naming Conventions',
    subtitle: 'Consistent naming makes your schema self-documenting. Follow these rules in CREATE TABLE.',
    practiceLesson: 28,
    tryButtons: [{label:'▶ Try CREATE TABLE', lessonIdx:29}],
    html: `
<div class="t-section">
  <div class="t-h2">AdSphere Naming Patterns</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Element</th><th>Convention</th><th>Example</th></tr>
      <tr><td>Table</td><td>camelCase, singular</td><td><code>advertiser</code>, <code>pubBill</code></td></tr>
      <tr><td>Primary key</td><td>tableNameID</td><td><code>advertiserID</code>, <code>campaignID</code></td></tr>
      <tr><td>Foreign key</td><td>Same name as the PK it references</td><td><code>campaign.advertiserID</code></td></tr>
      <tr><td>Constraint</td><td>tableName_col_type</td><td><code>campaign_advertiserID_fk</code></td></tr>
    </table>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Constraint Names Must Be Unique</div>
  <div class="t-callout danger">🔴 Two tables cannot share the same constraint name. Using <code>CONSTRAINT pk</code> everywhere causes conflicts.</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- ❌ Duplicate 'pk' constraint name — ERROR!</span>
CONSTRAINT pk PRIMARY KEY (advertiserID),
CONSTRAINT pk PRIMARY KEY (publisherID);  -- ERROR!
<span class="sql-cmt">-- ✅ Unique descriptive names</span>
CONSTRAINT advertiser_pk          PRIMARY KEY (advertiserID),
CONSTRAINT publisher_pk           PRIMARY KEY (publisherID),
CONSTRAINT campaign_advertiserID_fk FOREIGN KEY (advertiserID)
  REFERENCES advertiser(advertiserID);</div>
  </div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'CREATE DATABASE & USE',
    subtitle: 'Create the database container and select it before creating tables.',
    practiceLesson: 28,
    tryButtons: [{label:'▶ Try CREATE TABLE', lessonIdx:29}],
    html: `
<div class="t-section">
  <div class="t-h2">Setup Sequence</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">CREATE DATABASE IF NOT EXISTS</span> adsphere;
<span class="sql-kw">USE</span> adsphere;
<span class="sql-kw">CREATE TABLE</span> advertiser ( ... );</div>
  </div>
  <div class="t-callout info">💡 In this playground, the database is already set up. These commands are for MySQL Workbench / exam DDL questions.</div>
</div>
<div class="t-section">
  <div class="t-h2">Table Creation Order Matters</div>
  <div class="t-code">
    <div class="t-code-body">1. advertiser      <span class="sql-cmt">-- no FKs (independent)</span>
2. publisher       <span class="sql-cmt">-- no FKs (independent)</span>
3. additionalCategory  <span class="sql-cmt">-- FK → advertiser</span>
4. campaign        <span class="sql-cmt">-- FK → advertiser</span>
5. bill            <span class="sql-cmt">-- FK → advertiser</span>
6. pubBill         <span class="sql-cmt">-- FK → bill AND publisher</span></div>
  </div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'CREATE TABLE & Data Types',
    subtitle: 'CREATE TABLE defines column names, data types, and constraints.',
    practiceLesson: 28,
    tryButtons: [{label:'▶ Try CREATE TABLE', lessonIdx:29}],
    html: `
<div class="t-section">
  <div class="t-h2">Core Data Types</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Type</th><th>Use for</th><th>AdSphere Example</th></tr>
      <tr><td>CHAR(n)</td><td>Fixed-length strings</td><td><code>advertiserID CHAR(4)</code></td></tr>
      <tr><td>VARCHAR(n)</td><td>Variable-length strings</td><td><code>advertiserName VARCHAR(30)</code></td></tr>
      <tr><td>INT / INTEGER</td><td>Whole numbers</td><td><code>budget INT</code></td></tr>
      <tr><td>DATE</td><td>Date only (YYYY-MM-DD)</td><td><code>startDate DATE</code></td></tr>
      <tr><td>DATETIME</td><td>Date + time</td><td><code>transferDatetime DATETIME</code></td></tr>
    </table>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">Full Example</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-kw">CREATE TABLE</span> campaign (
  campaignID   <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>)  <span class="sql-kw">NOT NULL</span>,
  startDate    <span class="sql-kw">DATE</span>,
  endDate      <span class="sql-kw">DATE</span>,
  budget       <span class="sql-kw">INTEGER</span>,
  strategyType <span class="sql-fn">CHAR</span>(<span class="sql-num">1</span>)  <span class="sql-kw">NOT NULL</span>,
  advertiserID <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>)  <span class="sql-kw">NOT NULL</span>,
  <span class="sql-kw">CONSTRAINT</span> campaign_pk     <span class="sql-kw">PRIMARY KEY</span> (campaignID),
  <span class="sql-kw">CONSTRAINT</span> campaign_adv_fk  <span class="sql-kw">FOREIGN KEY</span> (advertiserID)
    <span class="sql-kw">REFERENCES</span> advertiser(advertiserID)
);</div>
  </div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'INSERT INTO',
    subtitle: 'INSERT adds new rows. Match values to column order, or specify columns explicitly.',
    practiceLesson: 32,
    tryButtons: [{label:'▶ Try INSERT', lessonIdx:33}],
    html: `
<div class="t-section">
  <div class="t-h2">Two Forms of INSERT</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Full row (must match column definition order exactly):</span>
<span class="sql-kw">INSERT INTO</span> advertiser <span class="sql-kw">VALUES</span>
  (<span class="sql-str">'A017'</span>, <span class="sql-str">'Nike'</span>, <span class="sql-str">'Apparel'</span>, <span class="sql-str">'Sports Way'</span>, <span class="sql-str">'10001'</span>, <span class="sql-str">'USA'</span>, <span class="sql-str">'John Doe'</span>);
<span class="sql-cmt">-- Column-list INSERT (safer; order doesn't matter):</span>
<span class="sql-kw">INSERT INTO</span> advertiser (advertiserID, advertiserName, indCategory, country)
<span class="sql-kw">VALUES</span> (<span class="sql-str">'A017'</span>, <span class="sql-str">'Nike'</span>, <span class="sql-str">'Apparel'</span>, <span class="sql-str">'USA'</span>);</div>
  </div>
</div>
<div class="t-section">
  <div class="t-h2">FK Order for INSERT</div>
  <div class="t-callout danger">🔴 Parent rows must exist before child rows. Inserting a campaign for A099 fails if A099 doesn't exist in advertiser.</div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'UPDATE & DELETE',
    subtitle: 'UPDATE changes rows. DELETE removes them. Both need WHERE — without it you affect EVERY row.',
    practiceLesson: 33,
    tryButtons: [{label:'▶ Try UPDATE', lessonIdx:34}, {label:'▶ Try DELETE', lessonIdx:35}],
    html: `
<div class="t-section">
  <div class="t-h2">UPDATE & DELETE Syntax</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- ✅ UPDATE with WHERE — only changes one campaign</span>
<span class="sql-kw">UPDATE</span> campaign <span class="sql-kw">SET</span> budget = <span class="sql-num">30000</span> <span class="sql-kw">WHERE</span> campaignID = <span class="sql-str">'C008'</span>;
<span class="sql-cmt">-- ❌ No WHERE = changes EVERY campaign!</span>
<span class="sql-kw">UPDATE</span> campaign <span class="sql-kw">SET</span> budget = <span class="sql-num">30000</span>;

<span class="sql-cmt">-- ✅ DELETE with WHERE — only removes one advertiser</span>
<span class="sql-kw">DELETE FROM</span> advertiser <span class="sql-kw">WHERE</span> advertiserID = <span class="sql-str">'A017'</span>;
<span class="sql-cmt">-- ❌ No WHERE = deletes ALL advertisers!</span>
<span class="sql-kw">DELETE FROM</span> advertiser;</div>
  </div>
  <div class="t-callout danger">🔴 Always run SELECT first to confirm which rows will be affected before DELETE or UPDATE.</div>
</div>`
  },

  {
    tag: 'ddl', tagLabel: 'DDL',
    title: 'ALTER TABLE',
    subtitle: 'Modify a table structure without dropping and recreating it.',
    practiceLesson: 29,
    tryButtons: [{label:'▶ Try ALTER TABLE', lessonIdx:30}],
    html: `
<div class="t-section">
  <div class="t-h2">Common Operations</div>
  <div class="t-code">
    <div class="t-code-body"><span class="sql-cmt">-- Add a column:</span>
<span class="sql-kw">ALTER TABLE</span> campaign <span class="sql-kw">ADD COLUMN</span> notes <span class="sql-fn">TEXT</span>;
<span class="sql-cmt">-- Drop a column:</span>
<span class="sql-kw">ALTER TABLE</span> campaign <span class="sql-kw">DROP COLUMN</span> notes;
<span class="sql-cmt">-- Add FK after creation:</span>
<span class="sql-kw">ALTER TABLE</span> campaign
<span class="sql-kw">ADD CONSTRAINT</span> campaign_adv_fk
<span class="sql-kw">FOREIGN KEY</span> (advertiserID) <span class="sql-kw">REFERENCES</span> advertiser(advertiserID);</div>
  </div>
  <div class="t-callout info">💡 ALTER TABLE + ADD CONSTRAINT is the standard pattern for adding FKs after both tables already exist.</div>
</div>`
  },

  {
    tag: 'proc', tagLabel: 'Proc & Triggers',
    title: 'Stored Procedures',
    subtitle: 'A stored procedure is a named, saved block of SQL — like a function you define once and call repeatedly. Supported in MySQL 5+.',
    practiceLesson: 30,
    tryButtons: [{label:'▶ Try stored procedure', lessonIdx:31}],
    html: `
<div class="t-section">
  <div class="t-h2">Why Use Stored Procedures?</div>
  <ul class="t-rule-list">
    <li><strong>Isolation of business logic</strong> — rules live in the database, not scattered across application code</li>
    <li><strong>Reduced network traffic</strong> — one CALL instead of many SQL statements sent over the network</li>
    <li><strong>Reusability</strong> — any application can call the same procedure; global enforcement without duplicating code</li>
    <li><strong>Easier maintenance</strong> — change the procedure once, all callers benefit immediately</li>
    <li><strong>Better performance in client/server environments</strong> — logic runs on the database server</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Basic Syntax</div>
  <div class="t-code">
    <div class="t-code-header">Single-statement procedure — no delimiter change needed</div>
    <div class="t-code-body"><span class="sql-kw">CREATE PROCEDURE</span> GetAllCampaigns()
  <span class="sql-kw">SELECT</span> <span class="sql-kw">*</span> <span class="sql-kw">FROM</span> campaign;

<span class="sql-cmt">-- Invoke it (parentheses optional for no-param procedures):</span>
<span class="sql-kw">CALL</span> GetAllCampaigns();
<span class="sql-kw">CALL</span> GetAllCampaigns;  <span class="sql-cmt">-- also valid</span></div>
  </div>
  <div class="t-code">
    <div class="t-code-header">With an IN parameter — filter by input</div>
    <div class="t-code-body"><span class="sql-kw">CREATE PROCEDURE</span> GetCampaignsByAdvertiser(
    <span class="sql-kw">IN</span> p_id <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>)
)
  <span class="sql-kw">SELECT</span> campaignID, budget, strategyType
  <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> advertiserID = p_id;

<span class="sql-cmt">-- Call it — value 'A001' is passed as p_id:</span>
<span class="sql-kw">CALL</span> GetCampaignsByAdvertiser(<span class="sql-str">'A001'</span>);</div>
  </div>
  <div class="t-code">
    <div class="t-code-header">With an OUT parameter — return a value to the caller</div>
    <div class="t-code-body"><span class="sql-kw">CREATE PROCEDURE</span> GetCampaignCount(
    <span class="sql-kw">IN</span>  p_id   <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>),
    <span class="sql-kw">OUT</span> total  <span class="sql-fn">INT</span>
)
  <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>) <span class="sql-kw">INTO</span> total
  <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> advertiserID = p_id;

<span class="sql-cmt">-- @total is a user-defined variable (lives outside the procedure):</span>
<span class="sql-kw">CALL</span> GetCampaignCount(<span class="sql-str">'A001'</span>, @total);
<span class="sql-kw">SELECT</span> @total;  <span class="sql-cmt">-- → number of campaigns for A001</span></div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Multi-statement procedure (needs BEGIN...END and delimiter change)</div>
    <div class="t-code-body"><span class="sql-kw">DELIMITER</span> $$
<span class="sql-kw">CREATE PROCEDURE</span> GetAdvertiserSummary(
    <span class="sql-kw">IN</span>  p_id        <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>),
    <span class="sql-kw">OUT</span> totalSpend  <span class="sql-fn">INT</span>
)
<span class="sql-kw">BEGIN</span>
  <span class="sql-kw">DECLARE</span> campaignCount <span class="sql-fn">INT</span>;
  <span class="sql-kw">SELECT</span> <span class="sql-fn">COUNT</span>(<span class="sql-kw">*</span>) <span class="sql-kw">INTO</span> campaignCount <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> advertiserID <span class="sql-kw">=</span> p_id;
  <span class="sql-kw">SELECT</span> <span class="sql-fn">SUM</span>(budget)  <span class="sql-kw">INTO</span> totalSpend  <span class="sql-kw">FROM</span> campaign <span class="sql-kw">WHERE</span> advertiserID <span class="sql-kw">=</span> p_id;
  <span class="sql-kw">SELECT</span> campaignCount <span class="sql-kw">AS</span> campaigns, totalSpend <span class="sql-kw">AS</span> total_budget;
<span class="sql-kw">END</span>$$
<span class="sql-kw">DELIMITER</span> ;

<span class="sql-kw">CALL</span> GetAdvertiserSummary(<span class="sql-str">'A001'</span>, @spend);
<span class="sql-kw">SELECT</span> @spend;</div>
  </div>
  <div class="t-callout warn">⚠️ <strong>Why DELIMITER $$?</strong> MySQL Workbench uses <code>;</code> as its statement separator. If your procedure body contains internal <code>;</code> statements, the editor splits the procedure at each one. Changing the delimiter to <code>$$</code> lets the entire body be sent as one unit. Remember to change it back to <code>;</code> after.</div>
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
  <div class="t-callout info">💡 <strong>Every OUT/INOUT parameter needs a matching @variable when calling.</strong> <code>CALL proc('A001', @total)</code> — the <code>@total</code> captures the output and can be read with <code>SELECT @total</code> afterwards.</div>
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
    <div class="t-code-header">Three ways to assign a variable</div>
    <div class="t-code-body"><span class="sql-cmt">-- Method 1: assign a constant</span>
<span class="sql-kw">SET</span> counter = <span class="sql-num">0</span>;

<span class="sql-cmt">-- Method 2: assign the result of a SELECT (must return exactly one value)</span>
<span class="sql-kw">SET</span> maxBudget = (<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(budget) <span class="sql-kw">FROM</span> campaign);

<span class="sql-cmt">-- Method 3: SELECT ... INTO (equivalent to Method 2, more readable)</span>
<span class="sql-kw">SELECT</span> <span class="sql-fn">MAX</span>(budget) <span class="sql-kw">INTO</span> maxBudget <span class="sql-kw">FROM</span> campaign;</div>
  </div>
  <div class="t-callout danger">❌ <strong>Never name a local variable the same as a column name.</strong> MySQL will silently prefer the column, causing subtle bugs that are very hard to trace. Prefix local variables with <code>v_</code> or <code>p_</code> to avoid this.</div>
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

<span class="sql-cmt">-- WHILE loop:</span>
<span class="sql-kw">WHILE</span> counter &lt; limit <span class="sql-kw">DO</span>
  statements;
  <span class="sql-kw">SET</span> counter = counter + <span class="sql-num">1</span>;
<span class="sql-kw">END WHILE</span>;</div>
  </div>
</div>`
  },

  {
    tag: 'proc', tagLabel: 'Proc & Triggers',
    title: 'Triggers',
    subtitle: 'A trigger is a database object that fires automatically when a specific change (INSERT, UPDATE, DELETE) occurs on a table. You never call a trigger — it calls itself.',
    practiceLesson: 31,
    tryButtons: [{label:'▶ Try trigger', lessonIdx:32}],
    html: `
<div class="t-section">
  <div class="t-h2">Why Use Triggers?</div>
  <ul class="t-rule-list">
    <li><strong>Enforce business rules globally</strong> — e.g. an advertiser's campaign budget cannot go negative. Applied to all applications using the database automatically.</li>
    <li><strong>Validate input data</strong> — e.g. reject an INSERT if a campaign's endDate is before its startDate</li>
    <li><strong>Keep an audit trail</strong> — e.g. log every budget change with a timestamp, without relying on application code</li>
    <li><strong>Generate derived values</strong> — auto-update a summary column whenever source data changes</li>
    <li><strong>Faster application development</strong> — no need to code the same rule in every application that touches the database</li>
  </ul>
</div>

<div class="t-section">
  <div class="t-h2">Trigger Syntax</div>
  <p class="t-p">Format: <code>trigger_time trigger_event ON table_name FOR EACH ROW</code></p>
  <div class="t-callout info">💡 <strong>Naming convention:</strong> Use <code>trigger_time + table_name + trigger_event</code> — e.g. <code>before_campaign_insert</code>, <code>after_campaign_update</code>. Makes trigger purpose obvious at a glance.</div>
  <div class="t-code">
    <div class="t-code-header">Example 1 — BEFORE INSERT to enforce a business rule</div>
    <div class="t-code-body"><span class="sql-kw">DELIMITER</span> $$
<span class="sql-kw">CREATE TRIGGER</span> before_campaign_insert
  <span class="sql-kw">BEFORE INSERT ON</span> campaign <span class="sql-kw">FOR EACH ROW</span>
<span class="sql-kw">BEGIN</span>
  <span class="sql-kw">IF</span> NEW.budget &lt;= <span class="sql-num">0</span> <span class="sql-kw">THEN</span>
    <span class="sql-kw">SIGNAL</span> sqlstate <span class="sql-str">'45000'</span>
      <span class="sql-kw">SET</span> message_text <span class="sql-kw">=</span> <span class="sql-str">'Trigger Error: campaign budget must be positive'</span>;
  <span class="sql-kw">END IF</span>;
<span class="sql-kw">END</span>$$
<span class="sql-kw">DELIMITER</span> ;</div>
  </div>
  <div class="t-code">
    <div class="t-code-header">Example 2 — AFTER UPDATE to keep an audit trail</div>
    <div class="t-code-body"><span class="sql-cmt">-- First create the log table:</span>
<span class="sql-kw">CREATE TABLE</span> budget_audit (
  campaignID <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>), advertiserID <span class="sql-fn">CHAR</span>(<span class="sql-num">4</span>),
  oldBudget <span class="sql-fn">INT</span>, newBudget <span class="sql-fn">INT</span>, changedAt <span class="sql-fn">DATETIME</span>
);

<span class="sql-kw">DELIMITER</span> $$
<span class="sql-kw">CREATE TRIGGER</span> after_campaign_update
  <span class="sql-kw">AFTER UPDATE ON</span> campaign <span class="sql-kw">FOR EACH ROW</span>
<span class="sql-kw">INSERT INTO</span> budget_audit <span class="sql-kw">VALUES</span> (
  OLD.campaignID, OLD.advertiserID, OLD.budget, NEW.budget, <span class="sql-fn">CURRENT_TIMESTAMP</span>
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
      <p style="font-size:12px;color:var(--muted);line-height:1.6">Runs after the data change succeeds. Use to <strong>log changes or update summary tables</strong>. The change has already happened — you cannot block it here.</p>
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
    practiceLesson: 30,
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
        <li>The operation is initiated by a user action (e.g. generate spend report for A001)</li>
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
  <div class="t-h2">AdSphere Decision Guide</div>
  <div class="t-table-wrap">
    <table class="t-mini-table">
      <tr><th>Scenario</th><th>Use</th></tr>
      <tr><td>Log every campaign budget change with a timestamp</td><td style="color:var(--orange)">Trigger (AFTER UPDATE)</td></tr>
      <tr><td>Generate spend report for any given advertiser</td><td style="color:var(--accent)">Stored Procedure (IN param)</td></tr>
      <tr><td>Prevent a campaign from being inserted with budget ≤ 0</td><td style="color:var(--orange)">Trigger (BEFORE INSERT)</td></tr>
      <tr><td>Count campaigns + bills for an advertiser together</td><td style="color:var(--accent)">Stored Procedure (OUT param)</td></tr>
      <tr><td>Auto-record deleted campaigns in an archive table</td><td style="color:var(--orange)">Trigger (AFTER DELETE)</td></tr>
    </table>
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
  }

];

export const PRACTICE_QUESTIONS = [

  // ── 🟢 BASIC SQL ─────────────────────────────────────────────────────────────
  { cat: '🟢 Basic SQL', q: `Add a new advertiser: ID = 'A017', Name = 'Nike', Industry = 'Apparel', Country = 'USA', ContactPerson = 'John Doe'. Leave street and zip as NULL.`,
    sol: `INSERT INTO advertiser (advertiserID, advertiserName, indCategory, country, contactPersonName)
VALUES ('A017', 'Nike', 'Apparel', 'USA', 'John Doe');
SELECT * FROM advertiser WHERE advertiserID = 'A017';` },

  { cat: '🟢 Basic SQL', q: `Remove the advertiser with advertiserID = 'A017' from the advertiser table.`,
    sol: `-- Re-add if needed:
INSERT INTO advertiser (advertiserID, advertiserName, indCategory, country, contactPersonName)
VALUES ('A017', 'Nike', 'Apparel', 'USA', 'John Doe');
DELETE FROM advertiser WHERE advertiserID = 'A017';
SELECT * FROM advertiser WHERE advertiserID = 'A017';` },

  { cat: '🟢 Basic SQL', q: `Change the budget of campaign C008 to 15000.`,
    sol: `UPDATE campaign SET budget = 15000 WHERE campaignID = 'C008';
SELECT campaignID, budget FROM campaign WHERE campaignID = 'C008';` },

  { cat: '🟢 Basic SQL', q: `Return the advertiserName of all advertisers from country 'Singapore'.`,
    sol: `SELECT advertiserName FROM advertiser WHERE country = 'Singapore';` },

  { cat: '🟢 Basic SQL', q: `Return the name of all publishers whose name contains the word 'Ad'.`,
    sol: `SELECT name FROM publisher WHERE name LIKE '%Ad%';` },

  { cat: '🟢 Basic SQL', q: `Find all campaigns that started in the year 2026. List campaignID, startDate, and advertiserID.`,
    sol: `SELECT campaignID, startDate, advertiserID FROM campaign
WHERE EXTRACT(year FROM startDate) = 2026;` },

  { cat: '🟢 Basic SQL', q: `Return the total number of DISTINCT countries from which advertisers come.`,
    sol: `-- COUNT(DISTINCT country) counts each unique country once.
-- Without DISTINCT, countries like 'China' would be counted multiple times.
SELECT COUNT(DISTINCT country) AS unique_countries FROM advertiser;` },

  { cat: '🟢 Basic SQL', q: `Return advertiserID and advertiserName of all advertisers whose primary industry category is 'Phone'.`,
    sol: `SELECT advertiserID, advertiserName FROM advertiser WHERE indCategory = 'Phone';` },

  { cat: '🟢 Basic SQL', q: `Return advertiserName of all advertisers whose name starts with the letter 'S'.`,
    sol: `SELECT advertiserName FROM advertiser WHERE advertiserName LIKE 'S%';` },

  { cat: '🟢 Basic SQL', q: `Return campaignID and budget of all campaigns with budget less than 15000.`,
    sol: `SELECT campaignID, budget FROM campaign WHERE budget < 15000;` },

  { cat: '🟢 Basic SQL', q: `Find the lowest campaign budget across all campaigns run by advertiser A001.`,
    sol: `SELECT MIN(budget) AS lowest_budget FROM campaign WHERE advertiserID = 'A001';` },

  { cat: '🟢 Basic SQL', q: `Return the number of campaigns that use Mass Media strategy (strategyType = 'M').`,
    sol: `SELECT COUNT(*) AS mass_campaigns FROM campaign WHERE strategyType = 'M';` },

  { cat: '🟢 Basic SQL', q: `List campaignID and startDate for all campaigns that started in the month of January (any year). Include only Mass Media campaigns.`,
    sol: `SELECT campaignID, startDate FROM campaign
WHERE EXTRACT(month FROM startDate) = 1
  AND strategyType = 'M';` },

  { cat: '🟢 Basic SQL', q: `Return the average and total budget across all campaigns, rounded to the nearest whole number.`,
    sol: `SELECT ROUND(AVG(budget), 0) AS avg_budget,
       SUM(budget) AS total_budget
FROM campaign;` },

  { cat: '🟢 Basic SQL', q: `List all unique combinations of strategyType and advertiserID in the campaign table, ordered by advertiserID.`,
    sol: `SELECT DISTINCT strategyType, advertiserID FROM campaign
ORDER BY advertiserID;` },

  // ── 🟡 Aggregates ─────────────────────────────────────────────────────────────────
  { cat: '🟡 Aggregates', q: `For each advertiser, count the number of campaigns they have. Show advertiserID and campaign count. Order by count descending.`,
    sol: `SELECT advertiserID, COUNT(*) AS num_campaigns
FROM campaign
GROUP BY advertiserID
ORDER BY num_campaigns DESC;` },

  { cat: '🟡 Aggregates', q: `For each advertiser, calculate the total budget of their campaigns. Only show advertisers whose total budget exceeds 50,000.`,
    sol: `SELECT advertiserID, SUM(budget) AS total_budget
FROM campaign
GROUP BY advertiserID
HAVING total_budget > 50000
ORDER BY total_budget DESC;` },

  { cat: '🟡 Aggregates', q: `For each advertiser, list the number of Mass Media (M) campaigns and the number of Contextual (C) campaigns in two separate columns.`,
    sol: `SELECT advertiserID,
       COUNT(IF(strategyType = 'M', 1, NULL)) AS mass_campaigns,
       COUNT(IF(strategyType = 'C', 1, NULL)) AS contextual_campaigns
FROM campaign
GROUP BY advertiserID
ORDER BY advertiserID;` },

  { cat: '🟡 Aggregates', q: `Find all advertisers who have more than 3 campaigns in the campaign table.`,
    sol: `SELECT advertiserID, COUNT(*) AS num_campaigns
FROM campaign
GROUP BY advertiserID
HAVING num_campaigns > 3;` },

  { cat: '🟡 Aggregates', q: `For each advertiser that has at least one unpaid bill (dateOfPayment IS NULL), count the number of unpaid bills. Order by unpaid count descending.`,
    sol: `SELECT advertiserID, COUNT(*) AS unpaid_bills
FROM bill
WHERE dateOfPayment IS NULL
GROUP BY advertiserID
ORDER BY unpaid_bills DESC;` },

  { cat: '🟡 Aggregates', q: `For each advertiser, show the total bills, number of paid bills, and number of unpaid bills. Use conditional counting.`,
    sol: `SELECT advertiserID,
       COUNT(*) AS total_bills,
       COUNT(dateOfPayment) AS paid_bills,
       COUNT(*) - COUNT(dateOfPayment) AS unpaid_bills
FROM bill
GROUP BY advertiserID
ORDER BY unpaid_bills DESC;` },

  { cat: '🟡 Aggregates', q: `For each advertiser, count the number of campaigns they have. Only show advertisers with MORE campaigns than the average advertiser has. Show advertiserID and campaign count.`,
    sol: `SELECT advertiserID, COUNT(*) AS num_campaigns
FROM campaign
GROUP BY advertiserID
HAVING num_campaigns > (
  SELECT AVG(n) FROM (
    SELECT COUNT(*) AS n FROM campaign GROUP BY advertiserID
  )
);` },

  { cat: '🟡 Aggregates', q: `For each advertiser, list the number of Mass Media (M) campaigns, the number of Contextual (C) campaigns, and the total budget split between each type. Show advertiserID, mass_count, contextual_count, mass_budget, contextual_budget.`,
    sol: `SELECT advertiserID,
       COUNT(IF(strategyType = 'M', 1, NULL)) AS mass_count,
       COUNT(IF(strategyType = 'C', 1, NULL)) AS contextual_count,
       SUM(IF(strategyType = 'M', budget, 0))    AS mass_budget,
       SUM(IF(strategyType = 'C', budget, 0))    AS contextual_budget
FROM campaign
GROUP BY advertiserID
ORDER BY advertiserID;` },

  { cat: '🟡 Aggregates', q: `For each advertiser, show total bills, number of paid bills, and number of unpaid bills using conditional counting. Only include advertisers who have at least one unpaid bill.`,
    sol: `SELECT advertiserID,
       COUNT(*) AS total_bills,
       COUNT(dateOfPayment) AS paid_bills,
       COUNT(*) - COUNT(dateOfPayment) AS unpaid_bills
FROM bill
GROUP BY advertiserID
HAVING unpaid_bills > 0
ORDER BY unpaid_bills DESC;` },

  { cat: '🟡 Aggregates', q: `For each country, show the number of advertisers and the average budget of their campaigns. Include only countries with more than 1 advertiser. Order by average budget descending.`,
    sol: `SELECT a.country,
       COUNT(DISTINCT a.advertiserID) AS num_advertisers,
       ROUND(AVG(c.budget), 0) AS avg_campaign_budget
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.country
HAVING num_advertisers > 1
ORDER BY avg_campaign_budget DESC;` },

  { cat: '🟡 Aggregates', q: `Return each publisher's name, total number of billing transactions, and the number of DISTINCT advertisers they served. Only include publishers with at least 5 transactions. Order by transaction count descending.`,
    sol: `SELECT p.name AS publisher_name,
       COUNT(*) AS transactions,
       COUNT(DISTINCT pb.advertiserID) AS distinct_advertisers
FROM publisher p
JOIN pubBill pb ON p.publisherID = pb.publisherID
GROUP BY p.publisherID, p.name
HAVING transactions >= 5
ORDER BY transactions DESC;` },

  { cat: '🟡 Aggregates', q: `[💡 ONLY logic] Return the advertiserID of advertisers who have run ONLY Mass Media campaigns (no Contextual campaigns at all). Do NOT pre-filter with WHERE — use HAVING on the full campaign set.`,
    sol: `-- ❌ Wrong: WHERE pre-filters, so every remaining advertiser trivially has only 'M'
-- SELECT advertiserID FROM campaign WHERE strategyType='M' GROUP BY advertiserID HAVING COUNT(DISTINCT strategyType)=1

-- ✅ Correct: keep all rows, let HAVING check the full count per advertiser
SELECT advertiserID FROM campaign
GROUP BY advertiserID
HAVING COUNT(DISTINCT strategyType) = 1
  AND MAX(strategyType) = 'M';` },

  { cat: '🟡 Aggregates', q: `List each campaign with a budget tier label: 'Premium' for budget ≥ 35000, 'Standard' for ≥ 20000, 'Economy' otherwise. Show campaignID, advertiserID, budget, and tier. Order by budget descending.`,
    sol: `SELECT campaignID, advertiserID, budget,
       CASE
         WHEN budget >= 35000 THEN 'Premium'
         WHEN budget >= 20000 THEN 'Standard'
         ELSE 'Economy'
       END AS budget_tier
FROM campaign
ORDER BY budget DESC;` },

  // ── 🔵 Joins & Pairs ─────────────────────────────────────────────────────────
  { cat: '🔵 Joins & Pairs', q: `List the advertiserName and campaignID for all campaigns. Include only advertisers who have at least one campaign.`,
    sol: `SELECT a.advertiserName, c.campaignID
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
ORDER BY a.advertiserName;` },

  { cat: '🔵 Joins & Pairs', q: `List all advertisers and their campaigns, including advertisers who have NO campaigns at all.`,
    sol: `SELECT a.advertiserID, a.advertiserName, c.campaignID
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID
ORDER BY a.advertiserID;` },

  { cat: '🔵 Joins & Pairs', q: `Find all advertisers who have NO campaigns. Show advertiserID and advertiserName.`,
    sol: `SELECT a.advertiserID, a.advertiserName
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID
WHERE c.advertiserID IS NULL;` },

  { cat: '🔵 Joins & Pairs', q: `For each bill, list the advertiserName, billDate, and all publisher names involved. Order by advertiserName and billDate.`,
    sol: `SELECT a.advertiserName, b.billDate, p.name AS publisher
FROM advertiser a
JOIN bill b ON a.advertiserID = b.advertiserID
JOIN pubBill pb ON b.advertiserID = pb.advertiserID
              AND b.billDate = pb.billDate
JOIN publisher p ON pb.publisherID = p.publisherID
ORDER BY a.advertiserName, b.billDate
LIMIT 30;` },

  { cat: '🔵 Joins & Pairs', q: `For each country, count the total number of campaigns run by advertisers from that country. Show country and campaign count, ordered by count descending.`,
    sol: `SELECT a.country, COUNT(c.campaignID) AS num_campaigns
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.country
ORDER BY num_campaigns DESC;` },

  { cat: '🔵 Joins & Pairs', q: `Find pairs of campaigns belonging to the same advertiser but with different strategy types. Show campaignID pairs and the advertiserID.`,
    sol: `SELECT c1.campaignID AS campaign1, c2.campaignID AS campaign2,
       c1.advertiserID
FROM campaign c1, campaign c2
WHERE c1.advertiserID = c2.advertiserID
  AND c1.strategyType != c2.strategyType
  AND c1.campaignID < c2.campaignID
ORDER BY c1.advertiserID;` },

  { cat: '🔵 Joins & Pairs', q: `For each publisher, count how many distinct advertisers they have served (appeared in pubBill). Order by count descending.`,
    sol: `SELECT p.name AS publisher_name,
       COUNT(DISTINCT pb.advertiserID) AS num_advertisers_served
FROM publisher p
JOIN pubBill pb ON p.publisherID = pb.publisherID
GROUP BY p.publisherID, p.name
ORDER BY num_advertisers_served DESC;` },

  { cat: '🔵 Joins & Pairs', q: `List all advertisers (showing name and country) together with all publishers (showing name and 'Publisher' as type) in one unified result set.`,
    sol: `SELECT advertiserName AS entity_name, country, 'Advertiser' AS type
FROM advertiser
UNION ALL
SELECT name, NULL, 'Publisher'
FROM publisher
ORDER BY type, entity_name;` },

  { cat: '🔵 Joins & Pairs', q: `[Not-Equal Join] Find every pair of DIFFERENT advertisers from the SAME country. Show ADV1, ADV2, and country. Avoid reversed duplicates (use <).`,
    sol: `SELECT a1.advertiserName AS adv1, a2.advertiserName AS adv2, a1.country
FROM advertiser a1, advertiser a2
WHERE a1.country = a2.country
  AND a1.advertiserID < a2.advertiserID
ORDER BY a1.country, a1.advertiserName;` },

  { cat: '🔵 Joins & Pairs', q: `[Not-Equal Join] Find pairs of publishers who served the SAME advertiser (appear together in pubBill for the same advertiser). Return PUB1, PUB2, and the advertiserID. Avoid duplicate pairs.`,
    sol: `SELECT pb1.publisherID AS pub1, pb2.publisherID AS pub2, pb1.advertiserID
FROM pubBill pb1, pubBill pb2
WHERE pb1.advertiserID = pb2.advertiserID
  AND pb1.publisherID < pb2.publisherID
ORDER BY pb1.advertiserID;` },

  { cat: '🔵 Joins & Pairs', q: `[💡 CTE] Find pairs of advertisers who share at least one publisher (both appear in pubBill with the same publisherID). Show ADV1, ADV2, and the shared publisher name. No duplicate pairs.`,
    sol: `WITH adv_publishers AS (
  SELECT a.advertiserID, a.advertiserName, pb.publisherID, p.name AS publisherName
  FROM advertiser a
  JOIN bill b         ON a.advertiserID = b.advertiserID
  JOIN pubBill pb     ON b.advertiserID = pb.advertiserID AND b.billDate = pb.billDate
  JOIN publisher p    ON pb.publisherID = p.publisherID
)
SELECT ap1.advertiserName AS adv1,
       ap2.advertiserName AS adv2,
       ap1.publisherName  AS shared_publisher
FROM adv_publishers ap1
JOIN adv_publishers ap2
  ON  ap1.publisherID  = ap2.publisherID
  AND ap1.advertiserID < ap2.advertiserID
ORDER BY ap1.publisherName;
-- CTE used twice: once per side of the self-join` },

  // ── 🔴 Subqueries ─────────────────────────────────────────────────────────────
  { cat: '🔴 Subqueries', q: `Return the advertiserName and country of all advertisers who have at least one campaign with budget ABOVE the overall average campaign budget.`,
    sol: `SELECT DISTINCT a.advertiserName, a.country
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
WHERE c.budget > (SELECT AVG(budget) FROM campaign);` },

  { cat: '🔴 Subqueries', q: `Return the campaignID, advertiserID, and budget of campaigns whose budget is strictly above the average budget of ALL campaigns run by the SAME advertiser. (Use a correlated subquery.)`,
    sol: `SELECT c.campaignID, c.advertiserID, c.budget
FROM campaign c
WHERE c.budget > (
  SELECT AVG(budget) FROM campaign
  WHERE advertiserID = c.advertiserID
)
ORDER BY c.advertiserID, c.budget DESC;` },

  { cat: '🔴 Subqueries', q: `Return advertiserID and advertiserName of advertisers who have NO bills at all in the bill table. Use NOT IN.`,
    sol: `SELECT advertiserID, advertiserName
FROM advertiser
WHERE advertiserID NOT IN (
  SELECT advertiserID FROM bill
);
-- NOT IN checks the advertiserID does not appear anywhere in the bill table.
-- ⚠️ NULL trap: if bill.advertiserID ever contains a NULL, NOT IN returns no rows.
-- Safe here because advertiserID is a primary/foreign key and cannot be NULL.` },

  { cat: '🔴 Subqueries', q: `Return the publisher(s) with the most billing transactions overall. Handle ties — return all tied publishers. Show publisher name and transaction count.`,
    sol: `SELECT p.name AS publisher_name, COUNT(*) AS transactions
FROM publisher p
JOIN pubBill pb ON p.publisherID = pb.publisherID
GROUP BY p.publisherID, p.name
HAVING transactions = (
  SELECT MAX(cnt) FROM (
    SELECT COUNT(*) AS cnt FROM pubBill GROUP BY publisherID
  ) AS t
);` },

  { cat: '🔴 Subqueries', q: `Return advertiserID of advertisers who worked with MORE DISTINCT publishers than the average number of distinct publishers per advertiser.`,
    sol: `SELECT advertiserID, COUNT(DISTINCT publisherID) AS num_publishers
FROM pubBill
GROUP BY advertiserID
HAVING num_publishers > (
  SELECT AVG(n) FROM (
    SELECT COUNT(DISTINCT publisherID) AS n
    FROM pubBill GROUP BY advertiserID
  )
);` },

  { cat: '🔴 Subqueries', q: `For each advertiser that has bills, return their advertiserName and the number of bills where the bill was paid MORE THAN 5 days after it was issued (dateOfPayment - billDate > 5 days).`,
    sol: `SELECT a.advertiserName,
       COUNT(*) AS slow_paid_bills
FROM advertiser a
JOIN bill b ON a.advertiserID = b.advertiserID
WHERE b.dateOfPayment IS NOT NULL
  AND DATEDIFF(b.dateOfPayment, b.billDate) > 5
GROUP BY a.advertiserID, a.advertiserName
ORDER BY slow_paid_bills DESC;` },

  // ── 📋 CTEs ───────────────────────────────────────────────────────────────────
  { cat: '📋 CTEs', q: `[💡 CTE used twice] Return advertiserID, advertiserName and total campaign budget for the advertiser(s) with the HIGHEST total spend. Handle ties.`,
    sol: `WITH spend AS (
  SELECT advertiserID, SUM(budget) AS total
  FROM campaign GROUP BY advertiserID
)
SELECT a.advertiserName, s.total
FROM advertiser a JOIN spend s ON a.advertiserID = s.advertiserID
WHERE s.total = (SELECT MAX(total) FROM spend);
-- CTE used twice: once in the JOIN, once in the WHERE subquery` },

  { cat: '📋 CTEs', q: `[💡 CTE used twice] For each advertiser, compute their total campaign spend. Then return only those whose total spend is ABOVE the average total spend across all advertisers. Show advertiserName and total_spend.`,
    sol: `WITH spend AS (
  SELECT advertiserID, SUM(budget) AS total_spend
  FROM campaign GROUP BY advertiserID
)
SELECT a.advertiserName, s.total_spend
FROM advertiser a JOIN spend s ON a.advertiserID = s.advertiserID
WHERE s.total_spend > (SELECT AVG(total_spend) FROM spend);
-- CTE computed once, referenced twice (join + AVG subquery)` },

  { cat: '📋 CTEs', q: `[💡 Chained CTEs] For each advertiser, compute their total spend (CTE 1: spend). Then for each advertiser, compute how many DISTINCT publishers they used (CTE 2: pub_reach). Return advertiserName, total_spend, and distinct_publishers for all advertisers who have both a campaign and a bill.`,
    sol: `WITH spend AS (
  SELECT advertiserID, SUM(budget) AS total_spend
  FROM campaign GROUP BY advertiserID
),
pub_reach AS (
  SELECT advertiserID, COUNT(DISTINCT publisherID) AS distinct_publishers
  FROM pubBill GROUP BY advertiserID
)
SELECT a.advertiserName, s.total_spend, pr.distinct_publishers
FROM advertiser a
JOIN spend    s  ON a.advertiserID = s.advertiserID
JOIN pub_reach pr ON a.advertiserID = pr.advertiserID
ORDER BY s.total_spend DESC;` },

  { cat: '📋 CTEs', q: `[💡 CTE used twice as self-join] Find pairs of advertisers who have the same number of campaigns. Return ADV1, ADV2 and the shared campaign count. Avoid duplicate pairs.`,
    sol: `WITH counts AS (
  SELECT advertiserID, COUNT(*) AS num_campaigns
  FROM campaign GROUP BY advertiserID
)
SELECT a1.advertiserID AS adv1, a2.advertiserID AS adv2, c1.num_campaigns
FROM counts c1, counts c2
JOIN advertiser a1 ON c1.advertiserID = a1.advertiserID
JOIN advertiser a2 ON c2.advertiserID = a2.advertiserID
WHERE c1.num_campaigns = c2.num_campaigns
  AND c1.advertiserID < c2.advertiserID;
-- CTE used twice as c1 and c2 — key reason to use CTE here` },

  { cat: '📋 CTEs', q: `[💡 CTE] Return ALL advertisers together with their total campaign budget. Advertisers with no campaigns should show 0. Order by total_budget descending.`,
    sol: `WITH spend AS (
  SELECT advertiserID, SUM(budget) AS total_budget
  FROM campaign GROUP BY advertiserID
)
SELECT a.advertiserName,
  COALESCE(s.total_budget, 0) AS total_budget
FROM advertiser a
LEFT JOIN spend s ON a.advertiserID = s.advertiserID
ORDER BY total_budget DESC;
-- LEFT JOIN preserves advertisers with no campaigns; COALESCE turns NULL → 0` },

  { cat: '📋 CTEs', q: `[💡 CTE] For each advertiser, compute the number of unpaid bills (dateOfPayment IS NULL). Return advertiserName and unpaid_count. Only show advertisers with at least one unpaid bill. (Hint: compute unpaid counts as a CTE, then JOIN back to advertiser for the name.)`,
    sol: `WITH unpaid AS (
  SELECT advertiserID, COUNT(*) AS unpaid_count
  FROM bill
  WHERE dateOfPayment IS NULL
  GROUP BY advertiserID
)
SELECT a.advertiserName, u.unpaid_count
FROM advertiser a
JOIN unpaid u ON a.advertiserID = u.advertiserID
ORDER BY u.unpaid_count DESC;` },

  // ── ⚗️ Relational Division ───────────────────────────────────────────────────
  { cat: '⚗️ Relational Division', q: `Find all advertisers who have worked with ALL publishers in the set {Google AdSense (P0001), Amazon (P0004)}. (Advertisers who appear with BOTH.)`,
    sol: `SELECT pb.advertiserID
FROM pubBill pb
WHERE pb.publisherID IN ('P0001', 'P0004')
GROUP BY pb.advertiserID
HAVING COUNT(DISTINCT pb.publisherID) = 2;
-- Must equal the target set size (2)` },

  { cat: '⚗️ Relational Division', q: `Find advertisers who have used EVERY strategy type that exists in the campaign table. (i.e., they've used all strategy types.)`,
    sol: `SELECT advertiserID FROM campaign
GROUP BY advertiserID
HAVING COUNT(DISTINCT strategyType) = (
  SELECT COUNT(DISTINCT strategyType) FROM campaign
);` },

  { cat: '⚗️ Relational Division', q: `Return advertiserID of advertisers who have been billed by ALL publishers that advertiser A001 has ever used.`,
    sol: `-- Count distinct publishers per advertiser that overlap with A001's publishers.
-- Must equal the number of distinct publishers A001 used.
SELECT advertiserID
FROM pubBill
WHERE publisherID IN (
  SELECT DISTINCT publisherID FROM pubBill WHERE advertiserID = 'A001'
)
GROUP BY advertiserID
HAVING COUNT(DISTINCT publisherID) = (
  SELECT COUNT(DISTINCT publisherID) FROM pubBill WHERE advertiserID = 'A001'
);` },

  { cat: '⚗️ Relational Division', q: `Find pairs of advertisers who have worked with EXACTLY the same set of publishers (same publishers, no more, no fewer). Return ADV1 and ADV2. Avoid duplicate pairs (ADV1 < ADV2).`,
    sol: `SELECT pb1.advertiserID AS adv1, pb2.advertiserID AS adv2
FROM pubBill pb1
JOIN pubBill pb2
  ON pb1.publisherID = pb2.publisherID AND pb1.advertiserID < pb2.advertiserID
GROUP BY pb1.advertiserID, pb2.advertiserID
HAVING COUNT(DISTINCT pb1.publisherID)
     = (SELECT COUNT(DISTINCT publisherID) FROM pubBill WHERE advertiserID = pb1.advertiserID)
   AND COUNT(DISTINCT pb1.publisherID)
     = (SELECT COUNT(DISTINCT publisherID) FROM pubBill WHERE advertiserID = pb2.advertiserID);` },

  // ── 🎨 Output & Conditionals ─────────────────────────────────────────────────
  { cat: '🎨 Output & Conditionals', q: `For each campaign, show the strategyType as a readable label: 'M' → 'Mass Media', 'C' → 'Contextual'. Use CASE WHEN.`,
    sol: `SELECT campaignID, advertiserID, budget,
       CASE strategyType
         WHEN 'M' THEN 'Mass Media'
         WHEN 'C' THEN 'Contextual'
         ELSE 'Unknown'
       END AS strategy_label
FROM campaign
ORDER BY strategyType, budget DESC;` },

  { cat: '🎨 Output & Conditionals', q: `For each bill, show 'PAID' if dateOfPayment is not NULL, and 'UNPAID' if it is NULL. Show advertiserID, billDate, and payment_status.`,
    sol: `SELECT advertiserID, billDate,
       IF(dateOfPayment IS NOT NULL, 'PAID', 'UNPAID') AS payment_status
FROM bill
ORDER BY advertiserID, billDate;` },

  { cat: '🎨 Output & Conditionals', q: `For each advertiser, show the number of campaigns with budget ≥ 25000 (high_budget) and budget < 25000 (low_budget) using IF() inside COUNT. Include all advertisers with at least one campaign.`,
    sol: `SELECT advertiserID,
       COUNT(IF(budget >= 25000, 1, NULL)) AS high_budget,
       COUNT(IF(budget < 25000, 1, NULL)) AS low_budget
FROM campaign
GROUP BY advertiserID
ORDER BY advertiserID;` },

  { cat: '🎨 Output & Conditionals', q: `Produce a combined list of all entities in the database — both advertisers and publishers. Show a TYPE column ('Advertiser' or 'Publisher') and their name. Order by name.`,
    sol: `SELECT advertiserName AS name, 'Advertiser' AS type FROM advertiser
UNION
SELECT name, 'Publisher' AS type FROM publisher
ORDER BY name;` },

  { cat: '🎨 Output & Conditionals', q: `[💡 CTE] For each advertiser, label their payment behaviour: 'Reliable' if ALL bills are paid (no NULLs), 'Partial' if some are paid and some unpaid, 'No Bills' if they have no bills at all. Show advertiserName and label.`,
    sol: `WITH bill_summary AS (
  SELECT advertiserID,
    COUNT(*) AS total,
    COUNT(dateOfPayment) AS paid
  FROM bill GROUP BY advertiserID
)
SELECT a.advertiserName,
  CASE
    WHEN bs.total IS NULL             THEN 'No Bills'
    WHEN bs.paid = bs.total           THEN 'Reliable'
    ELSE 'Partial'
  END AS payment_label
FROM advertiser a
LEFT JOIN bill_summary bs ON a.advertiserID = bs.advertiserID
ORDER BY a.advertiserName;` },

  // ── 📝 Exam Mix ───────────────────────────────────────────────────────────────
  { cat: '📝 Exam Mix', q: `Return SID = advertiserID and advertiserName of advertisers who are registered in ONLY the 'Phone' industry (primary indCategory = 'Phone' and NO entries in additionalCategory).`,
    sol: `SELECT advertiserID, advertiserName FROM advertiser
WHERE indCategory = 'Phone'
  AND advertiserID NOT IN (
    SELECT advertiserID FROM additionalCategory
  );` },

  { cat: '📝 Exam Mix', q: `For each advertiser with any unpaid bill, show their advertiserName and the most recent unpaid bill date. Order by most recent first.`,
    sol: `SELECT a.advertiserName, MAX(b.billDate) AS latest_unpaid_bill
FROM advertiser a
JOIN bill b ON a.advertiserID = b.advertiserID
WHERE b.dateOfPayment IS NULL
GROUP BY a.advertiserID, a.advertiserName
ORDER BY latest_unpaid_bill DESC;` },

  { cat: '📝 Exam Mix', q: `For each advertiser, show their name and the earliest campaign start date. Only include advertisers whose first campaign started in 2025 or later.`,
    sol: `SELECT a.advertiserName, MIN(c.startDate) AS first_campaign_date
FROM advertiser a
JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.advertiserID, a.advertiserName
HAVING first_campaign_date >= '2025-01-01'
ORDER BY first_campaign_date;` },

  { cat: '📝 Exam Mix', q: `[💡 CTE] For each advertiser, compute their average campaign budget (avg_budget) and total campaign count. Return only advertisers whose average budget is above the overall average budget across ALL campaigns. Show advertiserName, avg_budget, and campaign_count.`,
    sol: `WITH adv_stats AS (
  SELECT advertiserID,
    ROUND(AVG(budget), 0) AS avg_budget,
    COUNT(*) AS campaign_count
  FROM campaign GROUP BY advertiserID
)
SELECT a.advertiserName, s.avg_budget, s.campaign_count
FROM advertiser a JOIN adv_stats s ON a.advertiserID = s.advertiserID
WHERE s.avg_budget > (SELECT AVG(budget) FROM campaign)
ORDER BY s.avg_budget DESC;` },

  { cat: '📝 Exam Mix', q: `Find all campaigns that started between 2025-01-01 and 2025-06-30 (inclusive) with budget ≥ 25000. For each, show campaignID, advertiserName, country, startDate, and budget. Order by startDate.`,
    sol: `SELECT c.campaignID, a.advertiserName, a.country, c.startDate, c.budget
FROM campaign c
JOIN advertiser a ON c.advertiserID = a.advertiserID
WHERE c.startDate BETWEEN '2025-01-01' AND '2025-06-30'
  AND c.budget >= 25000
ORDER BY c.startDate;` },

  { cat: '📝 Exam Mix', q: `[💡 CTE used twice] Find the advertiser(s) with the MAXIMUM number of distinct publishers used across all their bills. Handle ties — return all tied advertisers. Show advertiserName and publisher count.`,
    sol: `WITH pub_counts AS (
  SELECT advertiserID, COUNT(DISTINCT publisherID) AS num_publishers
  FROM pubBill GROUP BY advertiserID
)
SELECT a.advertiserName, pc.num_publishers
FROM advertiser a JOIN pub_counts pc ON a.advertiserID = pc.advertiserID
WHERE pc.num_publishers = (SELECT MAX(num_publishers) FROM pub_counts);
-- CTE computed once, referenced twice (join + MAX subquery)` },

  { cat: '📝 Exam Mix', q: `Return the advertiserName of advertisers who have MORE unpaid bills than paid bills. (Unpaid = dateOfPayment IS NULL.)`,
    sol: `SELECT a.advertiserName,
       COUNT(*) - COUNT(b.dateOfPayment) AS unpaid,
       COUNT(b.dateOfPayment)            AS paid
FROM advertiser a
JOIN bill b ON a.advertiserID = b.advertiserID
GROUP BY a.advertiserID, a.advertiserName
HAVING unpaid > paid
ORDER BY unpaid DESC;` },

  { cat: '📝 Exam Mix', q: `[💡 CTE] For each advertiser, return their name and a PERFORMANCE_LABEL based on total campaign spend: 'Heavy Spender' if total ≥ 100000, 'Mid-Tier' if ≥ 50000, 'Light' otherwise. Include advertisers with no campaigns (label them 'No Spend').`,
    sol: `WITH spend AS (
  SELECT advertiserID, SUM(budget) AS total_spend
  FROM campaign GROUP BY advertiserID
)
SELECT a.advertiserName,
  CASE
    WHEN s.total_spend IS NULL      THEN 'No Spend'
    WHEN s.total_spend >= 100000    THEN 'Heavy Spender'
    WHEN s.total_spend >= 50000     THEN 'Mid-Tier'
    ELSE 'Light'
  END AS performance_label
FROM advertiser a
LEFT JOIN spend s ON a.advertiserID = s.advertiserID
ORDER BY COALESCE(s.total_spend, 0) DESC;` },

  // ── 🔵 Joins & Pairs (new additions) ─────────────────────────────────────────
  { cat: '🔵 Joins & Pairs', q: `[LEFT JOIN — NULL-safe] For every advertiser, show advertiserID, advertiserName, and campaignID. If an advertiser has no campaigns, their campaignID should appear as NULL. Order by advertiserID.`,
    sol: `-- LEFT JOIN preserves ALL advertisers, even those with no matching campaign rows.
-- Advertisers with no campaigns produce a NULL in the campaignID column.
SELECT a.advertiserID, a.advertiserName, c.campaignID
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID
ORDER BY a.advertiserID;` },

  { cat: '🔵 Joins & Pairs', q: `[LEFT JOIN + COUNT] For every advertiser, return advertiserID, advertiserName, and the total number of campaigns they have run. Advertisers with zero campaigns should show 0 (not be excluded). Order by campaign count descending.`,
    sol: `-- COUNT(c.campaignID) counts only non-NULL values — so advertisers with no
-- campaigns (where campaignID is NULL after the LEFT JOIN) correctly get 0.
-- Do NOT use COUNT(*) here — that would count the NULL row as 1.
SELECT a.advertiserID, a.advertiserName, COUNT(c.campaignID) AS num_campaigns
FROM advertiser a
LEFT JOIN campaign c ON a.advertiserID = c.advertiserID
GROUP BY a.advertiserID, a.advertiserName
ORDER BY num_campaigns DESC;` },

  { cat: '🔵 Joins & Pairs', q: `[LEFT JOIN — publisher side] For every publisher, return publisherID, name, and the number of billing transfers they have received (from pubBill). Publishers who have received no transfers should show 0. Order by transfer count descending.`,
    sol: `-- LEFT JOIN from publisher ensures all publishers are kept.
-- COUNT(pb.advertiserID) counts only matched rows — gives 0 for unmatched publishers.
SELECT p.publisherID, p.name, COUNT(pb.advertiserID) AS transfer_count
FROM publisher p
LEFT JOIN pubBill pb ON p.publisherID = pb.publisherID
GROUP BY p.publisherID, p.name
ORDER BY transfer_count DESC;` },

  { cat: '🔵 Joins & Pairs', q: `[additionalCategory JOIN] Return the advertiserName of all advertisers who appear in the additionalCategory table with the category 'Appliance'. No duplicates.`,
    sol: `-- additionalCategory stores extra industry tags beyond the primary indCategory.
-- JOIN to filter; DISTINCT guards against an advertiser having Appliance listed twice.
SELECT DISTINCT a.advertiserName
FROM advertiser a
JOIN additionalCategory ac ON a.advertiserID = ac.advertiserID
WHERE ac.indCategory = 'Appliance';` },

  { cat: '🔵 Joins & Pairs', q: `[Not-Equal Self-Join on campaign] Find all pairs of campaigns run by the SAME advertiser that share the SAME strategy type. Return campaign1, campaign2, advertiserID, and strategyType. Avoid duplicate pairs (use <).`,
    sol: `-- Self-join the campaign table.
-- Match on same advertiser AND same strategy type, with < to avoid (A,B) and (B,A).
SELECT c1.campaignID AS campaign1, c2.campaignID AS campaign2,
       c1.advertiserID, c1.strategyType
FROM campaign c1, campaign c2
WHERE c1.advertiserID  = c2.advertiserID
  AND c1.strategyType  = c2.strategyType
  AND c1.campaignID    < c2.campaignID
ORDER BY c1.advertiserID, c1.strategyType;` },

  // ── 🎨 Output & Conditionals (new additions) ──────────────────────────────────
  { cat: '🎨 Output & Conditionals', q: `[UNION — full category list] Return all (advertiserID, indCategory) pairs combining each advertiser's PRIMARY industry category from the advertiser table with any ADDITIONAL categories from additionalCategory. No duplicate rows. Order by advertiserID.`,
    sol: `-- UNION deduplicates automatically (unlike UNION ALL).
-- This gives the complete picture of every industry an advertiser is tagged with.
SELECT advertiserID, indCategory FROM advertiser
UNION
SELECT advertiserID, indCategory FROM additionalCategory
ORDER BY advertiserID;` },

  { cat: '🎨 Output & Conditionals', q: `[UNION — cross-table category filter] Return the advertiserID of all advertisers linked to the 'Appliance' industry — either as their PRIMARY indCategory in the advertiser table OR as an entry in additionalCategory. No duplicates.`,
    sol: `-- UNION across two tables, each filtered for 'Appliance'.
-- UNION automatically removes duplicates (an advertiser with Appliance in both tables appears once).
SELECT advertiserID FROM advertiser WHERE indCategory = 'Appliance'
UNION
SELECT advertiserID FROM additionalCategory WHERE indCategory = 'Appliance';` },

  // ── 🔴 Subqueries (new additions) ─────────────────────────────────────────────
  { cat: '🔴 Subqueries', q: `Return advertiserID and advertiserName of advertisers who have run campaigns of BOTH strategy types — 'M' (CPI) AND 'C' (CPC). Use two IN subqueries.`,
    sol: `-- Must appear in BOTH filtered sets.
-- IN (M set) AND IN (C set) = intersection = advertisers with both types.
SELECT a.advertiserID, a.advertiserName
FROM advertiser a
WHERE a.advertiserID IN (SELECT advertiserID FROM campaign WHERE strategyType = 'M')
  AND a.advertiserID IN (SELECT advertiserID FROM campaign WHERE strategyType = 'C');` },

  { cat: '🔴 Subqueries', q: `[💡 XOR logic] Return advertiserID and advertiserName of advertisers who run campaigns of strategy type 'M' OR 'C' — but NOT both at the same time. (Exactly one type, not both.)`,
    sol: `-- Step 1: find advertisers with at least one M or C campaign.
-- Step 2: exclude those who have BOTH (COUNT(DISTINCT strategyType) = 2).
-- What remains: advertisers with exactly one of the two types.
SELECT a.advertiserID, a.advertiserName
FROM advertiser a
WHERE a.advertiserID IN (
    SELECT advertiserID FROM campaign WHERE strategyType IN ('M', 'C')
)
AND a.advertiserID NOT IN (
    SELECT advertiserID FROM campaign
    WHERE strategyType IN ('M', 'C')
    GROUP BY advertiserID
    HAVING COUNT(DISTINCT strategyType) = 2
);` },

  { cat: '🔴 Subqueries', q: `[💡 ALL subquery] Return campaignID of campaigns whose budget is strictly greater than the budget of EVERY 'M' (CPI) campaign. (i.e., beats the highest M budget.)`,
    sol: `SELECT campaignID, budget FROM campaign
WHERE budget > (SELECT MAX(budget) FROM campaign WHERE strategyType = 'M')
ORDER BY budget DESC;` },

  // ── ⚗️ Relational Division (new addition) ─────────────────────────────────────
  { cat: '⚗️ Relational Division', q: `Find publishers who have received transfers from ALL advertisers that appear in the pubBill table (i.e., they worked with every advertiser that ever used any publisher). Return publisherID and name.`,
    sol: `-- Classic relational division on pubBill:
-- A publisher qualifies if their distinct advertiser count equals the total
-- distinct advertiser count across all of pubBill.
SELECT p.publisherID, p.name
FROM publisher p
WHERE p.publisherID IN (
    SELECT publisherID FROM pubBill
    GROUP BY publisherID
    HAVING COUNT(DISTINCT advertiserID) = (
        SELECT COUNT(DISTINCT advertiserID) FROM pubBill
    )
);` },

  // ── 📋 CTEs (new addition) ─────────────────────────────────────────────────────
  { cat: '📋 CTEs', q: `[💡 CTE] Return advertiserID and advertiserName of advertisers who have AT LEAST ONE bill in the bill table, but NONE of their bills have ever been paid (all dateOfPayment values are NULL). Use a CTE.`,
    sol: `-- CTE identifies advertisers who have at least one paid bill.
-- Main query then takes advertisers who are IN bill (have any bill)
-- but NOT IN the paid set — meaning every one of their bills is unpaid.
WITH paid_advertisers AS (
    SELECT DISTINCT advertiserID FROM bill
    WHERE dateOfPayment IS NOT NULL
)
SELECT a.advertiserID, a.advertiserName
FROM advertiser a
WHERE a.advertiserID IN     (SELECT advertiserID FROM bill)
  AND a.advertiserID NOT IN (SELECT advertiserID FROM paid_advertisers);` },

  // ── 🔧 Stored Procedures & Triggers ──────────────────────────────────────────
  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_get_total_budget(IN advID char(4), OUT totBudget int) that computes the total budget of all campaigns for the given advertiser and stores it in the OUT parameter. Test it with advertiserID = 'A001'.`,
    sol: `DELIMITER $$
CREATE PROCEDURE sp_get_total_budget(IN advID char(4), OUT totBudget int)
BEGIN
  SELECT SUM(budget) INTO totBudget
  FROM campaign
  WHERE advertiserID = advID;
END$$
DELIMITER ;

CALL sp_get_total_budget('A001', @tot);
SELECT @tot;

-- Key concepts:
-- IN parameter: passed in by the caller, read-only inside the procedure.
-- OUT parameter: written by the procedure, readable by the caller via @variable.
-- SELECT ... INTO writes the result into the OUT variable (not to the screen).` },

  { cat: '🔧 Stored Procedures & Triggers', q: `First, ALTER the advertiser table to add a column total_campaign_budget INT. Then write a stored procedure sp_populate_total_budget() that loops through every advertiser (using LIMIT 1 OFFSET in a WHILE loop) and calls sp_get_total_budget to fill in that column for each one. Run it and verify.`,
    sol: `ALTER TABLE advertiser ADD total_campaign_budget int;

DELIMITER $$
CREATE PROCEDURE sp_populate_total_budget()
BEGIN
  DECLARE totalcount int;
  DECLARE counter    int;
  DECLARE tmpadvID   char(4);
  DECLARE tmpBudget  int;

  SET counter = 0;
  SELECT count(*) INTO totalcount FROM advertiser;

  WHILE (counter < totalcount) DO
    -- Pick one advertiserID at a time using LIMIT 1 OFFSET counter
    SELECT advertiserID INTO tmpadvID
    FROM advertiser
    ORDER BY advertiserID
    LIMIT 1 OFFSET counter;

    CALL sp_get_total_budget(tmpadvID, tmpBudget);

    UPDATE advertiser
    SET total_campaign_budget = tmpBudget
    WHERE advertiserID = tmpadvID;

    SET counter = counter + 1;
  END WHILE;
END$$
DELIMITER ;

CALL sp_populate_total_budget();
SELECT advertiserID, total_campaign_budget FROM advertiser;

-- Key concepts:
-- DECLARE all variables at the top of BEGIN...END, before any SET/SELECT.
-- LIMIT 1 OFFSET counter steps through rows one at a time (no cursor needed).
-- Reuses sp_get_total_budget — procedures can call other procedures.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a BEFORE INSERT trigger called before_campaign_insert on the campaign table. If the advertiser being inserted already has 5 or more campaigns, raise an error with message 'Insertion fail: Advertiser has 5 or more campaigns' and block the insert.`,
    sol: `DELIMITER $$
CREATE TRIGGER before_campaign_insert
BEFORE INSERT ON campaign FOR EACH ROW
BEGIN
  DECLARE camp_count int;

  SELECT count(*) INTO camp_count
  FROM campaign
  WHERE advertiserID = NEW.advertiserID;

  IF camp_count >= 5 THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Insertion fail: Advertiser has 5 or more campaigns';
  END IF;
END$$
DELIMITER ;

-- To test (uncomment): try inserting for an advertiser already at 5+ campaigns
-- INSERT INTO campaign VALUES ('C999','A001','2025-01-01',10000,'M');

-- Key concepts:
-- NEW.column refers to the row being inserted (not yet in the table).
-- SIGNAL SQLSTATE '45000' raises a user-defined error and aborts the INSERT.
-- BEFORE INSERT fires before the row is written — perfect for validation.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a BEFORE UPDATE trigger called before_campaign_update on the campaign table. If the new budget value is lower than the old budget, raise the error 'Budget reduction not allowed' and cancel the update.`,
    sol: `DELIMITER $$
CREATE TRIGGER before_campaign_update
BEFORE UPDATE ON campaign FOR EACH ROW
BEGIN
  IF NEW.budget < OLD.budget THEN
    SIGNAL SQLSTATE '45000'
      SET MESSAGE_TEXT = 'Budget reduction not allowed';
  END IF;
END$$
DELIMITER ;

-- To test (uncomment): try reducing a campaign budget
-- UPDATE campaign SET budget = 1000 WHERE campaignID = 'C001';

-- Key concepts:
-- OLD.column = value BEFORE the update; NEW.column = proposed new value.
-- No DECLARE needed — a simple IF on NEW vs OLD is sufficient.
-- The trigger fires before the row is written, so SIGNAL prevents the write.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write an AFTER INSERT trigger called after_campaign_insert on the campaign table. Whenever a new campaign is inserted, automatically update the total_campaign_budget column in the advertiser table for that advertiser. Reuse sp_get_total_budget. (Assumes the column exists from the sp_populate question.)`,
    sol: `DELIMITER $$
CREATE TRIGGER after_campaign_insert
AFTER INSERT ON campaign FOR EACH ROW
BEGIN
  DECLARE tmpBudget int;
  CALL sp_get_total_budget(NEW.advertiserID, tmpBudget);
  UPDATE advertiser
  SET total_campaign_budget = tmpBudget
  WHERE advertiserID = NEW.advertiserID;
END$$
DELIMITER ;

-- To test (uncomment):
-- INSERT INTO campaign VALUES ('C099','A001','2026-01-01',5000,'C');
-- SELECT advertiserID, total_campaign_budget FROM advertiser WHERE advertiserID='A001';

-- Key concepts:
-- AFTER INSERT fires after the row is in the table — so the new budget IS included in SUM.
-- Calls the existing stored procedure (triggers can call procedures).
-- NEW.advertiserID identifies which advertiser's running total needs refreshing.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_old_campaigns(IN n int) that lists campaignID, startDate, and the number of years since the campaign started (ignoring month), for all campaigns older than n years. Order by years descending. Test with n = 1.`,
    sol: `DELIMITER $$
CREATE PROCEDURE sp_old_campaigns(IN n int)
BEGIN
  SELECT campaignID,
         startDate,
         YEAR(CURDATE()) - YEAR(startDate) AS years_since_started
  FROM campaign
  WHERE (YEAR(CURDATE()) - YEAR(startDate)) > n
  ORDER BY (YEAR(CURDATE()) - YEAR(startDate)) DESC;
END$$
DELIMITER ;

CALL sp_old_campaigns(1);

-- Key concepts:
-- YEAR(CURDATE()) gives the current year; YEAR(startDate) extracts the campaign's year.
-- Subtracting gives age in whole years, ignoring the month (as specified).
-- You cannot use the alias years_since_started in WHERE — repeat the expression.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_campaigns_by_strategy(IN stratType char(1)) that lists campaignID, advertiserName, and budget. If stratType = '*', return ALL campaigns. Otherwise return only campaigns matching that strategyType. Test with 'M' and '*'.`,
    sol: `DELIMITER $$
CREATE PROCEDURE sp_campaigns_by_strategy(IN stratType char(1))
BEGIN
  IF stratType = '*' THEN
    SELECT campaignID, advertiserName, budget
    FROM campaign c, advertiser a
    WHERE c.advertiserID = a.advertiserID;
  ELSE
    SELECT campaignID, advertiserName, budget
    FROM campaign c, advertiser a
    WHERE c.advertiserID = a.advertiserID
      AND strategyType = stratType;
  END IF;
END$$
DELIMITER ;

CALL sp_campaigns_by_strategy('M');
CALL sp_campaigns_by_strategy('*');

-- Key concepts:
-- IF / ELSE / END IF for branching inside a stored procedure.
-- '*' is a sentinel value (caller-defined wildcard), NOT SQL wildcard syntax.
-- Two separate SELECT statements — cleaner than trying to build a dynamic WHERE.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_top_n_budgets(IN n int) that returns the top-n distinct budget tiers. If multiple campaigns tie at the nth budget, return ALL of them (no ties cut off). Hint: use LIMIT 1 OFFSET to find the nth distinct budget value, then SELECT WHERE budget >= that value. Test with n = 2.`,
    sol: `DELIMITER $$
CREATE PROCEDURE sp_top_n_budgets(IN n int)
BEGIN
  DECLARE l_budget int;
  DECLARE l_cutoff int;

  SET l_cutoff = n - 1;  -- OFFSET is 0-based: 1st = OFFSET 0, 2nd = OFFSET 1, etc.

  -- Step 1: find the nth largest distinct budget value
  SET l_budget = (
    SELECT DISTINCT budget FROM campaign
    ORDER BY budget DESC
    LIMIT 1 OFFSET l_cutoff
  );

  -- Step 2: return all campaigns at or above that budget (catches ties at position n)
  SELECT campaignID, budget FROM campaign
  WHERE budget >= l_budget
  ORDER BY budget DESC;
END$$
DELIMITER ;

CALL sp_top_n_budgets(2);

-- Key concepts:
-- LIMIT 1 OFFSET (n-1) picks the nth item from an ordered list (0-based offset).
-- SELECT DISTINCT budget ranks by unique budget levels, not by row number.
-- WHERE budget >= l_budget (not =) ensures ties at the nth position are all returned.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_country_stats(IN c varchar(20), OUT totAdv int) that: (1) displays every advertiser from country c with their advertiserID, advertiserName, and total campaign budget (include those with no campaigns); and (2) sets the OUT parameter to the total number of advertisers from that country. Test with 'China'.`,
    sol: `DELIMITER $$
CREATE PROCEDURE sp_country_stats(IN c varchar(20), OUT totAdv int)
BEGIN
  -- Part 1: result set — advertisers + total budget (LEFT JOIN for zero-campaign advertisers)
  SELECT a.advertiserID, a.advertiserName, SUM(budget) AS total_budget
  FROM advertiser a LEFT OUTER JOIN campaign ca
    ON a.advertiserID = ca.advertiserID
  WHERE country = c
  GROUP BY a.advertiserID, a.advertiserName;

  -- Part 2: write count into OUT parameter (no visible result set)
  SELECT count(*) INTO totAdv
  FROM advertiser
  WHERE country = c;
END$$
DELIMITER ;

CALL sp_country_stats('China', @out);
SELECT @out AS 'Total Advertisers';

-- Key concepts:
-- A procedure can produce BOTH a visible result set AND set an OUT parameter.
-- SELECT without INTO → visible result set shown to the caller.
-- SELECT ... INTO → writes to the OUT variable silently (no row displayed).
-- LEFT OUTER JOIN ensures advertisers with no campaigns appear (budget = NULL/0).` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Write a stored procedure sp_count_campaigns(IN advID char(4), OUT cntM int, OUT cntC int) that returns, for the given advertiser, how many campaigns have strategyType 'M' and how many have strategyType 'C'. Test it with advertiser 'A001' and display the two counts as columns M and C.`,
    sol: `DELIMITER $
CREATE PROCEDURE sp_count_campaigns(IN advID char(4), OUT cntM int, OUT cntC int)
BEGIN
  SELECT COUNT(*) INTO cntM
  FROM campaign
  WHERE advertiserID = advID AND strategyType = 'M';

  SELECT COUNT(*) INTO cntC
  FROM campaign
  WHERE advertiserID = advID AND strategyType = 'C';
END$
DELIMITER ;

CALL sp_count_campaigns('A001', @m, @c);
SELECT @m AS M, @c AS C;

-- Key concepts:
-- One procedure can fill several OUT parameters; each needs its own SELECT ... INTO.
-- The test script reads them back through user variables (@m, @c).` },

  { cat: '🔧 Stored Procedures & Triggers', q: `ALTER the advertiser table to add two columns, m_budget INT DEFAULT 0 and other_budget INT DEFAULT 0. Then create an AFTER INSERT trigger after_campaign_budget_split on campaign. When a campaign is inserted, add its budget to m_budget if its strategyType is 'M', otherwise add it to other_budget, for the advertiser that owns the campaign. Test by inserting one 'M' and one 'C' campaign for advertiser 'A002' and checking the two columns.`,
    sol: `ALTER TABLE advertiser ADD m_budget int DEFAULT 0;
ALTER TABLE advertiser ADD other_budget int DEFAULT 0;

DELIMITER $
CREATE TRIGGER after_campaign_budget_split
AFTER INSERT ON campaign FOR EACH ROW
BEGIN
  IF NEW.strategyType = 'M' THEN
    UPDATE advertiser
    SET m_budget = m_budget + NEW.budget
    WHERE advertiserID = NEW.advertiserID;
  ELSE
    UPDATE advertiser
    SET other_budget = other_budget + NEW.budget
    WHERE advertiserID = NEW.advertiserID;
  END IF;
END$
DELIMITER ;

INSERT INTO campaign VALUES ('C901','2025-06-01','2025-08-31',7000,'M','A002');
INSERT INTO campaign VALUES ('C902','2025-06-01','2025-08-31',3000,'C','A002');
SELECT advertiserID, m_budget, other_budget FROM advertiser WHERE advertiserID = 'A002';

-- Key concepts:
-- NEW.col is the row that was just inserted; the trigger runs once per row (FOR EACH ROW).
-- Branch on a value with IF ... ELSEIF ... ELSE ... END IF.
-- Rows that existed before the trigger was created are not counted: only new inserts fire it.` },

  { cat: '🔧 Stored Procedures & Triggers', q: `Create a table deleted_advertiser(advertiserID CHAR(4), advertiserName VARCHAR(30), country VARCHAR(20), closed_date DATETIME). Then create a BEFORE DELETE trigger before_advertiser_delete on advertiser that (a) deletes the advertiser's rows from pubBill, bill, campaign and additionalCategory, and (b) inserts a copy of the advertiser into deleted_advertiser with the current date and time. Test by inserting a dummy advertiser 'ZZ99' with one campaign, deleting it, and checking deleted_advertiser.`,
    sol: `CREATE TABLE deleted_advertiser (
  advertiserID CHAR(4),
  advertiserName VARCHAR(30),
  country VARCHAR(20),
  closed_date DATETIME
);

DELIMITER $
CREATE TRIGGER before_advertiser_delete
BEFORE DELETE ON advertiser FOR EACH ROW
BEGIN
  -- children first, so no foreign key points at the row being deleted
  DELETE FROM pubBill         WHERE advertiserID = OLD.advertiserID;
  DELETE FROM bill            WHERE advertiserID = OLD.advertiserID;
  DELETE FROM campaign        WHERE advertiserID = OLD.advertiserID;
  DELETE FROM additionalCategory WHERE advertiserID = OLD.advertiserID;

  INSERT INTO deleted_advertiser
  VALUES (OLD.advertiserID, OLD.advertiserName, OLD.country, NOW());
END$
DELIMITER ;

INSERT INTO advertiser (advertiserID, advertiserName, indCategory, country)
VALUES ('ZZ99', 'Dummy Ltd', 'Phone', 'Singapore');
INSERT INTO campaign VALUES ('C999','2025-01-01','2025-03-31',1000,'M','ZZ99');
DELETE FROM advertiser WHERE advertiserID = 'ZZ99';

SELECT * FROM deleted_advertiser;
SELECT COUNT(*) AS campaigns_left FROM campaign WHERE advertiserID = 'ZZ99';

-- Key concepts:
-- OLD.col is the row being deleted. BEFORE DELETE lets you clear child rows first.
-- Child tables are deleted from the bottom up: pubBill -> bill -> campaign.
-- NOW() stamps the audit row with the time of the delete.
-- If after_campaign_budget_split exists, inserting the dummy campaign fires it too.` }

];

export const PQ_CATS = [
  '🟢 Basic SQL',
  '🟡 Aggregates',
  '🔵 Joins & Pairs',
  '🔴 Subqueries',
  '📋 CTEs',
  '⚗️ Relational Division',
  '🎨 Output & Conditionals',
  '📝 Exam Mix',
  '🔧 Stored Procedures & Triggers'
];

export const THEORY_ICONS = ["🏗️","🔎","⚙️","❓","🔍","🔢","📊","📦","🚦","🔗","↔️","🔑","⚡","🪆","📋","🔄","🧠","↕️","📅","🕐","🔀","🔁","📛","🗄️","🔨","➕","✏️","🔨","📦","⚡","⚖️"];

export const THEORY_GROUPS = [{"t":"Foundations","ns":[1,2,4,5,6]},{"t":"Aggregation","ns":[7,8,9,3]},{"t":"Joins","ns":[10,11,12,13]},{"t":"Subqueries","ns":[14,15,16,17]},{"t":"Advanced SQL","ns":[18,19,20,21,22]},{"t":"DDL","ns":[23,24,25,26,27,28]},{"t":"Proc & Triggers","ns":[29,30,31]}];

export const BEST_PRACTICES = "    <div class=\"bp-page-title\">📐 Best Practices — AdSphere Quick Reference &nbsp;·&nbsp; <span style=\"font-weight:400;letter-spacing:0\">click any card to see code examples</span></div>\n    <div class=\"bp-grid\">\n\n      <div class=\"bp-section-header\">🔵 Fundamentals</div>\n\n      <!-- NULL Safety -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">NULL Safety</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">NULL means \"unknown\". It breaks comparisons in surprising ways — especially with NOT IN and aggregates.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>NOT IN breaks silently when the subquery contains a NULL.</strong> If any advertiserID in campaign is NULL, the whole result returns empty. Use <code>NOT EXISTS</code> instead.</li>\n            <li><strong>Any comparison with NULL returns UNKNOWN, not TRUE or FALSE.</strong> Use <code>IS NULL</code> or <code>IS NOT NULL</code> explicitly.</li>\n            <li class=\"green\"><code>COUNT(*)</code> counts all rows including NULLs. <code>COUNT(dateOfPayment)</code> skips NULLs — counting only paid bills.</li>\n            <li class=\"orange\"><strong>Quick fix if you must use NOT IN:</strong> add <code>WHERE advertiserID IS NOT NULL</code> inside the subquery to explicitly exclude NULLs — but switching to NOT EXISTS is cleaner and more robust.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">NULL Safety — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ NOT IN breaks if subquery can return NULL</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser\n<span class=\"bp-code-kw\">WHERE</span> advertiserID <span class=\"bp-code-kw\">NOT IN</span> (<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign);\n<span class=\"bp-code-cmt\">-- If any advertiserID in campaign is NULL → 0 rows returned</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ NOT EXISTS handles NULLs correctly</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">WHERE NOT EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> 1 <span class=\"bp-code-kw\">FROM</span> campaign c <span class=\"bp-code-kw\">WHERE</span> c.advertiserID = a.advertiserID\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">COUNT(*) vs COUNT(col) — unpaid bills</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span>\n  <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total_bills,\n  <span class=\"bp-code-fn\">COUNT</span>(dateOfPayment) <span class=\"bp-code-kw\">AS</span> paid_bills,       <span class=\"bp-code-cmt\">-- NULLs skipped</span>\n  <span class=\"bp-code-fn\">COUNT</span>(*) - <span class=\"bp-code-fn\">COUNT</span>(dateOfPayment) <span class=\"bp-code-kw\">AS</span> unpaid_bills\n<span class=\"bp-code-kw\">FROM</span> bill;\n\n<span class=\"bp-code-kw\">WHERE</span> dateOfPayment <span class=\"bp-code-kw\">IS NULL</span>      <span class=\"bp-code-cmt\">-- ✅ correct</span>\n<span class=\"bp-code-kw\">WHERE</span> dateOfPayment = <span class=\"bp-code-kw\">NULL</span>         <span class=\"bp-code-cmt\">-- ❌ always false</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Quick fix — filter NULLs inside the subquery</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Acceptable workaround if refactoring to NOT EXISTS isn't possible:</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser\n<span class=\"bp-code-kw\">WHERE</span> advertiserID <span class=\"bp-code-kw\">NOT IN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">WHERE</span> advertiserID <span class=\"bp-code-kw\">IS NOT NULL</span>   <span class=\"bp-code-cmt\">-- explicitly exclude NULLs</span>\n);\n<span class=\"bp-code-cmt\">-- ✅ NOT EXISTS is still cleaner and the preferred approach</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- WHERE vs HAVING -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">WHERE vs HAVING</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both filter — but at different stages. WHERE filters rows before grouping. HAVING filters groups after. You cannot use aggregate functions in WHERE.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"yellow\"><strong>Involves COUNT, SUM, AVG, etc.?</strong> — use <code>HAVING</code>. These aggregates don't exist yet when WHERE runs.</li>\n            <li><strong>Filtering a plain column value?</strong> — use <code>WHERE</code>. It runs before grouping, which is faster.</li>\n            <li class=\"red\"><strong>Never put an aggregate in WHERE.</strong> <code>WHERE COUNT(*) &gt; 3</code> is a syntax error — the count doesn't exist yet at that stage.</li>\n            <li class=\"red\"><strong>Never put a HAVING condition inside JOIN ON.</strong> ON runs during the FROM phase, before any grouping or aggregation — moving a count or sum check there removes rows before the counts are even calculated.</li>\n            <li class=\"green\"><strong>Use WHERE to pre-filter rows cheaply</strong>, then HAVING to filter the resulting groups. Both can appear in the same query.</li>\n            <li class=\"yellow\"><strong>ORDER BY runs last</strong> — the only clause where SELECT aliases like <code>total_budget</code> are safe to use.</li>\n            <li class=\"red\"><strong>ONLY logic trap:</strong> doing <code>JOIN campaign c ON c.strategyType = 'M'</code> removes all non-M rows before GROUP BY runs — every remaining advertiser trivially has only M campaigns, so <code>HAVING COUNT(DISTINCT strategyType) = 1</code> is always true. Keep all rows, then prune with HAVING.</li>\n            <li class=\"orange\"><strong>BOTH logic is the exception</strong> — pre-filtering is safe when the question is \"advertisers with both M and C campaigns\", because you only care about the rows that remain after filtering.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">WHERE vs HAVING — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Cannot use aggregate in WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">WHERE</span> total > 3   <span class=\"bp-code-cmt\">-- ❌ ERROR: 'total' unknown at WHERE stage</span>\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">ONLY logic — the classic trap</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Wrong: pre-filter destroys the group counts</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">WHERE</span> strategyType = <span class=\"bp-code-str\">'M'</span>\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> strategyType) = <span class=\"bp-code-num\">1</span>; <span class=\"bp-code-cmt\">-- always true!</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Right: keep all rows, prune only in HAVING</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> strategyType) = <span class=\"bp-code-num\">1</span>\n  <span class=\"bp-code-kw\">AND</span> <span class=\"bp-code-fn\">MAX</span>(strategyType) = <span class=\"bp-code-str\">'M'</span>;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">BOTH logic — pre-filtering is fine here</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ✅ \"Advertisers with both M and C campaigns\"</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">WHERE</span> strategyType <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-str\">'M'</span>, <span class=\"bp-code-str\">'C'</span>)\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> strategyType) = <span class=\"bp-code-num\">2</span>;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ WHERE + HAVING together</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> total_budget\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">WHERE</span> strategyType = <span class=\"bp-code-str\">'M'</span>       <span class=\"bp-code-cmt\">-- filter rows first</span>\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> total_budget > <span class=\"bp-code-num\">30000</span>    <span class=\"bp-code-cmt\">-- then filter groups</span>\n<span class=\"bp-code-kw\">ORDER BY</span> total_budget <span class=\"bp-code-kw\">DESC</span>;     <span class=\"bp-code-cmt\">-- alias ok here ✅</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Counting -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Counting</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Know the difference between COUNT(*), COUNT(col), COUNT(DISTINCT col), and conditional counting with IF().</div>\n          <ul class=\"bp-rules\">\n            <li><code>COUNT(*)</code> counts every row, including NULLs. Use this for \"how many bills total?\"</li>\n            <li><code>COUNT(col)</code> skips NULLs — use for \"how many paid bills?\" (dateOfPayment not null).</li>\n            <li class=\"green\"><code>COUNT(DISTINCT col)</code> counts unique values — e.g. distinct publishers per advertiser.</li>\n            <li class=\"yellow\"><strong>Conditional counting:</strong> <code>COUNT(IF(strategyType='M', 1, NULL))</code> counts only Mass Media campaigns. COUNT skips the NULLs.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Counting — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Paid vs unpaid bill counts per advertiser</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID,\n  <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total_bills,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">IF</span>(dateOfPayment <span class=\"bp-code-kw\">IS NOT NULL</span>, 1, <span class=\"bp-code-kw\">NULL</span>)) <span class=\"bp-code-kw\">AS</span> paid,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">IF</span>(dateOfPayment <span class=\"bp-code-kw\">IS NULL</span>, 1, <span class=\"bp-code-kw\">NULL</span>)) <span class=\"bp-code-kw\">AS</span> unpaid\n<span class=\"bp-code-kw\">FROM</span> bill\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">COUNT(DISTINCT) — unique publishers per advertiser</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID,\n  <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total_pubBill_rows,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> publisherID) <span class=\"bp-code-kw\">AS</span> unique_publishers\n<span class=\"bp-code-kw\">FROM</span> pubBill\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID;\n\n<span class=\"bp-code-cmt\">-- DISTINCT deduplicates: same publisher across multiple bills counts once</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> country <span class=\"bp-code-kw\">FROM</span> advertiser;              <span class=\"bp-code-cmt\">-- each country once</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> advertiserID, country <span class=\"bp-code-kw\">FROM</span> advertiser;  <span class=\"bp-code-cmt\">-- ⚠️ dedupes pairs, not just countries</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- GROUP BY Hidden Column Trap -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">GROUP BY — Hidden Column Trap</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Every non-aggregated column in SELECT must appear in GROUP BY. If it doesn't, MySQL silently returns an arbitrary value — no error, just wrong data.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>Classic trap:</strong> <code>SELECT advertiserName, COUNT(*) FROM advertiser JOIN campaign … GROUP BY advertiserID</code> — <code>advertiserName</code> isn't grouped, so MySQL picks any value for that advertiserID.</li>\n            <li class=\"green\"><strong>Quick scan rule:</strong> for each item in your SELECT list, ask — is it inside an aggregate (<code>COUNT</code>, <code>SUM</code>, <code>MAX</code>…), or is it in GROUP BY? If neither, it's a bug.</li>\n            <li class=\"yellow\"><strong>MySQL's default mode silently allows this.</strong> <code>ONLY_FULL_GROUP_BY</code> mode (the SQL standard) makes it error properly — but you can't rely on that being enabled.</li>\n            <li class=\"green\"><strong>Fix 1:</strong> Add <code>advertiserName</code> to GROUP BY (safe when it's functionally dependent on the PK).</li>\n            <li class=\"yellow\"><strong>Fix 2:</strong> Aggregate in a subquery first, then JOIN back for display columns.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">GROUP BY Trap — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ advertiserName not in GROUP BY → silent arbitrary value</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserName, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> a.advertiserID = c.advertiserID\n<span class=\"bp-code-kw\">GROUP BY</span> a.advertiserID;\n<span class=\"bp-code-cmt\">-- advertiserName not aggregated, not grouped → random pick</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 1 — add advertiserName to GROUP BY</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a.advertiserID, a.advertiserName, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> a.advertiserID = c.advertiserID\n<span class=\"bp-code-kw\">GROUP BY</span> a.advertiserID, a.advertiserName;  <span class=\"bp-code-cmt\">-- both non-aggregated cols grouped</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 2 — aggregate in isolation, JOIN for display</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a.advertiserName, t.n\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">JOIN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n  <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n) <span class=\"bp-code-kw\">AS</span> t <span class=\"bp-code-kw\">ON</span> a.advertiserID = t.advertiserID;\n<span class=\"bp-code-cmt\">-- aggregate in isolation → JOIN for display columns</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- DISTINCT vs GROUP BY -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DISTINCT vs GROUP BY</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">DISTINCT deduplicates the entire output row. GROUP BY collapses rows into groups for aggregation. They're not interchangeable.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Just want unique values, no aggregation?</strong> → <code>SELECT DISTINCT col</code> is cleaner and more explicit about intent.</li>\n            <li class=\"yellow\"><strong>Need COUNT, SUM, AVG, or to filter by group size?</strong> → GROUP BY is the only option. DISTINCT can't do this.</li>\n            <li class=\"red\"><strong>Common mistake:</strong> trying to use DISTINCT with a WHERE condition on an aggregate. <code>SELECT DISTINCT advertiserID FROM campaign WHERE COUNT(*) &gt; 2</code> errors — WHERE runs before rows are grouped, so there's nothing to count yet.</li>\n            <li class=\"purple\"><strong>DISTINCT applies to the entire row, not one column.</strong> <code>SELECT DISTINCT advertiserID, country</code> deduplicates (advertiserID, country) <em>pairs</em>, not just countries. If you want unique advertiserIDs only, group by advertiserID.</li>\n            <li><code>GROUP BY col</code> with no aggregate columns produces the same result as <code>SELECT DISTINCT col</code> — but writing DISTINCT is clearer when that's all you want.</li>\n            <li class=\"yellow\"><strong>ORDER BY without GROUP BY:</strong> works fine — just sorts the result. ORDER BY runs last and can use SELECT aliases.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DISTINCT vs GROUP BY — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">DISTINCT — simple deduplication, no aggregation needed</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT DISTINCT</span> country <span class=\"bp-code-kw\">FROM</span> advertiser;\n<span class=\"bp-code-cmt\">-- ⚠️ This deduplicates (advertiserID, country) pairs — not just countries</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> advertiserID, country <span class=\"bp-code-kw\">FROM</span> advertiser;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">GROUP BY + HAVING — what DISTINCT can never do</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Advertisers with MORE than 2 campaigns</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> total > <span class=\"bp-code-num\">2</span>;\n\n<span class=\"bp-code-cmt\">-- ❌ DISTINCT cannot filter by group size</span>\n<span class=\"bp-code-kw\">SELECT DISTINCT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">WHERE</span> <span class=\"bp-code-fn\">COUNT</span>(*) > <span class=\"bp-code-num\">2</span>;  <span class=\"bp-code-cmt\">-- ERROR: aggregate in WHERE</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">ORDER BY — sort campaigns by budget descending</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">ORDER BY</span> total <span class=\"bp-code-kw\">DESC</span>;</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🟠 Joins</div>\n\n      <!-- Joins -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Joins</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">JOINs combine rows by matching a condition. Without ON you get a cartesian product. LEFT JOIN keeps all left-side rows even without a match.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Which table owns the column you want to display?</strong> That table must appear in FROM or be joined in. The join key determines linking; the SELECT determines what shows.</li>\n            <li class=\"red\"><strong>Missing ON = cartesian product.</strong> 16 advertisers × 41 campaigns = 656 wrong rows, no error message.</li>\n            <li><strong>INNER JOIN drops unmatched rows.</strong> Creative (A009) has no campaigns — INNER JOIN makes it disappear. LEFT JOIN keeps it with NULL campaign columns.</li>\n            <li class=\"yellow\"><strong>Filter on a LEFT JOIN's right table in WHERE</strong> turns it into an INNER JOIN. Move the condition to the ON clause to preserve NULLs.</li>\n            <li class=\"green\"><strong>Composite FK joins</strong> need ALL parts matched: <code>ON b.advertiserID = pb.advertiserID AND b.billDate = pb.billDate</code>.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Joins — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Cartesian product — missing ON</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a.advertiserName, c.campaignID\n<span class=\"bp-code-kw\">FROM</span> advertiser a, campaign c;\n<span class=\"bp-code-cmt\">-- ⚠️ Every advertiser × every campaign = 656 rows</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Joined on shared key</span>\n<span class=\"bp-code-kw\">SELECT</span> a.advertiserName, c.campaignID\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> a.advertiserID = c.advertiserID;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">LEFT JOIN filter: ON vs WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a.advertiserID, a.advertiserName, <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> c.campaignID)\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">LEFT JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> c.advertiserID = a.advertiserID\n<span class=\"bp-code-kw\">WHERE</span> c.strategyType = <span class=\"bp-code-str\">'M'</span>  <span class=\"bp-code-cmt\">-- discards NULL rows → no 0 counts</span>\n<span class=\"bp-code-kw\">GROUP BY</span> a.advertiserID, a.advertiserName;\n\n<span class=\"bp-code-kw\">SELECT</span> a.advertiserID, a.advertiserName, <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> c.campaignID) <span class=\"bp-code-kw\">AS</span> mass_campaigns\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">LEFT JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> c.advertiserID = a.advertiserID\n  <span class=\"bp-code-kw\">AND</span> c.strategyType = <span class=\"bp-code-str\">'M'</span>  <span class=\"bp-code-cmt\">-- scoped to the join only</span>\n<span class=\"bp-code-kw\">GROUP BY</span> a.advertiserID, a.advertiserName;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Pairs & Duplicates -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Pairs &amp; Duplicates</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Self-joins produce pairs. Without a guard condition you get duplicates and self-pairings. Always use &lt; (not !=) on the ID column.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>Using != instead of &lt; gives duplicate pairs.</strong> You'd get both (BYD→Vivo) and (Vivo→BYD). Use <code>a1.advertiserID &lt; a2.advertiserID</code>.</li>\n            <li class=\"green\"><strong>The pair guard (&lt;) lives on the join condition</strong>, not in any subquery or CTE that feeds it. The CTE just produces the dataset; the self-join applies the guard.</li>\n            <li class=\"yellow\"><strong>Always alias both copies</strong> with distinct names (a1, a2 or pb1, pb2) so column references are unambiguous.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Pairs — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ != gives duplicate pairs + self-pairs</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a1.advertiserID, a2.advertiserID\n<span class=\"bp-code-kw\">FROM</span> advertiser a1, advertiser a2\n<span class=\"bp-code-kw\">WHERE</span> a1.country = a2.country\n  <span class=\"bp-code-kw\">AND</span> a1.advertiserID != a2.advertiserID;\n<span class=\"bp-code-cmt\">-- Returns (A001,A003) AND (A003,A001)</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ &lt; gives unique pairs, no self-pairs</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a1.advertiserID, a2.advertiserID\n<span class=\"bp-code-kw\">FROM</span> advertiser a1, advertiser a2\n<span class=\"bp-code-kw\">WHERE</span> a1.country = a2.country\n  <span class=\"bp-code-kw\">AND</span> a1.advertiserID &lt; a2.advertiserID;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Pairs of publishers serving the same advertiser</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> pb1.publisherID <span class=\"bp-code-kw\">AS</span> pub1, pb2.publisherID <span class=\"bp-code-kw\">AS</span> pub2, pb1.advertiserID\n<span class=\"bp-code-kw\">FROM</span> pubBill pb1, pubBill pb2\n<span class=\"bp-code-kw\">WHERE</span> pb1.advertiserID = pb2.advertiserID <span class=\"bp-code-kw\">AND</span> pb1.publisherID &lt; pb2.publisherID;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- JOIN vs Subquery -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">JOIN vs Subquery</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both can answer \"which advertisers have campaigns?\" — but choose based on what you need in the output.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Use JOIN when you need columns from both tables</strong> in the SELECT list (e.g., advertiserName + campaignID).</li>\n            <li class=\"green\"><strong>Use a subquery (IN/EXISTS) when you only need columns from one table</strong> but are filtering based on another — simpler and less prone to duplicates.</li>\n            <li class=\"yellow\"><strong>For \"does not exist\" questions</strong> (advertisers with no campaigns), use NOT EXISTS or NOT IN — not <code>LEFT JOIN … WHERE col IS NULL</code>. The subquery version is cleaner and avoids the accidental INNER JOIN trap.</li>\n            <li>When unsure: <em>JOIN fetches data, subquery filters it.</em></li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">JOIN vs Subquery — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Need columns from both tables → JOIN</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a.advertiserName, c.campaignID, c.strategyType\n<span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> a.advertiserID = c.advertiserID;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Only need advertiser columns → subquery (no duplicates)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser\n<span class=\"bp-code-kw\">WHERE</span> advertiserID <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Anti-join: advertisers with no campaigns</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a.advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">LEFT JOIN</span> campaign c <span class=\"bp-code-kw\">ON</span> a.advertiserID = c.advertiserID\n<span class=\"bp-code-kw\">WHERE</span> c.advertiserID <span class=\"bp-code-kw\">IS NULL</span>;\n\n<span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">WHERE NOT EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> 1 <span class=\"bp-code-kw\">FROM</span> campaign c <span class=\"bp-code-kw\">WHERE</span> c.advertiserID = a.advertiserID\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🔴 Subqueries &amp; CTEs</div>\n\n      <!-- Subqueries -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Subqueries</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Inner query runs first and produces a value or list. Read complex SQL from the inside out — each level resolves before the outer query uses its result.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Scalar subquery</strong> returns one value — used in WHERE: <code>WHERE budget &gt; (SELECT AVG(budget) FROM campaign)</code>.</li>\n            <li><strong>List subquery</strong> returns multiple rows — used with IN: <code>WHERE advertiserID IN (SELECT ...)</code>.</li>\n            <li class=\"green\"><strong>Only care whether rows exist, not what they are?</strong> — use <code>EXISTS</code>. It stops checking as soon as it finds the first match.</li>\n            <li class=\"yellow\"><strong>Correlated subquery</strong> references the outer row and re-runs per row: useful for \"above its own advertiser's average budget.\"</li>\n            <li class=\"green\"><strong>Prefer HAVING COUNT over NOT IN</strong> when checking \"all\" conditions — it's less code and avoids NULL traps entirely.</li>\n            <li><strong>Read inside-out</strong> — the innermost subquery runs first. Start there when tracing what a query does.</li>\n            <li class=\"red\"><strong>You cannot embed a WHERE clause inside a HAVING expression.</strong> <code>HAVING COUNT(*) = (COUNT(*) WHERE country='China')</code> is not valid SQL. Use a scalar subquery instead: <code>HAVING COUNT(*) = (SELECT COUNT(*) FROM advertiser WHERE country='China')</code>.</li>\n            <li class=\"red\"><strong>SELECT aliases cannot be reused in WHERE or HAVING</strong> at the same query level — they don't exist yet when those clauses run. Wrap in an outer query or CTE.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Subqueries — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">HAVING cannot contain an inline WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Invalid SQL</span>\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) = (<span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">WHERE</span> country = <span class=\"bp-code-str\">'China'</span>)\n\n<span class=\"bp-code-cmt\">-- ✅ Use a scalar subquery</span>\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">FROM</span> advertiser\n  <span class=\"bp-code-kw\">WHERE</span> country = <span class=\"bp-code-str\">'China'</span>\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">SELECT alias not reusable in HAVING</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ n is not yet defined when HAVING runs</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> n\n<span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> n > <span class=\"bp-code-num\">3</span>;  <span class=\"bp-code-cmt\">-- ❌ MySQL extension, non-standard</span>\n\n<span class=\"bp-code-cmt\">-- ✅ Repeat the expression in HAVING (always safe)</span>\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(*) > <span class=\"bp-code-num\">3</span>;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Correlated: campaigns above their own advertiser's avg</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> c.campaignID, c.advertiserID, c.budget\n<span class=\"bp-code-kw\">FROM</span> campaign c\n<span class=\"bp-code-kw\">WHERE</span> c.budget > (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">AVG</span>(budget) <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">WHERE</span> advertiserID = c.advertiserID  <span class=\"bp-code-cmt\">-- outer reference</span>\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- IN vs EXISTS -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">IN vs EXISTS</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">IN materialises the whole list. EXISTS short-circuits on first match. For large tables EXISTS is faster; for small null-free sets IN is readable.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>NOT IN + NULLs = empty result.</strong> If advertiserID is ever NULL in campaign, NOT IN returns no rows. Use NOT EXISTS.</li>\n            <li class=\"green\"><strong>EXISTS returns TRUE/FALSE</strong> — the SELECT 1 inside is never evaluated for columns; it just tests row existence.</li>\n            <li><strong>IN is fine for small, null-free sets</strong> like <code>WHERE country IN ('China', 'Japan')</code>.</li>\n            <li class=\"orange\"><strong>Quick fix for NOT IN + NULLs:</strong> add <code>WHERE advertiserID IS NOT NULL</code> inside the subquery to explicitly exclude NULLs — but switching to NOT EXISTS is always the cleaner, more robust solution.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">IN vs EXISTS — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">IN: fine for small, null-free sets</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser\n<span class=\"bp-code-kw\">WHERE</span> advertiserID <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-str\">'A001'</span>, <span class=\"bp-code-str\">'A014'</span>);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">EXISTS: first match → faster on large sets</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserName <span class=\"bp-code-kw\">FROM</span> advertiser a\n<span class=\"bp-code-kw\">WHERE EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> 1 <span class=\"bp-code-kw\">FROM</span> campaign c\n  <span class=\"bp-code-kw\">WHERE</span> c.advertiserID = a.advertiserID\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">NOT IN vs NOT EXISTS (NULL safety)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WHERE</span> advertiserID <span class=\"bp-code-kw\">NOT IN</span> (<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign);\n<span class=\"bp-code-cmt\">-- ⚠️ if advertiserID is ever NULL in campaign → 0 rows</span>\n\n<span class=\"bp-code-kw\">WHERE NOT EXISTS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> 1 <span class=\"bp-code-kw\">FROM</span> campaign c\n  <span class=\"bp-code-kw\">WHERE</span> c.advertiserID = a.advertiserID\n);\n<span class=\"bp-code-cmt\">-- ✅ handles NULLs correctly</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Correlated Subquery -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Correlated Subquery</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A correlated subquery references the outer query's row. It re-executes once per outer row — answering per-row questions that a flat aggregate can't.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Use when the subquery answer depends on the current outer row</strong> — \"is this campaign's budget above its own advertiser's average?\"</li>\n            <li class=\"yellow\"><strong>Performance note:</strong> runs N times (once per outer row). For large tables, consider a CTE or derived table with GROUP BY instead.</li>\n            <li class=\"green\"><strong>EXISTS / NOT EXISTS are always correlated</strong> — they reference the outer row in their WHERE clause.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Correlated Subquery — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Campaigns above their own advertiser's average budget</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> c.campaignID, c.advertiserID, c.budget\n<span class=\"bp-code-kw\">FROM</span> campaign c\n<span class=\"bp-code-kw\">WHERE</span> c.budget > (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">AVG</span>(budget) <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">WHERE</span> advertiserID = c.advertiserID  <span class=\"bp-code-cmt\">← outer reference</span>\n)\n<span class=\"bp-code-kw\">ORDER BY</span> c.advertiserID, c.budget <span class=\"bp-code-kw\">DESC</span>;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- CTEs vs Derived Tables -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTEs vs Derived Tables</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both name a subquery result. Derived tables go inline in FROM. CTEs go at the top with WITH. CTEs win when the same result is needed more than once.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Derived table:</strong> <code>FROM (SELECT ...) AS alias</code> — alias is mandatory.</li>\n            <li class=\"green\"><strong>CTE:</strong> <code>WITH name AS (SELECT ...) SELECT ...</code> — define once, reference multiple times.</li>\n            <li class=\"yellow\"><strong>Use CTEs</strong> when you need to JOIN the same aggregate result to two different things, or to make deeply nested queries readable.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTEs — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Derived table — advertisers above average spend</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, total_budget\n<span class=\"bp-code-kw\">FROM</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> total_budget\n  <span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n) <span class=\"bp-code-kw\">AS</span> t\n<span class=\"bp-code-kw\">WHERE</span> t.total_budget > <span class=\"bp-code-num\">50000</span>;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">CTE — advertiser with max total spend (referenced twice)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WITH</span> spend <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> total\n  <span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n)\n<span class=\"bp-code-kw\">SELECT</span> a.advertiserName, s.total\n<span class=\"bp-code-kw\">FROM</span> advertiser a <span class=\"bp-code-kw\">JOIN</span> spend s <span class=\"bp-code-kw\">ON</span> a.advertiserID = s.advertiserID\n<span class=\"bp-code-kw\">WHERE</span> s.total = (<span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">MAX</span>(total) <span class=\"bp-code-kw\">FROM</span> spend);\n<span class=\"bp-code-cmt\">-- CTE used twice: in JOIN and in the subquery</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- CTE as Named View — Taming Self-Joins -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTE as Named View — Taming Self-Joins</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Pairs questions often need a multi-table JOIN just to set up the self-join. Writing that JOIN chain twice is messy and error-prone. A CTE names the pre-joined result once — then you self-join the CTE.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Define the \"unit of comparison\" as a CTE.</strong> What does one row represent? An advertiser's bill paid to a publisher. Name it <code>adv_publishers</code>, build it once, then ask: which two advertisers share the same publisher?</li>\n            <li class=\"yellow\"><strong>The pair guard (<code>pb1.advertiserID &lt; pb2.advertiserID</code>) lives on the self-join</strong>, not inside the CTE. The CTE just produces clean, flat rows — the comparison logic belongs in the outer query.</li>\n            <li class=\"red\"><strong>Without the CTE, each side of the self-join repeats the full 3-table chain.</strong> That's six tables in one query, double the aliases to track, and twice the places to introduce a bug.</li>\n            <li class=\"purple\"><strong>The CTE makes the query read in two clear stages:</strong> (1) build the flat view, (2) find pairs within it. Deeply nested self-joins collapse these stages into one unreadable mess.</li>\n            <li class=\"orange\"><strong>Name the CTE after what each row represents</strong>, not what the query does — <code>adv_publishers</code> tells you each row is one advertiser+publisher pairing; <code>join_result</code> tells you nothing.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CTE as Named View — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Without CTE — repeated JOIN chain on each side of the self-join</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> a1.advertiserName <span class=\"bp-code-kw\">AS</span> ADV1, a2.advertiserName <span class=\"bp-code-kw\">AS</span> ADV2, p1.name <span class=\"bp-code-kw\">AS</span> PUBLISHER\n<span class=\"bp-code-kw\">FROM</span> advertiser a1\n<span class=\"bp-code-kw\">JOIN</span> bill b1         <span class=\"bp-code-kw\">ON</span> a1.advertiserID = b1.advertiserID\n<span class=\"bp-code-kw\">JOIN</span> pubBill pb1     <span class=\"bp-code-kw\">ON</span> b1.advertiserID = pb1.advertiserID <span class=\"bp-code-kw\">AND</span> b1.billDate = pb1.billDate\n<span class=\"bp-code-kw\">JOIN</span> publisher p1    <span class=\"bp-code-kw\">ON</span> pb1.publisherID = p1.publisherID\n<span class=\"bp-code-kw\">JOIN</span> advertiser a2   <span class=\"bp-code-kw\">ON</span> a2.advertiserID != a1.advertiserID\n<span class=\"bp-code-kw\">JOIN</span> bill b2         <span class=\"bp-code-kw\">ON</span> a2.advertiserID = b2.advertiserID\n<span class=\"bp-code-kw\">JOIN</span> pubBill pb2     <span class=\"bp-code-kw\">ON</span> b2.advertiserID = pb2.advertiserID <span class=\"bp-code-kw\">AND</span> b2.billDate = pb2.billDate\n<span class=\"bp-code-kw\">WHERE</span> pb1.publisherID = pb2.publisherID\n  <span class=\"bp-code-kw\">AND</span> a1.advertiserID &lt; a2.advertiserID\n<span class=\"bp-code-kw\">ORDER BY</span> PUBLISHER;\n<span class=\"bp-code-cmt\">-- 7 tables, 7 aliases — easy to mismatch pb1 vs pb2</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ With CTE — join once, pair twice</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WITH</span> adv_publishers <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-cmt\">-- Each row: one advertiser's relationship with one publisher</span>\n  <span class=\"bp-code-kw\">SELECT</span> a.advertiserID, a.advertiserName, pb.publisherID, p.name <span class=\"bp-code-kw\">AS</span> publisherName\n  <span class=\"bp-code-kw\">FROM</span> advertiser a\n  <span class=\"bp-code-kw\">JOIN</span> bill b         <span class=\"bp-code-kw\">ON</span> a.advertiserID = b.advertiserID\n  <span class=\"bp-code-kw\">JOIN</span> pubBill pb     <span class=\"bp-code-kw\">ON</span> b.advertiserID = pb.advertiserID <span class=\"bp-code-kw\">AND</span> b.billDate = pb.billDate\n  <span class=\"bp-code-kw\">JOIN</span> publisher p    <span class=\"bp-code-kw\">ON</span> pb.publisherID = p.publisherID\n)\n<span class=\"bp-code-kw\">SELECT</span>\n  ap1.advertiserName  <span class=\"bp-code-kw\">AS</span> ADV1,\n  ap2.advertiserName  <span class=\"bp-code-kw\">AS</span> ADV2,\n  ap1.publisherName   <span class=\"bp-code-kw\">AS</span> SHARED_PUBLISHER\n<span class=\"bp-code-kw\">FROM</span> adv_publishers ap1\n<span class=\"bp-code-kw\">JOIN</span> adv_publishers ap2\n  <span class=\"bp-code-kw\">ON</span>  ap1.publisherID    = ap2.publisherID\n  <span class=\"bp-code-kw\">AND</span> ap1.advertiserID   &lt; ap2.advertiserID  <span class=\"bp-code-cmt\">-- ← pair guard here, not in CTE</span>\n<span class=\"bp-code-kw\">ORDER BY</span> SHARED_PUBLISHER;\n<span class=\"bp-code-cmt\">-- 4 tables defined once → self-join reads as 2 clean aliases</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Relational Division -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Relational Division</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">\"Find advertisers who used ALL publishers in a given set.\" Count how many of the target set each advertiser matched — it must equal the set size.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Recognise the pattern:</strong> \"ALL\", \"every\", \"for each\" in the question usually signals relational division. Filter to the target set with IN, GROUP BY the subject, HAVING COUNT(DISTINCT) = size of the target set.</li>\n            <li class=\"green\"><strong>Works for any \"all of\" question</strong> — advertisers using all strategy types, publishers serving all campaigns in a set, etc.</li>\n            <li class=\"yellow\"><strong>The HAVING count must exactly equal the target set size</strong> — one fewer means the advertiser missed at least one item.</li>\n            <li class=\"purple\"><strong>Double NOT EXISTS method:</strong> \"there is no publisher for which this advertiser is absent\" — two nested NOT EXISTS subqueries. Equivalent to the COUNT method but useful when you can't easily count the target set.</li>\n            <li class=\"red\"><strong>Easy to mix up with \"at least one\"</strong> — re-read the question. \"Advertiser used a publisher\" vs \"advertiser used all publishers\" are completely different problems requiring different queries.</li>\n            <li class=\"orange\"><strong>Count match ≠ content match.</strong> An advertiser with bills to any 2 publishers passes <code>HAVING COUNT = 2</code> even if those 2 publishers are completely different from the target set. When the question is \"used the same publishers as advertiser X\", restrict which publishers are counted first, then check the count.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Relational Division — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Advertisers who used BOTH Google AdSense AND Amazon</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> pb.advertiserID\n<span class=\"bp-code-kw\">FROM</span> pubBill pb\n<span class=\"bp-code-kw\">WHERE</span> pb.publisherID <span class=\"bp-code-kw\">IN</span> (<span class=\"bp-code-str\">'P0001'</span>, <span class=\"bp-code-str\">'P0004'</span>)\n<span class=\"bp-code-kw\">GROUP BY</span> pb.advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> pb.publisherID) = <span class=\"bp-code-num\">2</span>;\n<span class=\"bp-code-cmt\">-- Must equal target set size (2)</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Advertisers who used ALL strategy types</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> strategyType) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> strategyType) <span class=\"bp-code-kw\">FROM</span> campaign\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Count match ≠ content match trap</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Finds advertisers with the same NUMBER of publishers as A001</span>\n<span class=\"bp-code-cmt\">-- but those publishers could be entirely different ones!</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> pubBill\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(publisherID) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">FROM</span> pubBill <span class=\"bp-code-kw\">WHERE</span> advertiserID = <span class=\"bp-code-str\">'A001'</span>\n);\n\n<span class=\"bp-code-cmt\">-- ✅ Restrict to SAME publishers first, then check count</span>\n<span class=\"bp-code-kw\">SELECT</span> advertiserID <span class=\"bp-code-kw\">FROM</span> pubBill\n<span class=\"bp-code-kw\">WHERE</span> publisherID <span class=\"bp-code-kw\">IN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> publisherID <span class=\"bp-code-kw\">FROM</span> pubBill <span class=\"bp-code-kw\">WHERE</span> advertiserID = <span class=\"bp-code-str\">'A001'</span>\n)\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> publisherID) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-kw\">DISTINCT</span> publisherID) <span class=\"bp-code-kw\">FROM</span> pubBill <span class=\"bp-code-kw\">WHERE</span> advertiserID = <span class=\"bp-code-str\">'A001'</span>\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🟣 Expressions &amp; Structure</div>\n\n      <!-- CASE WHEN vs IF() -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CASE WHEN vs IF()</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">IF() is compact for two outcomes. CASE WHEN handles three or more and is the standard SQL form. Both can be used inside COUNT() for conditional counting.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>IF(condition, true_val, false_val)</strong> — MySQL shorthand, two branches only.</li>\n            <li class=\"green\"><strong>CASE WHEN</strong> — standard SQL, handles any number of branches.</li>\n            <li class=\"yellow\"><strong>Conditional count pattern:</strong> <code>COUNT(IF(strategyType='M', 1, NULL))</code> — COUNT skips NULLs, so only TRUE rows are counted.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">CASE WHEN vs IF() — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">IF(): label strategy type (two outcomes)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> campaignID, <span class=\"bp-code-fn\">IF</span>(strategyType = <span class=\"bp-code-str\">'M'</span>, <span class=\"bp-code-str\">'Mass Media'</span>, <span class=\"bp-code-str\">'Contextual'</span>) <span class=\"bp-code-kw\">AS</span> type_label\n<span class=\"bp-code-kw\">FROM</span> campaign;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">CASE WHEN: budget tier (multiple outcomes)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">CASE</span>\n    <span class=\"bp-code-kw\">WHEN</span> budget >= <span class=\"bp-code-num\">35000</span> <span class=\"bp-code-kw\">THEN</span> <span class=\"bp-code-str\">'Premium'</span>\n    <span class=\"bp-code-kw\">WHEN</span> budget >= <span class=\"bp-code-num\">20000</span> <span class=\"bp-code-kw\">THEN</span> <span class=\"bp-code-str\">'Standard'</span>\n    <span class=\"bp-code-kw\">WHEN</span> budget >= <span class=\"bp-code-num\">10000</span> <span class=\"bp-code-kw\">THEN</span> <span class=\"bp-code-str\">'Basic'</span>\n    <span class=\"bp-code-else\">ELSE</span> <span class=\"bp-code-str\">'Economy'</span>\n<span class=\"bp-code-kw\">END</span>\n<span class=\"bp-code-kw\">FROM</span> campaign;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Conditional count: high vs low budget campaigns</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-fn\">IF</span>(budget >= <span class=\"bp-code-num\">20000</span>, 1, <span class=\"bp-code-kw\">NULL</span>)) <span class=\"bp-code-kw\">AS</span> high_budget,\n  <span class=\"bp-code-fn\">COUNT</span>(<span class=\"bp-code-fn\">IF</span>(budget &lt;  <span class=\"bp-code-num\">20000</span>, 1, <span class=\"bp-code-kw\">NULL</span>)) <span class=\"bp-code-kw\">AS</span> low_budget\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Alias Scope -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Alias Scope — Where Can You Use a SELECT Alias?</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A SELECT alias is created during the SELECT phase — but SQL clauses run in a fixed order. Knowing when your alias exists tells you exactly where it's valid and where it'll throw an error.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>❌ WHERE — alias doesn't exist yet.</strong> WHERE runs before SELECT, so <code>WHERE total &gt; 3</code> will error if <code>total</code> is a SELECT alias. Repeat the expression, or wrap in a subquery/CTE.</li>\n            <li class=\"red\"><strong>❌ JOIN ON — same problem.</strong> The ON condition runs during FROM, before SELECT evaluates any aliases.</li>\n            <li class=\"green\"><strong>✅ ORDER BY — alias works fine.</strong> ORDER BY runs after SELECT, so <code>ORDER BY total_budget DESC</code> is valid and clean.</li>\n            <li class=\"yellow\"><strong>✅ HAVING — MySQL allows it (non-standard extension).</strong> Standard SQL says HAVING runs before SELECT, but MySQL evaluates SELECT aliases early so you can write <code>HAVING total &gt; 3</code>. This won't work in PostgreSQL or Oracle.</li>\n            <li class=\"orange\"><strong>Fix for WHERE:</strong> either repeat the full expression — <code>WHERE COUNT(*) &gt; 3</code> — or wrap the whole query in a subquery/CTE and filter the alias in the outer WHERE.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Alias Scope — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Alias in WHERE — errors in all databases</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">WHERE</span> total > <span class=\"bp-code-num\">3</span>   <span class=\"bp-code-cmt\">-- ❌ ERROR: 'total' unknown at WHERE stage</span>\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 1 — use HAVING (MySQL allows alias here)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> total > <span class=\"bp-code-num\">3</span>            <span class=\"bp-code-cmt\">-- ✅ MySQL extension: alias works in HAVING</span>\n<span class=\"bp-code-kw\">ORDER BY</span> total <span class=\"bp-code-kw\">DESC</span>;         <span class=\"bp-code-cmt\">-- ✅ alias always valid in ORDER BY</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Fix 2 — wrap in subquery to filter alias in outer WHERE</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> * <span class=\"bp-code-kw\">FROM</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">AS</span> total\n  <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n) <span class=\"bp-code-kw\">AS</span> t\n<span class=\"bp-code-kw\">WHERE</span> t.total > <span class=\"bp-code-num\">3</span>;  <span class=\"bp-code-cmt\">-- outer WHERE sees alias as a real column ✅</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- DDL & Data Entry -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DDL &amp; Data Entry</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">CREATE TABLE order matters (parent before child). Constraint names must be unique across the whole schema. INSERT parent rows before child rows.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Always use the column-list form for INSERT.</strong> <code>INSERT INTO campaign(campaignID, advertiserID, budget) VALUES (...)</code> is safe even if the table's column order changes later. <code>INSERT INTO campaign VALUES (...)</code> breaks silently when columns are reordered.</li>\n            <li><strong>AUTO_INCREMENT columns should be omitted from INSERT entirely</strong> — MySQL fills them in automatically. This is another reason the column-list form is required.</li>\n            <li class=\"red\"><strong>Two tables cannot share the same constraint name.</strong> Using <code>CONSTRAINT pk</code> everywhere causes conflicts — name them uniquely: <code>advertiser_pk</code>, <code>publisher_pk</code>.</li>\n            <li><strong>Foreign key order:</strong> CREATE and INSERT advertiser/publisher before campaign/bill/pubBill.</li>\n            <li class=\"yellow\"><strong>Always include the right column for the right table.</strong> <code>INSERT INTO pubBill VALUES (...)</code> requires a matching (advertiserID, billDate) to already exist in bill.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">DDL — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Named vs positional INSERT</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- ❌ Positional: silently wrong if columns reorder</span>\n<span class=\"bp-code-kw\">INSERT INTO</span> campaign <span class=\"bp-code-kw\">VALUES</span> (<span class=\"bp-code-str\">'C099'</span>, <span class=\"bp-code-str\">'A001'</span>, <span class=\"bp-code-num\">25000</span>, <span class=\"bp-code-str\">'M'</span>);\n\n<span class=\"bp-code-cmt\">-- ✅ Named: always maps to the right column</span>\n<span class=\"bp-code-kw\">INSERT INTO</span> campaign(campaignID, advertiserID, budget, strategyType)\n<span class=\"bp-code-kw\">VALUES</span> (<span class=\"bp-code-str\">'C099'</span>, <span class=\"bp-code-str\">'A001'</span>, <span class=\"bp-code-num\">25000</span>, <span class=\"bp-code-str\">'M'</span>);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Duplicate constraint name — ERROR</div>\n            <div class=\"bp-code-body\">CONSTRAINT pk PRIMARY KEY (advertiserID),   -- advertiser\nCONSTRAINT pk PRIMARY KEY (publisherID),   -- publisher: ERROR!</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Unique constraint names</div>\n            <div class=\"bp-code-body\">CONSTRAINT advertiser_pk          PRIMARY KEY (advertiserID),\nCONSTRAINT publisher_pk           PRIMARY KEY (publisherID),\nCONSTRAINT campaign_advertiserID_fk FOREIGN KEY (advertiserID)\n  REFERENCES advertiser(advertiserID);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Creation and insert order for AdSphere</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- CREATE order (parent before child):</span>\n1. advertiser  2. publisher  3. additionalCategory\n4. campaign    5. bill       6. pubBill\n\n<span class=\"bp-code-cmt\">-- INSERT same order — can't insert campaign for A999 if A999 missing</span>\n<span class=\"bp-code-kw\">INSERT INTO</span> campaign <span class=\"bp-code-kw\">VALUES</span> (<span class=\"bp-code-str\">'C099'</span>,...,<span class=\"bp-code-str\">'A999'</span>);  <span class=\"bp-code-cmt\">-- ❌ FK violation</span></div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Finding Row that Owns a MAX -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Finding the Row That Owns a MAX</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">\"Find the campaign with the highest budget per advertiser.\" SELECT + GROUP BY only gives you the max value — you need a second pass to get the full row.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>You cannot select the full row in the same GROUP BY that computes the max.</strong> <code>SELECT advertiserID, campaignID, MAX(budget)</code> — campaignID is undefined per group.</li>\n            <li class=\"green\"><strong>Fix:</strong> Use a derived table or CTE to find the max per group, then JOIN back to get the full row that matches.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Max Row — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Cannot select campaignID in the same GROUP BY as MAX</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, campaignID, <span class=\"bp-code-fn\">MAX</span>(budget)\n<span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">GROUP BY</span> advertiserID; -- ERROR</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ CTE — find max per advertiser, then join back</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WITH</span> maxes <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">MAX</span>(budget) <span class=\"bp-code-kw\">AS</span> top\n  <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n)\n<span class=\"bp-code-cmt\">-- ✅ Pass 2: join back to get full rows</span>\n<span class=\"bp-code-kw\">SELECT</span> c.advertiserID, c.campaignID, c.budget\n<span class=\"bp-code-kw\">FROM</span> campaign c\n<span class=\"bp-code-kw\">JOIN</span> maxes <span class=\"bp-code-kw\">ON</span> c.advertiserID = maxes.advertiserID\n         <span class=\"bp-code-kw\">AND</span> c.budget = maxes.top;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Inline derived table version</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> c.advertiserID, c.campaignID, c.budget\n<span class=\"bp-code-kw\">FROM</span> campaign c\n<span class=\"bp-code-kw\">JOIN</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">MAX</span>(budget) <span class=\"bp-code-kw\">AS</span> top\n  <span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n) <span class=\"bp-code-kw\">AS</span> maxes <span class=\"bp-code-kw\">ON</span> c.advertiserID = maxes.advertiserID\n          <span class=\"bp-code-kw\">AND</span> c.budget = maxes.top;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Double Aggregation -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Double Aggregation — Can't Nest Aggregates</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">SQL forbids nesting aggregate functions directly — <code>MAX(SUM(...))</code> is a syntax error. Compute the inner aggregate first, then query that result.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"red\"><strong>You cannot write <code>MAX(SUM(budget))</code> in a single query.</strong> SQL aggregates cannot be nested — <code>SUM</code> collapses rows into groups and <code>MAX</code> can't then collapse those groups again in the same pass.</li>\n            <li class=\"green\"><strong>Fix with a CTE:</strong> compute the <code>SUM</code> per group first, then reference <code>MAX(total)</code> from that named result. The CTE runs once; the subquery reads from it — no double scan.</li>\n            <li class=\"yellow\"><strong>Alternative — derived table:</strong> works identically but forces the database to run the <code>GROUP BY</code> twice (once for the outer query, once inside the subquery). Use the CTE version for clarity and performance.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Double Aggregation — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">❌ Cannot nest aggregates — syntax error</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> total = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">MAX</span>(<span class=\"bp-code-fn\">SUM</span>(budget))  <span class=\"bp-code-cmt\">-- ❌ nested aggregate: ERROR</span>\n  <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ CTE — compute SUM once, reuse for MAX (preferred)</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">WITH</span> spend <span class=\"bp-code-kw\">AS</span> (\n  <span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> total\n  <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n)\n<span class=\"bp-code-kw\">SELECT</span> advertiserID, total\n<span class=\"bp-code-kw\">FROM</span> spend\n<span class=\"bp-code-kw\">WHERE</span> total = (<span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">MAX</span>(total) <span class=\"bp-code-kw\">FROM</span> spend);\n<span class=\"bp-code-cmt\">-- CTE runs once; MAX reads from already-computed rows</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">✅ Derived table — works but scans campaign twice</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">SELECT</span> advertiserID, <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> total\n<span class=\"bp-code-kw\">FROM</span> campaign\n<span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n<span class=\"bp-code-kw\">HAVING</span> <span class=\"bp-code-fn\">SUM</span>(budget) = (\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">MAX</span>(t) <span class=\"bp-code-kw\">FROM</span> (\n    <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">SUM</span>(budget) <span class=\"bp-code-kw\">AS</span> t\n    <span class=\"bp-code-kw\">FROM</span> campaign\n    <span class=\"bp-code-kw\">GROUP BY</span> advertiserID\n  ) <span class=\"bp-code-kw\">AS</span> sub  <span class=\"bp-code-cmt\">-- campaign scanned a second time</span>\n);</div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"bp-section-header\">🟡 Proc &amp; Triggers</div>\n\n      <!-- Stored Procedures -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Stored Procedures</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A stored procedure is a named, saved block of SQL — define once, call repeatedly with CALL. Keeps business logic in the database, not scattered across application code.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>Single-statement body:</strong> no BEGIN…END or delimiter change needed. Multi-statement bodies require <code>DELIMITER $$</code> and <code>BEGIN…END</code>.</li>\n            <li class=\"yellow\"><strong>Always change DELIMITER back to ; after CREATE.</strong> Forgetting this breaks every subsequent statement in your script.</li>\n            <li><strong>IN</strong> — caller passes value in. <strong>OUT</strong> — procedure writes a value out to <code>@var</code>. <strong>INOUT</strong> — both directions.</li>\n            <li class=\"red\"><strong>Never name a local DECLARE variable the same as a column.</strong> MySQL silently prefers the column — the variable is never set, causing subtle, traceless bugs.</li>\n            <li class=\"green\"><strong>Use SELECT … INTO var</strong> to assign a query result to a local variable. The SELECT must return exactly one row.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Stored Procedures — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">IN parameter — filter campaigns by advertiser</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">CREATE PROCEDURE</span> GetCampaignsByAdvertiser(<span class=\"bp-code-kw\">IN</span> p_id <span class=\"bp-code-fn\">CHAR</span>(<span class=\"bp-code-num\">4</span>))\n  <span class=\"bp-code-kw\">SELECT</span> campaignID, budget, strategyType\n  <span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">WHERE</span> advertiserID = p_id;\n\n<span class=\"bp-code-kw\">CALL</span> GetCampaignsByAdvertiser(<span class=\"bp-code-str\">'A001'</span>);</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">OUT parameter — return a count to the caller</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">CREATE PROCEDURE</span> GetCampaignCount(<span class=\"bp-code-kw\">IN</span> p_id <span class=\"bp-code-fn\">CHAR</span>(<span class=\"bp-code-num\">4</span>), <span class=\"bp-code-kw\">OUT</span> total <span class=\"bp-code-fn\">INT</span>)\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">INTO</span> total <span class=\"bp-code-kw\">FROM</span> campaign\n  <span class=\"bp-code-kw\">WHERE</span> advertiserID = p_id;\n\n<span class=\"bp-code-kw\">CALL</span> GetCampaignCount(<span class=\"bp-code-str\">'A001'</span>, @total);\n<span class=\"bp-code-kw\">SELECT</span> @total;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Multi-statement with DECLARE + IF logic</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">DELIMITER</span> $$\n<span class=\"bp-code-kw\">CREATE PROCEDURE</span> GetAdvertiserSummary(<span class=\"bp-code-kw\">IN</span> p_id <span class=\"bp-code-fn\">CHAR</span>(<span class=\"bp-code-num\">4</span>), <span class=\"bp-code-kw\">OUT</span> total <span class=\"bp-code-fn\">INT</span>)\n<span class=\"bp-code-kw\">BEGIN</span>\n  <span class=\"bp-code-kw\">DECLARE</span> v_campaigns <span class=\"bp-code-fn\">INT</span>;\n  <span class=\"bp-code-kw\">DECLARE</span> v_bills     <span class=\"bp-code-fn\">INT</span>;\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">INTO</span> v_campaigns <span class=\"bp-code-kw\">FROM</span> campaign <span class=\"bp-code-kw\">WHERE</span> advertiserID = p_id;\n  <span class=\"bp-code-kw\">SELECT</span> <span class=\"bp-code-fn\">COUNT</span>(*) <span class=\"bp-code-kw\">INTO</span> v_bills     <span class=\"bp-code-kw\">FROM</span> bill     <span class=\"bp-code-kw\">WHERE</span> advertiserID = p_id;\n  <span class=\"bp-code-kw\">SET</span> total = v_campaigns + v_bills;\n<span class=\"bp-code-kw\">END</span>$$\n<span class=\"bp-code-kw\">DELIMITER</span> ;</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Triggers -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Triggers</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">A trigger fires automatically on INSERT, UPDATE, or DELETE — you never call it. BEFORE triggers can reject a change with SIGNAL; AFTER triggers are used for audit logging.</div>\n          <ul class=\"bp-rules\">\n            <li><strong>BEFORE INSERT/UPDATE</strong> — validate and block. <code>SIGNAL sqlstate '45000'</code> aborts the operation and rolls it back.</li>\n            <li><strong>AFTER INSERT/UPDATE/DELETE</strong> — log changes, update summaries. The data change has already happened; you cannot block it here.</li>\n            <li class=\"yellow\"><strong>NEW.col</strong> = the incoming value (INSERT/UPDATE). <strong>OLD.col</strong> = the value before the change (UPDATE/DELETE). INSERT has no OLD; DELETE has no NEW.</li>\n            <li class=\"red\"><strong>Triggers have no parameters</strong> — they read NEW and OLD instead. You cannot CALL a trigger.</li>\n            <li class=\"green\"><strong>Naming convention:</strong> <code>before_campaign_insert</code>, <code>after_campaign_update</code> — timing + table + event makes purpose immediately obvious.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Triggers — AdSphere Examples</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">BEFORE INSERT — reject campaigns with non-positive budget</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-kw\">DELIMITER</span> $$\n<span class=\"bp-code-kw\">CREATE TRIGGER</span> before_campaign_insert\n  <span class=\"bp-code-kw\">BEFORE INSERT ON</span> campaign <span class=\"bp-code-kw\">FOR EACH ROW</span>\n<span class=\"bp-code-kw\">BEGIN</span>\n  <span class=\"bp-code-kw\">IF</span> NEW.budget &lt;= <span class=\"bp-code-num\">0</span> <span class=\"bp-code-kw\">THEN</span>\n    <span class=\"bp-code-kw\">SIGNAL</span> sqlstate <span class=\"bp-code-str\">'45000'</span>\n      <span class=\"bp-code-kw\">SET</span> message_text = <span class=\"bp-code-str\">'budget must be positive'</span>;\n  <span class=\"bp-code-kw\">END IF</span>;\n<span class=\"bp-code-kw\">END</span>$$\n<span class=\"bp-code-kw\">DELIMITER</span> ;</div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">AFTER UPDATE — audit log every budget change</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Create log table first:</span>\n<span class=\"bp-code-kw\">CREATE TABLE</span> budget_audit (\n  campaignID <span class=\"bp-code-fn\">CHAR</span>(<span class=\"bp-code-num\">4</span>), oldBudget <span class=\"bp-code-fn\">INT</span>,\n  newBudget <span class=\"bp-code-fn\">INT</span>, changedAt <span class=\"bp-code-fn\">DATETIME</span>\n);\n\n<span class=\"bp-code-kw\">CREATE TRIGGER</span> after_campaign_update\n  <span class=\"bp-code-kw\">AFTER UPDATE ON</span> campaign <span class=\"bp-code-kw\">FOR EACH ROW</span>\n<span class=\"bp-code-kw\">INSERT INTO</span> budget_audit\n<span class=\"bp-code-kw\">VALUES</span>(OLD.campaignID, OLD.budget, NEW.budget, <span class=\"bp-code-fn\">CURRENT_TIMESTAMP</span>);</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Proc vs Trigger -->\n      <div class=\"bp-card\">\n        <div class=\"bp-card-front\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Proc vs Trigger — When to Use Which</span><span class=\"bp-flip-badge\">examples →</span></div>\n          <div class=\"bp-card-desc\">Both contain SQL logic stored in the database — but procedures are called explicitly by an application; triggers fire automatically when data changes.</div>\n          <ul class=\"bp-rules\">\n            <li class=\"green\"><strong>Use a Procedure when</strong> the operation is user-initiated (e.g., \"generate spend report for A001\") or when you need to pass in parameters and get values back.</li>\n            <li class=\"orange\"><strong>Use a Trigger when</strong> a rule must fire for every INSERT/UPDATE/DELETE regardless of which application touches the table — validation, audit logs, cascades.</li>\n            <li class=\"red\"><strong>A trigger cannot accept IN/OUT parameters</strong> — it has no caller. It reads NEW/OLD instead.</li>\n            <li class=\"yellow\"><strong>Only a BEFORE trigger can cancel a DML.</strong> AFTER triggers run too late — the change is already committed by the time they execute.</li>\n          </ul>\n        </div>\n        <div class=\"bp-card-back\" style=\"display:none\">\n          <div class=\"bp-card-header\"><span class=\"bp-card-header-title\">Proc vs Trigger — Decision Table</span><span class=\"bp-flip-badge\">← back</span></div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">Side-by-side property comparison</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Property              Procedure         Trigger</span>\n<span class=\"bp-code-cmt\">-- How it runs           CALL proc()       auto on DML event</span>\n<span class=\"bp-code-cmt\">-- IN/OUT parameters     YES               NO</span>\n<span class=\"bp-code-cmt\">-- Can block a change?   n/a               YES (BEFORE + SIGNAL)</span>\n<span class=\"bp-code-cmt\">-- Reads NEW / OLD?      NO                YES</span>\n<span class=\"bp-code-cmt\">-- IF / WHILE logic      YES               YES</span>\n<span class=\"bp-code-cmt\">-- Best for              reports, batch    validation, audit</span></div>\n          </div>\n          <div class=\"bp-code-block\">\n            <div class=\"bp-code-label\">AdSphere scenario mapping</div>\n            <div class=\"bp-code-body\"><span class=\"bp-code-cmt\">-- Log every budget change automatically</span>\n<span class=\"bp-code-cmt\">→ Trigger (AFTER UPDATE on campaign)</span>\n\n<span class=\"bp-code-cmt\">-- Generate spend report for any advertiser</span>\n<span class=\"bp-code-cmt\">→ Stored Procedure (IN advertiserID)</span>\n\n<span class=\"bp-code-cmt\">-- Prevent campaigns with budget ≤ 0</span>\n<span class=\"bp-code-cmt\">→ Trigger (BEFORE INSERT on campaign)</span>\n\n<span class=\"bp-code-cmt\">-- Archive a campaign row when deleted</span>\n<span class=\"bp-code-cmt\">→ Trigger (AFTER DELETE on campaign)</span>\n\n<span class=\"bp-code-cmt\">-- Return total spend + bill count for advertiser</span>\n<span class=\"bp-code-cmt\">→ Stored Procedure (IN + OUT params)</span></div>\n          </div>\n        </div>\n      </div>\n\n        </div>\n";
