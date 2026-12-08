// config.js · visitRaleigh.com Boys College Showcase referee hub · 2026-12-08 · the only file with settings in it
//
// Same database, same publishable key as the Colorado deployment. The org
// line is what separates them: row-level security filters everything on
// the signed-in person's org, and every person here is org ncfc.
// backend 'sandbox': no Apps Script behind this deployment.
// tz: every kickoff displays in Eastern time, whatever the phone is set to.
// No clockMode line: the Evaluator runs the US Soccer match clock (it
// counts up, with added time), not the college clock.
// lean: only the next game, the crew, coaching feedback and, for coaches,
// Coaching and the Evaluator. Everything else in the Hub stays hidden.
window.HUB = {
  org: 'ncfc',
  supabaseUrl: 'https://dtjnwdlzxzvwsccwcmkw.supabase.co',
  publishableKey: 'sb_publishable_eH2WN0U_uZFDxAOXW6U1tg_JKwpbJAW',
  backend: 'sandbox',
  tz: 'America/New_York',
  championship: true,
  lean: true,
  oldHub: '',
  library: '',
  hotline: '',
  hotlineShown: '',
  marks: { csa: 'assets/champ-mark.svg', program: 'assets/champ-mark.svg', ja: 'assets/jareferee-mark.png' }
};
