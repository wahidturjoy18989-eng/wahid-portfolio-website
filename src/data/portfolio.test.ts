import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_CONTENT,
  CONTACT_CHANNELS,
  EMAIL_MAILTO,
  PROFILE,
  PROJECTS,
  PROCESS_STEPS,
  SERVICES,
  SKILL_GROUPS,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_URL,
  buildWhatsAppServiceUrl,
} from './portfolio';

test('profile preserves verified owner identity, brand, and optimized portrait sources', () => {
  assert.equal(PROFILE.name, 'Wahid');
  assert.equal(PROFILE.location, 'Bangladesh');
  assert.equal(PROFILE.brand, 'WebCraft Africa');
  assert.ok(PROFILE.heroWebpSrcSet.includes('.webp'));
  assert.ok(PROFILE.avatarWebpSrc.endsWith('.webp'));
  assert.ok(PROFILE.portraitCandidates[0].endsWith('.webp'));
});

test('about section includes exact required WebCraft Africa sentence', () => {
  assert.equal(
    ABOUT_CONTENT.requiredSentence,
    'I started WebCraft Africa to help small businesses get a clean, professional website they can be proud of.',
  );
  assert.ok(ABOUT_CONTENT.lead.includes('Bangladesh'));
  assert.ok(ABOUT_CONTENT.lead.includes('Wahid'));
});

test('services match the exact six required offerings with no pricing', () => {
  assert.deepEqual(
    SERVICES.map((s) => s.title),
    [
      'Business Websites',
      'Landing Pages',
      'Admin Panels',
      'Chatbots / WhatsApp Agents',
      'Online Ordering Sites',
      'Digital Marketing',
    ],
  );
  for (const service of SERVICES) {
    assert.ok(!/\$|USD|BDT|\d+\/mo/i.test(service.description), 'No prices allowed');
  }
  assert.equal(WHATSAPP_URL, 'https://wa.me/8801629159068');
  assert.ok(
    buildWhatsAppServiceUrl('Admin Panels').startsWith('https://wa.me/8801629159068?text='),
  );
});

test('projects include exact two verified live projects with screenshots and live URLs', () => {
  assert.deepEqual(
    PROJECTS.map((p) => p.title),
    ['Flying Dragon FC', 'Dhaka Futsal Supercup'],
  );

  const fdfc = PROJECTS[0];
  assert.equal(fdfc.liveUrl, 'https://flying-dragon-fc.netlify.app/');
  assert.ok(fdfc.screenshotUrl.endsWith('.webp'));
  assert.ok(fdfc.screenshotSrcSet?.includes('640w'));
  assert.ok(fdfc.screenshotAlt.length > 10);

  const dfs = PROJECTS[1];
  assert.equal(dfs.liveUrl, 'https://dhaka-futsal-supercup.netlify.app');
  assert.ok(dfs.screenshotUrl.endsWith('.webp'));
  assert.ok(dfs.screenshotSrcSet?.includes('640w'));
  assert.ok(dfs.screenshotAlt.length > 10);
});

test('skills match exact required groups and items with no percentages or ratings', () => {
  assert.deepEqual(
    SKILL_GROUPS.map((g) => g.label),
    ['Frontend', 'Tools and deployment', 'AI and automation'],
  );
  assert.deepEqual(SKILL_GROUPS[0].items, [
    'HTML, CSS, JavaScript',
    'React, Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Responsive design, animation',
  ]);
  assert.deepEqual(SKILL_GROUPS[1].items, [
    'Vite',
    'Netlify (hosting)',
    'Git and GitHub',
    'VS Code',
  ]);
  assert.deepEqual(SKILL_GROUPS[2].items, [
    'AI-assisted development',
    'Building chatbots and WhatsApp agents',
  ]);
  for (const group of SKILL_GROUPS) {
    for (const item of group.items) {
      assert.ok(!/%|years?|★/i.test(item), 'No percentages, ratings, or years allowed');
    }
  }
});

test('process steps match the exact five ordered steps with no prices or timelines', () => {
  assert.deepEqual(
    PROCESS_STEPS.map((s) => ({number: s.number, title: s.title})),
    [
      {number: '01', title: 'Discussion'},
      {number: '02', title: 'Planning and design'},
      {number: '03', title: 'Building'},
      {number: '04', title: 'Review'},
      {number: '05', title: 'Launch'},
    ],
  );
  assert.ok(PROCESS_STEPS[0].description.includes('WhatsApp'));
  for (const step of PROCESS_STEPS) {
    assert.ok(
      !/\$|USD|BDT|days?|weeks?|hours?|unlimited/i.test(step.description),
      'No prices, timelines, or ungrounded promises allowed',
    );
  }
});

test('contact channels contain only verified WhatsApp, Email, Facebook, Instagram, and LinkedIn links', () => {
  assert.equal(WHATSAPP_DISPLAY_NUMBER, '01629159068');
  assert.equal(EMAIL_MAILTO, 'mailto:wahidturjoy18989@gmail.com');
  assert.deepEqual(
    CONTACT_CHANNELS.map((c) => ({id: c.id, href: c.href})),
    [
      {id: 'whatsapp', href: 'https://wa.me/8801629159068'},
      {id: 'email', href: 'mailto:wahidturjoy18989@gmail.com'},
      {id: 'facebook', href: 'https://www.facebook.com/profile.php?id=61596251984127'},
      {id: 'instagram', href: 'https://www.instagram.com/m.a.wahid12'},
      {id: 'linkedin', href: 'https://www.linkedin.com/in/wahid-turjoy-2a9118448'},
    ],
  );
  for (const channel of CONTACT_CHANNELS) {
    assert.ok(channel.ariaLabel.length > 5);
  }
});
