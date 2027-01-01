import { caseTitle, findProject, renderCase } from './caseView';
import type { Project } from './content';

/*
 * Case studies slide open over the homepage. While one is open the address bar holds its real URL
 * (work/case.html?p=<slug>), so copying, reloading or sharing it opens the standalone page.
 * Back, Escape and Close all return to the homepage. The dialog fires "casepanel:open" and
 * "casepanel:close" on window, for anything that has to pause while the page is covered.
 */
export function initCasePanel(root: string) {
  const homeTitle = document.title;
  const dialog = document.createElement('dialog');
  dialog.className = 'panel';
  dialog.setAttribute('aria-labelledby', 'case-title');
  // Keeps smooth-scroll libraries from taking over scrolling inside the panel.
  dialog.setAttribute('data-lenis-prevent', '');
  dialog.innerHTML = `<div class="panel__bar"><button type="button" class="btn btn--small btn--quiet">Close</button></div>
    <div class="panel__body"></div>`;
  document.body.append(dialog);
  const body = dialog.querySelector<HTMLElement>('.panel__body')!;

  const openSlug = (): string | undefined => history.state?.case;
  /** The link the panel was opened from, so focus can go back to it. */
  let opener: HTMLElement | undefined;

  // The browser may move focus to the #section, or scroll, as it steps back. Wait, then return focus.
  const giveBack = () => {
    const link = opener;
    if (!link) return;
    setTimeout(() => {
      if (dialog.open) return;
      link.focus({ preventScroll: true });
      history.scrollRestoration = 'auto';
      opener = undefined;
    }, 60);
  };

  const show = (p: Project) => {
    renderCase(body, p, root);
    document.title = caseTitle(p);
    if (!dialog.open) {
      dialog.showModal();
      window.dispatchEvent(new Event('casepanel:open'));
    }
    dialog.scrollTop = 0;
    body.querySelector<HTMLElement>('#case-title')!.focus({ preventScroll: true });
  };

  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-case-link]');
    // Let the browser handle new-tab and download clicks.
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const p = findProject(link.dataset.caseLink);
    if (!p) return;
    e.preventDefault();
    if (!dialog.open) {
      opener = link;
      // The page behind does not move while the panel is up, so stepping back must not scroll it.
      history.scrollRestoration = 'manual';
    }
    // Moving from one case study to the next replaces the entry, so Back still goes home.
    history[dialog.open ? 'replaceState' : 'pushState']({ case: p.slug }, '', link.href);
    show(p);
  });

  dialog.querySelector('.panel__bar button')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    document.title = homeTitle;
    window.dispatchEvent(new Event('casepanel:close'));
    // Closed by the button or Escape: step back so the address matches the page again.
    if (openSlug()) history.back();
    else giveBack();
  });
  window.addEventListener('popstate', () => {
    const p = findProject(openSlug());
    if (p) {
      history.scrollRestoration = 'manual';
      return show(p);
    }
    if (dialog.open) dialog.close();
    giveBack();
  });
}
