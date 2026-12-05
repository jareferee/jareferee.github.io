// config.js · NCAA Division I Mens and Womens College Cup crew hub · the only file with settings in it
//
// Same database, same publishable key as the Colorado deployment. The org
// line is what separates the two: row-level security filters everything
// on the signed-in person's org, and every person here is org ncaa.
// backend 'sandbox': no Apps Script behind this deployment. Everything
// this hub needs runs straight against the database and Edge Functions.
// tz: every kickoff displays in Eastern time, whatever the phone is set to.
// clockMode college: the evaluator clock counts down and the referee stops it; no added time.
window.HUB = {
  org: 'ncaa',
  supabaseUrl: 'https://dtjnwdlzxzvwsccwcmkw.supabase.co',
  publishableKey: 'sb_publishable_eH2WN0U_uZFDxAOXW6U1tg_JKwpbJAW',
  backend: 'sandbox',
  tz: 'America/New_York',
  clockMode: 'college',
  championship: true,   // one-week event: no premium pay fold, no season wrap on Your day
  oldHub: '',
  library: '',
  hotline: '3035297718',
  hotlineShown: '303-529-7718',
  marks: { csa: 'assets/champ-mark.svg', program: 'assets/champ-mark.svg', ja: 'assets/jareferee-mark.png' }
};
