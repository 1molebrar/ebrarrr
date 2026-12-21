# EROL CURTAIN — Full-Stack Curtain E-commerce

This project is the working development version of **Ecomm: Advanced Curtain Solutions** described in `webdesignreport.docx`. It is a React + Material UI frontend with a Spring Boot backend and Firebase authentication. The card form is a local demo simulation; it does not process real payments.

## What the web app includes

- Boutique curtain storefront with EROL CURTAIN branding
- Curtain categories: Tulle, Roller, Blackout, Zebra, Drapery, Vertical and Plisse
- Dynamic price calculation from **width × height × price/m²**
- Pleat multiplier for fabric curtain types
- Shopping cart and checkout flow
- Firebase login / registration
- Product reviews and order history
- Admin product and order screens
- Demo card form that simulates payment without a payment provider
- File-backed H2 database for a local demo; product and order data persist across backend restarts. PostgreSQL can be used for deployment.

## Requirements

- Java 17 or newer (Java 21 recommended)
- Apache Maven 3.9+
- Node.js + npm

PostgreSQL is **not required** for the local demo package. The local H2 database is stored under `backend/data/` and is excluded from Git.

## Quick start on Windows

Open the project root and run these in two separate terminals:

```bat
START_BACKEND.bat
```

Backend:
- API: `http://localhost:8081/api`
- H2 Console: `http://localhost:8081/h2-console`
- H2 JDBC URL: `jdbc:h2:file:./data/erol_curtain` (run the console from the backend directory)
- User: `sa`
- Password: leave blank

Then run:

```bat
START_FRONTEND.bat
```

Frontend:
- `http://localhost:3000`

On the first frontend start, `npm install` is run automatically if `node_modules` does not exist.

## Manual start

Backend:

```bash
cd backend
mvn spring-boot:run
```

Frontend:

```bash
cd frontend
npm install
npm start
```

## Firebase

The supplied development project contains Firebase configuration. Login uses Firebase Authentication and the backend validates Firebase ID tokens using the service-account configuration.

For your own deployment, replace the Firebase client values and service-account JSON with your own Firebase project credentials.

## Payment

The card form validates entered values in the browser, then creates an order marked `SIMULATED`. Card number, expiry, and CVC are not sent to the backend or stored. This is only a UI demo and does not charge money; real card payments require a payment provider.

## Project structure

```text
backend/                Spring Boot API
frontend/               React / Material UI client
database/               PostgreSQL-oriented sample SQL
webdesignreport.docx    Original project report / requirements
START_BACKEND.bat       Windows backend launcher
START_FRONTEND.bat      Windows frontend launcher
```

## Notes

- Development API port is **8081** and frontend port is **3000**.
- Product catalogue images are bundled under `frontend/public/types` and mirrored in backend static resources.
- Product category IDs are stored as strings (`1`–`7`) in the development database so frontend category filtering and backend data use the same contract.
- Generated runtime logs, previous build-error logs, `.DS_Store`, `__MACOSX`, `.git`, `node_modules` and old frontend `build` output are intentionally excluded from the clean ZIP.
