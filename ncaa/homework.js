// homework.js · 2026-12-06 a · College Cup semifinal homework
// Four semifinals, eight teams. Facts only, from each school's own
// season statistics and game reports, the conference and NCAA pages,
// as posted on December 6. Card counts are season totals from each
// school's cumulative statistics; where a school's player rows and its
// team total differ, the team total is shown and the difference is
// usually a bench or team card. Vanderbilt's card list is through
// December 1 and Notre Dame's season card list was not available.
// Any suspension or accumulation ruling belongs to the NCAA, not this
// page. The two finals are added once the matchups are known, and the
// crew section when the assignments are released.
window.HOMEWORK = {
  built: '2026-12-06',
  games: {
    401: {
      meeting: 'No previous meeting found between these programs. Vanderbilt is in its first College Cup; Notre Dame is back for the first time since 2010.',
      teams: [
        { coach: 'Head coach Darren Ambrose', name: 'Vanderbilt', tag: '#1 seed · 20-1-1 · first College Cup in program history',
          path: ['Nov 20 · beat UT Martin 5-0', 'Nov 27 · beat Wisconsin 2-1', 'Nov 30 · beat Florida State 3-1', 'Dec 5 · beat Baylor 3-0 (quarterfinal)'],
          week: ['68 goals for and 14 against through December 1. Sydney Watts 18 goals, Courtney Jones 10, Megan Hinnenkamp 8.', 'Keeper Alexa Gianoplus: 11 shutouts, four saves in the quarterfinal; Vanderbilt outshot Baylor 22 to 9.', 'Cautions through December 1: 13 for the team, no send-offs all season. Two each: Courtney Jones, Olivia Stafford, Lydia Ungashick, Lawson Hopkins.'],
          watch: ['A team that plays on the front foot and shoots in volume. Expect long spells in the attacking third and a busy penalty area.', 'First time on this stage for every player and the staff. Watch the first fifteen minutes for nerves showing up as late challenges.'] },
        { coach: 'Head coach Nate Norman', name: 'Notre Dame', tag: '#2 seed · first College Cup since 2010',
          path: ['Nov 20 · beat Milwaukee 4-0', 'Outscored its first three opponents 13-1', 'Nov 30 · round of 16 win, Engle a hat trick', 'Dec 5 · beat Kansas 3-1 (quarterfinal)'],
          week: ['Izzy Engle has eight goals in four tournament games, a program record for one NCAA tournament; two came in the second half of the quarterfinal.', 'Morgan Roy scored in the seventh minute of the quarterfinal. Lily Joseph is the main supplier.', 'SEND-OFF in the round of 16: Ellie Hodsden, two cautions (38th and 65th minute). The season card list was not available.'],
          watch: ['Everything runs through Engle. Expect defenders to foul her early and often; the first hold or pull on her sets the standard for the night.', 'They start fast: goals in the 6th and 7th minutes of their last two games.'] }
      ]
    },
    402: {
      meeting: 'THEY MET 32 DAYS AGO. November 8, ACC Championship first round at Wake Forest: Duke won 5-4 in overtime. Wake Forest led 1-0 at the half, seven goals came in the second half, and Duke won it in extra time. Earlier postseason history: Wake Forest beat Duke 2-1 in the 2021 ACC tournament.',
      teams: [
        { coach: 'Head coach Tony da Luz, 30th season', name: 'Wake Forest', tag: '#2 seed · 18-3-1 · 2024 national finalist',
          path: ['ACC regular season 7-2-1', 'Nov 8 · lost to Duke 5-4 in overtime (ACC first round)', 'Dec 5 · beat Purdue 4-1 from a goal down (quarterfinal)'],
          week: ['50 goals for and 19 against. Sierra Sythe 11 goals, Henley Tippins 9, Allie Flanagan 8. Keeper Valentina Amaral has started 21 games.', 'The cleanest team here: SIX cautions all season and no send-offs. Two each: Chloe Burst, Amaya Dawkins. One each: Kylie Maxwell, Taylor Maxwell.', 'Opponents have 10 cautions and two send-offs against them.'],
          watch: ['A rematch with a score to settle after nine goals and an overtime loss at home. Emotion will be high from the first whistle.', 'They draw more cards than they take. Watch for frustration fouls against them when they have the ball.'] },
        { coach: 'Head coach Kieran Hall, second season', name: 'Duke', tag: '#3 seed · 14-3-5 · back-to-back College Cups',
          path: ['Nov 21 · beat UNC Wilmington 3-1', 'Nov 27 · beat Michigan 1-0', 'Nov 30 · won at Virginia 1-0', 'Dec 5 · beat Stanford 4-1 (quarterfinal)'],
          week: ['54 goals for and 20 against. Mia Minestrella has 22 goals; Sam Courtwright 9, Avery Oder 7.', 'Cautions: 13 for the team and one send-off. Jocelyn Travers three cautions and the send-off; Phoebe Goldthwaite three; Daya King three.', 'One each: Minestrella, Natalie Chudowsky, Sam Bodensteiner.'],
          watch: ['Minestrella is the target of every defensive plan. Protect the skill early.', 'Three one-goal wins on the way here: they are comfortable in a tight, physical game and will manage the clock late.'] }
      ]
    },
    403: {
      meeting: 'No previous meeting found between these programs. Marshall won the national title in the 2020 season and was runner-up in 2024; Cornell is in the semifinals for the first time since 1972.',
      teams: [
        { coach: 'Head coach Chris Grassie, 10th season', name: 'Marshall', tag: '#5 seed · 12-3-7 · three shootout wins to get here',
          path: ['Nov 19 · beat Bowling Green 4-0', 'Nov 22 · drew at Michigan State 0-0, advanced on kicks', 'Nov 28 · drew Wake Forest 0-0, advanced on kicks', 'Dec 5 · drew at Kansas City 2-2, advanced on kicks (quarterfinal)'],
          week: ['44 goals for and 26 against. Carl Romberg 7 goals, Joshua Nugent 6; Nugent equalized with 18 seconds left in the quarterfinal. Keeper Alan Horrocks made three saves in that shootout.', 'THE MOST CARDED TEAM HERE: 59 cautions, no send-offs. Joao Roberto six.', 'Four each: Nikita Pakhomov, Goncalo Machado, Gabriel Stevanato, Joao Alves, Luka Lukic. Three each: Nugent, Ramado Pierre-Louis, Thiago Apolinario, Alvaro Alvarez, Adam N\'goran, David Cho, Imre Hermansen.'],
          watch: ['Nearly three cautions a game across the season. Tactical fouls to stop transition are part of how they defend; decide early what the line is.', 'They have not won a tournament game in open play since the first round. Expect them to be content with a long night and kicks.'] },
        { coach: 'Head coach John Smith, 10th season', name: 'Cornell', tag: '#6 seed · 17-3-1 · Ivy League tournament champion',
          path: ['Nov 19 · beat FDU 6-0', 'Nov 22 · won at Rutgers 2-1', 'Nov 29 · beat Grand Canyon 5-0', 'Dec 5 · won at UCLA 1-0, Andrew Miles in the 77th minute (quarterfinal)'],
          week: ['56 goals for and 19 against. Kasper Wollstein 9 goals; Andrew Miles and Connor Miller 6 each. Two keepers have split the season: Reuben Clarson and Filip Versterre.', 'Cautions: 41 for the team and one send-off (Justin Melly). Connor Miller six.', 'Four each: Andrew Miles, Adam Schaban, Blake Donahue. Three each: Lennon Harrington, Liam May.'],
          watch: ['Fourteen goals for and two against in the tournament. They score in bunches at home and grind on the road.', 'Miller leads them in cautions and is second in goals: he plays on the edge and is involved in everything.'] }
      ]
    },
    404: {
      meeting: 'ONE TOURNAMENT MEETING ON RECORD: Oregon State beat SMU 7-1 in the 2023 NCAA tournament. SMU is in its third College Cup and first since 2005; Oregon State is in its second, after 2023.',
      teams: [
        { coach: 'Head coach Kevin Hudson, 12th season', name: 'SMU', tag: '#1 seed · 17-1-3 · 58 goals for, 11 against',
          path: ['Nov 22 · beat Bryant 2-0', 'Nov 28 · beat Wisconsin 2-1', 'Dec 4 · beat South Carolina 3-1 from behind (quarterfinal)'],
          week: ['Mukisa Emmanuel and Stephan Soghomonian have 12 goals each; Landon Hickam 7. Emmanuel scored twice in the second half of the quarterfinal.', 'Cautions: 29 for the team and one send-off. Tweneboa Kodua five cautions and the send-off; Ryan Clanton-Pimentel four; Enzo Panozzo three.', 'Opponents have 37 cautions and three send-offs against them.'],
          watch: ['The best defensive record in the field. Opponents get frustrated chasing the ball: three send-offs against SMU this season.', 'They trailed in the quarterfinal and answered with three. A patient team that does not panic.'] },
        { coach: 'Head coach Jarred Brookins, second season', name: 'Oregon State', tag: '#6 seed · 14-4-5 · knocked out a #1 seed on the road',
          path: ['Nov 19 · beat CSU Bakersfield 4-0', 'Nov 22 · won at Louisville 1-0', 'Nov 29 · drew NC State 1-1, advanced on kicks', 'Dec 4 · won at Indiana 2-0, two goals in five minutes (quarterfinal)'],
          week: ['54 goals for and 26 against. Wyatt Borso has 15 goals; Evan Carlock and Tim Hoffman 6 each. Keeper John Nicolson has played every minute.', 'Cautions: 41 for the team and TWO send-offs (Max Eisenberg, Jacob Zapien). Gavin Wolff six cautions; Eisenberg five.', 'Four each: Milo Wray, Sava Catlett. Three each: Evan Carlock, Henry Blake, John Koutelieris.'],
          watch: ['Three road or neutral results in a row to get here. They are comfortable being the underdog and will sit in and counter.', 'Wolff and Eisenberg carry eleven cautions and a send-off between them in the middle of the field.'] }
      ]
    }
  }
};
