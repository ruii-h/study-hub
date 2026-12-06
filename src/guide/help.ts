import type { CourseId } from '../courses/registry';

/** What the Help window says for one course: where to start, what each tab is for here, and the habits that pay off. */
export type CourseHelp = { start: string; tabs: Record<string, string>; tips: string[] };

/** Used when a course does not describe a tab itself. */
export const TAB_HELP: Record<string, string> = {
  theory: 'The notes, one chapter at a time. Pick a chapter from the list.',
  practice: 'Quizzes for each chapter, plus mixed sets. Answer, check, then read why.',
  tut: 'Worked exercises. Try each one first, then open the answer.',
  mock: 'Full mock exams to rehearse under exam conditions.',
  cards: 'Flashcards. Flip, then mark each one known or not yet.',
  cheat: 'Short definitions of the terms you must know, by chapter.',
  ice: 'The in-class exercises, grouped by chapter.',
  past: 'Past papers. Pick a paper from the list.',
};

export const COURSE_HELP: Record<CourseId, CourseHelp> = {
  dbm: {
    start: 'Pick what to study with the switch beside the theme button: AdSphere or University for SQL, Non-SQL for database design and storage.',
    tabs: {
      theory: 'Each chapter ends with an example you can open in the Playground with its ▶ button.',
      data: 'The rows of every table, so you can see the data a query works on.',
      schema: 'The tables, their keys and how they connect.',
      ex: 'Exercise sets with full wording and worked answers (University and Non-SQL).',
      sql: 'Questions by category. Write the query, press Run, then Show Solution to compare.',
      best: 'Habits that keep queries correct and readable, and the mistakes to avoid.',
      play: 'A free SQL editor. Run all, or Run at cursor for one statement. Reset DB restores the data.',
    },
    tips: [
      'Stored procedures, functions and triggers run here, so you can test them. DELIMITER lines are optional.',
      'A statement that changes data stays changed until you press Reset DB.',
      'Not sure how a question is solved? Run the solution, then change one part and run it again.',
    ],
  },
  wad1: {
    start: 'Start with Theory in week order. The Code Archive and MVC Map show the same ideas in real files.',
    tabs: {
      theory: 'The notes by week. Under the plain HTML pages, Run & edit boxes let you change the code and see the page update.',
      practice: 'Questions by week, then mixed sets.',
      code: 'The course code files by week. Pick a file in the list, then read it beside the notes.',
      mvc: 'How a request travels through routes, controllers, models and views in a small club app. Pick a file to see its part.',
    },
    tips: [
      'Change something small in a Run & edit box and watch what breaks. It is the quickest way to learn the syntax.',
      'Read the Code Archive file for a topic after its chapter, not before.',
    ],
  },
  cf: {
    start: 'Read a chapter, then answer its quiz while it is fresh. Use Definitions for the terms that keep coming up.',
    tabs: {
      theory: 'The notes by chapter, from hardware up to networks and security.',
      practice: 'Quizzes by chapter and a Self-check Q&A for quick recall.',
      cheat: 'One-line definitions by chapter, with how many each chapter has.',
    },
    tips: [
      'Highlighted key terms open a short definition. Tap Back to return to where you were.',
      'A wrong answer has a Review button that jumps to the exact paragraph that explains it.',
    ],
  },
  algo: {
    start: 'Read a chapter, run its demo, then do the Tutorials. Use Exam Practice near the end.',
    tabs: {
      theory: 'The notes by chapter. Demos let you step through binary search, sorting, BFS, DFS and UCS.',
      practice: 'Multiple-choice quizzes. Every option has a reason, so wrong ones teach as well.',
      tut: 'Tutorials and in-class exercises, with worked solutions and drawings.',
      mock: 'Mock finals, mock midterms and the actual midterm. Pick a paper in the list.',
      cheat: 'Definitions by chapter.',
    },
    tips: [
      'Step a demo by hand before you press play. Predict the next move, then check.',
      'For Big-O questions, do the exercise first and open the solution only after.',
    ],
  },
  ctp: {
    start: 'Work through Theory in order, then use ICE and Past Year Papers to check you can write the code.',
    tabs: {
      theory: 'Python notes by chapter, with code you can read line by line.',
      practice: 'Quizzes by chapter, then mixed sets.',
      ice: 'The in-class exercises, grouped by chapter. Attempt first, then open the answer.',
      past: 'Past year papers typed out in full. Pick a paper from the list.',
    },
    tips: [
      'Trace code by hand on paper before you open a solution.',
      'Show solutions is one switch per page. Leave it off while you attempt.',
    ],
  },
  bpas: {
    start: 'Go module by module. The Exam Practice tab has a sample exam, past quizzes and predicted questions.',
    tabs: {
      theory: 'The notes by module, with the process, use case and C4 diagrams drawn out.',
      practice: 'Quizzes by module.',
      mock: 'Sample exam, past quizzes and predicted questions, grouped in the list.',
      cheat: 'Definitions by module.',
    },
    tips: [
      'Draw each diagram yourself before looking at the model answer.',
      'Predicted questions are practice, not a promise of what appears.',
    ],
  },
  idp: {
    start: 'Read a chapter, then flip its flashcards. The Past Exam tab shows the style of the final.',
    tabs: {
      theory: 'The notes by chapter.',
      practice: 'A warm-up set with one answer per question, then the full multiple-answer sets.',
      cards: 'Flashcards by chapter. Mark what you know and the rest stays in the pile.',
      cheat: 'Definitions by chapter.',
      past: 'Past exam sections. Pick a section from the list.',
    },
    tips: [
      'Do the warm-up set first, then move to the harder multiple-answer questions.',
      'Revisit the flashcards you marked not yet the day before an exam.',
    ],
  },
  wad2: {
    start: 'Read Theory in order. The questions under each section check what you just read.',
    tabs: {
      theory: 'The notes by chapter. Code blocks show the result beneath them, and each section ends with Check yourself.',
      mock: 'Exam practice papers. Pick one in the list.',
      code: 'The course code files by topic. Pick a file in the list.',
    },
    tips: [
      'Type the example yourself in a scratch file. Reading Vue and CSS code is not the same as writing it.',
      'Use the CSS & Bootstrap chapter when you cannot decide which to reach for.',
    ],
  },
};
