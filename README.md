# Flight Booking Backend

This is the backend for a flight booking application. It is a production-grade setup built with Node.js, Express, and TypeScript.

## Features

* **Express Server:** A robust and scalable server built with Express.
* **TypeScript:** The entire codebase is written in TypeScript for better code quality and maintainability.
* **MVC Architecture:** The project follows the Model-View-Controller (MVC) architectural pattern.
* **Winston Logger:** A comprehensive logging solution using Winston.
* **Dotenv:** Manages environment variables for different environments.

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18.x or higher)
* [npm](https://www.npmjs.com/)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/flight-booking-backend.git
   ```
2. Navigate to the project directory:
   ```bash
   cd flight-booking-backend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the root directory and copy the contents of `.env.example` into it.
5. Update the `.env` file with your configuration.

### Environment Variables

The following environment variables are used in this project:

* `PORT`: The port on which the server will run.
* `LOG_LEVEL`: The level of logging to use (e.g., `info`, `debug`, `error`).

### Running the application

* **Development mode:**
  ```bash
  npm run dev
  ```
  This will start the server in development mode with hot-reloading using `nodemon`.

* **Production mode:**
  ```bash
  npm run build
  npm start
  ```
  This will first build the TypeScript code into JavaScript and then start the server.

## Scripts

* `npm start`: Starts the application in production mode.
* `npm run build`: Compiles the TypeScript code.
* `npm run dev`: Starts the application in development mode.

## API Endpoints

The base URL for the API is `/api`. The following endpoints are available:

* **`GET /api/v1/info`**: Returns information about the API.

## Project Structure

```
.
├── src
│   ├── config
│   │   ├── index.ts
│   │   ├── logger.config.ts
│   │   └── server.config.ts
│   ├── controllers
│   │   ├── index.ts
│   │   └── info.controller.ts
│   ├── middlewares
│   │   └── index.ts
│   ├── repositories
│   │   └── index.ts
│   ├── routes
│   │   ├── index.ts
│   │   └── v1
│   │       └── index.ts
│   ├── services
│   │   └── index.ts
│   └── utils
│       └── index.ts
├── .env.example
├── .gitignore
├── nodemon.json
├── package.json
└── tsconfig.json
```

* **`src/config`**: Contains the application configuration/setup files for any library or module like `dotenv` and `whinston`(logging library).
* **`src/controllers`**: Contains the route handlers which are responsible for handling incoming requests and sending responses.
* **`src/middlewares`**: Contains the custom middlewares that can be used in the application.
* **`src/repositories`**: Contains the database logic for interacting with the database.
* **`src/routes`**: Contains the API routes for different versions of the API.
* **`src/services`**: Contains the business logic of the application.
* **`src/utils`**: Contains the utility functions that can be used across the application.

## Dependencies

* **[express](https://expressjs.com/)**: Fast, unopinionated, minimalist web framework for Node.js.
* **[http-status-codes](https.npmjs.com/package/http-status-codes)**: Constants for HTTP status codes.
* **[winston](https.npmjs.com/package/winston)**: A multi-transport async logging library for Node.js.

## Dev Dependencies

* **[nodemon](https.npmjs.com/package/nodemon)**: A tool that helps develop Node.js based applications by automatically restarting the node application when file changes in the directory are detected.
* **[ts-node](https.npmjs.com/package/ts-node)**: TypeScript execution and REPL for Node.js.

## License

This project is licensed under the **ISC License**.

## Author

* **Aayush**

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.