# Landing page

The first screen should tell a developer where the logs go, how to start the server and what they can do with the data. Use the existing React and Vite site. Leave the logging app and server alone.

## Design direction

The two-line headline names the storage model. Pair it with an exploded server diagram on warm white paper. Use orange for the start action and the matching layer in the illustration. The dark explorer lets visitors inspect a record before installing anything. Show the commands in the order a developer runs them. Keep the whole workflow usable at 320px and by keyboard.

The diagram is original vector geometry based on the SQLite storage model. The log table follows the columns in `screenshots/explore.png`. No design seed or external mockup was used.

## Verification

- [x] Verify the storage model, supported inputs and startup commands in the repository.
- [x] Replace the feature list with a two-column introduction and a diagram of logs converging on one store. Put search, level filtering and expandable records in a working sample below it.
- [x] Show how to capture a process and query its logs. Link to the SDKs and deployment instructions. Match the page metadata and social preview to the new copy.
- [x] Verify the commands, desktop and mobile layouts, keyboard controls, production build and tests.
