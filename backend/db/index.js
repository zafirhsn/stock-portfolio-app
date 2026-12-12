const { MongoClient } = require('mongodb');

// MONGODB_URI overrides the default Atlas cluster (for example, a local database)
const uri = process.env.MONGODB_URI || `mongodb+srv://zafir:${process.env.DB_PASSWORD}@main-hj683.mongodb.net/test?retryWrites=true&w=majority`;
const client = new MongoClient(uri);

function connection() {
  return client.connect()
    .then(() => console.log("Successfully connected to db..."))
    .catch((err) => console.log("Failed to connect to db:", err.message));
}

// Export db connection and client to use in entry point
module.exports =  {
  client,
  connection
}
