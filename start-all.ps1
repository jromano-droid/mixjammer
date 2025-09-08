cd ""

# Run backend and frontend together
concurrently "node server.js" "cd mixjammer-frontend && npm start"
