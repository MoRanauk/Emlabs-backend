# Emlabs Backend

Node.js and MongoDB backend for the Emlabs clothing shop, with a seeded catalog of 30 clothing items.

## Overview

This is the first Emlabs shop API: a small Express server that stores products in MongoDB and serves them to a React storefront. It was deployed on Render, and its original frontend was hosted separately. The later, larger system built on the same ideas is the Pyfon platform.

## Features

- REST API for the shop catalog, built with Express
- MongoDB data models defined with Mongoose (`models.js`)
- Seed script that fills the database with 30 clothing items from `Clothing.json`
- Cross-origin access configured for the storefront
- Environment-based configuration

## Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Database | MongoDB, through Mongoose |
| Configuration | dotenv |
| Development | nodemon |
| Frontend | React (separate repository) |
| Hosting | Render |

## Repository structure

    server.js        API server and routes
    models.js        Mongoose data models
    seed.js          loads the catalog into the database
    Clothing.json    30 clothing items used as seed data
    package.json     dependencies

## Setup

Requires Node.js and a MongoDB database (a free MongoDB Atlas cluster works).

    git clone https://github.com/MoRanauk/Emlabs-backend.git
    cd Emlabs-backend
    npm install

Create a `.env` file with your database connection string and port:

    MONGODB_URI=your-connection-string
    PORT=5000

Load the sample catalog, then start the server:

    node seed.js
    node server.js

For automatic restarts during development:

    npx nodemon server.js

## API overview

| Method | Path | Purpose |
|---|---|---|
| GET | `/products` | List products |

Check `server.js` for the full list of routes and the exact variable names.

## Deployment

The API ran on Render. The original frontend was hosted on InfinityFree, and that hosting has expired, so the storefront is offline. The frontend is being redeployed.

## Status

Backend complete. Frontend redeployment pending.

## Author

Built by Ezra under Emlabs.
