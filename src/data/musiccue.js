// Case study content. Routes, rate limit and token expiry checked against backend/index.js.
export const caseStudy = {
  problem: 'Traditional music-sharing platforms primarily focus on sharing songs and playlists. MusicCue adds a geographical dimension, letting people leave musical footprints at real places and discover what others have left there.',
  howItWorks: ['Register and log in.', 'Submit a song and artist, with the location captured from the browser.', 'Entries are saved against that latitude and longitude.', 'Explore entries from all users on an interactive Leaflet map.'],
  architecture: [['Frontend', 'React app on Netlify'], ['API', 'Express on Render'], ['Database', 'PostgreSQL on NeonDB']],
  schema: { users: ['id', 'name', 'email', 'password (bcrypt hash)'], songloc: ['id', 'user_id → users.id', 'song_name', 'artist', 'latitude', 'longitude'] },
  auth: ['The user registers with account details.', 'The backend hashes the password with bcrypt and stores the user in PostgreSQL.', 'At login, the password is verified against the stored hash.', 'On success the backend issues a JWT that expires after one day.', 'The frontend stores the token in localStorage.', 'Protected requests include the token, and middleware validates it before allowing access.'],
  api: [['POST', '/Register', 'Register a user'], ['POST', '/login', 'Authenticate and issue a token'], ['POST', '/songs', 'Submit a song and location (protected)'], ['GET', '/songs', 'Retrieve song entries'], ['GET', '/profile', 'Retrieve profile information (protected)'], ['GET', '/', 'Health check']],
  challenges: [
    ['Moving the database to the cloud', 'Migrated from local PostgreSQL to NeonDB and configured cloud connectivity.'],
    ['Deployment', 'Deployed the Express backend on Render and the frontend on Netlify, resolving frontend routing and deployment issues.'],
    ['Frontend and backend communication', 'Handled CORS and authentication between the two deployments.'],
    ['Location on the map', 'Integrated browser geolocation with Leaflet maps.'],
  ],
  decisions: [['React and Tailwind CSS', 'Interface and styling'], ['React Router and Axios', 'Page routing and API calls'], ['Leaflet with React Leaflet', 'Interactive map'], ['Node.js and Express', 'REST API'], ['PostgreSQL on NeonDB', 'Relational link between users and their songs'], ['JWT and bcrypt', 'Authentication and password hashing'], ['express-rate-limit', 'Limits requests per 15-minute window']],
  screenshots: [], // e.g. [{ src: '/map.png', alt: 'MusicCue map view' }]
  backend: 'https://musiccue.onrender.com',
}
