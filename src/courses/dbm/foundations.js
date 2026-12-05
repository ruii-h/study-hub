// The Non-SQL theory (design and storage), the third choice on the schema switch; edit here.
import { ER_KEY, er } from './er.js';

const sec = (h, body) => `<div class="t-section"><div class="t-h2">${h}</div>${body}</div>`;
const p = s => `<p class="t-p">${s}</p>`;
const ul = a => `<ul class="t-rule-list">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const tb = (head, rows) => `<div class="t-table-wrap"><table class="t-mini-table"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const box = (kind, s) => `<div class="t-callout ${kind}">${s}</div>`;
const code = (h, s) => `<div class="t-code"><div class="t-code-header">${h}</div><div class="t-code-body">${s}</div></div>`;

const groups = [
  ['Database Environment', [
    ['💾', 'Data, Information & Metadata', 'What a database stores, and what turns it into something useful.',
      sec('Key terms', tb(['Term', 'Meaning'], [
        ['<b>Data</b>', 'Stored representations of meaningful objects and events'],
        ['Structured data', 'Numbers, strings, dates'],
        ['Unstructured data', 'Images, video, documents'],
        ['<b>Information</b>', 'Data processed to increase the knowledge of its user'],
        ['<b>Metadata</b>', 'Data describing the properties and context of user data: type, size, allowable values, documentation'],
        ['<b>Database</b>', 'An organised collection of logically related data']])) +
      sec('Data vs information', p('A bare list of names and numbers is <strong>data</strong>. Add headings and context, or summarise it in a chart for a manager, and it becomes <strong>information</strong>.') +
        box('info', 'Real systems (for example TikTok) need data management that is at least <strong>efficient</strong>, <strong>reliable</strong> (24×7) and <strong>secure</strong>.'))],
    ['🗄️', 'The Database Approach & DBMS', 'One shared, controlled store instead of separate files per application.',
      sec('The database approach', ul(['A <strong>central repository</strong> of shared data', 'Data is managed by a <strong>controlling agent</strong>', 'Stored in a standardised, convenient form']) +
        box('info', 'A <strong>DBMS</strong> is software to create, maintain and give controlled access to databases. Data is stored without unnecessary redundancy but still looks well integrated to users.')) +
      sec('Why use it', ul(['Integration and data sharing', 'Minimal data redundancy', 'Program–data independence'])) +
      sec('Components of the database environment', tb(['Component', 'Role'], [
        ['Repository', 'Central store of metadata'], ['Database', 'Store of the data'], ['DBMS', 'Software that manages the database'],
        ['Application programs', 'Software that uses the data'], ['User interface', 'Text and graphical screens'], ['CASE tools', 'Computer-aided software engineering'],
        ['Data administrators', 'Maintain the database'], ['System developers', 'Design applications'], ['End users', 'Use the applications and databases']])) +
      sec('Where databases are used', ul(['Personal databases', 'Two-tier and multitier client/server databases', 'Enterprise applications: ERP systems, data warehouses']) +
        p('Enterprise DBMSs include Oracle, SQL Server and DB2; Access is a desktop DBMS; <strong>MySQL</strong> is open source.'))]
  ]],
  ['E-R Modelling', [
    ['📜', 'Business Rules & Entities', 'Conceptual design starts from the rules of the business.',
      sec('Business rules', p('A statement that defines or constrains some aspect of the business.') +
        p('A good rule is <strong>declarative</strong> (what, not how), <strong>precise</strong>, <strong>atomic</strong>, <strong>consistent</strong>, <strong>expressible</strong>, <strong>distinct</strong> and <strong>business-oriented</strong>.') +
        box('warn', 'Weak: “A student may register for a course if he or she can.”') +
        box('success', 'Good: “A student may register for a course only if he or she has completed its prerequisites.”')) +
      sec('Entities', p('A person, place, object, event or concept the organisation wants data about.') +
        ul(['<strong>Entity type</strong>: a collection with common properties (drawn as a rectangle)', '<strong>Entity instance</strong>: one single occurrence']) +
        box('info', 'An entity <strong>should</strong> have many instances and several attributes. It should <strong>not</strong> be a user of the system or an output such as a report.'))],
    ['🏷️', 'Attributes & Identifiers', 'The properties of an entity, and which one identifies it.',
      sec('Attribute types', tb(['Type', 'Meaning', 'Example'], [
        ['Simple', 'Cannot be broken down', 'Postal code'], ['Composite', 'Has component parts', 'Address (street, city, state, postal code)'],
        ['Single-valued', 'One value per instance', 'Date hired'], ['Multivalued { }', 'Many values per instance', '{Skill}'],
        ['Stored', 'Kept as data', 'Date employed'], ['Derived [ ]', 'Calculated from other data', '[Years employed]']]) +
        box('info', 'IS112 rule: <strong>all derived attributes must appear in the E-R model</strong>.')) +
      sec('Identifiers', p('An attribute (or combination) that uniquely identifies each instance. It is <strong>underlined</strong>. An entity may have several <strong>candidate identifiers</strong> but only one identifier.') +
        ul(['Its value should not change', 'It is never null', 'Prefer a simple identifier over a long composite one']) +
        code('Multivalued composite attribute', 'STUDENT\n  ID (identifier)\n  Name\n  {Activity_Record (Activity, No_of_Years)}'))],
    ['🔀', 'Relationships & Cardinality', 'How entities are associated, and how many of each.',
      sec('Relationships', p('A meaningful association between entity types, drawn as a line. A relationship can have its own attributes when they depend on <strong>all</strong> participants (for example the Grade an employee gets for a course). Two entities may have more than one relationship.') + ER_KEY +
        er(['EMPLOYEE: *EmployeeID, Name', 'COURSE: *CourseID, Title'], ['EMPLOYEE * - * COURSE Completes: Grade'])) +
      sec('Degree', tb(['Degree', 'Entity types involved'], [['Unary', '1 (an entity related to its own type)'], ['Binary', '2'], ['Ternary', '3']])) +
      sec('Cardinality', p('Maximum cardinality gives <strong>1:1</strong>, <strong>1:M</strong> or <strong>M:N</strong>. Minimum cardinality says whether participation is <strong>optional</strong> (0) or <strong>mandatory</strong> (1 or more).') +
        tb(['Minimum', 'Maximum', 'Read as'], [['1', '1', 'one and only one'], ['1', 'many', 'at least one'], ['0', 'many', 'any number'], ['0', '1', 'at most one']]) +
        er(['DEPARTMENT: *DeptID, DeptName', 'EMPLOYEE: *EmployeeID, Name', 'PARKING_SPACE: *SpaceNo'], ['DEPARTMENT 1 - + EMPLOYEE Employs', 'EMPLOYEE 1 - ? PARKING_SPACE Allocated']) +
        box('info', 'The <strong>maximum</strong> symbol sits closest to the entity. Read each direction separately: “An instance of A … (cardinality) B”, then from B back to A.'))],
    ['🧩', 'Weak & Associative Entities', 'Entities that depend on others, or that are also relationships.',
      sec('Strong vs weak', tb(['Strong entity', 'Weak entity'], [['Exists independently', 'Depends on an owner entity'], ['Has its own identifier', 'Identifier = owner’s identifier + its partial identifier'], ['Single-line rectangle', 'Double-line rectangle']]) +
        p('The link to the owner is the <strong>identifying relationship</strong> (double line). Example: a dependent is identified by Employee_ID plus Dependent_Name.') +
        er(['EMPLOYEE: *Employee_ID, Name', 'DEPENDENT(w): ~Dependent_Name, DateOfBirth'], ['EMPLOYEE 1 = * DEPENDENT Has'])) +
      sec('Associative entities', p('It is an entity (has attributes) <strong>and</strong> a relationship (links entities). Drawn as a rounded rectangle.') +
        ul(['Ternary and higher relationships <strong>must</strong> be modelled as associative entities', 'Unary or binary: only if it is many-to-many <strong>and</strong> has at least one attribute', 'It may or may not have its own identifier', 'It may have relationships of its own']) +
        er(['EMPLOYEE: *EmployeeID, Name', 'CERTIFICATE(a): *CertificateNo, DateCompleted', 'COURSE: *CourseID, Title'], ['EMPLOYEE 1 - * CERTIFICATE', 'COURSE 1 - * CERTIFICATE']) +
        box('warn', 'The “many” symbols face <strong>toward the associative entity</strong>, not toward the other entities.'))]
  ]],
  ['Enhanced E-R', [
    ['🌳', 'Supertypes & Subtypes', 'Share common attributes once; keep the special ones where they belong.',
      sec('Definitions', ul(['<strong>Supertype</strong>: a generic entity type related to one or more subtypes', '<strong>Subtype</strong>: a subgrouping with attributes of its own', '<strong>Inheritance</strong>: subtypes get all attributes and relationships of the supertype; a subtype instance is also a supertype instance'])) +
      er(['EMPLOYEE: *Employee_Number, Name, Address, Date_Hired, Employee_Type', 'HOURLY: Hourly_Rate', 'SALARIED: Annual_Salary, Stock_Option', 'CONSULTANT: Contract_Number, Billing_Rate'],
        ['EMPLOYEE 1 - ? HOURLY subtype d', 'EMPLOYEE 1 - ? SALARIED subtype d', 'EMPLOYEE 1 - ? CONSULTANT subtype d']) +
      sec('Where relationships go', p('A relationship at the <strong>supertype</strong> applies to every subtype. One special to a subtype is drawn at the <strong>subtype</strong>: every patient has a responsible physician, but only resident patients are assigned a bed.')) +
      sec('Two directions', tb(['Process', 'Direction'], [['<b>Generalisation</b>: combine specialised types into a general one', 'Bottom-up'], ['<b>Specialisation</b>: split a supertype into subtypes', 'Top-down']])) +
      box('info', 'Use supertype/subtype when some attributes, or some relationships, apply to only some instances.')],
    ['⚖️', 'Supertype Constraints', 'Completeness, disjointness and the subtype discriminator.',
      sec('Completeness: must it belong to a subtype?', tb(['Rule', 'Line', 'Example'], [['Total specialisation: yes', 'Double', 'A patient must be an outpatient or a resident'], ['Partial specialisation: no', 'Single', 'A vehicle may be a car, a truck or neither']])) +
      sec('Disjointness: can it be in two at once?', tb(['Rule', 'Symbol', 'Example'], [['Disjoint: only one subtype', 'd', 'Outpatient or resident, not both'], ['Overlap: can be several', 'o', 'A person may be employee and alumnus']])) +
      sec('Subtype discriminator', p('A supertype attribute whose value decides the subtype.') +
        ul(['<strong>Disjoint</strong>: a simple attribute with alternative values, e.g. Employee_Type', '<strong>Overlap</strong>: a composite attribute with one yes/no flag per subtype']) +
        box('warn', 'IS112 rule: every model with supertype/subtype <strong>must</strong> have a subtype discriminator.'))]
  ]],
  ['Relational Model & Mapping', [
    ['📋', 'Relations, Keys & Integrity', 'What makes a table a relation.',
      sec('A relation', p('A named two-dimensional table of data.') +
        ul(['Unique relation name and unique column names', 'Every value is <strong>atomic</strong> (not multivalued, not composite)', 'Every row is unique', 'Column order and row order do not matter']) +
        box('warn', '<strong>Relation</strong> (a table) is not the same as <strong>relationship</strong> (E-R model).')) +
      sec('Keys', ul(['<strong>Primary key</strong>: uniquely identifies each row; simple or composite; never null; each relation has one', '<strong>Foreign key</strong>: attribute(s) that are the primary key of another relation']) +
        code('Schema as text', 'STUDENT (StudentID, Name, Major, Email)')) +
      sec('Integrity constraints', tb(['Constraint', 'Rule'], [['Domain', 'Allowable values of an attribute'], ['Entity', 'No primary key attribute may be null'], ['Referential', 'A foreign key matches a primary key value, or is null']])) +
      sec('Deleting a referenced row', tb(['Option', 'Effect'], [['Restrict', 'Deletion refused while other rows refer to it'], ['Cascade', 'Referring rows are deleted too'], ['Set-to-Null', 'Referring foreign keys become null']]) +
        p('Referential integrity arrows point <strong>from the foreign key table to the parent table</strong>.'))],
    ['🗺️', 'Mapping E-R to Relations', 'The seven steps from diagram to tables.',
      sec('A diagram to map', er(['CUSTOMER: *CustomerID, Name', 'ORDER: *OrderID, OrderDate', 'PRODUCT: *ProductID, Description'], ['CUSTOMER 1 - * ORDER Places', 'ORDER * - + PRODUCT Contains: Quantity'])) +
      sec('The seven steps', tb(['#', 'What', 'How'], [
        ['1', 'Regular entity', 'One relation. Composite → only its parts. Multivalued → new relation with a FK. Derived → not stored'],
        ['2', 'Weak entity', 'Own relation; PK = partial identifier + owner’s PK (FK, not null)'],
        ['3', 'Binary 1:M', 'PK of the one side becomes a FK on the many side'],
        ['3', 'Binary M:N', 'New relation whose PK is both PKs'],
        ['3', 'Binary 1:1', 'PK of the mandatory side becomes a FK on the optional side'],
        ['4', 'Associative entity', 'No identifier → PK is both PKs. Identifier assigned → it is the PK'],
        ['5', 'Unary 1:1 / 1:M', 'Recursive FK in the same relation'],
        ['5', 'Unary M:N', 'Two relations: the entity and an associative one with two FKs to it as PK'],
        ['6', 'Ternary / n-ary', 'One relation per entity plus one for the associative entity with FKs to each'],
        ['7', 'Supertype / subtype', 'One relation each. Supertype keeps common attributes and discriminator; subtype PK = supertype PK (1:1)']])) +
      code('Examples', '1:M   CUSTOMER (CustomerID, Name)\n      ORDER (OrderID, OrderDate, CustomerID*)\n\nM:N   EMPLOYEE (EmpID, Name)\n      COURSE (CourseID, Title)\n      COMPLETES (EmpID*, CourseID*, DateCompleted)\n\nUnary EMPLOYEE (EmpID, Name, ManagerID*)\n\n* = foreign key; PK is listed first (both columns in COMPLETES)')]
  ]],
  ['Normalisation', [
    ['⚠️', 'Anomalies & Functional Dependency', 'Why one big table causes trouble.',
      sec('Anomalies', tb(['Anomaly', 'Problem'], [['Insertion', 'Cannot add one fact without an unrelated one (a new employee must take a class)'], ['Deletion', 'Removing a row loses other facts (the only record of a course)'], ['Update', 'One change must be repeated in many rows']]) +
        box('info', 'Cause: two themes (entity types) in one relation. A <strong>well-structured relation</strong> has minimal redundancy and no anomalies. <strong>Normalisation</strong> decomposes relations to get there.')) +
      sec('Functional dependency', p('The value of the <strong>determinant</strong> determines the value of another attribute.') +
        code('Notation', 'ID    → Name, AveGPA, Nationality\nEmail → Name, AveGPA, Nationality') +
        ul(['<strong>Candidate key</strong>: a minimal attribute set that identifies a row; the PK is one of them', '<strong>Non-key attribute</strong>: not a candidate key or part of one']) +
        box('warn', 'With a data definition, judge dependencies from the definition, not the sample rows. With sample data only, read the data carefully.'))],
    ['🪜', '1NF, 2NF & 3NF', 'Remove partial, then transitive, dependencies.',
      sec('The normal forms', tb(['Form', 'Requirement'], [['1NF', 'No multivalued attributes; every value atomic (every relation is in 1NF)'], ['2NF', '1NF + no <b>partial</b> dependency (part of a candidate key determines a non-key attribute)'], ['3NF', '2NF + no <b>transitive</b> dependency (non-key determines non-key)']])) +
      sec('To 2NF', code('Remove partial dependencies', 'EMPLOYEE2 (EmpID, CourseID, Name, DeptName, Salary,\n           DateCompleted, CourseTitle)\n\nEmpID             → Name, DeptName, Salary    (partial)\nCourseID          → CourseTitle               (partial)\nEmpID, CourseID   → DateCompleted\n\nEMP        (EmpID, Name, DeptName, Salary)\nCOURSE     (CourseID, CourseTitle)\nEMP_COURSE (EmpID*, CourseID*, DateCompleted)')) +
      sec('To 3NF', code('Remove transitive dependencies', 'CUSTOMER_ORDER (OrderID, OrderDate, CustomerID,\n                CustomerName, CustomerAddress)\n\nCustomerID → CustomerName, CustomerAddress    (transitive)\n\nORDER    (OrderID, OrderDate, CustomerID*)\nCUSTOMER (CustomerID, CustomerName, CustomerAddress)')) +
      sec('Beyond 3NF', p('Boyce-Codd NF (every determinant is a candidate key), 4NF (no multivalued dependencies), 5NF, Domain-key NF.'))]
  ]],
  ['Storage & Indexing', [
    ['💽', 'Disks, Pages & Files', 'Why query time is mostly about disk reads.',
      sec('Storage', tb(['Main memory', 'Secondary storage'], [['Fast, expensive, volatile', 'Slow, cheap, persistent']]) +
        p('A database usually lives on secondary storage, so response time is dominated by <strong>I/O cost</strong>. Data moves in <strong>pages</strong> (disk blocks), typically 1K–16K bytes.')) +
      sec('Records in pages', p('A table is stored as a file of records. Records may <strong>not cross page boundaries</strong>.') +
        code('Formulas', 'Blocking factor = floor(page size / record size)\nPages in file   = ceil(number of records / blocking factor)')) +
      sec('File organisations', tb(['Type', 'Idea'], [['Heap', 'Records anywhere, in no order'], ['Sequential', 'Ordered by a search key (not necessarily the PK)'], ['Indexing', 'Extra structure to speed up access']])) +
      sec('Worked example', code('Actor: 28-byte records, 100,000 rows, 512-byte pages, heap', 'Blocking factor = floor(512 / 28)      = 18\nPages           = ceil(100000 / 18)    = 5556\nFind unique ID (average)               ≈ 2778 I/Os\nFind all with a date of birth          = 5556 I/Os')) +
      sec('Searching a sorted file', p('<strong>Linear search</strong> reads page after page. <strong>Binary search</strong> halves the range each time, about log₂(pages): for 128 pages, about 7 reads instead of 64 on average.'))],
    ['🌲', 'Indexes', 'Small sorted files that point into big ones.',
      sec('Basics', p('Index entries are <strong>(search key, pointer)</strong> pairs, sorted by key. The index is much smaller than the data file.') +
        tb(['Index', 'Meaning'], [['Primary (clustering)', 'The file itself is sorted on the indexed attribute'], ['Secondary (non-clustering)', 'Order differs from the file order']])) +
      sec('Sparse index', p('One entry per data page, holding the smallest key in that page. Only possible on a primary index. To find S: take the largest entry ≤ S, then search from where it points.') +
        box('info', 'One entry per page (not per record) keeps the index small and fast to search.')) +
      sec('Multilevel index and ISAM', p('If the index is large, treat it as a sequential file and index it again, giving a tree-like structure. <strong>ISAM</strong> is the common version, with overflow pages for later inserts. These indexes also help <strong>range</strong> queries:') +
        code('Range selection', 'SELECT * FROM employee WHERE eid BETWEEN 100 AND 120;'))]
  ]]
];


// each design topic reads as one long chapter made of its parts; the storage parts stay separate chapters
const storage = groups.at(-1);
const design = groups.slice(0, -1).map(([title, parts]) => [parts[0][0], title, parts.map((x) => x[2]).join(' '), parts.map((x) => x[3]).join('')]);
const chapters = [['Database Design', design], [storage[0], storage[1]]];
const lessons = chapters.flatMap(([, list]) => list);

export const FOUNDATION_THEORY = lessons.map(([, title, subtitle, html]) => ({ tag: 'purple', title, subtitle, html }));
export const FOUNDATION_ICONS = lessons.map(([icon]) => icon);
let n = 0;
export const FOUNDATION_GROUPS = chapters.map(([t, list]) => ({ t, ns: list.map(() => ++n) }));
