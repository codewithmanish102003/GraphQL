const express = require('express');
const { ApolloServer } = require('apollo-server-express');
const typeDefs = require('./graphql/schema');
const resolvers = require('./graphql/resolvers');
const connectDB = require('./config/db');

async function startServer() {
  const app = express();

  await connectDB();

  // Apollo Server
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });

  const PORT = process.env.PORT;
  app.listen(PORT, () =>
    console.log(`🚀 Server running at http://localhost:${PORT}${server.graphqlPath}`)
  );
}

startServer();
