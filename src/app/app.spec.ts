import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    vi.stubGlobal('IntersectionObserver', class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });

    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should prevent top-menu links from changing the URL when scrolling', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const expertiseLink = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a')).find(
      (link) => link.textContent?.trim() === '// expertise',
    );

    expect(expertiseLink).toBeTruthy();
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: () => undefined,
    });

    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    expertiseLink!.dispatchEvent(click);

    expect(click.defaultPrevented).toBe(true);
  });

  it('should highlight Contact when the viewport reaches the bottom of the Contact section', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const sections = [
      ['hero-section', 65, 828],
      ['expertise', 893, 980],
      ['work', 1873, 1411],
      ['experience', 3284, 2570],
      ['skills', 5854, 750],
      ['testimonials', 6604, 1680],
      ['contact', 8284, 438],
    ] as const;
    const scrollYDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
    const innerHeightDescriptor = Object.getOwnPropertyDescriptor(window, 'innerHeight');

    try {
      for (const [id, top, height] of sections) {
        const section = root.querySelector<HTMLElement>(`#${id}`)!;
        Object.defineProperty(section, 'offsetTop', { configurable: true, value: top });
        Object.defineProperty(section, 'offsetHeight', { configurable: true, value: height });
      }

      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 900 });
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 7000 });
      window.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      expect(root.querySelector('nav a.active')?.textContent?.trim()).toBe('// testimonials');

      Object.defineProperty(window, 'scrollY', { configurable: true, value: 7924 });
      window.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      expect(root.querySelector('nav a.active')?.textContent?.trim()).toBe('// contact');
    } finally {
      restoreProperty(window, 'scrollY', scrollYDescriptor);
      restoreProperty(window, 'innerHeight', innerHeightDescriptor);
    }
  });

  it('should navigate to the testimonials section from the top menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const testimonialsLink = Array.from(compiled.querySelectorAll<HTMLAnchorElement>('nav a')).find(
      (link) => link.textContent?.trim() === '// testimonials',
    );
    const testimonialsSection = compiled.querySelector('#testimonials') as HTMLElement | null;

    expect(testimonialsLink).toBeTruthy();
    expect(testimonialsSection).toBeTruthy();
    if (!testimonialsLink || !testimonialsSection) {
      return;
    }

    const scrollIntoViewDescriptor = Object.getOwnPropertyDescriptor(
      testimonialsSection,
      'scrollIntoView',
    );
    try {
      const scrollIntoView = vi.fn();
      Object.defineProperty(testimonialsSection, 'scrollIntoView', {
        configurable: true,
        value: scrollIntoView,
      });

      const click = new MouseEvent('click', { bubbles: true, cancelable: true });
      testimonialsLink.dispatchEvent(click);

      expect(click.defaultPrevented).toBe(true);
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    } finally {
      restoreProperty(testimonialsSection, 'scrollIntoView', scrollIntoViewDescriptor);
    }
  });

  it('should highlight Contact immediately when its menu link is clicked', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const contactLink = Array.from(root.querySelectorAll<HTMLAnchorElement>('nav a')).find(
      (link) => link.textContent?.trim() === '// contact',
    );
    const contactSection = root.querySelector<HTMLElement>('#contact')!;
    const scrollIntoViewDescriptor = Object.getOwnPropertyDescriptor(
      contactSection,
      'scrollIntoView',
    );

    expect(contactLink).toBeTruthy();

    try {
      Object.defineProperty(contactSection, 'scrollIntoView', {
        configurable: true,
        value: vi.fn(),
      });

      contactLink!.click();
      fixture.detectChanges();

      expect(contactLink?.classList.contains('active')).toBe(true);
    } finally {
      restoreProperty(contactSection, 'scrollIntoView', scrollIntoViewDescriptor);
    }
  });

  it('should show each testimonial author’s current company from LinkedIn', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const cards = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.testimonial-card'),
    );

    expect(
      cards.map((card) => [
        card.querySelector('.author-name')?.textContent?.trim(),
        card.querySelector('.author-company')?.textContent?.trim() ?? null,
      ]),
    ).toEqual([
      ['Anthony Liaw', 'FedEx'],
      ['Kaveh Zoghi', 'Mentera Space'],
      ['Fabiola Patrick', 'Freelance'],
      ['Adisak Sapphaphokha', 'Concentrix'],
      ['Bimal Lakshitha', 'Carlisle Homes'],
      ['Hicham Haidar', 'Scicom MSC Berhad'],
      ['Mohamed Chaara', null],
      ['Jalis Chowdhury', null],
      ['Dr. Mohamed Naeim', 'Integrated Wellhead Services'],
      ['Hissein Idriss', 'Islamic Development Bank (IsDB)'],
    ]);
  });

  it('should show matching projects and a visible selected filter', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const microservicesFilter = Array.from(
      root.querySelectorAll<HTMLButtonElement>('.filter-chip'),
    ).find((filter) => filter.textContent?.trim() === 'Microservices');

    expect(microservicesFilter).toBeTruthy();
    microservicesFilter!.click();
    fixture.detectChanges();

    const projectCards = Array.from(
      root.querySelectorAll<HTMLElement>('.project-card'),
    );

    expect(
      projectCards.map((card) => card.querySelector('.project-category')?.textContent?.trim()),
    ).toEqual(['Microservices', 'Microservices']);
    expect(projectCards.map((card) => getComputedStyle(card).opacity)).toEqual(['1', '1']);
    expect(microservicesFilter?.getAttribute('aria-pressed')).toBe('true');
  });

  it('should switch the scroll cue to a back-to-top control at page end', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const scrollCue = fixture.nativeElement.querySelector('.scroll-cue') as HTMLButtonElement;
    const scrollYDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
    const innerHeightDescriptor = Object.getOwnPropertyDescriptor(window, 'innerHeight');
    const scrollHeightDescriptor = Object.getOwnPropertyDescriptor(document.documentElement, 'scrollHeight');

    try {
      Object.defineProperty(window, 'scrollY', { configurable: true, value: 1300 });
      Object.defineProperty(window, 'innerHeight', { configurable: true, value: 700 });
      Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: 2000 });
      Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
        configurable: true,
        value: vi.fn(),
      });
      const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined);

      window.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();

      expect(scrollCue.getAttribute('aria-label')).toBe('Scroll to top');
      expect(scrollCue.classList.contains('scroll-cue-up')).toBe(true);

      scrollCue.click();

      expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    } finally {
      restoreProperty(window, 'scrollY', scrollYDescriptor);
      restoreProperty(window, 'innerHeight', innerHeightDescriptor);
      restoreProperty(document.documentElement, 'scrollHeight', scrollHeightDescriptor);
      vi.restoreAllMocks();
    }
  });

  it('should scroll to the next section while away from page bottom', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const scrollCue = root.querySelector('.scroll-cue') as HTMLButtonElement;
    const hero = root.querySelector('#hero-section') as HTMLElement;
    const expertise = root.querySelector('#expertise') as HTMLElement;
    const scrollIntoViewDescriptor = Object.getOwnPropertyDescriptor(expertise, 'scrollIntoView');

    try {
      vi.spyOn(hero, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 0, 0));
      vi.spyOn(expertise, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 300, 0, 0));
      const scrollIntoView = vi.fn();
      Object.defineProperty(expertise, 'scrollIntoView', {
        configurable: true,
        value: scrollIntoView,
      });

      scrollCue.click();

      expect(getComputedStyle(scrollCue).position).toBe('fixed');
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
      expect(scrollCue.getAttribute('aria-label')).toBe('Scroll to next section');
    } finally {
      restoreProperty(expertise, 'scrollIntoView', scrollIntoViewDescriptor);
      vi.restoreAllMocks();
    }
  });

  it('should keep the email and phone links without duplicate contact buttons', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const emailLink = root.querySelector<HTMLAnchorElement>('.contact-email');
    const phoneLink = root.querySelector<HTMLAnchorElement>('.contact-phone');

    expect(emailLink?.getAttribute('href')).toBe('mailto:christiansantosdeleon@gmail.com');
    expect(emailLink?.textContent?.trim()).toBe('christiansantosdeleon@gmail.com');
    expect(phoneLink?.getAttribute('href')).toBe('tel:+63 919 429 5847');
    expect(phoneLink?.textContent?.trim()).toBe('+63 919 429 5847');
    expect(root.querySelector('.contact-social')).toBeNull();
  });
});

function restoreProperty(
  target: object,
  property: string,
  descriptor: PropertyDescriptor | undefined,
): void {
  if (descriptor) {
    Object.defineProperty(target, property, descriptor);
  } else {
    Reflect.deleteProperty(target, property);
  }
}
