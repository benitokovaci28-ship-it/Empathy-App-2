export interface ActivityItem {
  title: string;
  subtitle?: string;
  details?: string;
  url?: string;
}

export interface CategoryData {
  subcategories: string[];
  activities: Record<string, ActivityItem[]>;
}

export const activityData: Record<string, CategoryData> = {
  Sports: {
    subcategories: ['Football', 'Basketball', 'Tennis', 'Swimming', 'Rugby', 'American Football', 'Baseball', 'Cricket', 'Badminton', 'Running', 'Climbing', 'Long Distance Running', 'Cycling', 'Home Exercises', 'Other'],
    activities: {
      'Football': [
        { title: 'Hyde Park Football Pitches', subtitle: 'Central London', details: 'Open grass pitches for casual games', url: 'https://www.royalparks.org.uk/parks/hyde-park' },
        { title: 'Regent\'s Park Football Area', subtitle: 'North London', details: 'Popular spot for weekend matches', url: 'https://www.royalparks.org.uk/parks/the-regents-park' },
        { title: 'Goals Football Centres', subtitle: '5-a-side booking', details: 'Indoor and outdoor pitches across London', url: 'https://www.goalsfootball.co.uk' },
        { title: 'Powerleague', subtitle: '5-a-side and 7-a-side', details: 'Multiple venues in London', url: 'https://www.powerleague.co.uk' }
      ],
      'Basketball': [
        { title: 'Finsbury Park Basketball Courts', subtitle: 'North London', details: 'Free outdoor courts, great community', url: 'https://www.haringey.gov.uk' },
        { title: 'Westway Sports Centre', subtitle: 'West London', details: 'Indoor and outdoor basketball facilities', url: 'https://www.westway.org' },
        { title: 'Mile End Park Basketball', subtitle: 'East London', details: 'Outdoor courts with good lighting', url: 'https://www.towerhamlets.gov.uk' },
        { title: 'London Lions Basketball', subtitle: 'Join a team', details: 'Various age groups and skill levels', url: 'https://www.london-lions.com' }
      ],
      'Tennis': [
        { title: 'Regent\'s Park Tennis', subtitle: 'Central London', details: '12 outdoor tennis courts available', url: 'https://www.Better.org.uk/leisure-centre/london/camden/regents-park' },
        { title: 'Islington Tennis Centre', subtitle: 'North London', details: 'Indoor and outdoor courts, coaching available', url: 'https://www.better.org.uk/leisure-centre/london/islington/islington-tennis-centre' },
        { title: 'Westway Tennis Centre', subtitle: 'West London', details: '8 indoor courts, all year round', url: 'https://www.westway.org/sport/tennis' },
        { title: 'LTA Tennis for Free', subtitle: 'Free tennis sessions', details: 'Find free sessions across London', url: 'https://www.lta.org.uk/play/ways-to-play/tennis-for-free' }
      ],
      'Swimming': [
        { title: 'London Aquatics Centre', subtitle: 'Olympic Pool', details: '50m pool from London 2012', url: 'https://www.londonaquaticscentre.org' },
        { title: 'Tooting Bec Lido', subtitle: 'Outdoor swimming', details: 'One of the largest outdoor pools in UK', url: 'https://www.slsc.org.uk' },
        { title: 'Hampstead Heath Ponds', subtitle: 'Wild swimming', details: 'Natural swimming in beautiful setting', url: 'https://www.cityoflondon.gov.uk/things-to-do/green-spaces/hampstead-heath/swimming' },
        { title: 'Better Gyms Swimming Pools', subtitle: 'Multiple locations', details: 'Indoor pools across London', url: 'https://www.better.org.uk' }
      ],
      'Rugby': [
        { title: 'London Irish Amateur RFC', subtitle: 'Multiple teams', details: 'All ages and abilities welcome', url: 'https://www.londonirish.net' },
        { title: 'Rosslyn Park Rugby', subtitle: 'Southwest London', details: 'Historic club with youth sections', url: 'https://www.rosslynpark.co.uk' },
        { title: 'Clapham Common Rugby', subtitle: 'Touch rugby', details: 'Casual touch rugby sessions', url: 'https://www.touchrugby.org.uk' },
        { title: 'Richmond Rugby Club', subtitle: 'Professional & amateur', details: 'Watch and play at historic venue', url: 'https://www.richmondrugby.net' }
      ],
      'American Football': [
        { title: 'London Warriors', subtitle: 'American Football team', details: 'Youth and adult teams', url: 'https://www.londonwarriors.com' },
        { title: 'London Blitz', subtitle: 'BAFA League', details: 'Competitive American football', url: 'https://www.londonblitz.co.uk' },
        { title: 'BAFA Find a Club', subtitle: 'National association', details: 'Find American football clubs near you', url: 'https://www.britishamericanfootball.org' },
        { title: 'Flag Football London', subtitle: 'Non-contact version', details: 'Social and competitive leagues', url: 'https://www.flagfootball.london' }
      ],
      'Baseball': [
        { title: 'London Mets Baseball', subtitle: 'Multiple teams', details: 'BBF National Baseball League', url: 'https://www.londonmets.com' },
        { title: 'BaseballSoftballUK', subtitle: 'Find a club', details: 'National governing body', url: 'https://www.baseballsoftballuk.com' },
        { title: 'Richmond Baseball Club', subtitle: 'Southwest London', details: 'Youth and adult divisions', url: 'https://www.richmonddoves.co.uk' },
        { title: 'Herts Baseball Club', subtitle: 'Near London', details: 'Active club with training facilities', url: 'https://www.hertsbaseball.com' }
      ],
      'Cricket': [
        { title: 'Lord\'s Cricket Ground', subtitle: 'Home of cricket', details: 'Tours and matches available', url: 'https://www.lords.org' },
        { title: 'The Oval', subtitle: 'Surrey County Cricket', details: 'Historic test cricket venue', url: 'https://www.kiaoval.com' },
        { title: 'London Cricket Club Finder', subtitle: 'ECB directory', details: 'Find local cricket clubs', url: 'https://www.ecb.co.uk/play/find-a-club' },
        { title: 'Regent\'s Park Cricket', subtitle: 'Central London', details: 'Casual and organized cricket', url: 'https://www.royalparks.org.uk' }
      ],
      'Badminton': [
        { title: 'Westway Sports Centre', subtitle: 'West London', details: 'Drop-in badminton sessions', url: 'https://www.westway.org/sport/badminton' },
        { title: 'Sobell Leisure Centre', subtitle: 'North London', details: 'Courts and coaching available', url: 'https://www.better.org.uk/leisure-centre/london/islington/sobell-leisure-centre' },
        { title: 'Badminton England Club Finder', subtitle: 'National directory', details: 'Find clubs across London', url: 'https://www.badmintonengland.co.uk' },
        { title: 'PlayBadminton London', subtitle: 'Social badminton', details: 'Casual games and meetups', url: 'https://www.playbadminton.co.uk' }
      ],
      'Running': [
        { title: 'Parkrun', subtitle: 'Free 5k runs', details: 'Every Saturday at 9am, multiple locations', url: 'https://www.parkrun.org.uk/events/#/london' },
        { title: 'Regent\'s Park Running Track', subtitle: 'Circular route', details: '4.3km loop, perfect for running', url: 'https://www.royalparks.org.uk' },
        { title: 'RunThrough Running Events', subtitle: 'Organized races', details: 'Monthly races in London parks', url: 'https://www.runthrough.co.uk' },
        { title: 'London Running Clubs', subtitle: 'Find a club', details: 'Social and competitive running', url: 'https://www.runningclubs.org.uk' }
      ],
      'Climbing': [
        { title: 'The Castle Climbing Centre', subtitle: 'North London', details: 'Largest climbing centre in London', url: 'https://www.castle-climbing.co.uk' },
        { title: 'Westway Climbing Centre', subtitle: 'West London', details: 'Bouldering and rope climbing', url: 'https://www.westway.org/sport/climbing' },
        { title: 'Vauxwall Climbing Centre', subtitle: 'South London', details: 'Bouldering and courses', url: 'https://www.vauxwallclimbing.co.uk' },
        { title: 'Yonder Climbing', subtitle: 'Multiple locations', details: 'Modern bouldering gyms', url: 'https://www.yonderclimbing.com' }
      ],
      'Long Distance Running': [
        { title: 'Thames Path', subtitle: 'River route', details: '40 miles through London', url: 'https://www.nationaltrail.co.uk/en_GB/trails/thames-path' },
        { title: 'Richmond Park Loop', subtitle: '11km circuit', details: 'Popular with distance runners', url: 'https://www.royalparks.org.uk/parks/richmond-park' },
        { title: 'London Marathon Training', subtitle: 'Official plans', details: 'Prepare for the big race', url: 'https://www.tcslondonmarathon.com' },
        { title: 'Serpentine Running Club', subtitle: 'Hyde Park based', details: 'Long distance training groups', url: 'https://www.serpentine.org.uk' }
      ],
      'Cycling': [
        { title: 'Regent\'s Park Outer Circle', subtitle: '4.5km loop', details: 'Popular cycling circuit, traffic-free early mornings', url: 'https://www.royalparks.org.uk' },
        { title: 'Richmond Park Cycling', subtitle: '11km loop', details: 'Beautiful scenery, moderate hills', url: 'https://www.royalparks.org.uk/parks/richmond-park' },
        { title: 'Lee Valley VeloPark', subtitle: 'Olympic track', details: 'Track cycling and BMX', url: 'https://www.visitleevalley.org.uk/velopark' },
        { title: 'Santander Cycles', subtitle: 'Bike hire', details: 'Rent bikes across London', url: 'https://www.tfl.gov.uk/modes/cycling/santander-cycles' }
      ],
      'Home Exercises': [
        { title: 'NHS Couch to 5K', subtitle: '9-week program', details: 'Free running plan for beginners', url: 'https://www.nhs.uk/live-well/exercise/running-and-aerobic-exercises/get-running-with-couch-to-5k' },
        { title: 'NHS Fitness Studio', subtitle: 'Free workout videos', details: 'Strength, cardio, and yoga', url: 'https://www.nhs.uk/conditions/nhs-fitness-studio' },
        { title: 'Joe Wicks Workouts', subtitle: 'Body Coach', details: 'HIIT workouts on YouTube', url: 'https://www.youtube.com/user/thebodycoach1' },
        { title: 'Yoga with Adriene', subtitle: 'Free yoga classes', details: 'All levels on YouTube', url: 'https://www.youtube.com/user/yogawithadriene' }
      ]
    }
  },
  Music: {
    subcategories: ['Energetic', 'Classical', '80s', '90s', 'Hip-Hop', 'Pop', 'Jazz', 'Other'],
    activities: {
      'Energetic': [
        { title: 'The Prodigy', subtitle: 'Firestarter, Breathe, Smack My Bitch Up', url: 'https://www.google.com/search?q=The+Prodigy' },
        { title: 'Calvin Harris', subtitle: 'Summer, Feel So Close, This Is What You Came For', url: 'https://www.google.com/search?q=Calvin+Harris' },
        { title: 'Avicii', subtitle: 'Wake Me Up, Levels, Hey Brother', url: 'https://www.google.com/search?q=Avicii' },
        { title: 'Imagine Dragons', subtitle: 'Radioactive, Believer, Thunder', url: 'https://www.google.com/search?q=Imagine+Dragons' }
      ],
      'Classical': [
        { title: 'Ludovico Einaudi', subtitle: 'Nuvole Bianche, Experience, Una Mattina', url: 'https://www.google.com/search?q=Ludovico+Einaudi' },
        { title: 'Yiruma', subtitle: 'River Flows in You, Kiss the Rain, May Be', url: 'https://www.google.com/search?q=Yiruma' },
        { title: 'Max Richter', subtitle: 'On the Nature of Daylight, November, The Blue Notebooks', url: 'https://www.google.com/search?q=Max+Richter' },
        { title: 'Ólafur Arnalds', subtitle: 'Near Light, Saman, Only the Winds', url: 'https://www.google.com/search?q=Ólafur+Arnalds' }
      ],
      '80s': [
        { title: 'Queen', subtitle: 'Under Pressure, Radio Ga Ga, I Want to Break Free', url: 'https://www.google.com/search?q=Queen+band' },
        { title: 'Michael Jackson', subtitle: 'Billie Jean, Thriller, Beat It', url: 'https://www.google.com/search?q=Michael+Jackson' },
        { title: 'Whitney Houston', subtitle: 'I Wanna Dance with Somebody, How Will I Know', url: 'https://www.google.com/search?q=Whitney+Houston' },
        { title: 'Duran Duran', subtitle: 'Hungry Like the Wolf, Rio, Girls on Film', url: 'https://www.google.com/search?q=Duran+Duran' }
      ],
      '90s': [
        { title: 'Oasis', subtitle: 'Wonderwall, Don\'t Look Back in Anger, Champagne Supernova', url: 'https://www.google.com/search?q=Oasis+band' },
        { title: 'Nirvana', subtitle: 'Smells Like Teen Spirit, Come As You Are, Lithium', url: 'https://www.google.com/search?q=Nirvana+band' },
        { title: 'TLC', subtitle: 'Waterfalls, No Scrubs, Creep', url: 'https://www.google.com/search?q=TLC+band' },
        { title: 'Backstreet Boys', subtitle: 'I Want It That Way, Everybody, As Long As You Love Me', url: 'https://www.google.com/search?q=Backstreet+Boys' }
      ],
      'Hip-Hop': [
        { title: 'Stormzy', subtitle: 'Big For Your Boots, Shut Up, Vossi Bop', url: 'https://www.google.com/search?q=Stormzy' },
        { title: 'Dave', subtitle: 'Location, Black, Thiago Silva', url: 'https://www.google.com/search?q=Dave+rapper' },
        { title: 'Skepta', subtitle: 'Shutdown, That\'s Not Me, Man', url: 'https://www.google.com/search?q=Skepta' },
        { title: 'J Hus', subtitle: 'Did You See, Bouff Daddy, Common Sense', url: 'https://www.google.com/search?q=J+Hus' }
      ],
      'Pop': [
        { title: 'Ariana Grande', subtitle: 'Thank U Next, 7 Rings, Positions', url: 'https://www.google.com/search?q=Ariana+Grande' },
        { title: 'Ed Sheeran', subtitle: 'Shape of You, Perfect, Thinking Out Loud', url: 'https://www.google.com/search?q=Ed+Sheeran' },
        { title: 'Dua Lipa', subtitle: 'Levitating, Don\'t Start Now, New Rules', url: 'https://www.google.com/search?q=Dua+Lipa' },
        { title: 'Harry Styles', subtitle: 'Watermelon Sugar, As It Was, Sign of the Times', url: 'https://www.google.com/search?q=Harry+Styles' }
      ],
      'Jazz': [
        { title: 'Miles Davis', subtitle: 'So What, Blue in Green, Freddie Freeloader', url: 'https://www.google.com/search?q=Miles+Davis' },
        { title: 'John Coltrane', subtitle: 'Giant Steps, My Favorite Things, A Love Supreme', url: 'https://www.google.com/search?q=John+Coltrane' },
        { title: 'Ella Fitzgerald', subtitle: 'Summertime, Dream a Little Dream, Cheek to Cheek', url: 'https://www.google.com/search?q=Ella+Fitzgerald' },
        { title: 'Norah Jones', subtitle: 'Don\'t Know Why, Come Away with Me, Sunrise', url: 'https://www.google.com/search?q=Norah+Jones' }
      ]
    }
  },
  Entertainment: {
    subcategories: ['Drama', 'Horror', 'Comedy', 'Action', 'Animated', 'Classics', 'Sci-Fi', 'Romance', 'Western', 'Documentary', 'Adventure', 'Thriller', 'Other'],
    activities: {
      'Drama': [
        { title: 'The Shawshank Redemption', subtitle: 'Available on: Netflix, Prime Video', details: '1994 | Prison drama about hope and friendship', url: 'https://www.imdb.com/title/tt0111161' },
        { title: 'The Godfather', subtitle: 'Available on: Paramount+, Prime Video', details: '1972 | Epic crime saga of a powerful family', url: 'https://www.imdb.com/title/tt0068646' },
        { title: 'Schindler\'s List', subtitle: 'Available on: Netflix, Prime Video', details: '1993 | Historical drama about the Holocaust', url: 'https://www.imdb.com/title/tt0108052' },
        { title: 'Forrest Gump', subtitle: 'Available on: Netflix, Prime Video', details: '1994 | Life journey through American history', url: 'https://www.imdb.com/title/tt0109830' }
      ],
      'Horror': [
        { title: 'The Conjuring', subtitle: 'Available on: Netflix, Prime Video', details: '2013 | Paranormal investigators face true evil', url: 'https://www.imdb.com/title/tt1457767' },
        { title: 'Get Out', subtitle: 'Available on: Netflix, Prime Video', details: '2017 | Psychological thriller with social commentary', url: 'https://www.imdb.com/title/tt5052448' },
        { title: 'A Quiet Place', subtitle: 'Available on: Prime Video, Paramount+', details: '2018 | Survival in silence from alien creatures', url: 'https://www.imdb.com/title/tt6644200' },
        { title: 'Hereditary', subtitle: 'Available on: Prime Video, Apple TV', details: '2018 | Family tragedy turns supernatural', url: 'https://www.imdb.com/title/tt7784604' }
      ],
      'Comedy': [
        { title: 'The Grand Budapest Hotel', subtitle: 'Available on: Disney+, Prime Video', details: '2014 | Whimsical adventure at European hotel', url: 'https://www.imdb.com/title/tt2278388' },
        { title: 'Superbad', subtitle: 'Available on: Netflix, Prime Video', details: '2007 | Teen comedy about friendship', url: 'https://www.imdb.com/title/tt0829482' },
        { title: 'The Hangover', subtitle: 'Available on: Netflix, Prime Video', details: '2009 | Wild bachelor party gone wrong', url: 'https://www.imdb.com/title/tt1119646' },
        { title: 'Bridesmaids', subtitle: 'Available on: Prime Video, Apple TV', details: '2011 | Wedding chaos and friendship', url: 'https://www.imdb.com/title/tt1478338' }
      ],
      'Action': [
        { title: 'Mad Max: Fury Road', subtitle: 'Available on: Netflix, Prime Video', details: '2015 | Post-apocalyptic desert chase', url: 'https://www.imdb.com/title/tt1392190' },
        { title: 'John Wick', subtitle: 'Available on: Prime Video, Apple TV', details: '2014 | Retired assassin seeks revenge', url: 'https://www.imdb.com/title/tt2911666' },
        { title: 'The Dark Knight', subtitle: 'Available on: Netflix, Prime Video', details: '2008 | Batman faces the Joker', url: 'https://www.imdb.com/title/tt0468569' },
        { title: 'Mission: Impossible - Fallout', subtitle: 'Available on: Paramount+, Prime Video', details: '2018 | High-stakes spy thriller', url: 'https://www.imdb.com/title/tt4912910' }
      ],
      'Animated': [
        { title: 'Spirited Away', subtitle: 'Available on: Netflix, Max', details: '2001 | Studio Ghibli masterpiece', url: 'https://www.imdb.com/title/tt0245429' },
        { title: 'Inside Out', subtitle: 'Available on: Disney+', details: '2015 | Emotions come to life', url: 'https://www.imdb.com/title/tt2096673' },
        { title: 'Coco', subtitle: 'Available on: Disney+', details: '2017 | Mexican Day of the Dead celebration', url: 'https://www.imdb.com/title/tt2380307' },
        { title: 'Spider-Man: Into the Spider-Verse', subtitle: 'Available on: Netflix, Prime Video', details: '2018 | Groundbreaking animation style', url: 'https://www.imdb.com/title/tt4633694' }
      ],
      'Classics': [
        { title: 'Casablanca', subtitle: 'Available on: Prime Video, Max', details: '1942 | Timeless romance in wartime', url: 'https://www.imdb.com/title/tt0034583' },
        { title: '12 Angry Men', subtitle: 'Available on: Prime Video, Apple TV', details: '1957 | Jury deliberation drama', url: 'https://www.imdb.com/title/tt0050083' },
        { title: 'Singin\' in the Rain', subtitle: 'Available on: Prime Video, Max', details: '1952 | Musical comedy masterpiece', url: 'https://www.imdb.com/title/tt0045152' },
        { title: 'The Sound of Music', subtitle: 'Available on: Disney+, Prime Video', details: '1965 | Family musical in Austria', url: 'https://www.imdb.com/title/tt0059742' }
      ],
      'Sci-Fi': [
        { title: 'Inception', subtitle: 'Available on: Netflix, Prime Video', details: '2010 | Dream heist thriller', url: 'https://www.imdb.com/title/tt1375666' },
        { title: 'The Matrix', subtitle: 'Available on: Max, Prime Video', details: '1999 | Reality-bending action', url: 'https://www.imdb.com/title/tt0133093' },
        { title: 'Interstellar', subtitle: 'Available on: Paramount+, Prime Video', details: '2014 | Space exploration epic', url: 'https://www.imdb.com/title/tt0816692' },
        { title: 'Blade Runner 2049', subtitle: 'Available on: Netflix, Prime Video', details: '2017 | Stunning visual sci-fi', url: 'https://www.imdb.com/title/tt1856101' }
      ],
      'Romance': [
        { title: 'Pride and Prejudice', subtitle: 'Available on: Netflix, Prime Video', details: '2005 | Classic Jane Austen adaptation', url: 'https://www.imdb.com/title/tt0414387' },
        { title: 'La La Land', subtitle: 'Available on: Prime Video, Netflix', details: '2016 | Musical romance in Los Angeles', url: 'https://www.imdb.com/title/tt3783958' },
        { title: 'The Notebook', subtitle: 'Available on: Netflix, Prime Video', details: '2004 | Emotional love story', url: 'https://www.imdb.com/title/tt0332280' },
        { title: 'Call Me by Your Name', subtitle: 'Available on: Prime Video, Apple TV', details: '2017 | Summer romance in Italy', url: 'https://www.imdb.com/title/tt5726616' }
      ],
      'Western': [
        { title: 'The Good, the Bad and the Ugly', subtitle: 'Available on: Prime Video, Apple TV', details: '1966 | Iconic spaghetti western', url: 'https://www.imdb.com/title/tt0060196' },
        { title: 'Django Unchained', subtitle: 'Available on: Netflix, Prime Video', details: '2012 | Tarantino western revenge tale', url: 'https://www.imdb.com/title/tt1853728' },
        { title: 'True Grit', subtitle: 'Available on: Paramount+, Prime Video', details: '2010 | Coen Brothers western', url: 'https://www.imdb.com/title/tt1403865' },
        { title: 'No Country for Old Men', subtitle: 'Available on: Netflix, Prime Video', details: '2007 | Modern western thriller', url: 'https://www.imdb.com/title/tt0477348' }
      ],
      'Documentary': [
        { title: 'Planet Earth II', subtitle: 'Available on: BBC iPlayer, Netflix', details: '2016 | Stunning nature documentary', url: 'https://www.imdb.com/title/tt5491994' },
        { title: 'My Octopus Teacher', subtitle: 'Available on: Netflix', details: '2020 | Relationship with ocean creature', url: 'https://www.imdb.com/title/tt12888462' },
        { title: 'Free Solo', subtitle: 'Available on: Disney+, Prime Video', details: '2018 | Rock climbing without ropes', url: 'https://www.imdb.com/title/tt7775622' },
        { title: 'The Social Dilemma', subtitle: 'Available on: Netflix', details: '2020 | Social media impact', url: 'https://www.imdb.com/title/tt11464826' }
      ],
      'Adventure': [
        { title: 'The Lord of the Rings: The Fellowship', subtitle: 'Available on: Prime Video, Max', details: '2001 | Epic fantasy quest', url: 'https://www.imdb.com/title/tt0120737' },
        { title: 'Indiana Jones: Raiders of the Lost Ark', subtitle: 'Available on: Paramount+, Disney+', details: '1981 | Archaeologist adventure', url: 'https://www.imdb.com/title/tt0082971' },
        { title: 'Jurassic Park', subtitle: 'Available on: Netflix, Prime Video', details: '1993 | Dinosaurs brought to life', url: 'https://www.imdb.com/title/tt0107290' },
        { title: 'Pirates of the Caribbean', subtitle: 'Available on: Disney+', details: '2003 | Swashbuckling sea adventure', url: 'https://www.imdb.com/title/tt0325980' }
      ],
      'Thriller': [
        { title: 'Se7en', subtitle: 'Available on: Netflix, Prime Video', details: '1995 | Detective hunts serial killer', url: 'https://www.imdb.com/title/tt0114369' },
        { title: 'Gone Girl', subtitle: 'Available on: Prime Video, Apple TV', details: '2014 | Marriage mystery thriller', url: 'https://www.imdb.com/title/tt2267998' },
        { title: 'The Silence of the Lambs', subtitle: 'Available on: Prime Video, Max', details: '1991 | FBI trainee meets Hannibal', url: 'https://www.imdb.com/title/tt0102926' },
        { title: 'Prisoners', subtitle: 'Available on: Prime Video, Apple TV', details: '2013 | Father searches for daughter', url: 'https://www.imdb.com/title/tt1392214' }
      ]
    }
  },
  'Places to Eat': {
    subcategories: ['Italian', 'American', 'Persian', 'South American', 'British', 'Chinese', 'Japanese', 'Fast Food', 'Eastern European', 'Middle Eastern', 'Turkish', 'Other'],
    activities: {
      'Italian': [
        { title: 'Padella', subtitle: 'Borough Market', details: '4.5★ Fresh pasta made daily, worth the queue', url: 'https://www.padella.co' },
        { title: 'Bancone', subtitle: 'Covent Garden', details: '4.6★ Silk handkerchiefs pasta, romantic setting', url: 'https://www.bancone.co.uk' },
        { title: 'Trullo', subtitle: 'Highbury', details: '4.7★ Authentic regional Italian, charcoal grill', url: 'https://www.trullorestaurant.com' },
        { title: 'Gloria', subtitle: 'Shoreditch', details: '4.4★ Vibrant atmosphere, disco nights', url: 'https://www.bigmammagroup.com/en/trattorias/gloria' }
      ],
      'American': [
        { title: 'Honest Burgers', subtitle: 'Multiple locations', details: '4.5★ Best burgers in London, locally sourced', url: 'https://www.honestburgers.co.uk' },
        { title: 'Shake Shack', subtitle: 'Covent Garden, others', details: '4.4★ NYC-style burgers and shakes', url: 'https://www.shakeshack.com/location/covent-garden' },
        { title: 'Smokestak', subtitle: 'Shoreditch', details: '4.6★ Authentic BBQ, slow-smoked meats', url: 'https://www.smokestak.co.uk' },
        { title: 'Joe\'s Southern Table & Bar', subtitle: 'Covent Garden', details: '4.3★ Southern comfort food, great vibes', url: 'https://www.joessoutherntable.com' }
      ],
      'Persian': [
        { title: 'Berenjak', subtitle: 'Soho', details: '4.5★ Modern Persian, amazing kebabs', url: 'https://www.berenjak.com' },
        { title: 'Pardis', subtitle: 'Crouch End', details: '4.6★ Traditional Persian, family-run', url: 'https://www.pardisrestaurant.co.uk' },
        { title: 'Kateh', subtitle: 'Mayfair', details: '4.4★ Upscale Persian cuisine', url: 'https://www.katehrestaurant.co.uk' },
        { title: 'Alounak', subtitle: 'Westbourne Grove', details: '4.5★ Authentic kebabs, great value', url: 'https://www.alounak.co.uk' }
      ],
      'South American': [
        { title: 'Sabor', subtitle: 'Mayfair', details: '4.6★ Spanish tapas, Michelin-starred', url: 'https://www.saborrestaurants.co.uk' },
        { title: 'Barrafina', subtitle: 'Soho', details: '4.5★ Spanish counter dining', url: 'https://www.barrafina.co.uk' },
        { title: 'Wahaca', subtitle: 'Multiple locations', details: '4.3★ Fresh Mexican street food', url: 'https://www.wahaca.co.uk' },
        { title: 'Andina', subtitle: 'Shoreditch', details: '4.5★ Peruvian cuisine, vibrant atmosphere', url: 'https://www.andinalondon.com' }
      ],
      'British': [
        { title: 'The Ivy', subtitle: 'Covent Garden', details: '4.4★ Classic British, iconic location', url: 'https://www.the-ivy.co.uk' },
        { title: 'Rules', subtitle: 'Covent Garden', details: '4.5★ Oldest restaurant in London (1798)', url: 'https://www.rules.co.uk' },
        { title: 'Hawksmoor', subtitle: 'Multiple locations', details: '4.7★ Best steaks in London', url: 'https://www.thehawksmoor.com' },
        { title: 'St. John', subtitle: 'Smithfield', details: '4.6★ Nose-to-tail British dining', url: 'https://www.stjohnrestaurant.com' }
      ],
      'Chinese': [
        { title: 'Din Tai Fung', subtitle: 'Covent Garden', details: '4.5★ World-famous soup dumplings', url: 'https://www.dintaifung.co.uk' },
        { title: 'Hutong', subtitle: 'The Shard', details: '4.4★ Northern Chinese, stunning views', url: 'https://www.hutong.co.uk' },
        { title: 'Yauatcha', subtitle: 'Soho', details: '4.5★ Dim sum and tea, Michelin star', url: 'https://www.yauatcha.com' },
        { title: 'Four Seasons', subtitle: 'Chinatown', details: '4.3★ Authentic roast duck', url: 'https://www.fs-restaurants.co.uk' }
      ],
      'Japanese': [
        { title: 'Sticks\'n\'Sushi', subtitle: 'Multiple locations', details: '4.5★ Fresh sushi and yakitori', url: 'https://www.sticksnsushi.com' },
        { title: 'Bone Daddies', subtitle: 'Soho, others', details: '4.4★ Modern ramen, great atmosphere', url: 'https://www.bonedaddies.com' },
        { title: 'Sushi Samba', subtitle: 'Liverpool Street', details: '4.3★ Japanese-Brazilian fusion, rooftop', url: 'https://www.sushisamba.com' },
        { title: 'Kanada-Ya', subtitle: 'Covent Garden', details: '4.6★ Tokyo-style tonkotsu ramen', url: 'https://www.kanada-ya.com' }
      ],
      'Fast Food': [
        { title: 'Five Guys', subtitle: 'Multiple locations', details: '4.4★ Customizable burgers and fries', url: 'https://www.fiveguys.co.uk' },
        { title: 'Leon', subtitle: 'Multiple locations', details: '4.2★ Healthy fast food option', url: 'https://www.leon.co' },
        { title: 'Pret A Manger', subtitle: 'Everywhere', details: '4.1★ Fresh sandwiches and coffee', url: 'https://www.pret.co.uk' },
        { title: 'Nando\'s', subtitle: 'Multiple locations', details: '4.3★ Peri-peri chicken', url: 'https://www.nandos.co.uk' }
      ],
      'Eastern European': [
        { title: 'Baltic', subtitle: 'Southwark', details: '4.4★ Polish and Eastern European', url: 'https://www.balticrestaurant.co.uk' },
        { title: 'Ognisko', subtitle: 'South Kensington', details: '4.3★ Polish cuisine in elegant setting', url: 'https://www.ogniskorestaurant.co.uk' },
        { title: 'Little Georgia', subtitle: 'Hackney', details: '4.6★ Georgian khachapuri and wine', url: 'https://www.littlegeorgia.co.uk' },
        { title: 'Dalston Superstore', subtitle: 'Dalston', details: '4.2★ Eastern European bar-restaurant', url: 'https://www.dalstonsuperstore.com' }
      ],
      'Middle Eastern': [
        { title: 'The Palomar', subtitle: 'Soho', details: '4.5★ Modern Jerusalem cuisine', url: 'https://www.thepalomar.co.uk' },
        { title: 'Honey & Co', subtitle: 'Fitzrovia', details: '4.6★ Israeli-inspired, cozy atmosphere', url: 'https://www.honeyandco.co.uk' },
        { title: 'Maroush', subtitle: 'Multiple locations', details: '4.4★ Lebanese cuisine since 1981', url: 'https://www.maroush.com' },
        { title: 'Comptoir Libanais', subtitle: 'Multiple locations', details: '4.2★ Casual Lebanese dining', url: 'https://www.comptoirlibanais.com' }
      ],
      'Turkish': [
        { title: 'Mangal 1', subtitle: 'Dalston', details: '4.5★ Traditional ocakbasi grill', url: 'https://www.mangal1.com' },
        { title: 'Tas Restaurant', subtitle: 'Bloomsbury', details: '4.4★ Authentic Turkish mezze', url: 'https://www.tasrestaurant.com' },
        { title: 'Oklava', subtitle: 'Shoreditch', details: '4.6★ Modern Turkish-Cypriot', url: 'https://www.oklava.co.uk' },
        { title: 'Gökyüzü', subtitle: 'Green Lanes', details: '4.5★ Best Turkish breakfast in London', url: 'https://www.gokyuzurestaurant.co.uk' }
      ]
    }
  },
  Meditation: {
    subcategories: ['Yoga & Stretches', 'Nap Timers', 'Relaxation Activities', 'Breathing Exercises', 'Other'],
    activities: {
      'Yoga & Stretches': [
        {
          title: 'Child\'s Pose (Balasana)',
          details: '1. Kneel on the floor with big toes touching\n2. Sit back on your heels\n3. Separate knees about hip-width apart\n4. Exhale and lay torso between thighs\n5. Extend arms forward, palms down\n6. Rest forehead on the floor\n7. Hold for 1-3 minutes, breathing deeply\n\nBenefits: Relieves back tension, calms the mind, gentle stretch for hips and thighs'
        },
        {
          title: 'Cat-Cow Stretch',
          details: '1. Start on hands and knees (tabletop position)\n2. Wrists under shoulders, knees under hips\n3. Inhale: Drop belly, lift chest and tailbone (Cow)\n4. Look slightly upward\n5. Exhale: Round spine, tuck chin to chest (Cat)\n6. Press through shoulder blades\n7. Repeat 10-20 times, flowing with breath\n\nBenefits: Warms the spine, relieves back pain, improves posture'
        },
        {
          title: 'Downward-Facing Dog',
          details: '1. Start in tabletop position\n2. Tuck toes under\n3. Exhale and lift knees off floor\n4. Straighten legs, press heels toward floor\n5. Press hands firmly into mat\n6. Keep head between upper arms\n7. Hold for 5-10 breaths\n\nBenefits: Full body stretch, energizes body, strengthens arms and legs'
        },
        {
          title: 'Seated Forward Bend',
          details: '1. Sit with legs extended straight\n2. Flex feet, toes pointing up\n3. Inhale and lengthen spine\n4. Exhale and hinge from hips\n5. Reach for shins, ankles, or feet\n6. Keep back straight, not rounded\n7. Hold for 1-3 minutes\n\nBenefits: Stretches hamstrings and spine, calms nervous system, aids digestion'
        }
      ],
      'Nap Timers': [
        {
          title: '20-Minute Power Nap',
          details: 'The Perfect Energy Boost:\n\n1. Set alarm for 20 minutes\n2. Find quiet, dark space\n3. Lie down or recline comfortably\n4. Close eyes and relax shoulders\n5. Take 5 deep breaths\n6. Let go of thoughts\n7. Allow yourself to drift\n\nWhy 20 minutes? Prevents deep sleep while providing maximum refresh. Best time: 1-3pm.\n\nTip: Set gentle alarm music to wake gradually.'
        },
        {
          title: '90-Minute Sleep Cycle',
          details: 'Complete Sleep Cycle Nap:\n\n1. Set alarm for 90 minutes\n2. Prepare sleep environment (dark, cool, quiet)\n3. Lie in comfortable position\n4. Use eye mask if needed\n5. Practice deep breathing for 5 minutes\n6. Allow natural sleep\n\nWhy 90 minutes? Completes full REM cycle, wake refreshed not groggy.\n\nBest for: Sleep debt, creative thinking, memory consolidation.'
        },
        {
          title: '10-Minute Quick Rest',
          details: 'Emergency Energy Reset:\n\n1. Set timer for 10 minutes\n2. Sit or lie in comfortable position\n3. Close eyes\n4. Focus on breathing\n5. Scan body for tension\n6. Release tension with each exhale\n7. Even without sleep, rest is beneficial\n\nPerfect for: Brief work breaks, can\'t sleep situations, quick rejuvenation.'
        },
        {
          title: 'Guided Sleep Meditation (30 min)',
          details: 'Deep Rest with Guidance:\n\n1. Use headphones for best experience\n2. Find comfortable position\n3. Open meditation app or YouTube\n4. Search "30-minute sleep meditation"\n5. Close eyes and follow voice\n6. Let go of control\n7. Trust the process\n\nRecommended apps: Calm, Headspace, Insight Timer\n\nBenefits: Easier to fall asleep, guided relaxation, reduces anxiety.'
        }
      ],
      'Relaxation Activities': [
        {
          title: 'Progressive Muscle Relaxation',
          details: 'Full Body Tension Release:\n\n1. Lie down comfortably\n2. Start with toes - tense for 5 seconds\n3. Release and notice difference\n4. Move to calves - tense and release\n5. Continue up body: thighs, buttocks, stomach\n6. Then chest, arms, shoulders, neck, face\n7. Finally, full body tense then release\n8. Lie still for 2 minutes\n\nDuration: 15-20 minutes\nBest for: Evening relaxation, reducing physical tension, better sleep.'
        },
        {
          title: 'Nature Sounds Meditation',
          details: 'Auditory Relaxation:\n\n1. Find comfortable seated or lying position\n2. Use headphones for immersive experience\n3. Choose nature sound: rain, ocean, forest, stream\n4. Close eyes\n5. Focus entirely on sounds\n6. Notice individual elements (birds, water, wind)\n7. Let sounds wash over you\n8. Continue for 10-30 minutes\n\nRecommended: YouTube nature sounds, Calm app, or visit a park.'
        },
        {
          title: 'Mindful Walking',
          details: 'Walking Meditation:\n\n1. Choose peaceful walking route\n2. Leave phone on silent\n3. Walk at natural, comfortable pace\n4. Notice each footstep\n5. Feel contact with ground\n6. Observe surroundings without judgment\n7. Notice breath naturally flowing\n8. If mind wanders, gently return to sensations\n\nDuration: 10-30 minutes\nBenefits: Combines exercise with mindfulness, clears mind, improves mood.'
        },
        {
          title: 'Journaling for Release',
          details: 'Emotional Processing:\n\n1. Set aside 15 minutes\n2. Find quiet space with notebook\n3. Write continuously - don\'t stop\n4. Don\'t worry about grammar or spelling\n5. Express whatever comes to mind\n6. Include feelings, worries, hopes\n7. No need to re-read\n8. Close journal when done\n\nPrompts: "Today I feel...", "I\'m worried about...", "I\'m grateful for..."\n\nBenefits: Processes emotions, reduces stress, improves clarity.'
        }
      ],
      'Breathing Exercises': [
        {
          title: '4-7-8 Breathing Technique',
          details: 'Dr. Andrew Weil\'s Calming Breath:\n\n1. Sit comfortably with back straight\n2. Place tongue tip behind upper front teeth\n3. Exhale completely through mouth (whoosh sound)\n4. Close mouth, inhale through nose for 4 counts\n5. Hold breath for 7 counts\n6. Exhale through mouth for 8 counts (whoosh)\n7. This is one cycle - repeat 3-4 times\n\nWhen to use: Before sleep, during anxiety, stressful moments\n\nBenefits: Instant calm, lowers heart rate, improves sleep.'
        },
        {
          title: 'Box Breathing (Square Breathing)',
          details: 'Navy SEAL Stress Technique:\n\n1. Sit upright or stand\n2. Exhale all air from lungs\n3. Inhale through nose for 4 counts\n4. Hold breath for 4 counts\n5. Exhale through mouth for 4 counts\n6. Hold empty for 4 counts\n7. Repeat 4-6 times\n\nVisualize: Drawing a box with your breath\n\nBenefits: Regulates nervous system, improves focus, reduces immediate stress.'
        },
        {
          title: 'Diaphragmatic Breathing (Belly Breathing)',
          details: 'Deep Relaxation Breathing:\n\n1. Lie on back, knees bent\n2. Place one hand on chest, one on belly\n3. Breathe in slowly through nose\n4. Feel belly rise (not chest)\n5. Chest stays relatively still\n6. Exhale slowly through pursed lips\n7. Feel belly fall\n8. Continue for 5-10 minutes\n\nPractice daily for best results.\n\nBenefits: Activates relaxation response, improves oxygen flow, reduces shallow breathing.'
        },
        {
          title: 'Alternate Nostril Breathing (Nadi Shodhana)',
          details: 'Balancing Yogic Technique:\n\n1. Sit comfortably with straight spine\n2. Rest left hand on left knee\n3. Use right thumb to close right nostril\n4. Inhale through left nostril (4 counts)\n5. Close both nostrils briefly\n6. Release right, exhale (4 counts)\n7. Inhale through right (4 counts)\n8. Switch and exhale through left\n9. This is one round - do 5-10 rounds\n\nBenefits: Balances brain hemispheres, clears mind, improves concentration.'
        }
      ]
    }
  }
};
