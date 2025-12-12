# HRTrainingCalendar

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.2.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.
HR Training Calendar – Angular Project

A functional HR Training Calendar application built using Angular and a mock backend powered by json-server. This project enables HR teams to manage training sessions, while employees can view and register for upcoming trainings.

1)HR (Admin) Create, edit, delete training sessions Filter/search sessions

Manage details: Title, Trainer, Description, Date, Time, Mode, Audience, Max Participants

Employee: View trainings in list or calendar view Read full training details Mark Interested or Register

Tech Stack: Angular (latest) json-server (mock backend) Angular Material / CSS Reactive Forms routing&services

Project structure /src /app /Hr ||--HR dashboard ||--hr Trainings ||-- hr manage trainings //employee ||-- employee compoenent /services /models /pages db.json README.md

How to Run the Project --> Start JSON Server (Backend)

My project uses a mock API from db.json.

Run this command:

json-server --watch db.json --port 3000

This will start the mock backend at:

http://localhost:3000

Example API endpoints:

GET /trainings POST /trainings PUT /trainings/:id DELETE /trainings/:id GET /employees

