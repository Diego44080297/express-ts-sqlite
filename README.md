# Express Typescript MongoDB Atlas 

Minimal Node.js + Typescript + Express project template for building REST APIs.

## Requirements

- Node.js 24+
- npm

## Features

- Express 5
- Typescript
- REST API setup
- Environment variables with envalid
- HTTP request logging with morgan
- .env configuration
- .gitignore configured for environment files
- REST.http file with an example request for testing the API

## Install

```bash
npm install
```

## Environment Variables

Create a .env file in the root of the project and define the required environment variables.
Environment variables are validated at startup using envalid.
The .env file is ignored by Git and should not be committed to the repository.

## Scripts
## Build
Compile the TypeScript source code:

```bash
npm run build
```

## Start
Run the compiled application:

```bash
npm start
```

## Development
Run the application in development mode with nodemon:

```bash
npm run dev
```

## Testing the API

The project includes a REST.http file with an example GET request to the initial route.
You can use it with the REST Client extension in Visual Studio Code to send requests directly from the editor.
The initial endpoint simply returns a greeting response.