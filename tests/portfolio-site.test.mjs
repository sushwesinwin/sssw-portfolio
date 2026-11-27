import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { loadTypescript } from './helpers/load-typescript.mjs';

const { buildContactMailto, contactEmail } = loadTypescript('lib/contact.ts');
const { projectCases } = loadTypescript('lib/project-cases.ts');
const casesRoute = loadTypescript('app/projects/[slug]/page.tsx');

for (const [component, marker] of [['About', 'id="about"'], ['Skills', 'id="services"'], ['Projects', 'id="work"'], ['Experience', 'id="experience"'], ['Contact', 'id="contact"']]) {
  test(`${component} renders useful, accessible content without WebGL`, () => {
    const Component = loadTypescript(`components/portfolio/${component}.tsx`).default;
    const html = renderToStaticMarkup(createElement(Component));
    assert.ok(html.includes(marker));
    assert.doesNotMatch(html, /<canvas/);
    if (component === 'Skills') {
      assert.match(html, /aria-pressed="true"/);
      assert.match(html, /TypeScript/);
    }
    if (component === 'Projects') {
      assert.match(html, /href="\/projects\/paw-connect"/);
      assert.doesNotMatch(html, /href="\/projects\/(job-academy|htwet-toe)"/);
    }
    if (component === 'Experience') {
      const { selectedWork } = loadTypescript('lib/portfolio-data.ts');
      assert.equal((html.match(/<details /g) || []).length, selectedWork.reduce((count, work) => count + work.images.length, 0));
      assert.doesNotMatch(html, /<details[^>]*\sopen(?:[ =>])/);
      for (const work of selectedWork) {
        assert.equal(html.split(`name="projects-${work.slug}"`).length - 1, work.images.length);
        for (const project of work.images) {
          assert.ok(html.includes(`href="${project.href}"`));
          assert.ok(html.includes(`alt="${project.title} screenshot"`));
          assert.ok(existsSync(new URL(`../public${project.src}`, import.meta.url)));
        }
      }
    }
    if (component === 'Contact') {
      assert.match(html, /for="contact-email"/);
      assert.match(html, /type="email"/);
      assert.match(html, /Nothing is sent automatically/);
      assert.match(html, /action="mailto:sushwesinw@gmail.com"/);
      assert.match(html, /method="post"/);
    }
  });
}

test('contact draft preserves message content without adding mailto headers', () => {
  const href = buildContactMailto('  A & B  ', 'sender@example.com', 'Hello & welcome?\n第二行 #details');
  assert.ok(href.startsWith(`mailto:${contactEmail}?`));
  const query = new URLSearchParams(href.slice(href.indexOf('?') + 1));
  assert.equal(query.get('subject'), 'Portfolio enquiry from A & B');
  assert.equal(query.get('body'), 'Name: A & B\nReply to: sender@example.com\n\nHello & welcome?\n第二行 #details');
  assert.deepEqual([...query.keys()], ['subject', 'body']);
});

test('all case-study routes render, have metadata, and reference local screenshots', async () => {
  const routes = casesRoute.generateStaticParams();
  assert.equal(routes.length, projectCases.length);
  assert.equal(new Set(routes.map(route => route.slug)).size, routes.length);
  for (const { slug } of routes) {
    const project = projectCases.find(item => item.slug === slug);
    assert.ok(existsSync(new URL(`../public${project.image}`, import.meta.url)));
    const html = renderToStaticMarkup(await casesRoute.default({ params: Promise.resolve({ slug }) }));
    assert.ok(html.includes(project.title));
    assert.match(html, /The challenge/);
    assert.match(html, /The solution/);
    const metadata = await casesRoute.generateMetadata({ params: Promise.resolve({ slug }) });
    assert.equal(metadata.alternates.canonical, `/projects/${slug}`);
    assert.ok(metadata.description.length > 30);
  }
});

test('unknown case-study slugs return Next.js notFound', async () => {
  await assert.rejects(casesRoute.default({ params: Promise.resolve({ slug: 'not-a-project' }) }), /NEXT_HTTP_ERROR_FALLBACK;404/);
});


test('sitemap contains the homepage and every case study', () => {
  const sitemap = loadTypescript('app/sitemap.ts').default();
  assert.equal(sitemap.length, projectCases.length + 1);
  for (const project of projectCases) assert.ok(sitemap.some(entry => entry.url.endsWith(`/projects/${project.slug}`)));
});


test('contact social links stay accessible without WebGL and have local 3D assets', () => {
  const { socialLinks } = loadTypescript('lib/social-links.ts');
  const SocialLinks = loadTypescript('components/portfolio/SocialLinks.tsx').default;
  const html = renderToStaticMarkup(createElement(SocialLinks));
  assert.equal(socialLinks.length, 5);
  assert.ok(socialLinks.some(link => link.name === "X" && link.href === "https://x.com/sushwesinw"));
  assert.doesNotMatch(html, /<canvas/);
  assert.doesNotMatch(html, /opacity-0/);
  for (const link of socialLinks) {
    assert.ok(html.includes(`href="${link.href}"`));
    assert.ok(html.includes(`aria-label="${link.name} (opens in a new tab)"`));
    const svg = readFileSync(new URL(`../public${link.asset}`, import.meta.url), 'utf8');
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(svg, /<path /);
    assert.ok(svg.length < 15000);
  }
});


test('drawer contact effects preserve static contact content before WebGL loads', () => {
  const Effects = loadTypescript('components/portfolio/DrawerContactEffects.tsx').default;
  const html = renderToStaticMarkup(createElement(Effects, null,
    createElement('a', { href: 'tel:+6590844825' }, 'Call me'),
  ));
  assert.match(html, /data-contact-3d-ready="false"/);
  assert.match(html, /href="tel:\+6590844825"/);
  assert.match(html, /Call me/);
  assert.doesNotMatch(html, /<canvas/);
  for (const name of ['email', 'phone', 'whatsapp', 'telegram', 'address']) {
    const svg = readFileSync(new URL(`../public/social-icons/${name}.svg`, import.meta.url), 'utf8');
    assert.match(svg, /viewBox="0 0 24 24"/);
    assert.match(svg, /<path /);
  }
});


test('contact dock links every action to its destination and exposes keyboard labels', () => {
  const Dock = loadTypescript('components/portfolio/ContactDock.tsx').default;
  const html = renderToStaticMarkup(createElement(Dock));
  assert.match(html, /aria-label="Contact methods"/);
  assert.equal((html.match(/<a /g) || []).length, 4);
  for (const href of ['tel:+6590844825', 'https://wa.me/6590844825', 'https://t.me/sushwesinwin', 'https://www.google.com/maps/search/?api=1&amp;query=Choa%20Chu%20Kang%20Singapore']) {
    assert.ok(html.includes(`href="${href}"`));
  }
  assert.equal((html.match(/target="_blank"/g) || []).length, 3);
  for (const name of ['phone', 'whatsapp', 'telegram', 'address']) assert.ok(html.includes(`data-contact-icon="${name}"`));
  assert.match(html, /aria-label="Call: \+65 9084 4825"/);
  assert.match(html, /aria-label="Message: @sushwesinwin \(opens in a new tab\)"/);
});


test('floating back-to-top link targets the hero and starts hidden from keyboard navigation', () => {
  const BackToTop = loadTypescript('components/portfolio/BackToTop.tsx').default;
  const html = renderToStaticMarkup(createElement(BackToTop));
  assert.match(html, /href="#home"/);
  assert.match(html, /aria-label="Back to top"/);
  assert.match(html, /hidden=""/);
  assert.match(html, /tabindex="-1"/);
  assert.match(html, /fixed/);
});
