(function () {
  'use strict';

  const LOGO_URL = 'https://www.nebaa.org/resources/Pictures/NeBAA%20logo.jpg';
  const JET_IMG = 'https://www.nebaa.org/resources/Pictures/45950183_l.jpg';
  const LUNCH_IMG = 'https://www.nebaa.org/resources/Pictures/winterluncheon1.jpg';
  const KA_IMG = 'https://www.nebaa.org/resources/Pictures/KA250andLatidude.jpeg';
  const WINNERS_IMG = 'https://www.nebaa.org/resources/Pictures/2025%20Scholarship%20Winners.jpg';
  const OFFICE_IMG = 'https://www.nebaa.org/resources/site/office.jpeg';
  const GOLF22_IMG = 'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/CB41E53F-322D-455A-8E54-7D0487DDDCB2.jpeg';

  const GOLF22_SLIDES = [
    GOLF22_IMG,
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/909A31EA-7C2A-4332-B3ED-8E64ED4AF376.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/930315C6-176D-4D91-BFA8-AD5EFBB520FE.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/AAF7386B-A392-433A-8303-57201306736D.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/B293AAA8-77CF-48F5-A827-F771004529FE.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/B2BC69AD-C106-47FC-9E1A-4C5C96CC9061.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/C878F7EF-7C8C-46E8-B20A-1AF43A546A8E.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/E5B08D9C-A650-4871-BC61-F5764AE211B6.jpeg',
    'https://www.nebaa.org/resources/Pictures/2022%20Golf%20Photos/F9FA729F-5911-48E4-8334-EE2C41591742.jpeg'
  ];

  const GOLF18_BASE = 'https://www.nebaa.org/resources/Pictures/2018%20Golf%20Tournament%20Pics/';
  const GOLF18_FILES = [
    '00C0C5C3-3603-4182-BE6D-69C05E777AAD.jpeg', '085C18E0-F53B-4371-8375-D85E51D62C72.jpeg',
    '10C1E5E7-00A1-47FC-9084-8D68C404CB32.jpeg', '1524F97F-74D5-4351-A8B1-BDFAF579DF01.jpeg',
    '1A1E775C-8E52-45FC-BA6C-BECC3C1FDFCB.jpeg', '2046C2DD-AB52-4044-8FCC-78418F238FB0.jpeg',
    '2754E03F-EA75-4A1C-9CCC-6B95D4883D8F.jpeg', '42526123_2141462236096953_9133698608682500096_o.jpg',
    '42543458_2141462016096975_7849863301142937600_o.jpg', '42547900_2141462089430301_288102892932431872_o.jpg',
    '42554872_2141461796096997_3438341669450153984_o.jpg', '42558315_2141461536097023_4821460360127053824_o.jpg',
    '42560371_2141461596097017_1430604703799967744_o.jpg', '42580870_2141461822763661_6077784924666986496_o.jpg',
    '42614798_2141462042763639_5100697783430545408_o.jpg', '42617435_2141461586097018_7267614242889531392_o.jpg',
    '42637779_2141461899430320_8126583405459537920_o.jpg', '42644389_2141462249430285_4877545387402985472_o.jpg',
    '42675735_2141461479430362_2040732025404522496_o.jpg', '42767816_2141461696097007_7395138809819561984_o.jpg',
    '4E92B172-6E38-43A9-9FE4-5AC230CBB519.jpeg', '56479136-E0F4-4F9A-BBFB-EAEC0E5409B7.jpeg',
    '640779F3-D035-4C2E-8A6C-AD7C67979193.jpeg', '6A2BCDF1-1CB0-43F4-82A7-6F0C60623B4C.jpeg',
    '70980853-3878-4520-9983-DB471E12D3EF.jpeg', '82F115AA-4D2C-45C1-A26E-0CD4957B46DF.jpeg',
    '873E6585-D10E-446F-AFDB-E4145B88ECDB.jpeg', '89F6C3DF-BB2C-421A-8605-FE9CFEC3E9AA.jpeg',
    '8DB4AC54-D2EA-4789-B599-CA5785ADCC79.jpeg', 'image000001.jpg', 'IMG-7317.jpg'
  ];

  const PARTNERS = [
    ['Aircare International', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/aircare.png'],
    ['Ascend Aircraft Management', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Ascend%20Aircraft%20Mgmt%20Logo.jpg'],
    ['Atlantic Aviation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Atlantic-Aviation-10ad55bc5056a36_10ad565b-5056-a36a-0be09930c94f033a.png'],
    ['Avfuel Corporation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/AvfuelBrandLogo.jpg'],
    ['Bombardier', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Bombardier.png'],
    ['Duncan Aviation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/duncan%20aviation.jpg'],
    ['Executive Jet Management', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/EJM%20logo.gif'],
    ['FlightSafety International', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Flight%20Safety%20Logo.png'],
    ['Garmin', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Garmin.png'],
    ['Gogo Business Aviation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/gogo.png'],
    ['Guardian Jet', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/guardianjet-logo_680x192.jpg'],
    ['Gulfstream Aerospace', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/gulfstream.jpg'],
    ['ASAP Aerospace Services', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/hires_logo.png'],
    ['Jet Linx', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Jet%20Linx%20Logo.png'],
    ['Kiewit', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Kiewit_Logo.png'],
    ['StandardAero', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Logos%20-%20SA_color.jpg'],
    ['Omaha Airplane Supply', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Omaha%20Aircraft%20Supply%20Logo.jpg'],
    ['Plane Place Aviation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Plane%20Place%20Aviation%20logo.png'],
    ['Textron Aviation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Primary_Textron_Aviation_Color_Logo.jpg'],
    ['Real Alfa Flight', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/real%20alpha%20flight..png'],
    ['Sky Detailing', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Sky%20Detailing%20Logo.png'],
    ['Titan Aviation Fuels', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/titan%20fuel.jpg'],
    ['Union Pacific Railroad', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/Union-Pacific-Logo-1950.png'],
    ['West Star Aviation', 'https://www.nebaa.org/resources/2026%20Partnership%20Logos/west%20star.jpg']
  ];

  const BOARD = [
    {
      name: 'Lee Bowes', role: 'President', officer: true,
      img: 'https://www.nebaa.org/resources/Pictures/Lee%20Bowes%20Headshot.jpg',
      exec: ['Lee was born into aviation, spending many summers of his youth driving go-karts on the KLNK ramp and supporting Midwest Aerobatic Club airshows in the region with his father, Ed. Lee holds a Commercial rating and has over 100 skydives. He has been with Duncan Aviation for more than 25 years, serving in roles including marketing, component sales, Regional Manager for the Southwest US, and today as Regional Manager for the Central US. Aside from aviation, Lee is an active musician, auto racer, and enjoys life with his wife, Michelle, and their two boys.'],
      orig: ['Lee was born into aviation, spending many summers of his youth driving go karts on the KLNK ramp, and supporting Midwest Aerobatic Club airshows in the region with his father Ed. Lee holds a Commercial rating and has over 100 skydives. He has been with Duncan Aviation for more than 25 years, serving in roles including marketing, components sales, Regional Manager for the Southwest US, and today is the Regional Manager for the Central US. Aside from aviation, Lee is an active musician, auto racer, and enjoys life with his wife, Michelle, and their two boys.']
    },
    {
      name: 'Ray Bennett', role: 'Vice President', officer: true,
      img: 'https://www.nebaa.org/resources/Pictures/Ray_Bennett.jpg',
      exec: ['Ray has 34 years of aviation sales experience and is currently Vice President of Aircraft Management Sales with Executive Jet Management (EJM). He has served in sales and sales management roles for avionics manufacturers, fractional aircraft companies, aircraft OEMs, aircraft parts distributors, and aircraft management organizations. Ray grew up in an aviation family in Omaha, NE, is a graduate of Nebraska Wesleyan University, and holds Multi-Engine Commercial pilot, certified Drone Pilot, Certified Safety Manager, Certified Business Aircraft Scheduler, and Certified Aviation Manager (CAM) credentials. In his spare time, he enjoys cycling (motorized and pedal), cooking, hockey, golfing, and spending time with his grandchildren.'],
      orig: ['Ray has 34 years of aviation sales experience and is currently the Vice President of Aircraft Management Sales with Executive Jet Management (EJM). He has been in Sales and Sales Management roles for Avionic Manufacturers, Fractional Aircraft Companies, Aircraft OEM’s, Aircraft Parts Distribution and Aircraft Management organizations. Ray grew up in an aviation-based family in Omaha, NE, and is a graduate of Nebraska Wesleyan University, and is a Multi Engine Commercial pilot, certified Drone Pilot, Certified Safety Manager, Certified Business Aircraft Schedulers and a Certified Aviation Manager (CAM). In his spare time, he enjoys cycling (motorized and pedal), cooking, hockey, golfing, and spending time with his grandchildren.']
    },
    {
      name: 'Michael White', role: 'Treasurer', officer: true,
      img: 'https://www.nebaa.org/resources/Pictures/Board%20Member%20photos/MWhite.jpg',
      exec: ['Michael, an Oklahoma native, brings extensive business aviation experience that began right here in Nebraska. He first joined NeBAA as Golf Chairman in 2010 and has served on the board since 2012. A graduate of Spartan School of Aeronautics, Michael holds a Bachelor of Business degree and a degree in Aviation Science. Today, he serves Midwest Aviation as a Captain and Operations Manager. Michael, his wife Gillian, and their two children, Morgan and Madelyn, live in Omaha, NE.'],
      orig: ['Michael, an Oklahoma native, has more than 10 years of Business Aviation experience that all began right here in Nebraska. He started with NeBAA as Golf Chairman in 2010 and has served on the board since 2012. Mr. White has a Bachelors of Business, a degree in Aviation Science, and graduated from Spartan School of Aeronautics to launch his aviation career. Currently, Michael works for Midwest Aviation as a Captain and Operations Manager. Michael, his wife Gillian and 2 children, Morgan and Madelyn live in Omaha, NE.']
    },
    {
      name: 'Karly Idle', role: 'Secretary', officer: true,
      img: 'https://www.nebaa.org/resources/Pictures/Selfie.jpg',
      exec: ['Karly grew up in Plattsmouth, NE, the daughter of Air Force parents. She learned to fly during her senior year of high school and continued her flight training through the University of Nebraska at Omaha’s Aviation Institute, graduating in 2008. Marrying a fellow aviation enthusiast, she moved to Atlanta and worked as a ramp tower controller for three years at Hartsfield-Jackson Atlanta International Airport while her husband worked in Airport Operations. Returning home to Nebraska in 2015, Karly joined Conagra Brands’ corporate flight department at KOMA, where she serves as Scheduler. She lives in Bellevue, NE with her husband, Justin, and their two children, Asher and Allyson.'],
      orig: ['Karly grew up in Plattsmouth, NE, the daughter of Air Force parents. She learned to fly her senior year of high school and continued her flight training through college at the University of Nebraska at Omaha’s Aviation Institute. Karly graduated in 2008 and has been working in the aviation industry ever since. Marrying a fellow aviation enthusiast, she moved to Atlanta and worked as a ramp tower controller for 3 years at Hartsfield-Jackson Atlanta International Airport while her husband worked in Airport Operations. Wanting to return to her home state, Karly was offered a job in 2015 with the Conagra Brands corporate flight department at KOMA where she continues to work as their Scheduler. She currently lives in Bellevue, NE with her husband, Justin, and their two children, Asher and Allyson.']
    },
    {
      name: 'Paul Higgins', role: 'Board Member', officer: false,
      img: 'https://www.nebaa.org/resources/Pictures/Board%20Member%20photos/PHiggins.jpg',
      exec: ['Paul grew up on a ranch near Valentine, NE, and attended Embry-Riddle Aeronautical University in Prescott, AZ, earning his aviation degree and multiple ratings. He has worked as a flight instructor and corporate pilot for Trego/Dugan Aviation in North Platte, the former NBC Bank in Lincoln, and Ameritas Life Insurance Corp. Today, Paul flies with Duncan Aviation in Lincoln as a Captain on Citation Excels and the Falcon 50. He and his wife, Jodie, have three children; Paul enjoys hunting, fishing, and spending time outdoors.'],
      orig: ['Paul grew up on a ranch near Valentine NE. He attended Embry-Riddle in Prescott, AZ where he received his aviation degree and multiple ratings. Paul has worked as a flight instructor and/or corporate pilot for several Nebraska companies including Trego/Dugan Aviation in North Platte, the former NBC Bank in Lincoln and Ameritas Life Insurance Corp.. He currently is employed by Duncan Aviation in Lincoln, as a Captain flying Citation Excels and a Falcon 50. His family consists of wife, Jodie, and three children. The family is active in their church and the children’s schools. Paul enjoys spending time outdoors, hunting and fishing.']
    },
    {
      name: 'Zach Thompson', role: 'Board Member', officer: false,
      img: 'https://www.nebaa.org/resources/Pictures/Board%20Member%20photos/zach_1.jpg',
      exec: [
        'At Trego/Dugan Aviation of Grand Island Inc., Zach leads a team providing aviation maintenance, fueling, and airline ground handling. Before joining Trego/Dugan in 2005, he spent four years as a mechanic with Duncan Aviation in Lincoln and three years maintaining Great Lakes Airlines’ fleet in Grand Island. His career began in 1994 rebuilding agricultural aircraft with Hershey Flying Service while in high school, before graduating with highest honors from Spartan College of Aeronautics (1999) and earning a Bachelor’s of Business Management from Bellevue University.',
        'An FAA Airframe & Powerplant mechanic with Inspection Authorization and a private pilot’s license, Zach advanced from shop foreman to Vice President / Director of Maintenance and Accountable Manager for TDA’s FAR Part 145 repair station in Grand Island. Zach and his wife, Marcy, have four children and enjoy camping, flying, hunting, and family activities.'
      ],
      orig: ['Trego/Dugan Aviation of Grand Island Inc.. Based in Grand Island, Thompson manages a team that provides all aspects of aviation services including maintenance, aircraft fueling and airline ground handling.Before joining the Trego-Dugan team in 2005, Thompson worked for Duncan Aviation in Lincoln. He was a mechanic with Duncan for four years and worked with Great Lakes Airlines in Grand Island for three years maintaining its fleet of aircrafts.His career in aviation began in 1994 when he started rebuilding agricultural aircrafts with Hershey Flying Service while still in high school. He attended Spartan College of Aeronautics in Tulsa, Oklahoma. Thompson graduated in 1999 with highest honors and an Associate of Applied Aviation degree. He has a Bachelors of Business Management degree from Bellevue University. In his 20 years of aviation, Thompson has worked extensively on a diversified assortment of general aviation aircraft. He has been involved with buying and selling aircraft, major repairs and upgrades and alterations on aircraft. He has an FAA airframe and power plant license with an inspection authorization endorsement. Thompson also has his private pilot’s license.In his time with Trego-Dugan, Thompson has advanced from shop foreman to vice president/director of maintenance in Grand Island, the company’s largest facility. He is also accountable manager for TDA’s FAR Part 145 repair station in Grand Island.Thompson and his wife, Marcy, have four children. He enjoys camping, flying, hunting and family activities. They are active members of Third City Christian Church. Thompson is past master of Platte Valley Masonic Lodge and a member of Central Nebraska Shrine Club.']
    },
    {
      name: 'Brian Foersch', role: 'Board Member', officer: false,
      img: 'https://www.nebaa.org/resources/Pictures/Foersch,%20Brian%20-%20FOERB.jpg',
      exec: ['Brian’s path in aviation began with his service in the United States Marine Corps working on KC-130J aircraft. He has been with Duncan Aviation for 13 years—starting in the Engine Line before transitioning into Airframe sales—and today serves as a Bombardier Airframe Service Sales Representative supporting Globals and Challengers. Brian values the relationships and teamwork of the aviation community. Outside of work, he stays busy with his wife, Julia, and their three children—Layla, Dylan, and Ryleigh—at baseball games and dance events.'],
      orig: ["Brian's path in aviation began with his service in the United States Marine Corps, where he worked on KC-130J aircraft. He has been with Duncan Aviation for 13 years, starting in Engine Line before transitioning into Airframe sales. Today, Brian serves as a Bombardier Airframe Service Sales Representative, supporting Globals and Challengers. Brian values the relationships and teamwork that define the aviation community and enjoys being part of an industry. Outside of aviation, Brian stays busy with his Wife Julia and three children — Layla, Dylan, and Ryleigh — spending much of his time at baseball fields and dance events with his family"]
    },
    {
      name: 'Cody Oshel', role: 'Board Member', officer: false,
      img: 'https://www.nebaa.org/resources/Pictures/Board%20Member%20photos/Cody%20Oshel.jpg',
      exec: ['Cody Oshel grew up on a farm outside Fremont and built his career in Omaha after graduating from the UNO Aviation program in 2007. Following flight instruction, contract flying for Pamida in the MU-2, line service at TAC Air, and charter flying at Advanced Air, Cody joined Pinnacle Bank’s flight department in 2013. Cody and his wife, Jessica, enjoy camping and exploring the outdoors with their daughter and son; his hobbies include kayaking, fishing, woodworking, and competition BBQ.'],
      orig: ['Cody Oshel grew up on a farm outside of Fremont and has been in Omaha throughout his aviation career, graduating from the UNO Aviation program in 2007. After college, he pursued aviation through flight instructing in Omaha, contract flying for Pamida in the MU-2, and as a lineman at TAC Air. By 2012 Cody was flying charter at Advanced Air, and after a year of charter he acquired his current position at Pinnacle Bank, where he has been flying since 2013. Cody and his wife Jessica enjoy time with their daughter and son by camping and exploring the outdoors. His hobbies include kayaking, fishing, camping, woodworking, and competition BBQ.']
    },
    {
      name: 'Christopher Digerness', role: 'Board Member', officer: false,
      img: 'https://www.nebaa.org/resources/Pictures/Christopher%20Digerness.png',
      exec: [
        'Chris was born in Alabama and spent most of his formative years in Canada, where he developed a passion for aviation. Across Part 135 and Part 91 operations, he has served as Line Captain, Director of Safety, Chief Pilot, and Director of Operations—leading UltraAir in Omaha, NE through IS-BAO Stage 3 and ARGUS certification while mentoring pilots as a Training Captain and Check Airman.',
        'Presently he serves as a Captain for Union Pacific Railroad, holding type ratings in the Falcon 2000 EASy and numerous Learjets. He resides in Omaha with his wife and two dogs.'
      ],
      orig: [
        'Chris was born in Alabama but spent most of his formative years in Canada where he developed a passion for aviation. Throughout his career in part 135 and 91 operations, Chris has held the positions of Line Captain, Director of Safety, Chief Pilot and Director of Operations. During his tenure as Director of Operations at UltraAir in Omaha, NE he was directly responsible for meeting ISBAO Stage 3 and Argus Certification requirements. Chris also enjoyed the opportunity to invest in the next generation of Pilots as a Training Captain and Check Airman.',
        'Presently he works as a Captain for Union Pacific Railroad. Chris is type rated in the Falcon 2000 EASy and numerous Learjets. He currently resides in Omaha with his wife and two dogs.'
      ]
    },
    {
      name: 'Eric Perez', role: 'Board Member', officer: false,
      img: 'https://www.nebaa.org/resources/Pictures/Eric3.jpg',
      exec: ['Eric was born in Downey, CA, and raised in Omaha, NE. After graduating from Spartan College of Aeronautics, he began working on piston aircraft at Millard Airport before joining Duncan Aviation’s turbine engine department in Lincoln, NE. Currently, Eric serves with Union Pacific Railroad Flight Operations as a Senior Supervisor and Aviation Safety Officer. He enjoys time with his wife and three children along with camping, fishing, and golfing.'],
      orig: ['Eric was born in Downey, CA, but raised in Omaha, NE. His aviation career began with his graduation from Spartan College of Aeronautics, leading him to work at a small airport in Millard, NE, where he focused on small piston aircraft. After his time at Millard Airport, he joined Duncan Aviation in Lincoln, NE, in the turbine engine department. Currently, Eric works for Union Pacific Railroad Flight Operations as a Sr. Supervisor and Aviation Safety Officer. Eric enjoys spending time with his wife and three children, as well as camping, fishing, and golfing.']
    },
    {
      name: 'Jeff Schlickbernd', role: 'Board Member', officer: false,
      img: null,
      exec: [
        'Jeff grew up on a farm near Beemer, Nebraska, and moved to Omaha to pursue his aviation career. He graduated from Iowa Western Community College’s Aviation Maintenance program in 2003 and earned a Bachelor’s degree in Business Analysis and Management from Bellevue University. Beginning as a technician at Duncan Aviation, he gained experience with StandardAero, TechnicAir, and UltraAir before serving as Director of Aviation & Maintenance for Legacy Air.',
        'Outside of work, Jeff enjoys hiking, camping, boating, and firing up the BBQ. He lives in Bennington, Nebraska, with his wife and their three children.'
      ],
      orig: [
        "Jeff grew up on a farm near Beemer, Nebraska, and moved to Omaha to pursue his aviation career. He graduated from the Aviation Maintenance program at Iowa Western Community College in 2003, and later earned a Bachelor's degree in Business Analysis and Management from Bellevue University. Jeff began his aviation career as a technician with Duncan Aviation and has since gained experience working with companies such as StandardAero, TechnicAir, and UltraAir. Today, he serves as the Director of Aviation & Maintenance for Legacy Air, where he oversees operations.",
        "Outside of work, Jeff enjoys spending time outdoors—whether it's hiking, camping, boating, or firing up the BBQ. He lives in Bennington, Nebraska, with his wife and their three children."
      ]
    }
  ];

  const GOLF_ITEMS = [
    [true, true, 'Shoot For The Cure AR15'],
    [true, true, 'Breakfast on the Go'],
    [false, true, 'Post Golf Dinner'],
    [false, true, 'Par 3 Big Prize Hole — Slot 1'],
    [false, true, 'Par 3 Big Prize Hole — Slot 2'],
    [true, false, 'Beverage Cart (your logo on cart) — Slot 1'],
    [false, false, 'Beverage Cart (your logo on cart) — Slot 2'],
    [true, false, "Golf Carts (your logo on players' golf carts)"],
    [false, false, '19th Hole Pavilion Table — Slot 1 (at the turn)'],
    [false, false, '19th Hole Pavilion Table — Slot 2 (at the turn)'],
    [false, false, '19th Hole Pavilion Table — Slot 3 (at the turn)'],
    [false, false, 'Driving Range (logo signage at the driving range)'],
    [false, false, 'Bloody Mary Bar (logo signage at the Bloody Mary bar)'],
    [false, false, 'Golf Balls (sleeve of logoed golf balls for each golfer)'],
    [false, false, 'Snack Stand (logo signage at the clubhouse snack bar)'],
    [false, false, 'Pre-Event Refreshments (logo signage at BBQ dinner)'],
    [false, false, 'Golf Towels (logoed golf towel for each golfer)'],
    [false, false, 'Goodie Bag (logoed goodie bag for each golfer)'],
    [false, false, 'Koozies (logoed koozie for each golfer)'],
    [false, false, 'Pre-Event Live Music (logo signage near BBQ music)'],
    [false, false, 'Golfing Pictures (logoed golf team photo for each golfer)'],
    [false, false, 'Scorecard (logo on every scorecard)'],
    [false, false, 'Golf Winner Gift Cards (company recognition for gifts)']
  ];

  const MEMBERSHIP_TIERS = [
    ['affiliate', 'Affiliate Member', '$50.00 (USD)', '1 year · Jan 1st · Next renewal: Jan 01, 2028 · Manual',
      'Open to individuals employed by an aviation association or agency such as NDOT or the FAA (non-voting).',
      'Any individual who is employed by an association, such as the Nebraska Department of Transportation or the Federal Aviation Administration. Affiliate Members do not have voting privileges.'],
    ['affiliate-auto', 'Affiliate Member - Automatic Renewal', '$50.00 (USD)', '1 year · Jan 1st · Automatic renewal',
      'Automatic annual renewal option for Affiliate Members.', 'Automatic annual renewal option for Affiliate Member.'],
    ['corp-large', 'Corporate Member - Large', '$500.00 (USD)', 'Bundle (up to 10 members) · Jan 1st · Manual',
      'Any business that derives 50% or more of its income from business aviation or operates a U.S.-registered business aircraft. Up to 10 designated representatives have voting privileges.',
      'Any business who derives 50% or greater of their income from Business Aviation or owns or operates an aircraft registered in the USA for business purposes. Up to (10) Designated representatives will be considered REGULAR members and shall have vote privileges.'],
    ['corp-small', 'Corporate Member - Small', '$250.00 (USD)', 'Bundle (up to 5 members) · Next renewal: Jan 01, 2028 · Manual',
      'Any business that derives 50% or more of its income from business aviation or operates a U.S.-registered business aircraft. Up to 5 designated representatives have voting privileges.',
      'Any business who derives 50% or greater of their income from Business Aviation or owns or operates an aircraft registered in the USA for business purposes. Up to (5) Designated representatives will be considered REGULAR members and shall have vote privileges.'],
    ['regular', 'Regular Member', '$50.00 (USD)', '1 year · Jan 1st · Manual',
      'Open to individuals who derive 50% or more of their income from business aviation across flight departments, charter, MRO, OEMs, or equipment suppliers.',
      'Any individual who derives 50% or greater of his/her income from Business Aviation. They may be employed by a company owning, selling, leasing, operating, chartering or maintaining a business aircraft used in the conduct of business or a company which sells equipment or services associated with a business aircraft used in the conduct of business.'],
    ['regular-auto', 'Regular Member - Automatic Renewal', '$50.00 (USD)', '1 year · Jan 1st · Automatic renewal',
      'Automatic annual renewal option for Regular Members.', 'Automatic annual renewal option for Regular Member.'],
    ['retired', 'Retired Member', '$25.00 (USD)', '1 year · Jan 1st · Manual',
      'A former Regular or Affiliate Member in good standing who has retired from business aviation employment while maintaining good standing in the Association.',
      'A person who was a Regular or Affiliate Member in good standing and retired from employment in the field of Business Aviation may continue participation as a Retired Member so long as he/she maintains good standing in the Association.'],
    ['retired-auto', 'Retired Member - Automatic Renewal', '$25.00 (USD)', '1 year · Jan 1st · Automatic renewal',
      'Automatic annual renewal option for Retired Members.', 'Automatic annual renewal option for Retired Member.'],
    ['student', 'Student Member', 'Complimentary', '1 year · Jan 1st · Email verification required',
      'Complimentary annual membership for students verifying full-time student status via dated ID or transcript sent to info@nebaa.org (non-voting).',
      'The student membership is complimentary and provides membership for an individual who annually maintains, and confirms to NeBAA, full time student status. Student members do not have voting privileges. Please send either your student ID with a date (front and back copy) or transcripts to info@nebaa.org']
  ];

  const ROUTES = [
    { id: 'home', num: '01', label: 'Home', live: 'https://www.nebaa.org/', navGroup: 'home', img: JET_IMG, desc: 'Overview, membership renewal, 2027 events, and annual charity golf.' },
    { id: 'about', num: '02', label: 'About', live: 'https://www.nebaa.org/About', navGroup: 'home', img: OFFICE_IMG, desc: 'Statewide advocacy, 8,000+ Nebraska jobs, and $1.6B aviation impact.' },
    { id: 'board', num: '03', label: 'Board of Directors', live: 'https://www.nebaa.org/board', navGroup: 'home', img: BOARD[0].img, desc: 'Meet all 11 volunteer officers and directors shaping NeBAA.' },
    { id: 'committees', num: '04', label: 'Committees', live: 'https://www.nebaa.org/Comittees', navGroup: 'home', img: LUNCH_IMG, desc: 'Website and Academic Scholarship committees welcoming volunteers.' },
    { id: 'contact', num: '05', label: 'Contact Us', live: 'https://www.nebaa.org/Contact', navGroup: 'home', img: OFFICE_IMG, desc: 'Direct board inquiries (info@nebaa.org) and P.O. Box 8524 Omaha.' },
    { id: 'partners', num: '06', label: '2026 Partners', live: 'https://www.nebaa.org/Partners', navGroup: 'partners', img: PARTNERS[5][1], desc: '24 corporate partners backing Nebraska business aviation.' },
    { id: 'events', num: '07', label: 'Events', live: 'https://www.nebaa.org/Events', navGroup: 'events', img: LUNCH_IMG, desc: 'Split-flap 2027 schedule, calendar view, and 34 archived events.' },
    { id: 'golf', num: '08', label: 'Golf Tournament', live: 'https://www.nebaa.org/golf', navGroup: 'golf', img: GOLF22_IMG, desc: 'Sep 13–14, 2027 Tiburon Golf Course details, sponsorships & 31 photos.' },
    { id: 'scholarships', num: '09', label: 'Scholarships', live: 'https://www.nebaa.org/scholarships', navGroup: 'scholarships', img: WINNERS_IMG, desc: '2025 honorees plus gateways to Academic and Training programs.' },
    { id: 'academic', num: '10', label: 'Academic Scholarship', live: 'https://www.nebaa.org/Academic', navGroup: 'scholarships', img: WINNERS_IMG, desc: 'Two $2,500 awards for Nebraska & Iowa aviation college students.' },
    { id: 'flight-training', num: '11', label: 'Flight Training', live: 'https://www.nebaa.org/Flight-Training', navGroup: 'scholarships', img: 'https://www.nebaa.org/resources/Pictures/Logos/FSI_rgb_logosmall.jpg', desc: 'ATP-CTP and A&P scholarships with FlightSafety International & CAE.' },
    { id: 'join', num: '12', label: 'Join NeBAA', live: 'https://www.nebaa.org/join', navGroup: 'join', img: JET_IMG, desc: 'Interactive selector across all 9 membership levels & dues.' },
    { id: 'donations', num: '13', label: 'Partnerships / Donations', live: 'https://www.nebaa.org/Donations', navGroup: 'join', img: KA_IMG, desc: '2027 Annual Marketing Partnership levels ($1,000–$4,000) & checkout.' },
    { id: 'news', num: '14', label: 'News', live: 'https://www.nebaa.org/News', navGroup: 'home', img: 'https://nbaa.org/wp-content/themes/nbaa/assets/images/nbaa-main-logo.svg', desc: 'NBAA Advocacy, NBAA News, and Nebraska DOT Aeronautics.' },
    { id: 'affiliate-links', num: '15', label: 'Affiliate Links', live: 'https://www.nebaa.org/Affiliate-Links', navGroup: 'home', img: 'https://www.nebaa.org/resources/Pictures/aviationstemday2.png', desc: '8 affiliated aviation, regulatory, and community organizations.' }
  ];

  const SWIPE_SCENES = [
    {
      kicker: '01 · STATEWIDE NETWORK', title: 'Safety briefings & unified regulatory advocacy',
      desc: 'NeBAA convenes corporate pilots, maintenance teams, schedulers, and aviation partners around FAA updates, emerging aircraft avionics, and state policy.',
      cta: 'Explore About NeBAA', route: 'about', img: JET_IMG
    },
    {
      kicker: '02 · 2027 CALENDAR', title: 'Winter Luncheon & Pre-Golf BBQ schedule',
      desc: 'Mark Thursday, Feb 11, 2027 for our Winter Luncheon and Monday, Sep 13, 2027 for the Pre-Golf BBQ bringing together Nebraska flight departments.',
      cta: 'Open Events Board', route: 'events', img: LUNCH_IMG
    },
    {
      kicker: '03 · CHARITY GOLF SCRAMBLE', title: '$25,000+ raised for scholarships & outreach',
      desc: 'Returning to Tiburon Golf Course on September 14, 2027—browse partnership tiers, available sponsorship items, and 31 tournament archive photos.',
      cta: 'View Golf Tournament', route: 'golf', img: GOLF22_IMG
    },
    {
      kicker: '04 · NEXT GENERATION', title: 'Academic, ATP-CTP & A&P Scholarships',
      desc: 'Investing directly in Nebraska and Iowa students alongside FlightSafety International and CAE—combining tuition grants with $1,500 travel stipends.',
      cta: 'View Scholarships', route: 'scholarships', img: WINNERS_IMG
    }
  ];

  const FAA_SVG = '<div style="display:flex;align-items:center;gap:10px;"><svg width="38" height="38" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="19" fill="#081424" stroke="#0284C7" stroke-width="2"/><path d="M10 23 L21 11 L32 23 L25 23 L21 17 L17 23 Z" fill="#FFFFFF"/><rect x="14" y="26" width="14" height="2.5" rx="1.25" fill="#B81D38"/></svg><div style="line-height:1.15;"><strong style="font-size:13px;color:#0B192C;display:block;">Federal Aviation Administration</strong><span class="mono" style="font-size:10px;color:#475569;">U.S. DEPT. OF TRANSPORTATION</span></div></div>';
  const NDOT_SVG = '<div style="display:flex;align-items:center;gap:10px;"><svg width="38" height="38" viewBox="0 0 42 42" aria-hidden="true"><rect x="2" y="2" width="38" height="38" rx="6" fill="#081424" stroke="#0284C7" stroke-width="2"/><polygon points="21,8 28,26 21,22 14,26" fill="#FFFFFF"/><rect x="10" y="29" width="22" height="3" rx="1.5" fill="#0284C7"/></svg><div style="line-height:1.15;"><strong style="font-size:13px;color:#0B192C;display:block;">Nebraska DOT</strong><span class="mono" style="font-size:10px;color:#475569;">DIVISION OF AERONAUTICS</span></div></div>';
  const CAN_SVG = '<div style="display:flex;align-items:center;gap:10px;"><svg width="38" height="38" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="19" fill="#081424" stroke="#B81D38" stroke-width="2"/><path d="M9 22 C14 14, 28 14, 33 22 C28 19, 14 19, 9 22 Z" fill="#FFFFFF"/><polygon points="21,11 24,27 21,24 18,27" fill="#FFFFFF"/></svg><div style="line-height:1.15;"><strong style="font-size:12.5px;color:#0B192C;display:block;">Corporate Angel Network</strong><span class="mono" style="font-size:10px;color:#475569;">PATIENT AIRLIFT CHARITY</span></div></div>';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function co(execHtml, origHtml) {
    return `<span class="copy-exec">${execHtml}</span><span class="copy-orig">${origHtml}</span>`;
  }
  function pill(label, attrs, cls = 'pill-primary', arrow = '→') {
    return `<${attrs.startsWith('href=') ? 'a' : 'button type="button"'} class="pill-btn ${cls}" ${attrs}><span class="pill-fill" aria-hidden="true"></span><span class="pill-txt">${label}</span>${arrow ? `<span class="pill-arr" aria-hidden="true">${arrow}</span>` : ''}</${attrs.startsWith('href=') ? 'a' : 'button'}>`;
  }
  function pageHero(crumbs, title, subtitle) {
    const trail = crumbs.map((c) => c[1] ? `<a href="#${c[1]}" data-route="${c[1]}">${esc(c[0])}</a>` : `<span>${esc(c[0])}</span>`).join('<span aria-hidden="true">/</span>');
    return `<section class="page-hero"><div class="container"><nav class="crumbs" aria-label="Breadcrumb">${trail}</nav><h1>${title}</h1><p>${subtitle}</p></div></section>`;
  }

  let currentRoute = 'home';
  let golfFilter = 'all';
  let golfArchiveIdx = 0;
  let partnerSpotIdx = 0;
  let swipeIdx = 0;
  let isEventsCal = false;

  // -------------------------------------------------------------------------
  // Renderers for All 15 Pages
  // -------------------------------------------------------------------------
  function renderHome() {
    const partnerStrip = PARTNERS.slice(0, 12).map((p, i) =>
      `<a href="#partners" data-route="partners" class="partner-pill-card" title="${esc(p[0])}"><img src="${p[1]}" alt="${esc(p[0])} logo" loading="lazy" /></a>`
    ).join('');

    const golfDots = GOLF22_SLIDES.map((_, i) =>
      `<button type="button" class="filter-pill ${i === 0 ? 'is-active' : ''}" data-home-golf="${i}" style="padding:4px 10px;">${String(i + 1).padStart(2, '0')}</button>`
    ).join('');

    return `
      <section class="hero-band">
        <div class="container hero-grid">
          <div>
            <div class="hero-telemetry">KOMA · 41.2565° N 95.9345° W · NEBRASKA BUSINESS AVIATION</div>
            <h1 class="hero-title">Nebraska Business <span class="hero-serif">Aviation</span> Elevated.</h1>
            <p class="hero-lead">
              ${co(
                "Connecting Nebraska flight departments, pilots, maintenance teams, schedulers, and aviation partners through safety briefings, legislative advocacy, student scholarships, and our annual charity golf tournament.",
                'NeBAA offers a variety of services to its members. The organization hosts regularly scheduled meetings that promote professional development by keeping members informed about safety, regulations, new products and airport issues.'
              )}
            </p>
            <div class="hero-ctas">
              ${pill(co('Renew Membership', 'RENEW 2026 MEMBERSHIP!'), 'href="#join" data-route="join"', 'pill-primary')}
              ${pill('Explore 2027 Events', 'href="#events" data-route="events"', 'pill-ghost-dark')}
              ${pill('All 15 Pages', 'id="heroMenuTrigger"', 'pill-ghost-dark', '▾')}
            </div>
          </div>

          <div class="hero-jet-stage">
            <img src="${JET_IMG}" alt="Corporate business jet parked on ramp with boarding stairs down" />
            <span class="hero-photo-chip">EPPLEY AIRFIELD · KOMA</span>
          </div>
        </div>
      </section>

      <section class="section-pad">
        <div class="container stack">
          <div class="telemetry-4">
            <div class="tel-card"><span class="tel-val">~200</span><span class="tel-lbl">ACTIVE MEMBERS STATEWIDE</span></div>
            <div class="tel-card"><span class="tel-val">8,000+</span><span class="tel-lbl">NEBRASKA AVIATION JOBS</span></div>
            <div class="tel-card"><span class="tel-val">&#36;1.6B</span><span class="tel-lbl">ANNUAL ECONOMIC OUTPUT</span></div>
            <div class="tel-card"><span class="tel-val">&#36;25,000+</span><span class="tel-lbl">ANNUAL SCHOLARSHIP &amp; CHARITY</span></div>
          </div>

          <!-- Interactive Diagonal Swipe-Away Showcase -->
          <div>
            <div class="section-eyebrow">INTERACTIVE BRIEFING // SWIPE OR CLICK</div>
            <h2 class="section-heading">Inside Nebraska Business Aviation</h2>
            <div class="swipe-deck" id="swipeDeck">
              <div class="swipe-visual" id="swipeVisual">
                <img id="swipeImg" src="${SWIPE_SCENES[0].img}" alt="${esc(SWIPE_SCENES[0].title)}" />
              </div>
              <div class="swipe-content">
                <div class="swipe-tabs" id="swipeTabs">
                  ${SWIPE_SCENES.map((sc, idx) => `<button type="button" class="swipe-tab ${idx === 0 ? 'is-active' : ''}" data-swipe-idx="${idx}">0${idx + 1}</button>`).join('')}
                </div>
                <div>
                  <div class="section-eyebrow" id="swipeKicker" style="color:#94A3B8;">${esc(SWIPE_SCENES[0].kicker)}</div>
                  <h3 class="swipe-title" id="swipeTitle">${esc(SWIPE_SCENES[0].title)}</h3>
                  <p class="swipe-desc" id="swipeDesc">${esc(SWIPE_SCENES[0].desc)}</p>
                </div>
                <div class="swipe-controls">
                  ${pill(SWIPE_SCENES[0].cta, `href="#${SWIPE_SCENES[0].route}" data-route="${SWIPE_SCENES[0].route}" id="swipeRouteBtn"`, 'pill-primary')}
                  <div style="display:flex;gap:8px;">
                    <button type="button" class="pill-btn pill-ghost-dark pill-sm" id="swipePrev">←</button>
                    <button type="button" class="pill-btn pill-ghost-dark pill-sm" id="swipeNext">→</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Upcoming Events & Member Benefits -->
          <div class="grid-2">
            <div class="panel stack">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                <div>
                  <div class="section-eyebrow">DEPARTURE BOARD</div>
                  <h2 style="margin:0;font-family:var(--font-display);font-size:24px;color:var(--navy);">Upcoming 2027 Events</h2>
                </div>
                ${pill('Full Schedule', 'href="#events" data-route="events"', 'pill-ghost-light pill-sm')}
              </div>
              <div class="stack" style="gap:12px;">
                <div class="flap-row">
                  <div class="flap-tile"><span>FEB</span><strong>11</strong></div>
                  <div>
                    <a href="https://www.nebaa.org/event-6862403" target="_blank" rel="noopener" style="font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--navy);">Winter Luncheon</a>
                    <div class="mono" style="font-size:12px;color:var(--ink-muted);">11:30 AM CST · Location: TBD</div>
                  </div>
                  <span class="tag-pill">2027</span>
                </div>
                <div class="flap-row">
                  <div class="flap-tile"><span>SEP</span><strong>13</strong></div>
                  <div>
                    <a href="https://www.nebaa.org/event-6862468" target="_blank" rel="noopener" style="font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--navy);">NeBAA Pre-Golf BBQ</a>
                    <div class="mono" style="font-size:12px;color:var(--ink-muted);">5:00 PM CDT · Location: TBD</div>
                  </div>
                  <span class="tag-pill is-sky">BBQ</span>
                </div>
                <div class="flap-row">
                  <div class="flap-tile"><span>SEP</span><strong>14</strong></div>
                  <div>
                    <a href="https://www.nebaa.org/event-6862399" target="_blank" rel="noopener" style="font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--navy);">NeBAA Golf Tournament</a>
                    <div class="mono" style="font-size:12px;color:var(--ink-muted);">9:00 AM CDT · Tiburon Golf Course</div>
                  </div>
                  <span class="tag-pill is-sky">GOLF</span>
                </div>
              </div>
            </div>

            <div class="panel-dark stack">
              <div>
                <div class="section-eyebrow" style="color:var(--muted-on-dark);">MEMBERSHIP BENEFITS</div>
                <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:26px;">${co('Become a NeBAA Member', 'BECOME A NeBAA MEMBER!')}</h2>
                <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:10px;color:#CBD5E1;font-size:15.5px;">
                  <li>${co('Build lasting connections with Nebraska aviation professionals', 'Grow and form new relationships')}</li>
                  <li>${co('Stay ahead on safety, regulations, airport updates, and new products', 'Stay informed on safety, new products &amp; regulations')}</li>
                  <li>${co('Advance your career through quarterly briefings and peer exchange', 'Gain knowledge for career development')}</li>
                  <li>${co('Support local aviation scholarships and charitable outreach', 'Give to important charitable causes')}</li>
                  <li>${co('Strengthen the Omaha-area and statewide business aviation community', 'Support the Omaha-area aviation community')}</li>
                </ul>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:12px;">
                ${pill(co('Join NeBAA', 'JOIN US NOW'), 'href="#join" data-route="join"', 'pill-primary')}
                ${pill('Membership Tiers', 'href="#join" data-route="join"', 'pill-ghost-dark')}
              </div>
            </div>
          </div>

          <!-- Golf Gallery + 2026 Partners Calm Editorial Strip -->
          <div class="panel">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
              <div>
                <div class="section-eyebrow">ANNUAL GOLF PHOTOGRAPH ARCHIVE</div>
                <h2 style="margin:0;font-family:var(--font-display);font-size:24px;color:var(--navy);">NeBAA Annual Golf Tournament</h2>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;" id="homeGolfBtns">${golfDots}</div>
            </div>
            <div style="border-radius:14px;overflow:hidden;aspect-ratio:16/8;max-height:420px;background:var(--obsidian);">
              <img id="homeGolfImg" src="${GOLF22_SLIDES[0]}" alt="NeBAA Annual Golf Tournament course photo" style="width:100%;height:100%;object-fit:cover;" />
            </div>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
              <div>
                <div class="section-eyebrow">2026 ANNUAL MARKETING PARTNERS</div>
                <h2 style="margin:0;font-family:var(--font-display);font-size:26px;color:var(--navy);">Backed by 24 Industry Leaders</h2>
              </div>
              ${pill('View All 24 Partners', 'href="#partners" data-route="partners"', 'pill-ghost-light pill-sm')}
            </div>
            <div class="partner-strip-grid">${partnerStrip}</div>
          </div>
        </div>
      </section>`;
  }

  function renderAbout() {
    return `${pageHero([['Home', 'home'], ['About', null]], 'About Us', 'Advancing Nebraska business aviation through safety briefings, legislative advocacy, and scholarships.')}
      <section class="section-pad"><div class="container stack">
        <div class="telemetry-4">
          <div class="tel-card"><span class="tel-val">~200</span><span class="tel-lbl">ACTIVE MEMBERS</span></div>
          <div class="tel-card"><span class="tel-val">8,000+</span><span class="tel-lbl">NEBRASKA AVIATION JOBS</span></div>
          <div class="tel-card"><span class="tel-val">&#36;1.6B</span><span class="tel-lbl">ECONOMIC OUTPUT</span></div>
          <div class="tel-card"><span class="tel-val">&#36;25,000+</span><span class="tel-lbl">OUTREACH &amp; SCHOLARSHIPS</span></div>
        </div>
        <div class="split-main">
          <div class="stack">
            <div class="panel">
              <div class="section-eyebrow">MISSION &amp; ADVOCACY</div>
              <p style="margin:0;">${co(
                'The Nebraska Business Aviation Association works to advance the livelihood and safety of its members—pilots, flight attendants, schedulers, and maintenance technicians across corporate flight departments and business-aviation companies. By speaking with a unified voice to the state legislature, Nebraska Division of Aeronautics, NBAA, and FAA, NeBAA advocates effectively on issues affecting business aviation.',
                'The Nebraska Business Aviation Association works to enhance and promote the livelihood and safety of its members - pilots, flight attendants, schedulers, and maintenance crews within corporate aviation departments and other business aviation related businesses. By speaking as a unified voice on behalf of corporate aviation to organizations such as the legislature, the Nebraska Aeronautics Commission, National Business Aviation Association, and the Federal Aviation Administration, the association is better able to influence outcomes on matters affecting business aviation.'
              )}</p>
            </div>
            <div class="panel">
              <div class="section-eyebrow">THE FACTS</div>
              <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:22px;color:var(--navy);">Key Association Highlights</h2>
              <ul style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:10px;">
                <li>${co('Nearly 200 active aviation members statewide.', 'Nearly 200 active members')}</li>
                <li>${co('General aviation supports over 8,000 jobs in Nebraska and generates nearly $1.6 billion in economic output.', 'General Aviation, in which business aviation is a key component, provides over 8,000 jobs in the state of Nebraska generating nearly $1,600,000,000 dollars in economic output')}</li>
                <li>${co('Annual charity golf tournament raises over $25,000 for local outreach programs and student scholarships.', 'Annual charity Golf Tournament provides over $25,000 for the benefit of local outreach programs and student scholarship funds')}</li>
                <li>Quarterly luncheons offer education and networking opportunities for hundreds of aviation professionals.</li>
                <li>The NeBAA Board of Directors is composed of members who volunteer their time and effort toward advancing our organization.</li>
              </ul>
              <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px;">
                ${pill('Meet our Board of Directors', 'href="#board" data-route="board"', 'pill-navy')}
                ${pill('Committees', 'href="#committees" data-route="committees"', 'pill-ghost-light')}
              </div>
            </div>
          </div>
          <aside class="panel-dark">
            <div class="section-eyebrow" style="color:var(--muted-on-dark);">NOT A MEMBER YET?</div>
            <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:24px;">${co('Join NeBAA Today', 'Join us and...')}</h2>
            <ul style="margin:0 0 22px;padding-left:18px;display:flex;flex-direction:column;gap:9px;color:#CBD5E1;font-size:15px;">
              <li>Grow and form new relationships</li>
              <li>Stay informed on safety, new products &amp; regulations</li>
              <li>Gain knowledge for career development</li>
              <li>Give to important charitable causes</li>
              <li>Support the Omaha-area aviation community</li>
            </ul>
            ${pill(co('Join NeBAA', 'JOIN NOW'), 'href="#join" data-route="join"', 'pill-primary')}
          </aside>
        </div>
      </div></section>`;
  }

  function renderBoard() {
    const officers = BOARD.filter((b) => b.officer);
    const members = BOARD.filter((b) => !b.officer);
    const makeCards = (list) => list.map((b) => {
      const idx = BOARD.indexOf(b);
      const media = b.img
        ? `<div class="dir-photo"><img src="${b.img}" alt="${esc(b.name)}" loading="lazy" /></div>`
        : `<div class="dir-mono">JS<span>DIRECTOR</span></div>`;
      return `<article class="dir-card" data-director="${idx}" tabindex="0" role="button" aria-label="Read dossier for ${esc(b.name)}">
        ${media}
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <h3 style="margin:0;font-family:var(--font-display);font-size:18px;color:var(--navy);">${esc(b.name)}</h3>
            ${b.officer ? `<span class="tag-pill">${esc(b.role)}</span>` : '<span class="tag-pill is-muted">Board Member</span>'}
          </div>
          <p style="margin:0;font-size:14.5px;color:var(--ink-muted);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">
            ${co(esc(b.exec[0]), esc(b.orig[0]))}
          </p>
          <span class="mono" style="display:inline-block;margin-top:10px;font-size:11.5px;color:var(--steel);font-weight:600;">Open Full Dossier →</span>
        </div>
      </article>`;
    }).join('');

    return `${pageHero([['Home', 'home'], ['About', 'about'], ['Board of Directors', null]], 'Meet our Board of Directors', 'Click any director card to open their slide-over executive dossier and full bio.')}
      <section class="section-pad"><div class="container stack">
        <div>
          <div class="section-eyebrow">EXECUTIVE OFFICERS (04)</div>
          <div class="grid-2">${makeCards(officers)}</div>
        </div>
        <div>
          <div class="section-eyebrow">BOARD MEMBERS (07)</div>
          <div class="grid-2">${makeCards(members)}</div>
        </div>
      </div></section>`;
  }

  function renderCommittees() {
    return `${pageHero([['Home', 'home'], ['About', 'about'], ['Committees', null]], co('Get Involved — Committees', 'Get Involved'), 'Volunteer committees leading NeBAA digital outreach and student scholarships.')}
      <section class="section-pad"><div class="container split-main">
        <div class="stack">
          <div class="grid-2">
            <div class="panel">
              <div class="section-eyebrow">COMMITTEE // 01</div>
              <h2 style="margin:0 0 12px;font-family:var(--font-display);font-size:22px;color:var(--navy);">Website</h2>
              <p style="margin:0;font-weight:600;color:var(--navy);">Karly Idle</p>
              <p class="mono" style="margin:6px 0 0;font-size:12px;color:var(--ink-muted);">${co('Board Secretary · info@nebaa.org', 'Committee Lead')}</p>
            </div>
            <div class="panel">
              <div class="section-eyebrow">COMMITTEE // 02</div>
              <h2 style="margin:0 0 12px;font-family:var(--font-display);font-size:22px;color:var(--navy);">${co('Academic Scholarship Committee', 'Academic Scholarship 2025')}</h2>
              <div class="stack" style="gap:8px;font-size:14.5px;">
                <div><strong>Ray Bennett</strong> · <a href="mailto:rbennett1@ejmjets.com">rbennett1@ejmjets.com</a></div>
                <div><strong>Chris Digerness</strong> · <a href="mailto:Digernessc79@gmail.com">Digernessc79@gmail.com</a></div>
                <div><strong>Karly Idle</strong> · <a href="mailto:karly.idle@conagra.com">karly.idle@conagra.com</a></div>
              </div>
            </div>
          </div>
          <div class="panel">
            <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:21px;color:var(--navy);">Volunteer With a NeBAA Committee</h2>
            <p style="margin:0 0 16px;color:var(--ink-muted);">Help shape quarterly speaker luncheons, charity golf outreach, and student scholarships.</p>
            ${pill('Contact the Board', 'href="#contact" data-route="contact"', 'pill-primary')}
          </div>
        </div>
        <aside class="panel-dark">
          <div class="section-eyebrow" style="color:var(--muted-on-dark);">NOT A MEMBER YET?</div>
          <h2 style="margin:0 0 14px;font-family:var(--font-display);font-size:22px;">Join us and...</h2>
          <ul style="margin:0 0 22px;padding-left:18px;display:flex;flex-direction:column;gap:8px;color:#CBD5E1;font-size:14.5px;">
            <li>Grow and form new relationships</li>
            <li>Stay informed on safety, new products &amp; regulations</li>
            <li>Gain knowledge for career development</li>
            <li>${co('Give to important charitable causes', 'Give important charitable causes')}</li>
            <li>Support the Omaha-area aviation community</li>
          </ul>
          ${pill(co('Join NeBAA', 'JOIN NOW'), 'href="#join" data-route="join"', 'pill-primary')}
        </aside>
      </div></section>`;
  }

  function renderContact() {
    return `${pageHero([['Home', 'home'], ['About', 'about'], ['Contact Us', null]], 'Contact Us', 'Reach the NeBAA Board of Directors regarding membership, sponsorships, or general inquiries.')}
      <section class="section-pad"><div class="container grid-2">
        <div class="panel stack">
          <div>
            <div class="section-eyebrow">${co('501(C)(6) NONPROFIT ORGANIZATION', '501(C)6 NON-PROFIT ORGANIZATION')}</div>
            <p style="margin:0 0 12px;">${co(
              'The NeBAA Board of Directors is a volunteer group working together for the advancement of Nebraska business aviation. Annual elections with staggered terms ensure operational continuity, and we welcome member feedback.',
              'The NeBAA Board of Directors is a voluntary group of individuals working together for the overall advancement of the organization. Elections are held yearly with staggered terms to help ensure consistency with operation. Each Board Member has an extensive background in business aviation while representing many facets of the General Aviation industry. We highly encourage the feedback from our Members to improve the overall benefit of NeBAA to the aviation community.'
            )}</p>
            <p style="margin:0;font-weight:700;">${co('Nebraska Business Aviation Association (NeBAA) is a 501(c)(6) nonprofit organization.', 'Nebraska Business Aviation Association (NeBAA) is a 501(c)6 non-profit organization.')}</p>
          </div>
          <div style="padding:18px;border-radius:12px;background:var(--alabaster);border:1px solid var(--line-light);">
            <span class="mono" style="font-size:11px;color:var(--ink-muted);display:block;margin-bottom:8px;">E-MAIL</span>
            <div class="copy-exec">${pill('Email info@nebaa.org', 'href="mailto:info@nebaa.org"', 'pill-primary')}</div>
            <div class="copy-orig">General Inquiries, <a href="mailto:info@nebaa.org">CLICK HERE</a> to email us.</div>
          </div>
          <div style="padding:18px;border-radius:12px;background:var(--alabaster);border:1px solid var(--line-light);">
            <span class="mono" style="font-size:11px;color:var(--ink-muted);display:block;margin-bottom:6px;">MAILING ADDRESS</span>
            <strong>Nebraska Business Aviation Association</strong><br />P.O. Box 8524<br />Omaha, NE 68108
          </div>
        </div>
        <div class="panel" style="padding:0;overflow:hidden;">
          <img src="${OFFICE_IMG}" alt="Modern glass-walled corporate conference room representing NeBAA Board leadership" style="width:100%;height:340px;object-fit:cover;clip-path:polygon(0 0,100% 0,100% 90%,0 100%);" />
          <div style="padding:24px 28px;">
            <div class="section-eyebrow">LEADERSHIP DIRECTORY</div>
            <p style="margin:0 0 16px;color:var(--ink-muted);">View full officer and director profiles across Omaha, Lincoln, and Grand Island.</p>
            ${pill('Meet our Board of Directors', 'href="#board" data-route="board"', 'pill-navy')}
          </div>
        </div>
      </div></section>`;
  }

  function renderPartners() {
    const tiles = PARTNERS.map((p, idx) => `
      <button type="button" class="panel" data-partner-tile="${idx}" style="padding:16px;text-align:center;cursor:pointer;display:flex;flex-direction:column;gap:10px;align-items:center;">
        <div class="white-logo-stage" style="width:100%;height:84px;"><img src="${p[1]}" alt="${esc(p[0])} logo" loading="lazy" /></div>
        <span style="font-size:13px;font-weight:600;color:var(--navy);">${esc(p[0])}</span>
      </button>`).join('');
    return `${pageHero([['Home', 'home'], ['2026 Partners', null]], 'Thank you to our 2026 Partners!', 'Your support ensures the future of business aviation remains bright.')}
      <section class="section-pad"><div class="container stack">
        <div class="panel-dark">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px;">
            <div>
              <div class="section-eyebrow" style="color:var(--muted-on-dark);">PARTNER SPOTLIGHT</div>
              <h2 id="partnerSpotName" style="margin:0;font-family:var(--font-display);font-size:24px;">${esc(PARTNERS[partnerSpotIdx][0])}</h2>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="mono" id="partnerSpotCount" style="font-size:12px;color:var(--muted-on-dark);">${String(partnerSpotIdx + 1).padStart(2, '0')} / 24</span>
              <button type="button" class="pill-btn pill-ghost-dark pill-sm" id="partnerPrev">←</button>
              <button type="button" class="pill-btn pill-ghost-dark pill-sm" id="partnerNext">→</button>
              ${pill('Become a 2027 Partner', 'href="#donations" data-route="donations"', 'pill-primary pill-sm')}
            </div>
          </div>
          <div class="white-logo-stage" style="height:180px;clip-path:polygon(2% 0,100% 0,98% 100%,0 100%);">
            <img id="partnerSpotImg" src="${PARTNERS[partnerSpotIdx][1]}" alt="${esc(PARTNERS[partnerSpotIdx][0])} logo" />
          </div>
        </div>
        <div class="grid-4">${tiles}</div>
      </div></section>`;
  }

  function renderEvents() {
    return `${pageHero([['Home', 'home'], ['Events', null]], 'Upcoming Events', 'Quarterly member luncheons, safety briefings, and the annual NeBAA Charity Golf Tournament.')}
      <section class="section-pad"><div class="container stack">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div class="section-eyebrow" style="margin:0;">03 UPCOMING 2027 EVENTS</div>
          <button type="button" class="pill-btn pill-navy pill-sm" id="ultraCalBtn">
            <span class="pill-fill" aria-hidden="true"></span>
            <span class="pill-txt" id="ultraCalLbl">Switch to Calendar View</span>
          </button>
        </div>

        <div id="ultraEventsList" class="stack" style="gap:14px;">
          <div class="flap-row">
            <div class="flap-tile"><span>FEB</span><strong>11</strong></div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <a href="https://www.nebaa.org/event-6862403" target="_blank" rel="noopener" style="font-family:var(--font-display);font-size:20px;font-weight:700;color:var(--navy);">Winter Luncheon</a>
                <span class="tag-pill">CST</span>
              </div>
              <div class="mono" style="font-size:12.5px;color:var(--ink-muted);margin:4px 0;">Thursday, February 11, 2027 · 11:30 AM – 1:30 PM · Location: TBD</div>
              <div>More details to come</div>
            </div>
            ${pill('Show Details', 'href="https://www.nebaa.org/event-6862403" target="_blank" rel="noopener"', 'pill-primary pill-sm')}
          </div>
          <div class="flap-row">
            <div class="flap-tile"><span>SEP</span><strong>13</strong></div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <a href="https://www.nebaa.org/event-6862468" target="_blank" rel="noopener" style="font-family:var(--font-display);font-size:20px;font-weight:700;color:var(--navy);">NeBAA Pre-Golf BBQ</a>
                <span class="tag-pill is-sky">CDT</span>
              </div>
              <div class="mono" style="font-size:12.5px;color:var(--ink-muted);margin:4px 0;">Monday, September 13, 2027 · 5:00 PM · Location: TBD</div>
              <div>More details to come in 2027</div>
            </div>
            ${pill('Show Details', 'href="https://www.nebaa.org/event-6862468" target="_blank" rel="noopener"', 'pill-ghost-light pill-sm')}
          </div>
          <div class="flap-row">
            <div class="flap-tile"><span>SEP</span><strong>14</strong></div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <a href="https://www.nebaa.org/event-6862399" target="_blank" rel="noopener" style="font-family:var(--font-display);font-size:20px;font-weight:700;color:var(--navy);">NeBAA Golf Tournament</a>
                <span class="tag-pill is-sky">CDT</span>
              </div>
              <div class="mono" style="font-size:12.5px;color:var(--ink-muted);margin:4px 0;">Tuesday, September 14, 2027 · 9:00 AM – 6:00 PM · Tiburon Golf Course</div>
              <div>More details to come in 2027.</div>
            </div>
            ${pill('Show Details', 'href="https://www.nebaa.org/event-6862399" target="_blank" rel="noopener"', 'pill-ghost-light pill-sm')}
          </div>
        </div>

        <div id="ultraEventsCal" class="grid-2" hidden>
          <div class="panel">
            <div style="display:flex;justify-content:space-between;margin-bottom:14px;"><strong style="font-family:var(--font-display);color:var(--navy);">February 2027</strong><span class="tag-pill">1 EVENT</span></div>
            <div class="cal-grid">
              <span class="mono">SU</span><span class="mono">MO</span><span class="mono">TU</span><span class="mono">WE</span><span class="mono">TH</span><span class="mono">FR</span><span class="mono">SA</span>
              <span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
              <span>7</span><span>8</span><span>9</span><span>10</span><a class="cal-cell has-ev" href="https://www.nebaa.org/event-6862403" target="_blank" rel="noopener">11</a><span>12</span><span>13</span>
              <span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span>
              <span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span>
            </div>
          </div>
          <div class="panel">
            <div style="display:flex;justify-content:space-between;margin-bottom:14px;"><strong style="font-family:var(--font-display);color:var(--navy);">September 2027</strong><span class="tag-pill is-sky">2 EVENTS</span></div>
            <div class="cal-grid">
              <span class="mono">SU</span><span class="mono">MO</span><span class="mono">TU</span><span class="mono">WE</span><span class="mono">TH</span><span class="mono">FR</span><span class="mono">SA</span>
              <span></span><span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span>
              <span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span>
              <span>12</span><a class="cal-cell has-ev is-sky" href="https://www.nebaa.org/event-6862468" target="_blank" rel="noopener">13</a><a class="cal-cell has-ev is-sky" href="https://www.nebaa.org/event-6862399" target="_blank" rel="noopener">14</a><span>15</span><span>16</span><span>17</span><span>18</span>
              <span>19</span><span>20</span><span>21</span><span>22</span><span>23</span><span>24</span><span>25</span>
              <span>26</span><span>27</span><span>28</span><span>29</span><span>30</span>
            </div>
          </div>
        </div>

        <div class="panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 style="margin:0;font-family:var(--font-display);font-size:20px;color:var(--navy);">Past Events</h2>
            <span class="tag-pill is-muted">34 ARCHIVED</span>
          </div>
          <table class="past-table">
            <tr><td class="mono" style="width:190px;color:var(--ink-muted);">Wed, Nov 11, 2026</td><td><a href="https://www.nebaa.org/event-6409341" target="_blank" rel="noopener">Fall Luncheon - Sponsored by Bombardier</a></td></tr>
            <tr><td class="mono" style="color:var(--ink-muted);">Tue, Sep 15, 2026</td><td><a href="https://www.nebaa.org/Events" target="_blank" rel="noopener">2026 NeBAA Annual Golf Tournament</a></td></tr>
            <tr><td class="mono" style="color:var(--ink-muted);">Mon, Sep 14, 2026</td><td><a href="https://www.nebaa.org/Events" target="_blank" rel="noopener">2026 NeBAA Pre-Golf BBQ</a></td></tr>
            <tr><td class="mono" style="color:var(--ink-muted);">Thu, May 7, 2026</td><td><a href="https://www.nebaa.org/Events" target="_blank" rel="noopener">Spring Luncheon &amp; Scholarship Awards</a></td></tr>
            <tr><td class="mono" style="color:var(--ink-muted);">Thu, Feb 12, 2026</td><td><a href="https://www.nebaa.org/Events" target="_blank" rel="noopener">2026 Winter Luncheon</a></td></tr>
          </table>
          <div style="margin-top:14px;"><a href="https://www.nebaa.org/Events" target="_blank" rel="noopener" style="font-weight:600;">View all 34 past events on NeBAA.org →</a></div>
        </div>
      </div></section>`;
  }

  function renderGolf() {
    const itemsFiltered = GOLF_ITEMS.filter(([claimed, gold]) => {
      if (golfFilter === 'available') return !claimed;
      if (golfFilter === 'gold') return gold;
      if (golfFilter === 'claimed') return claimed;
      return true;
    }).map(([claimed, gold, txt]) => `
      <div style="padding:10px 14px;border-radius:10px;background:var(--alabaster);border:1px solid var(--line-light);font-size:14px;">
        <span class="${claimed ? 'is-claimed' : ''}">${esc(txt)}</span>
        ${claimed ? ' <span class="tag-pill is-muted">CLAIMED</span>' : ''}
        ${gold ? ' <span class="tag-pill is-sky">GOLD ONLY</span>' : ''}
      </div>`).join('');

    return `${pageHero([['Home', 'home'], ['Golf Tournament', null]], 'NeBAA Golf Tournament', 'Golfer Registration opens Summer 2027 · September 13–14, 2027 at Tiburon Golf Course.')}
      <section class="section-pad"><div class="container stack">
        <div class="panel">
          <p style="margin:0 0 12px;">Our 2026 Partnership and Golf Tournament proceeds provided more than &#36;25,000 in donations to Breakthrough T1D (formerly JDRF), the UNO Flight Team, and the NeBAA Scholarship Fund.</p>
          <p style="margin:0;color:var(--ink-muted);">Tournament packets and pre-purchased items will be staged at your golf cart on tournament morning; raffle tickets, mulligans, and walk-up registration are available at check-in.</p>
        </div>
        <div class="grid-2">
          <div class="panel">
            <div class="section-eyebrow">SEPTEMBER 13, 2027 · 5:00 PM CDT</div>
            <h2 style="margin:0 0 8px;font-family:var(--font-display);color:var(--navy);">Pre-Event BBQ</h2>
            <p style="margin:0;">Location: TBD · All are welcome to attend the BBQ—even non-golfers!</p>
          </div>
          <div class="panel">
            <div class="section-eyebrow">SEPTEMBER 14, 2027 · 9:00 AM REG / 10:00 AM SHOTGUN</div>
            <h2 style="margin:0 0 8px;font-family:var(--font-display);color:var(--navy);">Golf Tournament</h2>
            <p style="margin:0;">Tiburon Golf Course · 10302 S 168th St, Omaha, NE 68136 · 4-Player Scramble</p>
          </div>
        </div>
        <div class="grid-4">
          <div class="panel" style="border-top:4px solid var(--accent);"><strong class="mono" style="color:var(--accent);">PLATINUM · &#36;4,000</strong><p style="font-size:14px;margin:10px 0 0;">Signature event (<span class="is-claimed">May Luncheon</span>, <span class="is-claimed">Sep 13 BBQ</span>), 1 hole, foursome, Jet Set Pack.</p></div>
          <div class="panel" style="border-top:4px solid var(--steel);"><strong class="mono" style="color:var(--steel);">GOLD · &#36;3,000</strong><p style="font-size:14px;margin:10px 0 0;">1 hole + 1 golf item, 1 foursome, Jet Set Pack.</p></div>
          <div class="panel"><strong class="mono">SILVER · &#36;2,000</strong><p style="font-size:14px;margin:10px 0 0;">1 hole or 1 golf item, 1 twosome, Jet Set Pack.</p></div>
          <div class="panel"><strong class="mono">BRONZE · &#36;1,000</strong><p style="font-size:14px;margin:10px 0 0;">1 golf item, 1 golf slot, Jet Set Pack.</p></div>
        </div>
        <div class="panel">
          <div class="section-eyebrow">SPONSORSHIP INVENTORY (23 ITEMS)</div>
          <h2 style="margin:0 0 12px;font-family:var(--font-display);color:var(--navy);">Golf Item Options</h2>
          <div class="filter-pills">
            <button type="button" class="filter-pill ${golfFilter === 'all' ? 'is-active' : ''}" data-golf-filter="all">All (23)</button>
            <button type="button" class="filter-pill ${golfFilter === 'available' ? 'is-active' : ''}" data-golf-filter="available">Available (19)</button>
            <button type="button" class="filter-pill ${golfFilter === 'gold' ? 'is-active' : ''}" data-golf-filter="gold">Gold Only (5)</button>
            <button type="button" class="filter-pill ${golfFilter === 'claimed' ? 'is-active' : ''}" data-golf-filter="claimed">Claimed (4)</button>
          </div>
          <div class="grid-2" id="golfItemsWrap">${itemsFiltered}</div>
        </div>
        <div class="panel-dark">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <div><strong style="font-family:var(--font-display);font-size:20px;">Golf Tournament Photo Gallery</strong></div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="mono" id="golfArchCount" style="font-size:12px;">${String(golfArchiveIdx + 1).padStart(2, '0')} / 31</span>
              <button type="button" class="pill-btn pill-ghost-dark pill-sm" id="golfArchPrev">←</button>
              <button type="button" class="pill-btn pill-ghost-dark pill-sm" id="golfArchNext">→</button>
            </div>
          </div>
          <div style="border-radius:12px;overflow:hidden;aspect-ratio:16/9;max-height:460px;background:var(--obsidian);">
            <img id="golfArchImg" src="${GOLF18_BASE + GOLF18_FILES[golfArchiveIdx]}" alt="NeBAA Golf Tournament photo" style="width:100%;height:100%;object-fit:cover;" />
          </div>
        </div>
      </div></section>`;
  }

  function renderScholarships() {
    return `${pageHero([['Home', 'home'], ['Scholarships', null]], 'Scholarships', 'Supporting Nebraska and Iowa students pursuing careers as pilots, mechanics, and aviation leaders.')}
      <section class="section-pad"><div class="container stack">
        <div class="grid-2">
          <div class="panel">
            <div class="section-eyebrow">PROGRAM // 01 · TWO &#36;2,500 AWARDS</div>
            <h2 style="margin:0 0 10px;font-family:var(--font-display);color:var(--navy);">Academic Scholarships</h2>
            <p style="margin:0 0 18px;color:var(--ink-muted);">For college students in Nebraska and Iowa pursuing degrees in Aviation or Aviation Maintenance.</p>
            ${pill('Explore Academic Scholarship', 'href="#academic" data-route="academic"', 'pill-primary')}
          </div>
          <div class="panel">
            <div class="section-eyebrow">PROGRAM // 02 · FLIGHTSAFETY &amp; CAE</div>
            <h2 style="margin:0 0 10px;font-family:var(--font-display);color:var(--navy);">Flight Training &amp; Maintenance</h2>
            <p style="margin:0 0 18px;color:var(--ink-muted);">ATP-CTP and A&amp;P maintenance awards with up to &#36;1,500 travel reimbursement.</p>
            ${pill('Explore Flight Training', 'href="#flight-training" data-route="flight-training"', 'pill-primary')}
          </div>
        </div>
        <div class="panel">
          <div class="section-eyebrow">2025 ACADEMIC SCHOLARSHIP WINNERS</div>
          <h2 style="margin:0 0 14px;font-family:var(--font-display);color:var(--navy);">Congratulations to Maria Juan, Natalia Meyer, and Tyler Thieman!</h2>
          <img src="${WINNERS_IMG}" alt="2025 NeBAA Academic Scholarship winners holding certificates in front of a Gulfstream aircraft" style="border-radius:12px;width:100%;" />
        </div>
        <div class="panel">
          <div class="section-eyebrow">2025 TRAINING SCHOLARSHIP WINNERS</div>
          <h2 style="margin:0 0 14px;font-family:var(--font-display);color:var(--navy);">Congratulations to Kate Farneth and Patrick Ryan!</h2>
          <div class="grid-2">
            <div style="padding:18px;border-radius:12px;background:var(--alabaster);border-left:4px solid var(--steel);">
              <strong style="font-size:18px;color:var(--navy);">Kate Farneth</strong>
              <p style="margin:4px 0 0;font-size:14px;color:var(--ink-muted);">2025 NeBAA Training Scholarship Recipient</p>
            </div>
            <div style="padding:18px;border-radius:12px;background:var(--alabaster);border-left:4px solid var(--steel);">
              <strong style="font-size:18px;color:var(--navy);">Patrick Ryan</strong>
              <p style="margin:4px 0 0;font-size:14px;color:var(--ink-muted);">2025 NeBAA Training Scholarship Recipient</p>
            </div>
          </div>
        </div>
      </div></section>`;
  }

  function renderAcademic() {
    return `${pageHero([['Home', 'home'], ['Scholarships', 'scholarships'], ['Academic', null]], 'NeBAA Academic Scholarships', 'Two $2,500 awards for Fall 2026 tuition — Submission deadline Friday, April 17, 2026.')}
      <section class="section-pad"><div class="container stack">
        <div class="telemetry-4">
          <div class="tel-card"><span class="tel-val">2 Awards</span><span class="tel-lbl">FALL 2026 SEMESTER</span></div>
          <div class="tel-card"><span class="tel-val">&#36;2,500</span><span class="tel-lbl">EACH SCHOLARSHIP</span></div>
          <div class="tel-card"><span class="tel-val">Apr 17, 2026</span><span class="tel-lbl">SUBMISSION DEADLINE</span></div>
          <div class="tel-card"><span class="tel-val">May 7</span><span class="tel-lbl">LUNCHEON · LINCOLN, NE</span></div>
        </div>
        <div class="panel">
          <h2 style="margin:0 0 12px;font-family:var(--font-display);color:var(--navy);">NeBAA Recommends and/or Requires Each Applicant:</h2>
          <div class="copy-exec">
            <ol style="padding-left:20px;display:flex;flex-direction:column;gap:8px;margin:0;">
              <li>Be enrolled in, or planning to attend, a college in Nebraska or Iowa. <strong>(Required)</strong></li>
              <li>Maintain a commendable GPA and provide a current transcript. <strong>(Required)</strong></li>
              <li>Have a desire to pursue a career in Business or Corporate Aviation. <strong>(Required)</strong></li>
              <li>Provide at least one letter of recommendation from a college faculty member, an employer, or an aviation professional reference. <strong>(Required)</strong></li>
              <li>Provide a typed one-page essay describing why you are interested in a Business Aviation career. <strong>(Required)</strong></li>
              <li>Provide a current resume including contact phone and email. <strong>(Required)</strong></li>
              <li>Become a Student Member of NeBAA via <a href="#join" data-route="join">Join NeBAA</a>. <strong>(Recommended)</strong></li>
            </ol>
          </div>
          <div class="copy-orig">
            <ol style="padding-left:20px;display:flex;flex-direction:column;gap:8px;margin:0;">
              <li>Be enrolled in, or planning to attend, a college in Nebraska or Iowa. (Required)</li>
              <li>Resume. (Required)</li>
              <li>Maintain a Commendable GPA and provide a current transcript. (Required)</li>
              <li>Have a desire to pursue a career in Business or Corporate Aviation. (Required)</li>
              <li>Provide at least one letter of recommendation from; a faculty member of the college, employer, or aviation professional reference. (Required)</li>
              <li>5. Provide a typed one page essay describing why you are interested in a Business Aviation career. (Required)</li>
              <li>6. Provide a current resume including contact phone and email (Required)</li>
              <li>7. Become a Student Member of NeBAA. (Recommended)</li>
            </ol>
          </div>
          <div style="margin-top:22px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;">
            ${pill('Email scholarship@nebaa.org', 'href="mailto:scholarship@nebaa.org"', 'pill-primary')}
            <span class="mono" style="font-size:12.5px;color:var(--ink-muted);">Mail: NeBAA Scholarship Program · P.O. Box 8524, Omaha, NE 68108</span>
          </div>
        </div>
      </div></section>`;
  }

  function renderFlightTraining() {
    return `${pageHero([['Home', 'home'], ['Scholarships', 'scholarships'], ['Flight Training', null]], 'Flight Training & Maintenance Scholarships', 'Presented with FlightSafety International and CAE · Up to $1,500 travel reimbursement.')}
      <section class="section-pad"><div class="container stack">
        <div class="grid-2">
          <div class="white-logo-stage"><img src="https://www.nebaa.org/resources/Pictures/Logos/FSI_rgb_logosmall.jpg" alt="FlightSafety International logo" /></div>
          <div class="white-logo-stage"><img src="https://www.nebaa.org/resources/Pictures/Logos/CAE%20logo.jpg" alt="CAE logo" /></div>
        </div>
        <div class="grid-2">
          <div class="panel">
            <h2 style="margin:0 0 10px;font-family:var(--font-display);color:var(--navy);">FlightSafety International</h2>
            <p style="margin:0 0 16px;">One ATP-CTP course (5–7 days) with travel reimbursement up to &#36;1,500 upon completion. Valid Jan 1 – Dec 31, 2027.</p>
            ${pill(co("FlightSafety ATP-CTP Overview", "Flight Safety's overview"), 'href="https://resources.flightsafety.com/atp-ctp/" target="_blank" rel="noopener"', 'pill-ghost-light pill-sm')}
          </div>
          <div class="panel">
            <h2 style="margin:0 0 10px;font-family:var(--font-display);color:var(--navy);">CAE Offerings</h2>
            <p style="margin:0 0 16px;">${co('One ATP-CTP pilot training event and one A&amp;P maintenance training event (details TBD between winner and CAE). Courses run 5–7 days with up to $1,500 travel reimbursement.', 'Includes one pilot training event and one maintenance training event. The courses also runs 5-7 days in length with travel expenses up to $1500.')}</p>
            ${pill('Questions? Email info@nebaa.org', 'href="mailto:info@nebaa.org"', 'pill-ghost-light pill-sm')}
          </div>
        </div>
        <div class="panel" style="border-left:4px solid var(--accent);background:#FFF5F6;">
          <strong style="color:var(--accent);">Please NOTE:</strong> The written test for both ATP-CTP flight training scholarships is <strong>NOT</strong> included; recipients schedule their own testing after completing the course.
        </div>
        <div class="grid-2">
          <div class="panel">
            <h3 style="margin:0 0 10px;font-family:var(--font-display);color:var(--navy);">Flight Training Minimums</h3>
            <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
              <li>Multi-Engine Land / Commercial / Instrument Rating</li>
              <li>500 HR Total Time (CFI / Multi CFI preferred)</li>
              <li>${co('FAA Class II Medical / Proof of U.S. Citizenship (valid U.S. Passport or Birth Certificate).', 'FAA Class II (second class) Medical / Proof of US Citizenship (valid US Passport or Birth Certificate')}</li>
            </ul>
          </div>
          <div class="panel">
            <h3 style="margin:0 0 10px;font-family:var(--font-display);color:var(--navy);">Application Checklist</h3>
            <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;">
              <li>Letter of recommendation (college faculty, employer, or aviation professional)</li>
              <li>500-word typed career essay + current resume &amp; contact info</li>
              <li>Maintain NeBAA Regular Membership (<a href="#join" data-route="join">${co('Apply here', 'CLICK HERE')}</a>)</li>
            </ol>
          </div>
        </div>
      </div></section>`;
  }

  function renderJoin() {
    const cards = MEMBERSHIP_TIERS.map(([val, name, price, meta, dExec, dOrig]) => `
      <label class="tier-capsule ${val === 'regular' ? 'is-selected' : ''}">
        <input type="radio" name="ultraTier" value="${val}" data-tier-name="${esc(name)}" data-tier-price="${esc(price)}" ${val === 'regular' ? 'checked' : ''} />
        <div style="flex:1;">
          <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:4px;">
            <strong style="font-family:var(--font-display);font-size:17px;color:var(--navy);">${esc(name)}</strong>
            <strong class="mono" style="color:var(--accent);">${esc(price)}</strong>
          </div>
          <div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-bottom:6px;">${esc(meta)}</div>
          <p style="margin:0;font-size:14.5px;color:var(--ink);">${co(esc(dExec), esc(dOrig))}</p>
        </div>
      </label>`).join('');

    return `${pageHero([['Home', 'home'], ['Join NeBAA', null]], 'Join NeBAA', 'Select your Wild Apricot membership level below to apply.')}
      <section class="section-pad"><div class="container stack">
        <div class="panel">
          <div class="section-eyebrow">APPLICATION STEP 01 // ALL 9 MEMBERSHIP LEVELS</div>
          <form id="ultraJoinForm" class="stack" style="gap:12px;">
            ${cards}
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-top:8px;">
              <span class="mono" style="font-size:12px;color:var(--ink-muted);">RENEWS ANNUALLY JANUARY 1</span>
              <button type="submit" class="pill-btn pill-primary"><span class="pill-fill"></span><span class="pill-txt">Next Step</span><span class="pill-arr">→</span></button>
            </div>
          </form>
          <div id="ultraJoinMsg" hidden style="margin-top:16px;padding:14px 18px;border-radius:12px;background:var(--steel-tint);border:1px solid var(--steel);"></div>
        </div>
      </div></section>`;
  }

  function renderDonations() {
    return `${pageHero([['Home', 'home'], ['Partnerships / Donations', null]], 'Partnership and Donation Opportunities', '2027 Annual Marketing Partnerships — full-year visibility, event passes & scholarship impact.')}
      <section class="section-pad"><div class="container stack">
        <div class="panel">
          <p style="margin:0 0 14px;">Our Annual Marketing Partnership model ensures year-round recognition across every 2027 communication, quarterly luncheon, and golf tournament while funding Nebraska aviation scholarships. Donations open September through January (Banner logo deadline: <strong>January 15</strong>).</p>
          <div class="grid-2">
            <img src="${LUNCH_IMG}" alt="NeBAA Winter Luncheon attendees gathered" style="border-radius:12px;aspect-ratio:4/3;width:100%;object-fit:cover;" />
            <img src="${KA_IMG}" alt="King Air 250 and Citation Latitude parked side by side" style="border-radius:12px;aspect-ratio:4/3;width:100%;object-fit:cover;" />
          </div>
        </div>
        <div class="grid-4">
          <div class="panel" style="border-top:4px solid var(--accent);"><strong class="mono" style="color:var(--accent);">PLATINUM · &#36;4,000</strong><p style="font-size:14px;margin:8px 0 0;">5 available · Title event sponsor, golf hole, foursome &amp; Jet Set pack.</p></div>
          <div class="panel" style="border-top:4px solid var(--steel);"><strong class="mono" style="color:var(--steel);">GOLD · &#36;3,000</strong><p style="font-size:14px;margin:8px 0 0;">5 available · Golf hole + golf item, foursome &amp; Jet Set pack.</p></div>
          <div class="panel"><strong class="mono">SILVER · &#36;2,000</strong><p style="font-size:14px;margin:8px 0 0;">14 available · Golf hole or golf item, twosome &amp; Jet Set pack.</p></div>
          <div class="panel"><strong class="mono">BRONZE · &#36;1,000</strong><p style="font-size:14px;margin:8px 0 0;">10 available · One golf item, 1 golf slot &amp; Jet Set pack.</p></div>
        </div>
        <div class="panel">
          <h2 style="margin:0 0 16px;font-family:var(--font-display);color:var(--navy);">Donation &amp; Partnership Checkout</h2>
          <form id="ultraDonForm" class="stack" style="gap:16px;">
            <div class="grid-2">
              <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">* First name</label><input class="light-input" id="uDonFirst" required placeholder="First name" /></div>
              <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">* Last name</label><input class="light-input" required placeholder="Last name" /></div>
              <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">Organization</label><input class="light-input" placeholder="Company" /></div>
              <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">* Email</label><input class="light-input" type="email" required placeholder="name@company.com" /></div>
              <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">Phone</label><input class="light-input" type="tel" placeholder="(402) 555-0199" /></div>
              <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">* Amount (&#36;USD)</label><input class="light-input mono" id="uDonAmt" type="number" min="1" step="any" required value="4000" /></div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="mono" style="font-size:11px;">Partnership Level</span>
                <a href="#" id="uDonClear" class="mono" style="font-size:12px;">Clear selection</a>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <label class="filter-pill"><input type="radio" name="uDonLevel" value="4000" checked /> Platinum &#36;4,000</label>
                <label class="filter-pill"><input type="radio" name="uDonLevel" value="3000" /> Gold &#36;3,000</label>
                <label class="filter-pill"><input type="radio" name="uDonLevel" value="2000" /> Silver &#36;2,000</label>
                <label class="filter-pill"><input type="radio" name="uDonLevel" value="1000" /> Bronze &#36;1,000</label>
                <label class="filter-pill"><input type="radio" name="uDonLevel" value="custom" /> Custom Donation</label>
              </div>
            </div>
            <div><label class="mono" style="font-size:11px;display:block;margin-bottom:4px;">Comment</label><textarea class="light-textarea" placeholder="Optional event sponsorship preference"></textarea></div>
            <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;">
              <button type="button" class="pill-btn pill-ghost-light" id="uDonCancel"><span class="pill-fill"></span><span class="pill-txt">Cancel</span></button>
              <button type="submit" class="pill-btn pill-primary"><span class="pill-fill"></span><span class="pill-txt">Pay with card</span><span class="pill-arr">→</span></button>
            </div>
          </form>
          <div id="ultraDonMsg" hidden style="margin-top:16px;padding:14px 18px;border-radius:12px;background:var(--steel-tint);border:1px solid var(--steel);"></div>
        </div>
      </div></section>`;
  }

  function renderNews() {
    return `${pageHero([['Home', 'home'], ['News', null]], 'Featured Articles & Industry News', 'Direct portals to national business aviation advocacy, news, and Nebraska aeronautics updates.')}
      <section class="section-pad"><div class="container grid-3">
        <div class="panel stack" style="justify-content:space-between;">
          <div>
            <div class="white-logo-stage" style="margin-bottom:16px;"><img src="https://nbaa.org/wp-content/themes/nbaa/assets/images/nbaa-main-logo.svg" alt="NBAA logo" /></div>
            <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:21px;color:var(--navy);">NBAA Advocacy</h2>
            <p style="margin:0;font-size:14.5px;color:var(--ink-muted);">Legislative alerts, FAA policy briefings, and grassroots advocacy.</p>
          </div>
          ${pill('Explore NBAA Advocacy', 'href="https://nbaa.org/advocacy/" target="_blank" rel="noopener"', 'pill-primary', '↗')}
        </div>
        <div class="panel stack" style="justify-content:space-between;">
          <div>
            <div class="white-logo-stage" style="margin-bottom:16px;"><img src="https://nbaa.org/wp-content/themes/nbaa/assets/images/nbaa-main-logo.svg" alt="NBAA logo" /></div>
            <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:21px;color:var(--navy);">NBAA News</h2>
            <p style="margin:0;font-size:14.5px;color:var(--ink-muted);">Operational bulletins, safety updates, and press coverage.</p>
          </div>
          ${pill('Read NBAA News', 'href="https://nbaa.org/news/" target="_blank" rel="noopener"', 'pill-primary', '↗')}
        </div>
        <div class="panel stack" style="justify-content:space-between;">
          <div>
            <div class="white-logo-stage" style="margin-bottom:16px;">${NDOT_SVG}</div>
            <h2 style="margin:0 0 8px;font-family:var(--font-display);font-size:21px;color:var(--navy);">${co('Nebraska DOT — Aeronautics', 'Nebraska Department of Aeronautics')}</h2>
            <p style="margin:0;font-size:14.5px;color:var(--ink-muted);">State airport updates, grants, and Nebraska pilot resources.</p>
          </div>
          ${pill(co('NDOT Aeronautics Portal', 'NDOT- Aeronautics'), 'href="https://dot.nebraska.gov/aeronautics" target="_blank" rel="noopener"', 'pill-primary', '↗')}
        </div>
      </div></section>`;
  }

  function renderAffiliates() {
    const cards = [
      ['Greater Omaha Aviation STEM Day', 'http://www.aviationstemday.org/', '<img src="https://www.nebaa.org/resources/Pictures/aviationstemday2.png" alt="Greater Omaha Aviation STEM Day logo" />'],
      ['Autism Action Partnership', 'https://autismaction.org/', '<img src="https://images.squarespace-cdn.com/content/v1/605dd39da011436be62a2f8b/1620344598364-53YXZGUI3FI7LHV1JWJ4/aap-800px.png?format=1500w" alt="Autism Action Partnership logo" />'],
      ['Corporate Angel Network', 'https://www.corpangelnetwork.org/', CAN_SVG],
      ['National Business Aviation Association (NBAA)', 'https://nbaa.org/', '<img src="https://nbaa.org/wp-content/themes/nbaa/assets/images/nbaa-main-logo.svg" alt="NBAA logo" />'],
      ['Breakthrough T1D', 'https://www.breakthrought1d.org/', '<img src="https://www2.breakthrought1d.org/jdrf-framework/dist/global/images/jdrf-blue-logo-bg.png" alt="Breakthrough T1D logo" />'],
      ['Federal Aviation Administration (FAA)', 'https://www.faa.gov/', FAA_SVG],
      [co('Nebraska DOT — Division of Aeronautics', 'Nebraska Department of Aeronautics'), 'https://dot.nebraska.gov/aeronautics', NDOT_SVG],
      ['Women in Corporate Aviation (WCA)', 'https://www.wca-intl.org/', '<img src="https://www.wca-intl.org/wp-content/uploads/2020/07/WCA-new-website-Logo-REV1.jpg" alt="Women in Corporate Aviation logo" />']
    ].map(([name, url, logoHtml]) => `
      <div class="panel" style="display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;">
        <div style="display:flex;align-items:center;gap:16px;min-width:0;flex:1;">
          <div class="white-logo-stage" style="width:155px;height:78px;flex-shrink:0;">${logoHtml}</div>
          <strong style="font-family:var(--font-display);font-size:17px;color:var(--navy);">${name}</strong>
        </div>
        ${pill('Visit', `href="${url}" target="_blank" rel="noopener"`, 'pill-ghost-light pill-sm', '↗')}
      </div>`).join('');

    return `${pageHero([['Home', 'home'], ['Affiliate Links', null]], 'Affiliates', 'Organizations advancing safety, promotion, STEM education, and charity outreach across Nebraska & Southwest Iowa.')}
      <section class="section-pad"><div class="container stack">
        <div class="grid-2">${cards}</div>
      </div></section>`;
  }

  const RENDERERS = {
    'home': renderHome,
    'about': renderAbout,
    'board': renderBoard,
    'committees': renderCommittees,
    'contact': renderContact,
    'partners': renderPartners,
    'events': renderEvents,
    'golf': renderGolf,
    'scholarships': renderScholarships,
    'academic': renderAcademic,
    'flight-training': renderFlightTraining,
    'join': renderJoin,
    'donations': renderDonations,
    'news': renderNews,
    'affiliate-links': renderAffiliates
  };

  // -------------------------------------------------------------------------
  // Interactive Controllers & 420ms Diagonal Curtain Routing
  // -------------------------------------------------------------------------
  const stage = document.getElementById('ultraStage');
  const curtain = document.getElementById('diagCurtain');
  const dropMenu = document.getElementById('dropMenu');
  const dropLogin = document.getElementById('dropLogin');
  const dossierBackdrop = document.getElementById('dossierBackdrop');

  function setStored(k, v) { try { localStorage.setItem(k, v); } catch (_) {} }
  function getStored(k, fb) { try { return localStorage.getItem(k) || fb; } catch (_) { return fb; } }

  function applyPalette(p) {
    const normalized = p === 'gold' ? 'brass' : p;
    const valid = ['crimson', 'blue', 'brass'].includes(normalized) ? normalized : 'crimson';
    document.documentElement.setAttribute('data-palette', valid);
    document.querySelectorAll('[data-palette-btn]').forEach((b) => b.classList.toggle('is-active', b.dataset.paletteBtn === valid));
    setStored('nebaa_ultra_palette', valid);
  }

  function applyCopyMode(m) {
    const valid = ['exec', 'orig'].includes(m) ? m : 'exec';
    document.documentElement.setAttribute('data-copy-mode', valid);
    document.querySelectorAll('[data-copy-btn]').forEach((b) => b.classList.toggle('is-active', b.dataset.copyBtn === valid));
    setStored('nebaa_copy_mode', valid);
  }

  function closeDrops() {
    if (dropMenu) dropMenu.classList.remove('is-open');
    if (dropLogin) dropLogin.classList.remove('is-open');
    if (dossierBackdrop) dossierBackdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function mountRoute(routeKey) {
    const r = ROUTES.find((x) => x.id === routeKey) || ROUTES[0];
    currentRoute = r.id;
    document.title = `NeBAA Concept — ${r.label}`;
    stage.innerHTML = RENDERERS[r.id]();

    document.querySelectorAll('.dock-link').forEach((el) => el.classList.toggle('is-active', el.dataset.route === r.navGroup));
    document.querySelectorAll('.drop-route-item').forEach((el) => el.classList.toggle('is-active', el.dataset.route === r.id));

    bindStageEvents(r.id);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function navigateTo(routeKey, skipCurtain) {
    const target = ROUTES.some((x) => x.id === routeKey) ? routeKey : 'home';
    closeDrops();
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    try {
      if (window.location.origin && window.location.origin !== 'null' && window.location.protocol !== 'about:') {
        if (target !== 'home') {
          window.history.replaceState(null, '', '#' + target);
        } else {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }
    } catch (_) {}

    if (skipCurtain || reduce || !curtain) {
      mountRoute(target);
      return;
    }

    curtain.classList.remove('is-active');
    void curtain.offsetWidth;
    curtain.classList.add('is-active');
    setTimeout(() => mountRoute(target), 200);
    setTimeout(() => curtain.classList.remove('is-active'), 440);
  }

  function bindStageEvents(route) {
    if (route === 'home') {
      const heroMenuTrigger = document.getElementById('heroMenuTrigger');
      if (heroMenuTrigger) heroMenuTrigger.addEventListener('click', () => openDrop(dropMenu));

      const visual = document.getElementById('swipeVisual');
      const img = document.getElementById('swipeImg');
      const kicker = document.getElementById('swipeKicker');
      const title = document.getElementById('swipeTitle');
      const desc = document.getElementById('swipeDesc');
      const cta = document.getElementById('swipeRouteBtn');

      function showSwipe(idx) {
        swipeIdx = (idx + SWIPE_SCENES.length) % SWIPE_SCENES.length;
        const sc = SWIPE_SCENES[swipeIdx];
        if (visual) {
          visual.classList.add('is-wiping');
          setTimeout(() => {
            if (img) { img.src = sc.img; img.alt = sc.title; }
            visual.classList.remove('is-wiping');
          }, 210);
        }
        if (kicker) kicker.textContent = sc.kicker;
        if (title) title.textContent = sc.title;
        if (desc) desc.textContent = sc.desc;
        if (cta) {
          cta.setAttribute('href', '#' + sc.route);
          cta.setAttribute('data-route', sc.route);
          const t = cta.querySelector('.pill-txt');
          if (t) t.textContent = sc.cta;
        }
        document.querySelectorAll('[data-swipe-idx]').forEach((b) => b.classList.toggle('is-active', Number(b.dataset.swipeIdx) === swipeIdx));
      }

      document.querySelectorAll('[data-swipe-idx]').forEach((b) => b.addEventListener('click', () => showSwipe(Number(b.dataset.swipeIdx))));
      const prevBtn = document.getElementById('swipePrev');
      const nextBtn = document.getElementById('swipeNext');
      if (prevBtn) prevBtn.addEventListener('click', () => showSwipe(swipeIdx - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => showSwipe(swipeIdx + 1));

      if (visual) {
        let startX = null;
        visual.addEventListener('pointerdown', (e) => { startX = e.clientX; });
        visual.addEventListener('pointerup', (e) => {
          if (startX === null) return;
          const dx = e.clientX - startX;
          startX = null;
          if (Math.abs(dx) > 36) showSwipe(dx < 0 ? swipeIdx + 1 : swipeIdx - 1);
        });
      }

      const hGolfImg = document.getElementById('homeGolfImg');
      document.querySelectorAll('[data-home-golf]').forEach((b) => {
        b.addEventListener('click', () => {
          const i = Number(b.dataset.homeGolf);
          if (hGolfImg) hGolfImg.src = GOLF22_SLIDES[i];
          document.querySelectorAll('[data-home-golf]').forEach((x) => x.classList.toggle('is-active', Number(x.dataset.homeGolf) === i));
        });
      });
    }

    if (route === 'board') {
      document.querySelectorAll('[data-director]').forEach((card) => {
        const openDossier = () => {
          const d = BOARD[Number(card.dataset.director)];
          if (!d || !dossierBackdrop) return;
          document.getElementById('dosName').textContent = d.name;
          document.getElementById('dosRole').textContent = d.role;
          const mediaWrap = document.getElementById('dosMedia');
          mediaWrap.innerHTML = d.img
            ? `<img src="${d.img}" alt="${esc(d.name)}" style="width:100%;height:100%;object-fit:cover;object-position:top center;" />`
            : `<div class="dir-mono" style="width:100%;height:100%;">JS<span>BOARD</span></div>`;
          const execHtml = d.exec.map((p) => `<p style="margin:0 0 12px;">${esc(p)}</p>`).join('');
          const origHtml = d.orig.map((p) => `<p style="margin:0 0 12px;">${esc(p)}</p>`).join('');
          document.getElementById('dosBio').innerHTML = `<div class="copy-exec">${execHtml}</div><div class="copy-orig">${origHtml}</div>`;
          dossierBackdrop.classList.add('is-open');
          document.body.style.overflow = 'hidden';
        };
        card.addEventListener('click', openDossier);
        card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDossier(); } });
      });
    }

    if (route === 'partners') {
      const sImg = document.getElementById('partnerSpotImg');
      const sName = document.getElementById('partnerSpotName');
      const sCnt = document.getElementById('partnerSpotCount');
      const setPartner = (i) => {
        partnerSpotIdx = (i + PARTNERS.length) % PARTNERS.length;
        if (sImg) { sImg.src = PARTNERS[partnerSpotIdx][1]; sImg.alt = PARTNERS[partnerSpotIdx][0]; }
        if (sName) sName.textContent = PARTNERS[partnerSpotIdx][0];
        if (sCnt) sCnt.textContent = `${String(partnerSpotIdx + 1).padStart(2, '0')} / 24`;
      };
      const pPrev = document.getElementById('partnerPrev');
      const pNext = document.getElementById('partnerNext');
      if (pPrev) pPrev.addEventListener('click', () => setPartner(partnerSpotIdx - 1));
      if (pNext) pNext.addEventListener('click', () => setPartner(partnerSpotIdx + 1));
      document.querySelectorAll('[data-partner-tile]').forEach((t) => {
        t.addEventListener('click', () => {
          setPartner(Number(t.dataset.partnerTile));
          window.scrollTo({ top: 120, behavior: 'smooth' });
        });
      });
    }

    if (route === 'events') {
      const calBtn = document.getElementById('ultraCalBtn');
      const calLbl = document.getElementById('ultraCalLbl');
      const listEl = document.getElementById('ultraEventsList');
      const calEl = document.getElementById('ultraEventsCal');
      if (calBtn && listEl && calEl) {
        calBtn.addEventListener('click', () => {
          isEventsCal = !isEventsCal;
          listEl.hidden = isEventsCal;
          calEl.hidden = !isEventsCal;
          if (calLbl) calLbl.textContent = isEventsCal ? 'Switch to List View' : 'Switch to Calendar View';
        });
      }
    }

    if (route === 'golf') {
      document.querySelectorAll('[data-golf-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          golfFilter = btn.dataset.golfFilter;
          mountRoute('golf');
        });
      });
      const gImg = document.getElementById('golfArchImg');
      const gCnt = document.getElementById('golfArchCount');
      const setGolfPic = (i) => {
        golfArchiveIdx = (i + GOLF18_FILES.length) % GOLF18_FILES.length;
        if (gImg) gImg.src = GOLF18_BASE + GOLF18_FILES[golfArchiveIdx];
        if (gCnt) gCnt.textContent = `${String(golfArchiveIdx + 1).padStart(2, '0')} / 31`;
      };
      const gPrev = document.getElementById('golfArchPrev');
      const gNext = document.getElementById('golfArchNext');
      if (gPrev) gPrev.addEventListener('click', () => setGolfPic(golfArchiveIdx - 1));
      if (gNext) gNext.addEventListener('click', () => setGolfPic(golfArchiveIdx + 1));
    }

    if (route === 'join') {
      const form = document.getElementById('ultraJoinForm');
      const msg = document.getElementById('ultraJoinMsg');
      if (form) {
        form.querySelectorAll('input[name="ultraTier"]').forEach((r) => {
          r.addEventListener('change', () => {
            form.querySelectorAll('.tier-capsule').forEach((c) => {
              const inp = c.querySelector('input');
              c.classList.toggle('is-selected', Boolean(inp && inp.checked));
            });
          });
        });
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const chosen = form.querySelector('input[name="ultraTier"]:checked');
          if (msg && chosen) {
            msg.innerHTML = `<strong>Selected:</strong> ${esc(chosen.dataset.tierName)} (${esc(chosen.dataset.tierPrice)}). Live application proceeds on <a href="https://www.nebaa.org/join" target="_blank" rel="noopener">nebaa.org/join ↗</a>.`;
            msg.hidden = false;
          }
        });
      }
    }

    if (route === 'donations') {
      const form = document.getElementById('ultraDonForm');
      const amt = document.getElementById('uDonAmt');
      const clr = document.getElementById('uDonClear');
      const can = document.getElementById('uDonCancel');
      const msg = document.getElementById('ultraDonMsg');
      if (form) {
        form.querySelectorAll('input[name="uDonLevel"]').forEach((r) => {
          r.addEventListener('change', () => {
            if (!amt) return;
            if (r.value === 'custom') { amt.value = ''; amt.focus(); }
            else { amt.value = r.value; }
          });
        });
        if (clr) clr.addEventListener('click', (e) => {
          e.preventDefault();
          form.querySelectorAll('input[name="uDonLevel"]').forEach((r) => { r.checked = false; });
          if (amt) amt.value = '';
        });
        if (can) can.addEventListener('click', () => { form.reset(); if (msg) msg.hidden = true; });
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          if (msg) {
            const first = (document.getElementById('uDonFirst') || {}).value || 'Partner';
            msg.innerHTML = `<strong>Checkout ready for ${esc(first)}:</strong> Amount &#36;${esc((amt && amt.value) || '0')}. Live payment &amp; reCAPTCHA process on <a href="https://www.nebaa.org/Donations" target="_blank" rel="noopener">nebaa.org/Donations ↗</a>.`;
            msg.hidden = false;
          }
        });
      }
    }
  }

  function openDrop(el) {
    closeDrops();
    if (el) {
      el.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function initDropsAndChrome() {
    const routesWrap = document.getElementById('dropRoutesList');
    const monWrap = document.getElementById('dropMonitorImgWrap');
    const monImg = document.getElementById('dropMonitorImg');
    const monKick = document.getElementById('dropMonitorKicker');
    const monTitle = document.getElementById('dropMonitorTitle');
    const monDesc = document.getElementById('dropMonitorDesc');

    if (routesWrap) {
      routesWrap.innerHTML = ROUTES.map((r, i) => `
        <a href="#${r.id}" class="drop-route-item" data-route="${r.id}" style="transition-delay:${Math.min(i * 18, 220)}ms;">
          <span class="drop-route-num">${r.num}</span>
          <span class="drop-route-name">${esc(r.label)}</span>
        </a>`).join('');

      routesWrap.querySelectorAll('.drop-route-item').forEach((item) => {
        const preview = () => {
          const r = ROUTES.find((x) => x.id === item.dataset.route);
          if (!r || !monWrap) return;
          monWrap.classList.add('is-wiping');
          setTimeout(() => {
            if (monImg) { monImg.src = r.img; monImg.alt = r.label; }
            monWrap.classList.remove('is-wiping');
          }, 140);
          if (monKick) monKick.textContent = `PAGE ${r.num} // LIVE PREVIEW`;
          if (monTitle) monTitle.textContent = r.label;
          if (monDesc) monDesc.textContent = r.desc;
        };
        item.addEventListener('mouseenter', preview);
        item.addEventListener('focus', preview);
      });
    }

    const btnOpenMenu = document.getElementById('openMenuDropBtn');
    const btnCloseMenu = document.getElementById('closeMenuDropBtn');
    const btnOpenLogin = document.getElementById('openLoginDropBtn');
    const btnCloseLogin = document.getElementById('closeLoginDropBtn');
    const btnCloseDossier = document.getElementById('closeDossierBtn');

    if (btnOpenMenu) btnOpenMenu.addEventListener('click', () => openDrop(dropMenu));
    if (btnCloseMenu) btnCloseMenu.addEventListener('click', closeDrops);
    if (btnOpenLogin) btnOpenLogin.addEventListener('click', () => openDrop(dropLogin));
    if (btnCloseLogin) btnCloseLogin.addEventListener('click', closeDrops);
    if (btnCloseDossier) btnCloseDossier.addEventListener('click', closeDrops);
    if (dossierBackdrop) {
      dossierBackdrop.addEventListener('click', (e) => {
        if (e.target === dossierBackdrop) closeDrops();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrops();
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-route]');
      if (link) {
        e.preventDefault();
        navigateTo(link.getAttribute('data-route'), false);
      }
    });

    document.querySelectorAll('[data-palette-btn]').forEach((b) => {
      b.addEventListener('click', () => applyPalette(b.dataset.paletteBtn));
    });
    document.querySelectorAll('[data-copy-btn]').forEach((b) => {
      b.addEventListener('click', () => applyCopyMode(b.dataset.copyBtn));
    });

    // Login Vault controls
    const pwEye = document.getElementById('vaultPwEye');
    const pwIn = document.getElementById('vaultPw');
    const vForm = document.getElementById('vaultLoginForm');
    const vNote = document.getElementById('vaultNote');
    if (pwEye && pwIn) {
      pwEye.addEventListener('click', () => {
        pwIn.type = pwIn.type === 'password' ? 'text' : 'password';
      });
    }
    if (vForm && vNote) {
      vForm.addEventListener('submit', (e) => {
        e.preventDefault();
        vNote.textContent = 'Demo form verified — live sign-in submits directly to Wild Apricot /Sys/Login.';
      });
    }
    document.querySelectorAll('[data-vault-sso]').forEach((b) => {
      b.addEventListener('click', () => {
        if (vNote) vNote.textContent = `Demo SSO verified — ${b.dataset.vaultSso} preserves Wild Apricot ExternalLogin.`;
      });
    });

    // Swap back-link URL cleanly if running as downloaded standalone HTML artifact
    if (document.documentElement.dataset.standalone === 'true') {
      document.querySelectorAll('.dock-std-link').forEach((a) => {
        a.setAttribute('href', 'https://stevejorton-cmd.github.io/nebaa-refresh-preview/');
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener');
      });
    }

    // Standard Footer Search works cleanly against live NeBAA search
    const hashRoute = (window.location.hash || '').replace(/^#/, '').trim() || 'home';
    let queryPalette = '';
    try {
      queryPalette = new URLSearchParams(window.location.search).get('palette') || '';
    } catch (_) {}
    applyPalette(queryPalette || getStored('nebaa_ultra_palette', 'crimson'));
    applyCopyMode(getStored('nebaa_copy_mode', 'exec'));
    navigateTo(hashRoute, true);

    window.addEventListener('hashchange', () => {
      const hr = (window.location.hash || '').replace(/^#/, '').trim() || 'home';
      if (hr !== currentRoute) navigateTo(hr, true);
    });
  }

  initDropsAndChrome();
})();
