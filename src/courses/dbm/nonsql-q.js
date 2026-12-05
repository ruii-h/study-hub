// The question text of IS112 extra exercises 1 and 3, kept as full as the handouts. Answers are in nonsql-ex.js.
const p = (s) => `<p>${s}</p>`;
/** Bullets; a bullet given as [text, ...points] gets its points as a list underneath. */
const ul = (...a) => `<ul>${a.map((x) => (Array.isArray(x) ? `<li>${x[0]}${ul(...x.slice(1))}</li>` : `<li>${x}</li>`)).join('')}</ul>`;
const book = (page, n) => `(from <i>Modern Database Management</i>, 10th Edition, page ${page}, problem ${n})`;

export const Q1 = [
  p('Design an E-R model for keeping track of the information about votes taken in the US House of Representatives during the current two-year congressional session.')
  + ul(
    'The database needs to keep track of each US state’s Name (e.g. Texas, Washington, Michigan) and the Region of the state. There are five regions in total: Northeast, Midwest, Southeast, Southwest and West.',
    ['Each congressperson in the House of Representatives is identified by his or her Name.',
      'Other information is also recorded: the state represented, the StartDate when the congressperson was first elected, and the political party (Republican, Democrat, Independent or other) to which he or she belongs.',
      'Each congressperson only represents one state, and each state has at least one congressperson.'],
    ['The database keeps track of each bill (i.e. proposed law), including the BillName, the DateOfVote on the bill, whether the bill PassedOrFailed, and the Sponsor (the congressperson(s) who sponsored, that is proposed, the bill).',
      'Assume the BillName is unique.',
      'Each bill must be proposed by at least one congressperson, and a congressperson could propose zero, one or many bills.'],
    ['The database keeps track of how each congressperson voted on each bill (i.e. support vs. against).',
      'We assume a bill is voted on by many congresspersons and each congressperson votes on zero, one or many bills.']),

  p('A lab has several chemists who work on one or more projects. Chemists also may use certain kinds of equipment on some projects.')
  + ul(
    'Attributes of Chemist include EmployeeID (identifier), Name and PhoneNo.',
    'Attributes of Project include ProjectID (identifier) and StartDate.',
    'Attributes of Equipment include SerialNo (identifier) and Cost.',
    ['Each chemist is assigned to at least one project and each project has at least one chemist assigned.',
      'When a chemist is assigned to a project, both the AssignedDate and the Role played by the chemist in the assigned project must be recorded.'],
    ['The organisation has a list of equipment which can be borrowed by chemists working on projects.',
      'The organisation wishes to record BorrowedDate and ReturnedDate: the date when a given equipment item was borrowed by a particular chemist working on a specified project, and the date when the equipment was returned.',
      'A given equipment item can be borrowed zero times, once or multiple times, although it can only be borrowed by at most one chemist at any time.',
      'A chemist can borrow zero, one or many equipment items over time, although she or he can borrow at most one item at any time.']),

  p('Design an E-R model to keep track of stock trading.')
  + ul(
    'Each stock has a StockID (unique identifier) and a name.',
    'Each trader has a TraderID (unique identifier) and the trader’s name.',
    ['The price of each stock changes, and the database needs to keep track of stock prices.',
      'We assume that at any given date (date/time), the price of a stock is fixed.',
      'Each stock price is identified by the effective date along with the StockID.',
      'For example, stock ABC is priced at SG$1.21 at 11:10 am on 12 Jan 2013, and at SG$1.22 at 11:15 am on 12 Jan 2013. In other words, from 11:10 on 12 Jan 2013 stock ABC is priced at SG$1.21 and there is no change until 11:15 am.'],
    ['A trader can purchase any quantity of the stock at varying stock prices.',
      'For each purchase, the date at which a given stock is traded, the price and the quantity are recorded in the database.']),

  p('A shipping company owns many ships.')
  + ul(
    'For each ship, the following information is kept: a unique identification number, its name and the year purchased.',
    'Each container is assigned to only one ship, and a ship carries one or many containers.',
    'A container is identified by the ship’s identification number and its own container number.',
    'For each container we need to keep track of its capacity (in cubic metres).',
    ['Each ship has a sailing schedule for each journey, which stores the expected departure date from one port and the expected arrival date at another port.',
      'For example, the ship with identification number 001 has two sailing schedules.',
      'Schedule 1 is to leave Singapore port on 1 Jan 2011 and reach Hong Kong port on 8 Jan 2011.',
      'Schedule 2 is to leave Hong Kong port on 15 Jan 2011 and reach Shanghai port on 20 Jan 2011.'],
    'A port is identified by its unique name. The daily charge for use of the port and the country it is located in are also recorded.'),

  p('ABC Turf Club wants to keep information about horse racing. Draw an E-R model to keep the following information.')
  + ul(
    'A race (attributes: RaceID (identifier), date) is held on a course (attributes: CourseID (identifier), Length, Surface type).',
    'A horse has the attributes HorseID (identifier), Name, Date of Birth, Breed and Age.',
    'A jockey has the attributes JockeyID (identifier), Name, Address and Date of Birth.',
    'A jockey can ride many horses in different races, but during one race we assume that a jockey can ride one horse.',
    'A horse competes in at most one race on a course on a particular date. Over time, a horse can compete in many races on many courses.',
    'A horse can have many jockeys for different races. However, during one race we assume that a jockey can ride one horse and a horse has only one jockey.',
    'The database is interested in keeping track of the jockey who rides a horse in a given race and the result of the race (i.e. who is number 1, who is number 2, and so on).'),

  p('Draw the E-R diagram for the database of SMU Hospital.')
  + ul(
    'SMU Hospital has various departments such as Orthopedic, Pediatric and Optometric. Each department has the attributes DepartmentID (identifier) and DeptName.',
    'Every department has a large number of registered physicians, whose attributes include PhysicianID (identifier), Specialty, PhysicianName and ContactNumber.',
    'A physician is attached to one and only one department, and a department has one or more physicians.',
    'A patient has a unique PatientID, and the PatientName is recorded as well.',
    'The hospital keeps track of the bed information: BedNo (identifier) and Location.',
    ['We assume that a patient can be admitted to the hospital multiple times. Whenever a patient is admitted, a patient record is created which keeps the following information:',
      'The physician who admits the patient. Assumption: a patient must have one admitting physician, and one physician can admit any number of patients.',
      'The physician (if any) who treats the patient. Assumption: a physician can treat any number of patients, and a patient is treated by zero or one physician during the stay.',
      'The bed which is assigned to the patient. Assumption: a bed can be empty if it is not assigned.',
      'The period that the patient is staying in the hospital.'],
    'A patient admitted to the hospital many times could be admitted by different physicians and treated by different physicians.'),

  p('Design an E-R model for aircraft broker ABC.')
  + ul(
    'ABC owns many planes (Identification Number (identifier), Model Number, Capacity) and leases them to a variety of airlines (ID (identifier), Name, Location, Address).',
    ['An airline may have zero, one or many subsidiary airline companies.',
      'A subsidiary company belongs to only one parent airline company.',
      'For example, airline A has two subsidiary airlines, B and C. Airline B has one subsidiary airline D, and D has one subsidiary airline E.'],
    ['Each lease corresponds to one plane, one airline company and one period that has a FromDate and a ToDate.',
      'When a lease expires, the plane might be leased to another airline, and the lease history must be kept.',
      'We assume each plane could be leased zero times, once or multiple times.'],
    ['For each lease of a plane to a company, a flight test engineer needs to test the plane to ascertain that it is in good condition.',
      'The testing result, testing date and responsible test engineer need to be included in the lease contract.',
      'We assume the Name and EmpID (identifier) of the test engineer are recorded in the database.',
      'An engineer is responsible for any number of lease tests, while each lease test is conducted by one engineer.']),

  p(`Design an E-R model for Wonderful World of Wallcoverings ${book(146, 26)}.`)
  + ul(
    'Customers place orders through a branch. Attributes of customers: ID (unique), Name, Address, Phone, Date of Birth and Primary Language.',
    'Customers may have a few accounts, although some may have no accounts.',
    'Attributes of Account: AccountNo, Balance, Last payment date, Last payment amount and Type. Each account is identified by the ID of the customer and the AccountNo.',
    'Attributes of Branch: Branch Number (unique), Address and Square Footage.',
    ['Attributes of Item: Item No (unique), Description, Color, Size, Pattern and Type.',
      'An item can be composed of multiple items, and the system needs to keep track of the item’s composition items and the corresponding quantity.',
      'For example, a dining room wallcovering set (item 20) consists of one wallpaper (item 22) and two borders (item 23).',
      'We assume an item might be a composition item of multiple other items.'],
    ['Customers can place orders. Attributes of Order: OrderID (unique), Order Date and Credit Authorization Status. For each order, the system keeps track of:',
      'the customer who placed this order;',
      'the branch where the order is placed (a customer must place an order through one branch);',
      'the account specified by the customer for payment;',
      'the ordered items and the corresponding quantities (an order is composed of at least one item).'],
    'A customer may place zero, one or many orders.',
    'Items may be available for sale by one or more branches, and each branch sells multiple items. We must record the items that are available at each branch.',
    ['There are 56 employees. Attributes of Employee: ID (unique), Name, Address, Phone, Date of hire, Title, Salary, Skill(s) and Age.',
      'Each employee has one or more skills.',
      'Each employee works in one and only one branch, while a branch has at least one employee.'],
    ['An employee may have one or more dependents.',
      'We want to record the name and age of the dependent as well as the relationship with the employee.',
      'Each dependent is identified by the ID of the employee and the name of the dependent.']),

  p('An engineering firm needs to keep track of employees, their skills, projects assigned and departments worked in.')
  + ul(
    ['Each employee has a unique EmpNo. The database needs to keep the employee’s Name, Birth Date and Job Title.',
      'If an employee is married to another employee, the database needs to record the spouse and the Date of Marriage.',
      'Assume that an employee marries at most once, and we need not keep track of the marriage if an employee’s spouse is not an employee.'],
    'There are many departments in the firm. Attributes of department include Name (identifier) and Phone Number. Each employee reports to one department and one department has many employees.',
    ['An employee can have many skills. Each skill is assigned a unique SkillNo, and a short Description of the skill needs to be stored.',
      'We assume each employee has at least one skill, and each skill is owned by at least one employee.',
      'Skills owned by each employee are stored.'],
    'Projects are identified by ProjectNo. The database needs to keep the EstimatedCost of each project.',
    ['The engineering firm runs projects in multiple cities. For each city, the database needs to keep track of the city’s Name (identifier), State and Population.',
      'The firm runs each project in one or multiple cities, with one of them being the main city.',
      'The database needs to keep track of the cities related to each project, as well as the main city of each project.'],
    ['An employee is assigned to one or more projects in the various cities based on his or her skills. For each assignment, the database needs to keep track of:',
      'the employee who receives this assignment;',
      'the project that this assignment is about;',
      'the city, one of the cities related to the project, where the assigned employee needs to work on the project;',
      'the start date and end date of this assignment;',
      'the set of skills that the employee will be using in this assignment.'],
    'We assume an employee can be assigned many times, and for each city that is related to any given project, at least one employee is assigned to that city working on that project.',
    ['Each department deals with many vendors to get different equipment. A vendor typically supplies equipment to many departments.',
      'For a vendor, we record the vendor Name (identifier) and Address.',
      'For equipment, we record the equipment SeriesNo (identifier), Name and Description.',
      'We also record the list of equipment that is provided by each vendor, together with the unit price of each equipment.',
      'The unit price of each equipment is not fixed, and it might change from vendor to vendor.',
      'We assume each equipment is provided by at least one vendor and each vendor provides at least one equipment.'],
    ['A purchase order has to be issued when a purchase is made.',
      'A purchase order is issued by one department regarding the purchase of equipment from one vendor at one time, and one purchase may include one or multiple equipment.',
      'For each purchase order, the database needs to keep track of the OrderNo (identifier), the issuing department, the corresponding vendor, the Quantity of each equipment bought, the total price and the Purchase Date.']),

  p('Design an E-R model to assist in scheduling classes. After several interviews, it is clear that the system has the following entities, attributes and initial business rules.')
  + ul(
    ['Room is identified by BuildingID and RoomNo, and also has a Capacity. A room can be either a lab or a classroom.',
      'A classroom has an additional attribute called BoardType.',
      'A lab has two additional attributes: Equipment, which keeps track of all the equipment available in the lab, and NeedBackupPower?, a Boolean that indicates whether the lab requires backup power.',
      'Note that a lab may have multiple pieces of equipment.'],
    'Media is identified by mediatype and also has the attribute TypeDescription. We are tracking types of media (such as VCR or projector), not the individual pieces of equipment. Tracking of equipment is outside the scope of this question.',
    'Computer is identified by ComputerType and has the attributes TypeDescription, DiskCapacity and ProcessorSpeed. As with media, we are tracking only the type of computer, not an individual computer: think of it as a class of computers (e.g. MacBook Pro).',
    'Instructor is identified by EmpID and has the attributes Name, Rank and OfficePhone.',
    'Timeslot has the identifier TSID and the attributes DayofWeek, StartTime and EndTime.',
    'Course has the identifier CourseID and the attributes CourseDescription and Credits. Courses can have none, one or many prerequisite courses, and a course could be a prerequisite for zero, one or many other courses. A course has one or more sections.',
    ['Each section has the attributes SectionID, Semester (e.g. AY2014-15 Term 2) and EnrolmentLimit.',
      'The EnrolmentLimit for each section varies each semester.',
      'Within one semester, sections of the same course must have different SectionIDs. However, sections of the same course in different semesters may have the same SectionID.'])
  + p('Business rules identified so far:')
  + ul(
    'An instructor teaches none, one or many sections of a course in a given semester, while a section of a course in a given semester is taught by only one instructor.',
    'An instructor may specify his or her preferred timeslot(s).',
    'Each section of a course in a specified semester is taught by one instructor and offered in one room at one timeslot.',
    'A room can be the venue of zero, one or many sections within a specified semester, but it can only be the venue for at most one section during one timeslot.',
    'During one timeslot, zero, one or many sections can be offered.',
    'A room can have one type of media, several types of media or no media. A media type can be in zero, one or many rooms.',
    'Instructors are trained to use none, one or many types of media.',
    'A lab has one or more computer types. However, a classroom does not have any computers. A computer type can be in zero, one or many labs.',
    'A room cannot be both a classroom and a lab. There are also no other room types to be incorporated into the system.'),

  p('Design an E-R model for the following Debating Competition System (DCS). The system maintains information about debating competitions. Your model should support the following functions.')
  + ul(
    ['DCS maintains competition information related to several tournaments (e.g. World Universities Peace Invitational Tournament and Asian Universities Debating Championship). Each tournament has a unique ID and a name.',
      'We assume there is a list of standard rules (e.g. “limited speech time”), and different tournaments apply different rules.',
      'For example, the Asian Universities Debating Championship applies the “limited speech time” rule, implying that each speaker is given limited speech time.',
      'Each rule has a unique ID and a short description (e.g. the description of rule 1 is “limited speech time”).',
      'DCS needs to store, for each tournament, the rules it applies.'],
    ['DCS needs to maintain information about three kinds of people: Admins, Judges and Speakers.',
      'For each Admin we store: ID, name and password.',
      'For each Judge we store: ID, name and qualification_date.',
      'For each Speaker we store: ID, name and years_of_experience.',
      'ID is unique for any person. Each person is of exactly one of the three types.'],
    'DCS needs to maintain information about debating teams. Each team has a unique ID and a name, and it has a group of speakers. A speaker might be with different teams at different times, and the duration (start_date, end_date) that a speaker is or was with a team is recorded.',
    ['Each competition (e.g. “Asian Universities Debating Championship 2009”) has a unique name. It belongs to exactly one tournament and is hosted by one debating team.',
      'For each competition, DCS records the name, the start date, the end date, the host debating team and all the participating debating teams.',
      'A debating team can host or participate in any number of competitions; a competition is participated in by many debating teams.'],
    'Each competition includes multiple debates. For each debate we keep the DebateNo and a debating statement. The DebateNo is not unique: to uniquely identify a debate we need its DebateNo plus the name of the competition it belongs to.',
    ['For each debate we need to maintain:',
      'the two teams involved in the debate, with one supporting the statement and the other against it;',
      'the speakers of the two teams that played in the debate, together with the order of each speech, e.g. first Proposition, second Proposition (not every member of the two teams took part in a given debate);',
      'the judges (each debate is judged by at least two judges, while a judge can judge any number of debates);',
      'the result, i.e. which team won the debate.'],
    ['Each competition offers a Best Speaker (BS) award to the best performing speaker in the competition.',
      'For a specific debate, each of the judges in charge nominates at most one speaker who performs very well in that debate as a candidate for the award, together with a score.',
      'The speaker with the highest total score wins. If multiple speakers share the same highest score, they all receive the award.',
      'DCS records all the nominations: the judge who made it, the nominated speaker, the corresponding debate and a score.',
      'Example: Judge (ID 001) nominates Speaker (ID 123) for the BS award because of the speaker’s outstanding performance at Debate (ID 12, Name “Asian Universities Debating Championship 2009”), and the score is 9.5.',
      'We also need to keep track of the highest total score for the BS award for each competition.']),

  p(`Design an E-R model for a real estate firm that lists property for sale ${book(144, 20)}.`)
  + ul(
    'The firm has a number of sales offices in different locations. Each sales office is identified by its OfficeNo and location.',
    'Each sales office has many employees, and one employee is assigned to only one sales office. Attributes of employee include EmployeeID (identifier) and EmployeeName.',
    'Each sales office is managed by one of the employees. An employee manages at most one sales office.',
    'The firm lists properties for sale. Attributes of property include PropertyID (identifier) and Location. Components of Location include Address, City, State and Postal Code.',
    'Each property is listed by one and only one sales office, while a sales office may list any number of properties.',
    'Each property has one or more owners. The database keeps track of the owner’s ID (identifier) and Name.',
    'An owner owns one or more properties. The percentage of a property owned by each owner is tracked by the database.'),

  p('Identify the entities, attributes and relationships, and draw the E-R diagram.')
  + ul(
    'Harvey Norman is a major retail company selling electrical appliances. This company has a chain of units operating at many locations. The Unit Number (identifier), Unit Name, Location and PhoneNo are recorded.',
    'The company sells different types of appliances made by different manufacturers. Information about each manufacturer, such as Name (identifier), Location, Phone and the appliances they make, is recorded.',
    'The appliances have a ModelNo (identifier), Price and Manufacturing Date. We assume each appliance is supplied by one manufacturer, while each manufacturer supplies at least one appliance.',
    'There are small retail companies who are the gold customers of Harvey Norman. These companies place bulk orders with Harvey Norman. Their information, such as Name (identifier), Address and Phone Number, is stored in the system.',
    ['Gold customers can place bulk orders to purchase appliances. For each order placed, the system keeps track of:',
      'the OrderID (identifier) and Order Date;',
      'which Harvey Norman unit took the order;',
      'which gold customer placed it;',
      'the appliance(s) ordered and the quantity of each.'],
    'We assume each order placed is to purchase one or many appliances.',
    'Harvey Norman has warehouses in different locations, whose information such as WarehouseNo (identifier), Location and Phone is stored.',
    'The appliances must be stored in the warehouses. The same appliance can be stored in different warehouses, and a warehouse can store different appliances.',
    'The quantity of each appliance available in each warehouse is maintained.'),

  p('Design an E-R model to keep track of drugs.')
  + ul(
    'Pharmaceutical companies produce drugs. A pharmaceutical company can be recognised by its ID, and its Name and Startdate are also recorded in the database.',
    'The produced drug is identified by the company’s ID and its own Name, and it also has a Formula.',
    'Pharmaceutical companies usually have long-term contracts with pharmacies for the selling of their drugs.',
    'Each contract is between one pharmaceutical company and one pharmacy, corresponding to the selling of one particular drug.',
    'Each contract has a Start Date, an End Date and the Text of the contract.',
    'A pharmacy sells many drugs from different pharmaceutical companies.',
    'The same drug may have different prices in different pharmacies, or even in the same pharmacy at different times. We need to keep track of the selling price of each drug in each pharmacy at different times.',
    'We are also interested in each pharmacy’s Name, Address and Phone number. Name together with Address identifies each pharmacy.'),

  p(`Design an E-R model for the following set of business rules, and state clearly any assumption made ${book(146, 27)}.`)
  + ul(
    'Attributes of lawyer are LawyerID (identifier), Name, Address and Specialty (there may be more than one).',
    'Attributes of person are PersonID (identifier), Name, Address, Telephone and DateofBirth.',
    'Attributes of case are CaseID (identifier), CaseDescription, CaseType, the accused and the accuser(s). We assume the accused and accusers refer to persons.',
    'Each lawyer is retained by a person for a case. A person may have more than one case, and may have more than one lawyer for each case. A lawyer may have more than one case as well.',
    'The system keeps track of the period (StartDate, EndDate) when a lawyer is retained in one case by one person.',
    'Attributes of court are CourtID (identifier), Name, City, State and ZipCode. Each court has one or more judges assigned to it.',
    'Attributes of judge include JudgeID (identifier), Name and Years in Practice. Each judge is assigned to exactly one court.',
    'Each case is assigned to one and only one court. Among all the judges related to that court, one judge or a panel of judges will be assigned to the case.'),
];

export const Q3 = {
  classes: p('For each of the following independent CLASS relations, indicate the normal form for that relation. If the relation is not in third normal form, decompose it into 3NF relations. Functional dependencies (other than those implied by the primary key) are shown where appropriate.')
    + ul('CLASS (<u>Course_No</u>, <u>Section_No</u>)', 'CLASS (<u>Course_No</u>, <u>Section_No</u>, Room)', 'CLASS (<u>Course_No</u>, <u>Section_No</u>, Room, Capacity)<br>Room → Capacity', 'CLASS (<u>Course_No</u>, <u>Section_No</u>, Course_Name, Room, Capacity)<br>Course_No → Course_Name, Room → Capacity'),
  supplierIntro: p('The table PARTSUPPLIER below contains data for parts and for the vendors who supply those parts. In discussing these data with users, we find that part numbers (but not descriptions) uniquely identify parts, and vendor names uniquely identify vendors.'),
  supplierAsk: p('You have to:') + ul('List the functional dependencies in PARTSUPPLIER.', 'For the relation PARTSUPPLIER, identify each of the following: an insert anomaly, a delete anomaly and a modification anomaly.', 'Develop a set of 3NF relations from PARTSUPPLIER and show the functional dependencies.'),
  assignmentIntro: p('Answer the following questions based on the Assignment relation.'),
  assignmentDict: p('Data dictionary:') + ul('<b>StuID</b>: the unique ID of a student.', '<b>CourseID</b>: the unique ID of a course.', '<b>AssignID</b>: the unique ID of an assignment within one course (other courses such as IS201 may also use Assign1 to represent their first assignment).', '<b>Mark</b>: the corresponding mark for an assignment.', '<b>Percentage</b>: the weight of an assignment in the final grade.'),
  assignmentAsk: p('Questions:') + ul('What is the primary key of the Assignment table?', 'Show two examples of functional dependency.', 'Which normal form is the Assignment table in (give the highest NF)?'),
  studentBIntro: p('Answer the following questions based on the STUDENTB table.') + ul('A student has exactly one major and at least one minor.', 'The choice of the major and that of the minors are independent.', 'Each student has a unique name.'),
  studentBAsk: p('Questions:') + ul('What is the primary key of the STUDENTB relation?', 'Which normal form does STUDENTB satisfy (specify the highest NF)?', 'Show one example of functional dependency in STUDENTB.', 'When Green replaces her MATH major with a PHYSICS major, which anomaly occurs?'),
  studentCIntro: p('Answer the following questions based on the STUDENTC table.') + ul('Each row in the table describes a different student.', 'Each student has one major and one minor only.', 'Each major corresponds to a unique minor, but a minor might correspond to multiple majors.', 'The name of the student is unique.'),
  studentCAsk: p('Questions:') + ul('What is the primary key of the STUDENTC relation?', 'Which normal form does STUDENTC satisfy (specify the highest NF)?', 'Show three examples of functional dependency in STUDENTC.', 'Does STUDENTC have a transitive functional dependency? If yes, show an example.'),
  visitsIntro: p('Based on the PATIENT_VISITS table shown below, answer the following questions.') + p('Clarification:') + ul('A patient visits the clinic at most once in any day and is cared for by just one doctor during the visit.', 'A patient is given one or more drugs during one visit.', 'One doctor sees all patients on a specific day.', 'A drug’s dosage and duration depend on the condition of the patient on his or her visit day.', 'A patient may be given the same drug with a different dosage instruction on the next visit.'),
  visitsColumns: p('Columns:') + ul('<b>PID</b>: unique ID given to every patient.', '<b>PName</b>: name of the patient.', '<b>Doctor</b>: name of the doctor (we assume names are unique).', '<b>DCode</b>: unique code given to the drug.', '<b>DName</b>: commercial name of the drug.', '<b>Visit_Date</b>: the date the patient visited the doctor.', '<b>Dosage</b>: the dosage instructions for the drug prescribed by the doctor.', '<b>Dur</b>: the number of days the patient is advised to consume the drug.'),
  visitsAsk: p('Questions:') + ul('Which normal form is the table in (specify the highest NF)?', 'What is the primary key of the table?', 'Decompose the table into relations that are in 3NF.'),
};
