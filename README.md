## Description

A test for a Nest Developer opening.

## Instructions

1. Create a Nest.js project.
2. Convert this JSON into a class.
3. Use mapper library to map the above JSON to this structure.
4. Create a controller with an endpoint that receives the first JSON and returns the
second JSON as a response.



## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

```

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

```

## API Reference

#### Get processed data of SES event

```http
  POST /api/ses/event
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `SES Data` | `JSON Object` | SES event data |


## Containerize application in local environment

### Prerequisites
Docker installed and running in local machine.

### Getting Started
#### 1. Clone the repository

```bash
$ git clone https://ryuuwdr@bitbucket.org/ryuuwdr/test1.git
$ cd test1

```

#### 2. Build the Docker image

```bash
$ docker build -t test1 .

```

#### 3. Run the application in a container

```bash
$ docker run -p 3000:3000 --name test1-container test1

```

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
