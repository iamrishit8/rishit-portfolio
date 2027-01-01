import './common';
import { caseTitle, findProject, renderCase } from './caseView';
import { projects } from './content';

// One template for every case study: work/case.html?p=<slug>.
const p = findProject(new URLSearchParams(location.search).get('p')) ?? projects[0];
document.title = caseTitle(p);
renderCase(document.querySelector<HTMLElement>('[data-case]')!, p, new URL('../', location.href).href);
