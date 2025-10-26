import { Movie } from "./Movie"
import { useState, useCallback, useMemo } from "react"

const movies = [
    {
      "id": 1,
      "title": "The Last Horizon",
      "year": 2021,
      "genre": "Sci-Fi",
      "rating": 8.3,
      "director": "Nora Blake",
      "cast": ["Ethan Cole", "Maria Rivera", "Sam Lee"],
      "duration": 132,
      "language": "English",
      "country": "USA",
      "summary": "A team of astronauts ventures beyond known space to find a new home for humanity.",
      "liked": false
    },
    {
      "id": 2,
      "title": "Midnight Echoes",
      "year": 2019,
      "genre": "Thriller",
      "rating": 7.5,
      "director": "Oliver Stone",
      "cast": ["Lily Parker", "Daniel Ross", "Zara Khan"],
      "duration": 118,
      "language": "English",
      "country": "UK",
      "summary": "A journalist discovers a conspiracy after mysterious voices haunt her recordings.",
      "liked": false
    },
    {
      "id": 3,
      "title": "Beyond the Waves",
      "year": 2020,
      "genre": "Drama",
      "rating": 8.1,
      "director": "Hiro Tanaka",
      "cast": ["Ken Watanabe", "Aiko Sato"],
      "duration": 125,
      "language": "Japanese",
      "country": "Japan",
      "summary": "A fisherman struggles with loss and identity after a devastating tsunami."
    },
    {
      "id": 4,
      "title": "Code Zero",
      "year": 2023,
      "genre": "Action",
      "rating": 7.9,
      "director": "Marcus Li",
      "cast": ["Ryan Kim", "Emily Carter", "Jin Park"],
      "duration": 110,
      "language": "English",
      "country": "South Korea",
      "summary": "A hacker-turned-agent must prevent a cyber war between rival nations."
    },
    {
      "id": 5,
      "title": "Desert Bloom",
      "year": 2018,
      "genre": "Romance",
      "rating": 6.9,
      "director": "Fatima Al-Sayed",
      "cast": ["Omar Rahim", "Layla Haddad"],
      "duration": 102,
      "language": "Arabic",
      "country": "UAE",
      "summary": "Two travelers fall in love amidst the vast emptiness of the desert."
    },
    {
      "id": 6,
      "title": "The Hidden Path",
      "year": 2022,
      "genre": "Mystery",
      "rating": 7.8,
      "director": "Elena Martinez",
      "cast": ["Carlos Diaz", "Isabella Cruz"],
      "duration": 115,
      "language": "Spanish",
      "country": "Mexico",
      "summary": "A detective uncovers dark secrets in a small town after a series of disappearances."
    },
    {
      "id": 7,
      "title": "Echo Chamber",
      "year": 2020,
      "genre": "Sci-Fi",
      "rating": 8.0,
      "director": "Riley Adams",
      "cast": ["Max Hunter", "Sophie Turner"],
      "duration": 108,
      "language": "English",
      "country": "USA",
      "summary": "In a world controlled by AI algorithms, one man fights to reclaim free will."
    },
    {
      "id": 8,
      "title": "The Silent Street",
      "year": 2019,
      "genre": "Crime",
      "rating": 7.4,
      "director": "Priya Desai",
      "cast": ["Rohit Mehra", "Ananya Singh"],
      "duration": 120,
      "language": "Hindi",
      "country": "India",
      "summary": "A retired police officer takes on one last case to bring justice to an old crime."
    },
    {
      "id": 9,
      "title": "Starlight Requiem",
      "year": 2024,
      "genre": "Fantasy",
      "rating": 8.6,
      "director": "Alex Roman",
      "cast": ["Chloe Davis", "Nathan Reed", "Mira Patel"],
      "duration": 142,
      "language": "English",
      "country": "USA",
      "summary": "A young mage must unite rival kingdoms to stop an ancient curse."
    },
    {
      "id": 10,
      "title": "Frozen Veins",
      "year": 2021,
      "genre": "Horror",
      "rating": 6.7,
      "director": "Jonas Berg",
      "cast": ["Erik Lund", "Nora Dahl"],
      "duration": 99,
      "language": "Norwegian",
      "country": "Norway",
      "summary": "A group of mountaineers uncover something sinister frozen beneath the ice."
    },
    {
      "id": 11,
      "title": "Parallel Dreams",
      "year": 2020,
      "genre": "Sci-Fi",
      "rating": 8.2,
      "director": "James Carter",
      "cast": ["Emma Hill", "Lucas Ford"],
      "duration": 123,
      "language": "English",
      "country": "USA",
      "summary": "A scientist discovers a way to enter parallel universes, but each jump changes her reality."
    },
    {
      "id": 12,
      "title": "The Forgotten Valley",
      "year": 2019,
      "genre": "Adventure",
      "rating": 7.3,
      "director": "Chen Wei",
      "cast": ["Li Ming", "Zhao Lin"],
      "duration": 118,
      "language": "Mandarin",
      "country": "China",
      "summary": "Explorers search for a mythical valley that holds the key to eternal youth."
    },
    {
      "id": 13,
      "title": "Crimson Dusk",
      "year": 2022,
      "genre": "Action",
      "rating": 7.6,
      "director": "Ahmed Malik",
      "cast": ["Yusuf Khan", "Hina Ali"],
      "duration": 111,
      "language": "Urdu",
      "country": "Pakistan",
      "summary": "An ex-soldier returns home to stop a powerful crime syndicate controlling his city."
    },
    {
      "id": 14,
      "title": "Neon Mirage",
      "year": 2024,
      "genre": "Cyberpunk",
      "rating": 8.4,
      "director": "Keira Liu",
      "cast": ["Hiro Nakamura", "Zoe Hart"],
      "duration": 129,
      "language": "English",
      "country": "Hong Kong",
      "summary": "In a neon-drenched city, a detective uncovers a conspiracy merging humans with AI."
    },
    {
      "id": 15,
      "title": "The Painter’s Secret",
      "year": 2018,
      "genre": "Drama",
      "rating": 7.2,
      "director": "Francesco Moretti",
      "cast": ["Luca Rossi", "Elena Bianchi"],
      "duration": 105,
      "language": "Italian",
      "country": "Italy",
      "summary": "An artist hides a painful truth behind his masterpieces."
    }
    // ... Continue up to 50
  ]
  

export const MoviesList = () => {
  const [search, setSearch] = useState("");

  const handleSearchInputChange = useCallback((event) => {
    setSearch(event.target.value);
  }, [])

  const filteredMovies = useMemo(() => {
    const temp =  movies.filter((m) => m.title.toLowerCase().includes(search?.toLowerCase()));
    return temp;
  }, [search])

    return (
      <div>
        {/* Add Movie Form */}
        <input type="text" name="search" onChange={handleSearchInputChange} />
        <h1>{search}</h1>
        {
            filteredMovies.map((movie, index) => (
                <Movie key={movie.id} movie={movie} />
            ))
        }
        
      </div>
    )
  }

  