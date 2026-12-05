// IS112 extra in-class exercises 1 to 3 (E-R modelling, logical design, normalisation) with the model answers; edit here.
// They are the Exercises tab of the Non-SQL choice. `n` is the theory chapter each set revises.
import { ER_KEY, er } from './er.js';

const p = (s) => `<p>${s}</p>`;
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
const note = (s) => `<div class="t-callout info">${s}</div>`;
const tb = (head, rows) => `<div class="t-table-wrap"><table class="t-mini-table"><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;

/** Relations, one per line: 'Name: !key, plain, column>Table' (! primary key, > foreign key to that table). */
const rel = (...rows) => '<div class="rels">' + rows.map((row) => {
  const [name, cols] = row.split(':');
  const fks = [];
  const text = cols.split(',').map((c) => {
    let [col, to] = c.trim().split('>');
    const pk = col[0] === '!';
    if (pk) col = col.slice(1);
    if (to) fks.push(`${col} → ${to}`);
    return (pk ? `<u>${col}</u>` : col) + (to ? '*' : '');
  }).join(', ');
  return `<div class="rel"><b>${name}</b> (${text})${fks.length ? `<small>${fks.join(' · ')}</small>` : ''}</div>`;
}).join('') + '</div>';
const REL_KEY = '<div class="t-callout info"><b>Reading the relations.</b> <u>Underlined</u> columns are the primary key. A star marks a foreign key, and the line under the relation says which table it points to.</div>';

const fd = (...rows) => `<div class="t-code"><div class="t-code-header">Functional dependencies</div><div class="t-code-body">${rows.join('\n')}</div></div>`;

const card = (tag, title, q, answer) => `<div class="exr"><div class="exr-head"><span class="cf-tag">${tag}</span><h4>${title}</h4></div><div class="exr-q"><div>${q}</div></div><details class="model"><summary>Show answer</summary><div class="ma">${answer}</div></details></div>`;
const set = (ex, head, intro, list) => ({
  count: list.length,
  html: `<div class="t-section"><div role="heading" aria-level="2" class="t-h2">${head}</div>${intro}${list.map(([title, q, a], i) => card(`EXERCISE ${ex} · Q${i + 1}`, title, q, a)).join('')}</div>`,
});

/* ---------- diagrams used by both exercise 1 (answers) and exercise 2 (questions) ---------- */
const votes = () => er(
  ['STATE: *Name, RegionName', 'BILL: *BillName, PassedOrFailed, DateOfVote', 'CONGRESS_PERSON: *Name, PartyName, StartDate'],
  ['STATE 1 - + CONGRESS_PERSON Has', 'BILL * - + CONGRESS_PERSON Sponsors', 'BILL * - + CONGRESS_PERSON Votes: VoteValue']);
const shipping = () => er(
  ['SHIP: *Id, Name, YearPurchased', 'SCHEDULER(a): ArrivalDate, DepartureDate', 'PORT: *Name, Charge, Country', 'CONTAINER(w): ~ContainerNo, Capacity'],
  ['SHIP 1 - + SCHEDULER Has', 'SCHEDULER * - 1 PORT Departs', 'SCHEDULER * - 1 PORT Arrives', 'SHIP 1 = + CONTAINER Assigns']);
const estate = () => er(
  ['SALE_OFFICE: *OfficeNo, *Location', 'EMPLOYEE: *EmpID, EmpName', 'PROPERTY: *PropID, Location', 'OWNER: *OwnerID, OwnerName'],
  ['SALE_OFFICE ? - 1 EMPLOYEE Manages', 'SALE_OFFICE 1 - + EMPLOYEE Assigns', 'SALE_OFFICE 1 - * PROPERTY Lists', 'PROPERTY + - + OWNER Owns: PercentOwned']);
const ESTATE_NOTE = p('PROPERTY’s Location is a composite attribute: (Address, City, State, Zip_Code).');
const drugs = (redundant) => er(
  ['PHARMACEUTICAL_COMPANY: *Id, Name, StartDate', 'DRUG(w): ~Name, Formula', 'PHARMACY: *Name, *Address, Phone', 'CONTRACT(a): StartDate, EndDate, Text, {SellingHistory}'],
  ['PHARMACEUTICAL_COMPANY 1 = + DRUG Produces', 'DRUG 1 - * CONTRACT has', 'PHARMACY 1 - * CONTRACT has', ...(redundant ? ['PHARMACEUTICAL_COMPANY 1 - * CONTRACT redundant'] : [])]);
const SELLING = p('SellingHistory is a multivalued composite attribute: {SellingHistory(Price, StartDate, EndDate)}.');
const leasing = () => er(
  ['PLANE: *ID, ModelNo, Capacity', 'LEASERECORD(w): ~FromDate, ToDate, TestingResult, TestingDate', 'TEST_ENGINEER: *EmpID, Name', 'AIRLINE: *ID, Name, Location, Address'],
  ['PLANE 1 = * LEASERECORD Has', 'TEST_ENGINEER 1 - * LEASERECORD TestedBy', 'AIRLINE 1 - * LEASERECORD For', 'AIRLINE ? - * AIRLINE BelongsTo']);
const courts = (courtCase) => er(
  ['PERSON: *PersonID, Name, Address, Telephone, BirthDate', 'LAWYER: *LawyerID, Name, Address, {Specialty}', 'RETAIN(a): StartDate, EndDate', 'CASE: *CaseID, CaseDescription, CaseType', 'COURT: *CourtID, CourtName, City, State, ZipCode', 'JUDGE: *JudgeID, Name, PracYears'],
  ['PERSON 1 - * RETAIN', 'LAWYER 1 - * RETAIN', 'CASE 1 - * RETAIN', 'PERSON + - * CASE accused', 'PERSON + - * CASE accuser', ...(courtCase ? ['CASE + - 1 COURT assigns'] : []), 'COURT 1 - + JUDGE assigns', 'CASE * - + JUDGE assigns']);
const firm = (bought) => er(
  ['SKILL: *SkillNo, Description', 'EMPLOYEE: *EmpNo, Name, BirthDate, JobTitle', 'DEPARTMENT: *Name, Phone', 'PROJECT_ASSIGNMENT(a): StartDate, EndDate', 'ASSOCIATION(a): IsMainCity', 'PROJECT: *ProjectNo, EstimatedCost', 'CITY: *Name, State, Population', 'VENDOR: *Name, Address', 'PURCHASE_ORDER: *No, Date, [TotalPrice]', 'EQUIPMENT: *SeriesNo, Name, Description', bought ? 'PURCHASEITEM(a): UnitPrice, Quantity' : 'AVAILABLEITEM(a): UnitPrice'],
  ['SKILL + - + EMPLOYEE owns', 'PROJECT_ASSIGNMENT * - + SKILL uses', 'EMPLOYEE ? - ? EMPLOYEE MarriesTo: MarriedDate', 'EMPLOYEE + - 1 DEPARTMENT ReportsTo', 'EMPLOYEE 1 - + PROJECT_ASSIGNMENT', 'ASSOCIATION 1 - + PROJECT_ASSIGNMENT', 'ASSOCIATION + - 1 PROJECT', 'ASSOCIATION + - 1 CITY', 'DEPARTMENT 1 - + PURCHASE_ORDER issues', 'VENDOR 1 - + PURCHASE_ORDER has',
    ...(bought ? ['PURCHASE_ORDER 1 - + PURCHASEITEM', 'EQUIPMENT 1 - * PURCHASEITEM'] : ['PURCHASE_ORDER * - + EQUIPMENT Buys: Quantity', 'VENDOR 1 - + AVAILABLEITEM', 'AVAILABLEITEM + - 1 EQUIPMENT'])]);
const classes = (year) => er(
  ['INSTRUCTOR: *EmpID, Name, Rank, OfficePhone', 'MEDIA: *MediaType, TypeDesc', 'ROOM: *BuildingID, *RoomNo, Capacity, RoomType', 'CLASSROOM: BoardType', 'LAB: {Equipment}, NeedBackupPower', 'COMPUTER: *ComputerType, TypeDescription, DiskCapacity, ProcessorSpeed', 'TIMESLOT: *TSID, DayofWeek, StartTime, EndTime', `SECTION(w): ~SectionID,${year ? ' ~Year,' : ''} ~Semester, EnrollmentLimit`, 'COURSE: *CourseID, CourseDesc, Credits'],
  ['INSTRUCTOR * - * MEDIA Trained', 'ROOM * - * MEDIA Contains', 'INSTRUCTOR * - * TIMESLOT Prefers', 'ROOM 1 - ? CLASSROOM subtype d', 'ROOM 1 - ? LAB subtype d', 'LAB * - + COMPUTER Contains', 'TIMESLOT 1 - * SECTION Is_Scheduled', 'ROOM 1 - * SECTION Is_Scheduled', 'INSTRUCTOR 1 - * SECTION Teaches', 'COURSE 1 = + SECTION Has', 'COURSE * - * COURSE Prerequisite']);
const ROOM_NOTE = p('ROOM is a supertype with <b>total</b>, <b>disjoint</b> (d) specialisation into CLASSROOM and LAB. Discriminator: RoomType (‘C’ classroom, ‘L’ lab).');

/* ---------- exercise 1: E-R modelling ---------- */
const ex1 = set(1, 'E-R modelling', p('If a question does not state a minimum cardinality, you may choose zero or one.') + ER_KEY, [
  ['US House votes', p('Design an E-R model for the votes taken in the US House of Representatives during the current two-year session.') + ul([
    'For each state: its Name and Region (Northeast, Midwest, Southeast, Southwest or West).',
    'Each congressperson is identified by Name. Also recorded: the state represented, StartDate (first elected) and political party. Each congressperson represents one state; each state has at least one congressperson.',
    'For each bill: BillName (unique), DateOfVote, PassedOrFailed and its sponsors. Each bill is proposed by at least one congressperson; a congressperson may propose zero, one or many.',
    'How each congressperson voted on each bill (support or against). A bill is voted on by many; a congressperson votes on zero, one or many.']), votes()],
  ['Lab chemists and equipment', p('A lab has chemists who work on one or more projects and may use equipment on some projects.') + ul([
    'Chemist: EmployeeID (identifier), Name, PhoneNo. Project: ProjectID (identifier), StartDate. Equipment: SerialNo (identifier), Cost.',
    'Each chemist is on at least one project and each project has at least one chemist. Record AssignedDate and Role for each assignment.',
    'Equipment can be borrowed by chemists working on projects. Record BorrowedDate and ReturnedDate for an item borrowed by a chemist working on a particular project.',
    'An item can be borrowed any number of times but by at most one chemist at a time. A chemist can borrow many items over time but at most one at a time.']),
    er(['CHEMIST: *EmployeeID, Name, PhoneNo', 'PROJECT_ASSIGNMENT(a): AssignedDate, RolePlayed', 'PROJECT: *ProjectID, StartDate', 'EQUIPMENT: *SerialNo, Cost', 'EQUIPMENT_BORROWING(a): BorrowedDate, ReturnedDate'],
      ['CHEMIST 1 - + PROJECT_ASSIGNMENT', 'PROJECT 1 - + PROJECT_ASSIGNMENT', 'PROJECT_ASSIGNMENT 1 - * EQUIPMENT_BORROWING', 'EQUIPMENT 1 - * EQUIPMENT_BORROWING'])],
  ['Stock trading', p('Design an E-R model to keep track of stock trading.') + ul([
    'Stock: StockID (identifier) and name. Trader: TraderID (identifier) and name.',
    'Stock prices change over time and must be kept. A price is identified by its effective date together with the StockID, and holds until the next one.',
    'A trader can buy any quantity of a stock at varying prices. For each purchase, record the date, price and quantity.']),
    er(['STOCK: *StockID, StockName', 'STOCK_PRICE(w): ~EffectiveDate, Price', 'TRADER: *TraderID, Name'], ['STOCK 1 = + STOCK_PRICE', 'STOCK_PRICE * - * TRADER Purchase: Quantity, PurchaseDate'])
    + note('Purchase as a relationship between STOCK and TRADER (same two attributes) also captures all the data. The difference is how the price is found: here it comes straight from STOCK_PRICE; there you compare EffectiveDate with PurchaseDate. Mandatory-many on either side of Purchase is also acceptable.')],
  ['Shipping company', p('A shipping company owns many ships.') + ul([
    'Ship: unique identification number, name, year purchased. Each ship carries one or many containers; a container is on only one ship.',
    'A container is identified by the ship’s number and its own container number. Record its capacity in cubic metres.',
    'Each ship has a sailing schedule for each journey: expected departure date from one port and expected arrival date at another.',
    'Port: identified by its unique name; also the daily charge and country.']),
    shipping() + note('Departs or Arrives as one-to-mandatory-many (instead of optional-many) is also acceptable.')],
  ['Horse racing', p('ABC Turf Club wants to keep information about horse racing.') + ul([
    'A race (RaceID, date) is held on a course (CourseID, Length, SurfaceType).',
    'Horse: HorseID, Name, Date of Birth, Breed, Age. Jockey: JockeyID, Name, Address, Date of Birth.',
    'Over time a horse competes in many races and a jockey rides many horses. In one race a jockey rides one horse and a horse has one jockey.',
    'Keep track of which jockey rides which horse in a race, and the finishing positions.']),
    er(['HORSE: *HorseID, Name, DOB, Breed, [Age]', 'COURSE: *CourseID, Length, SurfaceType', 'RESULT(a): FinishPosition', 'JOCKEY: *JockeyID, Name, Address, DOB', 'RACE: *RaceID, RaceDate'],
      ['HORSE 1 - * RESULT', 'JOCKEY 1 - * RESULT', 'RACE 1 - + RESULT', 'COURSE 1 - * RACE held'])],
  ['SMU Hospital', ul([
    'Department: DepartmentID (identifier), DeptName. Physician: PhysicianID (identifier), Specialty, Name, ContactNumber. A physician belongs to exactly one department; a department has one or more.',
    'Patient: PatientID, PatientName. Bed: BedNo (identifier), Location.',
    'A patient can be admitted many times. Each admission records: the admitting physician (exactly one), the treating physician (zero or one), the bed assigned (a bed can be empty) and the period of stay.']),
    er(['PHYSICIAN: *PhysicianID, Specialty, Name, ContactNumber', 'DEPARTMENT: *DepartmentID, DeptName', 'ADMITRECORD(a): DateAdmitted, DateDischarge', 'BED: *BedNo, Location', 'PATIENT: *PatientID, Name'],
      ['PHYSICIAN + - 1 DEPARTMENT', 'PHYSICIAN 1 - * ADMITRECORD Admits', 'PHYSICIAN ? - * ADMITRECORD Treats', 'PATIENT 1 - + ADMITRECORD', 'BED 1 - * ADMITRECORD'])],
  ['Aircraft leasing', p('Broker ABC owns planes (Identification Number, Model Number, Capacity) and leases them to airlines (ID, Name, Location, Address).') + ul([
    'An airline may have any number of subsidiary airlines; a subsidiary has only one parent.',
    'Each lease is for one plane, one airline and one period (FromDate, ToDate). Lease history is kept; a plane may be leased zero, one or many times.',
    'For each lease a flight test engineer (EmpID, Name) tests the plane. The result and testing date go into the lease. An engineer does any number of tests; each test has one engineer.']),
    leasing() + p('<b>Also acceptable:</b> LEASERECORD as an associative entity, with TestingResult and TestingDate as attributes of TestedBy.')],
  ['Wonderful World of Wallcoverings', p('From <i>Modern Database Management</i> (10th ed.), page 146, problem 26.') + ul([
    'Customer: ID, Name, Address, Phone, Date of Birth, Primary Language. May have a few accounts or none.',
    'Account: AccountNo, Balance, last payment date and amount, Type; identified by customer ID plus AccountNo.',
    'Branch: Branch Number, Address, Square Footage. Item: Item No, Description, Color, Size, Pattern, Type. An item can be composed of other items, with quantities.',
    'Order: OrderID, Order Date, Credit Authorization Status. Record who placed it, the branch, the paying account, and the items with quantities (at least one).',
    'Each branch sells multiple items; record which items are available at each branch.',
    'Employee (56 of them): ID, Name, Address, Phone, Date of hire, Title, Salary, Skill(s), Age. Each works in one branch; a branch has at least one.',
    'Dependents of an employee: name, age and relationship; identified by employee ID plus dependent name.']),
    er(['CUSTOMER: *ID, Name, Address, Phone, DateOfBirth, PrimaryLanguage', 'ACCOUNT(w): ~AccountNo, Balance, LastPaymentAmount, LastPaymentDate, Type', 'ORDER: *OrderID, OrderDate, CreditAuthStatus', 'ITEM: *ItemNo, Description, Color, Size, Pattern, Type', 'BRANCH: *BranchNo, Address, SquareFootage', 'EMPLOYEE: *ID, Name, Address, Phone, DateOfHire, Title, Age, Salary, {Skill}', 'DEPENDENT(w): ~Name, Age, Relationship'],
      ['CUSTOMER 1 = * ACCOUNT', 'ACCOUNT 1 - * ORDER Uses', 'CUSTOMER 1 - * ORDER Places', 'ORDER * - + ITEM ConsistsOf: Quantity', 'ITEM * - * ITEM Contains: Quantity', 'BRANCH 1 - * ORDER PlacedAt', 'BRANCH + - + ITEM Sells', 'EMPLOYEE + - 1 BRANCH WorksIn', 'EMPLOYEE 1 = * DEPENDENT'])
    + note('<b>Places</b> is redundant: the ACCOUNT already tells you the customer. ORDER as an associative entity with identifier OrderID is fine, and so is Dependent as a multivalued composite attribute of EMPLOYEE.')],
  ['Engineering firm', ul([
    'Employee: EmpNo, Name, Birth Date, Job Title. If married to another employee, record the spouse and date of marriage (at most one marriage).',
    'Department: Name (identifier), Phone. Each employee reports to one department.',
    'Skill: SkillNo, Description. Each employee has at least one; each skill is owned by at least one employee.',
    'Project: ProjectNo, EstimatedCost. City: Name (identifier), State, Population. A project runs in one or more cities, one of them its main city.',
    'Assignments record the employee, project, one of that project’s cities, start and end date, and the skills used. An employee can be assigned many times; every city of a project has at least one employee.',
    'Departments buy equipment from vendors (Name, Address). Equipment: SeriesNo, Name, Description. Record what each vendor supplies and its unit price.',
    'A purchase order (OrderNo) is issued by one department to one vendor, with the quantity of each equipment, total price and purchase date.']),
    firm(false) + note('If the question had asked only for the married date and not the spouse, drop MarriesTo and make MarriedDate an attribute of EMPLOYEE.')],
  ['Class scheduling', ul([
    'Room: identified by BuildingID and RoomNo; has Capacity. Either a classroom (BoardType) or a lab (Equipment, possibly several; NeedBackupPower).',
    'Media: mediatype, TypeDescription. Computer: ComputerType, TypeDescription, DiskCapacity, ProcessorSpeed. These are types, not individual machines.',
    'Instructor: EmpID, Name, Rank, OfficePhone. Timeslot: TSID, DayofWeek, StartTime, EndTime.',
    'Course: CourseID, CourseDescription, Credits; may have prerequisites; has one or more sections.',
    'Section: SectionId, Semester, EnrolmentLimit. SectionIds are unique within a course in one semester only.',
    'Each section is taught by one instructor, in one room, at one timeslot. A room holds at most one section per timeslot.',
    'Instructors may have preferred timeslots and are trained on media types. Rooms have any number of media types. Only labs have computers (one or more types).']),
    classes(false) + ROOM_NOTE],
  ['Debating Competition System', ul([
    'Tournament: ID, name; applies standard rules (ID, description).',
    'People are exactly one of: Admin (password), Judge (qualification_date) or Speaker (years_of_experience). All have a unique ID and a name.',
    'Team: ID, name, speakers. A speaker may be with different teams over time (start_date, end_date).',
    'Competition: unique name, start and end date; belongs to one tournament, hosted by one team, joined by many teams. It has debates identified by DebateNo plus competition name, each with a statement.',
    'Each debate: the supporting and opposing teams, which speakers spoke and in what order, at least two judges, and the winner.',
    'Best Speaker award: each judge of a debate may nominate one speaker with a score. Record all nominations and the highest total score per competition.']),
    er(['PERSON: *ID, Name, Type', 'ADMIN: Password', 'JUDGE: Qualification_Date', 'SPEAKER: Years_Of_Exp', 'RULE: *ID, Description', 'TOURNAMENT: *ID, Name', 'TEAM: *ID, Name', 'COMPETITION: *Name, StartDate, EndDate, [BS_Score]', 'DEBATE(w): ~DebateNo, Statement, IsAgainstTeamWinning', 'NOMINATION(a): Score', 'PARTICIPATING(a): Order'],
      ['PERSON 1 - ? ADMIN subtype d', 'PERSON 1 - ? JUDGE subtype d', 'PERSON 1 - ? SPEAKER subtype d', 'RULE + - * TOURNAMENT applies', 'TOURNAMENT 1 - + COMPETITION BelongsTo', 'JUDGE + - * DEBATE Judges', 'JUDGE 1 - * NOMINATION Makes', 'PARTICIPATING 1 - * NOMINATION Is_for', 'DEBATE 1 - + PARTICIPATING Is_for', 'SPEAKER 1 - * PARTICIPATING', 'SPEAKER + - * TEAM has: StartDate, EndDate', 'COMPETITION 1 = + DEBATE has', 'DEBATE * - 1 TEAM Against', 'DEBATE * - 1 TEAM Supports', 'TEAM 1 - * COMPETITION Hosts', 'TEAM + - * COMPETITION Participates'])
    + p('PERSON has <b>total</b>, <b>disjoint</b> (d) specialisation. Discriminator: Type (‘A’, ‘J’, ‘S’).') + note('Hosts and Participates may instead be one optional-many to mandatory-many relationship with an attribute IsHost.')],
  ['Real estate firm', p('From <i>Modern Database Management</i> (10th ed.), page 144, problem 20.') + ul([
    'Sales office: OfficeNo and location. Each office has many employees (EmployeeID, name); an employee is in one office.',
    'Each office is managed by one employee; an employee manages at most one office.',
    'Property: PropertyID, Location (Address, City, State, Postal Code). Listed by exactly one office.',
    'Each property has one or more owners (ID, Name), who own one or more properties. Track the percentage owned.']), estate() + ESTATE_NOTE],
  ['Harvey Norman', ul([
    'Units: Unit Number (identifier), Name, Location, PhoneNo. Manufacturers: Name (identifier), Location, Phone, appliances made.',
    'Appliance: ModelNo, Price, Manufacturing Date. Supplied by one manufacturer; each manufacturer supplies at least one.',
    'Gold customers (small retail companies): Name (identifier), Address, Phone. They place bulk orders.',
    'Order: OrderID, date, the unit taking it, the gold customer, and one or more appliances with quantities.',
    'Warehouses: WarehouseNo, Location, Phone. Appliances are stored in warehouses; keep the quantity of each in each.']),
    er(['APPLIANCE: *ModelNo, Price, ManufacturedDate', 'MANUFACTURER: *Name, Location, Phone', 'GOLD_CUSTOMER: *Name, Address, PhoneNo', 'ORDER: *OrderID, Date', 'WAREHOUSE: *WarehouseNo, Location, PhoneNo', 'UNIT: *UnitNo, UnitName, Location, PhoneNo'],
      ['APPLIANCE + - 1 MANUFACTURER manufactures', 'APPLIANCE + - * ORDER contains: quantity', 'APPLIANCE + - + WAREHOUSE stored: quantity', 'ORDER + - 1 GOLD_CUSTOMER from', 'ORDER * - 1 UNIT takenby'])],
  ['Drugs and pharmacies', p('Pharmaceutical companies (ID, Name, Startdate) produce drugs. A drug is identified by the company’s ID plus its own Name, and has a Formula.') + ul([
    'Companies have long-term contracts with pharmacies. Each contract is one company, one pharmacy and one drug, with a Start Date, End Date and text.',
    'A drug’s price differs between pharmacies and over time; keep the selling price of each drug in each pharmacy at different times.',
    'Pharmacy: Name, Address, Phone. Name with address identifies it.']),
    drugs(true) + SELLING + note('The company to contract link is <b>redundant</b>: a contract is for one drug, and the drug already tells you the company. Whenever your model has a <b>circle</b>, check for redundancy.')
    + p('SellingHistory could instead be a relationship between DRUG and PHARMACY with Price, StartDate and EndDate. It can then have many instances for the same pair. It may be optional-optional, or mandatory on one side.')],
  ['Lawyers and courts', p('From <i>Modern Database Management</i> (10th ed.), page 146, problem 27. State any assumptions.') + ul([
    'Lawyer: LawyerID, Name, Address, Specialty (may be several). Person: PersonID, Name, Address, Telephone, DateofBirth.',
    'Case: CaseID, CaseDescription, CaseType, accused and accusers (all persons).',
    'A lawyer is retained by a person for a case; record StartDate and EndDate. People, lawyers and cases can each be involved many times.',
    'Court: CourtID, Name, City, State, ZipCode; has one or more judges. Judge: JudgeID, Name, Years in Practice; in exactly one court.',
    'Each case goes to one court, and to one judge or a panel from that court.']),
    courts(true) + note('The CASE to COURT <b>assigns</b> relationship can be skipped: the judges of a case all belong to one court, so the court can be found through them.')],
]);

/* ---------- exercise 2: logical design ---------- */
const map = 'Map this E-R diagram into relations.';
const ex2 = set(2, 'Logical design', p('Map each E-R diagram into relations.') + ER_KEY + REL_KEY, [
  ['US House votes', p(map) + votes(), rel('State: !Name, Region', 'CongressPerson: !Name, PartyName, StartDate, StateName>State', 'Bill: !BillName, PassedOrFailed, DateOfVote', 'Sponsor: !Name>CongressPerson, !BillName>Bill', 'Vote: !Name>CongressPerson, VoteValue, !BillName>Bill')],
  ['Car servicing', p(map) + er(
    ['CAR: *SerialNo, PurchaseDate, Model', 'SERVICERECORD(w): ~SendInDate, SendOutDate', 'COMPANY: *CID, Address, Phone', 'SERVICEPACKAGE: *PID, Description', 'SERVICE(w): ~SID, Description, Charge'],
    ['CAR 1 = * SERVICERECORD Has', 'SERVICERECORD * - 1 COMPANY To', 'SERVICEPACKAGE 1 - * SERVICERECORD For', 'COMPANY 1 = + SERVICE Has', 'SERVICEPACKAGE + - + SERVICE Includes', 'SERVICE ? - * SERVICE ConsistsOf']) + p('COMPANY’s Address is composite: (city, street, zipcode).'),
    rel('CAR: !SerialNo, PurchaseDate, Model', 'RECORD: !SerialNo>CAR, CID>COMPANY, PID>SERVICEPACKAGE, !SendInDate, SendOutDate', 'COMPANY: !CID, City, Street, Zipcode, Phone', 'SERVICEPACKAGE: !PID, Description', 'SERVICE: !CID>COMPANY, !SID, Description, Charge, ParentCID>SERVICE, ParentSID>SERVICE', 'PACKAGECONTENT: !CID>SERVICE, !SID>SERVICE, !PID>SERVICEPACKAGE')],
  ['Shipping company', p(map) + shipping(),
    rel('Container: !ContainerNo, !ShipID>Ship, Capacity', 'Ship: !Id, Name, YrPurchased', 'Schedule: !ShipID>Ship, !ArrivalPort>Port, ArrivalDate, !DeparturePort>Port, !DepartureDate', 'Port: !Name, Charge, Country')
    + note('Schedule’s primary key has two options: (ShipID, ArrivalPort, DeparturePort, <b>ArrivalDate</b>) or (…, <b>DepartureDate</b>). Both let a ship sail the same route again on another date.')],
  ['Real estate firm', p(map) + estate() + ESTATE_NOTE,
    rel('Employee: !EmpID, EmpName, OfficeNo>Sale_Office, Location>Sale_Office', 'Sale_Office: !OfficeNo, !Location, ManagerID>Employee', 'Property: !Prop_ID, Address, City, State, ZipCode, OfficeNo>Sale_Office, Location>Sale_Office', 'Owner_Prop: !OwnerID>Owner, !Prop_ID>Property, Percentage', 'Owner: !OwnerID, Name')],
  ['Drugs and pharmacies', p('Assume a company and a pharmacy can sign several contracts for the same drug, with different durations. ' + map) + drugs(false) + SELLING,
    rel('Company: !ID, StartDate, Name', 'Drug: !CID>Company, !Name, Formula', 'Pharmacy: !Name, !Address, Phone', 'Contract: !CID>Drug, !DrugName>Drug, !PName>Pharmacy, !PAddress>Pharmacy, !StartDate, EndDate, Text', 'DrugSelling: !CID>Contract, !DrugName>Contract, !PName>Contract, !PAddress>Contract, !StartDate>Contract, !SellingStartDate, SellingEndDate, SellingPrice')
    + note('Contract’s key may end in StartDate or EndDate. DrugSelling’s key may end in SellingStartDate or SellingEndDate.')],
  ['Aircraft leasing', p(map) + leasing(),
    rel('Plane: !ID, Capacity, ModelNo', 'Engineer: !EmpID, Name', 'Release: !PlaneID>Plane, AirlineID>Airline, !FromDate, ToDate, TestResult, TestDate, TestEngineer>Engineer', 'Airline: !ID, Name, Location, Address, ParentAirlineID>Airline')],
  ['Lawyers and courts', p(map) + courts(false),
    rel('LawyerSpe: !LawyerID>Lawyer, !Speciality', 'Lawyer: !LawyerID, Name, Address', 'Person: !PersonID, Name, Address, Telephone, BirthDate', 'Accuser: !CaseID>Case, !PersonID>Person', 'Accused: !CaseID>Case, !PersonID>Person', 'Case: !CaseID, Type, Description', 'Retain: !LawyerID>Lawyer, !CaseID>Case, !PersonID>Person, StDate, EndDate', 'JudgeCase: !CaseID>Case, !JudgeID>Judge', 'Judge: !JudgeID, Name, PracYears, CourtID>Court', 'Court: !CourtID, Name, City, State, ZipCode')],
  ['Engineering firm', p(map) + firm(true),
    rel('Project: !ProjectNo, E_Cost', 'City: !Name, State, Population', 'Association: !ProjectNo>Project, !CityName>City, IsMainCity', 'Assignment: !ProjectNo>Association, !CityName>Association, !EmpNo>Employee, StartDate, EndDate', 'ProjectSkill: !ProjectNo>Assignment, !CityName>Assignment, !EmpNo>Assignment, !SkillNo>Skill', 'Skill: !SkillNo, Description', 'EmpSkill: !EmpNo>Employee, !SkillNo>Skill', 'Employee: !EmpNo, DeptName>Department, Name, BirthDate, JobTitle, Spouse>Employee, M_Date', 'Department: !DeptName, Phone', 'PurchaseOrder: !NO, Date, DeptName>Department, Name>Vendor', 'Vendor: !Name, Address', 'PurchaseItem: !PONO>PurchaseOrder, !SeriesNo>Equipment, UnitPrice, Quantity', 'Equipment: !SeriesNo, Name, Description')
    + note('If an employee can be assigned to the same city and project more than once, Assignment’s key becomes (ProjectNo, CityName, EmpNo, StartDate) or (…, EndDate), and ProjectSkill’s key changes to match.')],
  ['Class scheduling', p(map) + classes(true) + ROOM_NOTE,
    rel('Computer: !ComputerType, TypeDescription, DiskCapacity, ProcessorSpeed', 'LabComp: !CType>Computer, !BuildingID>Lab, !RoomNo>Lab', 'LabEquipment: !BID>Lab, !RNo>Lab, !Equipment', 'Lab: NeedBackupPower, !BuildingID>Room, !RoomNo>Room', 'Classroom: !BuildingID>Room, !RoomNo>Room, BoardType', 'Room: !BuildingID, !RoomNo, RoomType, Capacity', 'RoomMedia: !BuildingID>Room, !RoomNo>Room, !MType>Media', 'Media: !MediaType, TypeDescription', 'InstructorMedia: !MType>Media, !Emp_ID>Instructor', 'Instructor: !Emp_ID, Name, Rank, Office_Phone', 'InstructorTS: !Emp_ID>Instructor, !TSID>TimeSlot', 'TimeSlot: !TSID, StartTime, EndTime, DayOfWeek', 'Section: BuildingID>Room, RoomNo>Room, !CourseID>Course, !SectionID, !Sem, !Year, Emp_ID>Instructor, EnrollmentLimit, TSID>TimeSlot', 'Course: !CourseID, Credits, CourseDesc', 'Prerequisite: !CourseID>Course, !PrerequisiteID>Course')],
]);

/* ---------- exercise 3: normalisation ---------- */
const ex3 = set(3, 'Normalisation', '', [
  ['CLASS relations', p('For each independent CLASS relation, give its normal form. If it is not in 3NF, decompose it. Dependencies other than those from the primary key are shown after the colon.') + ul([
    'CLASS (<u>Course_No</u>, <u>Section_No</u>)', 'CLASS (<u>Course_No</u>, <u>Section_No</u>, Room)', 'CLASS (<u>Course_No</u>, <u>Section_No</u>, Room, Capacity): Room → Capacity', 'CLASS (<u>Course_No</u>, <u>Section_No</u>, Course_Name, Room, Capacity): Course_No → Course_Name, Room → Capacity']),
    p('<b>First relation:</b> 3NF. <b>Second:</b> 3NF.') + p('<b>Third:</b> 2NF. Decompose into:') + rel('CLASS: !Course_No, !Section_No, Room>ROOM', 'ROOM: !Room, Capacity') + p('<b>Fourth:</b> 1NF. Decompose into:') + rel('COURSE: !Course_No, Course_Name', 'CLASS: !Course_No>COURSE, !Section_No, Room>ROOM', 'ROOM: !Room, Capacity')],
  ['PARTSUPPLIER', p('Part numbers (not descriptions) uniquely identify parts, and vendor names uniquely identify vendors.')
    + tb(['<u>Part_No</u>', 'Description', '<u>Vendor_Name</u>', 'Address', 'Unit_Cost'], [['1234', 'Logic Chip', 'Fast Chips', 'Cupertino', '10.00'], ['1234', 'Logic Chip', 'Smart Chips', 'Phoenix', '8.00'], ['5678', 'Memory Chip', 'Fast Chips', 'Cupertino', '3.00'], ['5678', 'Memory Chip', 'Quality Chips', 'Austin', '2.00'], ['5678', 'Memory Chip', 'Smart Chips', 'Phoenix', '5.00']])
    + ul(['List the functional dependencies.', 'Identify an insert, a delete and a modification anomaly.', 'Develop 3NF relations and show the dependencies.']),
    fd('Part_No               → Description', 'Vendor_Name           → Address', 'Part_No, Vendor_Name  → Unit_Cost')
    + ul(['<b>Insert:</b> a new vendor cannot be added without a part they provide, or a new part without a vendor.', '<b>Delete:</b> deleting part 5678 also loses everything about the vendor Quality Chips.', '<b>Modification:</b> if a vendor changes address, every row for that vendor must change.'])
    + rel('PART: !Part_No, Description', 'PART_SUPPLIER: !Part_No>PART, !Vendor_Name>VENDOR, Unit_Cost', 'VENDOR: !Vendor_Name, Address')],
  ['ASSIGNMENT', tb(['StuID', 'CourseID', 'AssignID', 'Mark', 'Percentage'], [['001.2004', 'IS202', 'Assign1', '7.5', '10%'], ['001.2004', 'IS202', 'Assign2', '8.0', '15%'], ['002.2004', 'IS202', 'Assign1', '8.5', '10%'], ['002.2004', 'IS202', 'Assign2', '12.0', '15%']])
    + p('StuID identifies a student and CourseID a course. AssignID is unique within one course only. Mark is the mark for an assignment; Percentage is its weight in the final grade.')
    + ul(['What is the primary key?', 'Show two functional dependencies.', 'Which is the highest normal form the table is in?']),
    ul(['<b>Primary key:</b> (StuID, CourseID, AssignID)', 'CourseID, AssignID → Percentage', 'StuID, CourseID, AssignID → Mark', 'Only <b>1NF</b>.']) + p('Decomposed:') + rel('Mark: !StuID, !CourseID>Assignment, !AssignID>Assignment, Mark', 'Assignment: !CourseID, !AssignID, Percentage')],
  ['STUDENTB', p('A student has exactly one major and at least one minor, chosen independently. Names are unique.')
    + tb(['NAME', 'MAJOR', 'MINOR'], [['GREEN', 'MATH', 'INFO'], ['GREEN', 'MATH', 'MKTG'], ['HONEY', 'INFO', 'MATH'], ['HONEY', 'INFO', 'MGT'], ['LAMPOC', 'MKTG', 'MGT'], ['TAKKER', 'MKTG', 'MGT'], ['YONA', 'INFO', 'MATH']])
    + ul(['What is the primary key?', 'Which is the highest normal form it satisfies?', 'Show one functional dependency.', 'When Green replaces the MATH major with PHYSICS, which anomaly occurs?']),
    ul(['<b>Primary key:</b> (NAME, MINOR)', '<b>1NF</b>', 'Name → Major', '<b>Modification anomaly</b>'])],
  ['STUDENTC', p('Each row is a different student with one major and one minor. Each major corresponds to one minor, but a minor may go with several majors. Names are unique.')
    + tb(['NAME', 'AGE', 'MAJOR', 'MINOR'], [['GREEN', '26', 'MATH', 'INFO'], ['HONEY', '18', 'INFO', 'MATH'], ['LAMPOC', '33', 'MKTG', 'MGT'], ['TAKKER', '45', 'MKTG', 'MGT'], ['YONAR', '28', 'INFO', 'MATH']])
    + ul(['What is the primary key?', 'Which is the highest normal form it satisfies?', 'Show three functional dependencies.', 'Is there a transitive dependency? If so, give one.']),
    ul(['<b>Primary key:</b> NAME', '<b>2NF</b>', 'Name → Minor, Name → Major, Name → Age, Major → Minor', '<b>Yes:</b> Major → Minor'])],
  ['PATIENT_VISITS', p('A patient visits at most once a day and sees one doctor in that visit. They get one or more drugs. One doctor sees all patients on a given day. Dosage and duration depend on the patient’s condition on that day.')
    + tb(['PID', 'PName', 'Doctor', 'DCode', 'DName', 'Visit_Date', 'Dosage', 'Dur'], [['101', 'Linda', 'Maya', 'AS12', 'Aspirin', '12/04/2019', '2 pills every 6 hours', '7'], ['102', 'Sarah', 'Steve', 'VA123', 'Valium', '12/05/2019', 'Injection every 8 hours', '7'], ['103', 'Mary', 'Steve', 'PN1234', 'Paracetamol', '12/05/2019', '2 pills, 3 times per day', '5'], ['102', 'Sarah', 'Steve', 'PN1234', 'Paracetamol', '12/05/2019', '2 pills, 3 times per day', '3'], ['103', 'Mary', 'Maya', 'VA123', 'Valium', '16/05/2019', 'Injection every 6 hours', '5']])
    + p('PID and DCode are unique codes, doctor names are unique, DName is the drug’s commercial name, and Dur is the number of days to take it.')
    + ul(['Which is the highest normal form the table is in?', 'What is the primary key?', 'Decompose it into 3NF relations.']),
    ul(['<b>1NF</b>', '<b>Primary key:</b> (PID, Visit_Date, DCode)']) + rel('PATIENT: !PID, PName', 'DOCTOR: !Visit_Date, Doctor', 'VISIT: !PID>PATIENT, !Visit_Date>DOCTOR, !DCode>DRUG, Dosage, Dur', 'DRUG: !DCode, DName')],
]);

/** n = theory chapter the set belongs to. */
export const NONSQL_EXERCISES = [{ n: 2, ...ex1 }, { n: 4, ...ex2 }, { n: 5, ...ex3 }];
