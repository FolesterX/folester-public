# Local use and deployment

This repository is a library, not a deployable Folester server. It has no
server process and no required build step. It can be imported by a Node.js 18+
application or bundled by a compatible frontend build tool.

## Local validation

```sh
npm test
npm run check
```

## Application configuration

Set the API base URL in the consuming application environment. The base URL
must refer to a service you are authorized to access. For browser applications,
the service must deliberately support the origin and cookie/session model. Do
not put privileged credentials in public environment variables.

## Production operations

Production backend deployment, database migrations, provider credentials,
monitoring, backups, DNS, and rollback remain private operational concerns and
are not documented here. Do not use this package as a deployment artifact for
the Folester production server.
