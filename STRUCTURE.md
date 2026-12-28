# Project folder structure

Folders for each module's owner. Existing work in the repo stays where it is.

```
misconception-detection-system/
├── frontend/
│   └── src/
│       ├── components/        shared components (header, logout)
│       ├── pages/
│       │   └── dashboards/    one dashboard page per module
│       └── services/          API calls (login, register, ...)
│
├── backend/
│   ├── auth-service/          register, login, GET /health
│   ├── knowledge-service/     GET /health + knowledge logic
│   ├── misconception-service/ GET /health + detection logic (Induwara)
│   ├── feedback-service/      GET /health + feedback logic (Kotinkaduwa)
│   └── recommendation-service/ GET /health + recommendation logic (Chamal)
│
└── (existing folders and files are unchanged)
```

Each service folder has a README.md with its TODO. The .gitkeep files only keep empty folders in git.
