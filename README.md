Aura Accessories

A full-stack accessories storefront with an admin panel: a public shop for browsing and searching products, and a protected admin area for managing categories and products.

Live demo: https://aura-project-aura-frontend.vercel.app
Admin panel: https://aura-project-aura-frontend.vercel.app/admin/login


TECH STACK

Backend: ASP.NET Core 9 Web API, EF Core 9, SQL Server, JWT, BCrypt, Swagger
Frontend: Angular 21 (standalone components), TypeScript, SCSS
Data: EF Core Code First with migrations and seeded demo data

FEATURES

Public storefront: category browsing, product listing, product search
Admin panel behind JWT authentication: login, dashboard, category CRUD, product CRUD with multiple images
Layered backend: Controller -> Repository interface -> Repository -> EF Core, with DTOs so EF entities never leave the API
Passwords stored as BCrypt hashes, never in plain text
JWT validated on issuer, audience, lifetime and signing key
Swagger UI with a Bearer auth definition for testing protected endpoints

RUNNING LOCALLY

Backend:
cd Backend/aura/aura
copy appsettings.example.json appsettings.json   (then fill in your SQL Server connection string and a JWT key)
dotnet restore
dotnet ef database update
dotnet run

Frontend:
cd "Fronted Aura/aura-frontend"
npm install
npm start

Demo admin seeded on first run: admin@auraaccessories.com / Admin@123

NEXT STEPS

Request validation on the DTOs
Pagination and filtering on the product endpoints
xUnit tests around the repositories and controllers
Docker Compose for the API + SQL Server so the project runs with one command
