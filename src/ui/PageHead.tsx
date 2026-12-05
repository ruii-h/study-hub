import SolToggle, { type SolKey } from '../guide/SolToggle';
import { titleCase } from './names';

/** Title of a list page, with the "Show solutions" switch when the page has answers to reveal. */
export default function PageHead({ title, solutions }: { title: string; solutions?: SolKey }) {
  return (<>
    <h1 className="t-h1">{titleCase(title)}</h1>
    {solutions && <SolToggle k={solutions} label="Show solutions" />}
  </>);
}
