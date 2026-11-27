/* ===== MOVIE DATA =====
   To add a film, copy one block, change the values, and add a poster at posters/<id>.jpg
   (the id must be unique, lowercase, with dashes). It appears on the More Romcoms page automatically. */
const MOVIES = [
  /* ---- The Big 4 (shown on the home page, can still be favorited) ---- */
  { id: "how-to-lose-a-guy", big4: true, title: "How to Lose a Guy in 10 Days", year: 2003, genres: ["Comedy", "Romance"], director: "Donald Petrie", cast: ["Kate Hudson", "Matthew McConaughey"],
    synopsis: "Andie, a magazine columnist, has ten days to write about the mistakes that make guys run. Ben, her chosen guy, has bet he can make any woman fall in love in the same ten days." },
  { id: "ten-things", big4: true, title: "10 Things I Hate About You", year: 1999, genres: ["Comedy", "Romance", "Teen"], director: "Gil Junger", cast: ["Julia Stiles", "Heath Ledger", "Joseph Gordon-Levitt"],
    synopsis: "Bianca can only date if her fierce older sister Kat does too. Cameron pays the school’s mysterious loner Patrick to take Kat out, and a plan becomes something real. Loosely inspired by The Taming of the Shrew." },
  { id: "thirteen", big4: true, title: "13 Going on 30", year: 2004, genres: ["Comedy", "Romance", "Fantasy"], director: "Gary Winick", cast: ["Jennifer Garner", "Mark Ruffalo"],
    synopsis: "On her 13th birthday Jenna wishes to be grown up and wakes up as a 30-year-old with a glamorous career. With help from her old friend Matt, she learns what really matters." },
  { id: "cinderella", big4: true, title: "A Cinderella Story", year: 2004, genres: ["Comedy", "Romance", "Teen"], director: "Mark Rosman", cast: ["Hilary Duff", "Chad Michael Murray", "Jennifer Coolidge"],
    synopsis: "Sam lives with her wicked stepmother and saves for her dream college. Her only escape is chatting online with a boy who understands her, until they plan to meet at the Halloween dance." },

  /* ---- More romcoms ---- */
  { id: "clueless", poster: "images/clueless.jpg", title: "Clueless", year: 1995, genres: ["Comedy", "Teen", "Romance"], director: "Amy Heckerling", cast: ["Alicia Silverstone", "Paul Rudd", "Brittany Murphy"],
    synopsis: "Cher, a rich and confident teen in Beverly Hills, makes it her mission to play matchmaker for everyone around her, until her own love life proves harder to manage. A loose retelling of Jane Austen’s Emma." },

  { id: "legally-blonde", poster: "images/legally-blonde.png", title: "Legally Blonde", year: 2001, genres: ["Comedy", "Romance"], director: "Robert Luketic", cast: ["Reese Witherspoon", "Luke Wilson", "Selma Blair"],
    synopsis: "After her boyfriend dumps her for not being serious enough, sorority queen Elle Woods follows him to Harvard Law School and proves she is far smarter than anyone expected." },

  { id: "when-harry-met-sally", poster: "images/when-harry-met-sally.jpg", title: "When Harry Met Sally", year: 1989, genres: ["Comedy", "Romance"], director: "Rob Reiner", cast: ["Billy Crystal", "Meg Ryan"],
    synopsis: "Across about twelve years and several chance meetings in New York, Harry and Sally keep debating whether men and women can ever be just friends." },

  { id: "mean-girls", poster: "images/mean-girls.png", title: "Mean Girls", year: 2004, genres: ["Comedy", "Teen"], director: "Mark Waters", cast: ["Lindsay Lohan", "Rachel McAdams", "Amanda Seyfried"],
    synopsis: "Cady, raised in Africa, joins a public high school and is pulled into the Plastics, the most powerful clique in school, until her plan to take them down backfires." },

  { id: "the-proposal", poster: "images/the-proposal.jpg", title: "The Proposal", year: 2009, genres: ["Comedy", "Romance"], director: "Anne Fletcher", cast: ["Sandra Bullock", "Ryan Reynolds"],
    synopsis: "Margaret, a demanding book editor facing deportation, forces her assistant Andrew to pose as her fiancé. The fake engagement takes them to his family’s home in Alaska." },

  { id: "crazy-stupid-love", poster: "images/crazy-stupid-love.jpg", title: "Crazy, Stupid, Love.", year: 2011, genres: ["Comedy", "Romance", "Drama"], director: "Glenn Ficarra and John Requa", cast: ["Steve Carell", "Ryan Gosling", "Julianne Moore", "Emma Stone"],
    synopsis: "After his wife asks for a divorce, Cal gets a makeover from a smooth-talking bachelor, while several love stories quietly overlap." },

  { id: "pretty-woman", poster: "images/pretty-woman.jpg", title: "Pretty Woman", year: 1990, genres: ["Romance", "Comedy"], director: "Garry Marshall", cast: ["Julia Roberts", "Richard Gere"],
    synopsis: "A wealthy businessman in Los Angeles hires Vivian to accompany him for a week, and an unexpected bond forms between two very different people." },

  { id: "youve-got-mail", poster: "images/youve-got-mail.jpg", title: "You’ve Got Mail", year: 1998, genres: ["Romance", "Comedy"], director: "Nora Ephron", cast: ["Tom Hanks", "Meg Ryan"],
    synopsis: "Kathleen runs a small children’s bookstore, and Joe owns the giant chain threatening it. They are business rivals who unknowingly fall for each other through anonymous emails." },

  { id: "to-all-the-boys", poster: "images/to-all-the-boys.jpg", title: "To All the Boys I’ve Loved Before", year: 2018, genres: ["Romance", "Teen", "Comedy"], director: "Susan Johnson", cast: ["Lana Condor", "Noah Centineo"],
    synopsis: "Lara Jean writes secret letters to every boy she has ever loved. When the letters are mailed out by mistake, she strikes a fake-dating deal to save face." },

  { id: "easy-a", poster: "images/easy-a.jpg", title: "Easy A", year: 2010, genres: ["Comedy", "Teen"], director: "Will Gluck", cast: ["Emma Stone", "Penn Badgley"],
    synopsis: "A small lie about her weekend spreads across high school, and Olive decides to lean into her new reputation. Loosely inspired by The Scarlet Letter." },
  
  { id: "notting-hill", poster: "images/notting-hill.jpg", title: "Notting Hill", year: 1999, genres: ["Romance", "Comedy"], director: "Roger Michell", cast: ["Julia Roberts", "Hugh Grant"],
    synopsis: "William, a shy London bookshop owner, meets Anna, a world-famous actress, and the two try to make a relationship work despite the spotlight." },
  
  { id: "crazy-rich-asians", poster: "images/crazy-rich-asians.jpg", title: "Crazy Rich Asians", year: 2018, genres: ["Romance", "Comedy", "Drama"], director: "Jon M. Chu", cast: ["Constance Wu", "Henry Golding", "Michelle Yeoh"],
    synopsis: "Rachel travels to Singapore for a wedding with her boyfriend Nick and discovers that his family is among the wealthiest in the country." },
  
  { id: "50-first-dates", poster: "images/50-first-dates.jpg", title: "50 First Dates", year: 2004, genres: ["Romance", "Comedy"], director: "Peter Segal", cast: ["Adam Sandler", "Drew Barrymore"],
    synopsis: "Henry falls for Lucy in Hawaii, but she has short-term memory loss and forgets him every day, so he must win her over again each morning." },
  
  { id: "the-wedding-singer", poster: "images/the-wedding-singer.jpg", title: "The Wedding Singer", year: 1998, genres: ["Romance", "Comedy"], director: "Frank Coraci", cast: ["Adam Sandler", "Drew Barrymore"],
    synopsis: "In 1985, wedding singer Robbie is left at the altar and befriends Julia, a waitress who is engaged to someone else." },
  
  { id: "bridget-jones-diary", poster: "images/bridget-jones-diary.jpg", title: "Bridget Jones’s Diary", year: 2001, genres: ["Romance", "Comedy"], director: "Sharon Maguire", cast: ["Renée Zellweger", "Colin Firth", "Hugh Grant"],
    synopsis: "Single and 30-something in London, Bridget starts a diary to improve her life and finds herself between her charming boss and the stiff Mark Darcy. Loosely based on Pride and Prejudice." },
  
  { id: "love-actually", poster: "images/love-actually.jpg", title: "Love Actually", year: 2003, genres: ["Romance", "Comedy", "Drama"], director: "Richard Curtis", cast: ["Hugh Grant", "Colin Firth", "Emma Thompson", "Keira Knightley"],
    synopsis: "Several interwoven love stories unfold in London during the weeks leading up to Christmas." },
  
  { id: "never-been-kissed", poster: "images/never-been-kissed.jpg", title: "Never Been Kissed", year: 1999, genres: ["Romance", "Comedy", "Teen"], director: "Raja Gosnell", cast: ["Drew Barrymore", "David Arquette", "Michael Vartan"],
    synopsis: "Josie, a newspaper copy editor, goes undercover as a high school student for a story and gets a second chance at her teenage years." },
  
  { id: "shes-the-man", poster: "images/shes-the-man.jpg", title: "She’s the Man", year: 2006, genres: ["Comedy", "Teen", "Romance"], director: "Andy Fickman", cast: ["Amanda Bynes", "Channing Tatum"],
    synopsis: "When her school drops the girls’ soccer team, Viola disguises herself as her twin brother to play at his boarding school. Loosely based on Twelfth Night." },
  
  { id: "sweet-home-alabama", poster: "images/sweet-home-alabama.jpg", title: "Sweet Home Alabama", year: 2002, genres: ["Romance", "Comedy"], director: "Andy Tennant", cast: ["Reese Witherspoon", "Josh Lucas", "Patrick Dempsey"],
    synopsis: "A successful New York designer engaged to the mayor’s son must go back to Alabama to finalize her divorce from her high school sweetheart." },
  
  { id: "sleepless-in-seattle", poster: "images/sleepless-in-seattle.jpg", title: "Sleepless in Seattle", year: 1993, genres: ["Romance", "Drama"], director: "Nora Ephron", cast: ["Tom Hanks", "Meg Ryan"],
    synopsis: "A widower’s young son calls a radio show to find his dad a new wife, and Annie, a journalist engaged to someone else, hears it and cannot stop thinking about him." },
  
  { id: "hitch", poster: "images/hitch.jpg", title: "Hitch", year: 2005, genres: ["Comedy", "Romance"], director: "Andy Tennant", cast: ["Will Smith", "Eva Mendes", "Kevin James"],
    synopsis: "Hitch is a professional date doctor in New York who helps men win women’s hearts, until he meets a gossip columnist who may be his match." },
  
  { id: "the-princess-diaries", poster: "images/the-princess-diaries.jpg", title: "The Princess Diaries", year: 2001, genres: ["Comedy", "Teen", "Fantasy"], director: "Garry Marshall", cast: ["Anne Hathaway", "Julie Andrews"],
    synopsis: "Mia, an awkward teenager in San Francisco, learns she is the heir to the throne of Genovia and has to take princess lessons from her grandmother." },
  
  { id: "isnt-it-romantic", poster: "images/isnt-it-romantic.jpg", title: "Isn’t It Romantic", year: 2019, genres: ["Comedy", "Romance", "Fantasy"], director: "Todd Strauss-Schulson", cast: ["Rebel Wilson", "Liam Hemsworth", "Adam Devine"],
    synopsis: "Natalie, an architect who hates romantic comedies, wakes up after a knock on the head in a world that follows every romcom cliché." },
  
  { id: "anyone-but-you", poster: "images/anyone-but-you.jpg", title: "Anyone But You", year: 2023, genres: ["Romance", "Comedy"], director: "Will Gluck", cast: ["Sydney Sweeney", "Glen Powell"],
    synopsis: "After a great first date goes wrong, Bea and Ben end up preteding to be a couple at a destination wedding in Australia. Loosely based on Much Ado About Nothing." },
  
  { id: "letters-to-juliet", poster: "images/letters-to-juliet.jpg", title: "Letters to Juliet", year: 2010, genres: ["Romance", "Comedy", "Drama"], director: "Garry Marshall", cast: ["Amanda Prowse", "Christopher Egan"],
    synopsis: "A young woman discovers a series of love letters written by a man who lived in her apartment building and becomes determined to find the mysterious author." },

  { id: "blended", poster: "images/blended.jpg", title: "Blended", year: 2014, genres: ["Comedy", "Romance"], director: "Peter Billingsley", cast: ["Adam Sandler", "Drew Barrymore", "Keke Palmer"],
    synopsis: "A man and woman who are both divorced and have children from previous relationships find themselves in a new relationship." },
  
  { id: "just-my-luck", poster: "images/just-my-luck.jpg", title: "Just My Luck", year: 2014, genres: ["Comedy", "Romance", "Fantasy"], director: "Donald Petrie", cast: ["Lindsay Lohan", "Chris Pine", "Faizon Love"],
    synopsis: "a romantic comedy about Manhattan publicist Ashley Albright, the luckiest woman alive, who accidentally swaps fortunes with chronically unlucky music manager Jake Hardin after sharing a kiss at a masquerade ball." },

  { id: "mamma-mia", poster: "images/mamma-mia.jpg", title: "Mamma Mia!", year: 2008, genres: ["Musical", "Comedy", "Romance"], director: "Phyllida Lloyd", cast: ["Meryl Streep", "Pierce Brosnan", "Stellan Skarsgård"],
    synopsis: "A young woman who is about to get married is told by her mother that the father of her unborn child is one of three men who could be her husband." },

  { id: "shes-all-that", poster: "images/shes-all-that.jpg", title: "She's All That", year: 1999, genres: ["Comedy", "Romance"], director: "Robert Iscove", cast: ["Freddie Prinze Jr.", "Rachael Leigh Cook", "Paul Walker"],
    synopsis: "popular high school senior Zack Siler (Freddie Prinze Jr.) accepts a six-week bet to turn nerdy, artistic outcast Laney Boggs into prom queen after his girlfriend dumps him." },

  { id: "john-tucker-must-die", poster: "images/john-tucker-must-die.jpg", title: "John Tucker Must Die", year: 2006, genres: ["Comedy", "Romance"], director: "Betty Thomas", cast: ["Jesse Metcalfe", "Brittany Snow", "Ashanti"],
    synopsis: "A high school student who is about to get married is told by her mother that the father of her unborn child is one of three men who could be her husband." }
];