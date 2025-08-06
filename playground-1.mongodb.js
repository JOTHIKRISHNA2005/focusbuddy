// Select your actual movie booking database
use('movie-booking-app'); // Change this if your DB name is different

// Insert sample movies into the 'movies' collection
db.getCollection('movies').insertMany([
  {
    title: "Inception",
    genre: "Sci-Fi",
    duration: "2h 28m",
    description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
    poster: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
    showtimes: ["10:00 AM", "1:30 PM", "6:00 PM"]
  },
  {
    title: "Avengers: Endgame",
    genre: "Action",
    duration: "3h 2m",
    description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. The Avengers assemble once more.",
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    showtimes: ["11:00 AM", "3:00 PM", "8:00 PM"]
  },
  {
    title: "The Dark Knight",
    genre: "Action/Crime",
    duration: "2h 32m",
    description: "Batman sets out to dismantle the remaining criminal organizations that plague Gotham.",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    showtimes: ["9:00 AM", "2:00 PM", "7:00 PM"]
  }
]);
