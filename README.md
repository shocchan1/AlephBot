# ALEPHBOT
This project is only personal use for my server.

## What has been built so far?
- **Recursive module** which is it can scan the directory without have to do it in the old way. Implemented in various module such the handlers and the deployment.
- **Application error class**, extending from the Error class which the app can tell if the error comes from the user input or the application itself.
- **Graceful shutdown**, built a module where the app can shutting down itself properly when the app become unstable as the Node.js told.
- **Connection to database**, a module which allow the app to be connected with the database. In my case, I'm using *MongoDB Atlas*. So suits your settings.
- App based on **ES Modules**.
- **Log daily based** using `pino-roll` and `pino-pretty` for **easy-read terminal**.
- **Discord client**, built client options at `client.js`
- **App configurations**, a file where all the configurations such Discord (e.g. token, client ID, etc.) and application (e.g. environment mode, database, etc.).
- **Models, repositories, and services**, to tell the difference. Models is for the mongoose schema, repositories where the codes interact with the database, and services which the business logic runs here.
- **Bot container class**, an extend class from `BotContainer()`. I figured some of the options  for an easy-configure later.

## Note
This project is solely for personal use, no any business intended. Also I apologize for my bad English lol.