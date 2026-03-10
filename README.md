# PharmaManager

Application de gestion de pharmacie — SMARTHOLOL

---

## INSTALLATION RAPIDE

### Base de donnees (pgAdmin)
Clic droit sur Databases > Create > Database > nom: pharma_db

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py makemigrations categories
python manage.py makemigrations medicaments
python manage.py makemigrations ventes
python manage.py migrate
python manage.py loaddata fixtures/initial_data.json
python manage.py runserver
```

### Frontend (nouveau terminal)
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Application : http://localhost:5173
Swagger API  : http://localhost:8000/api/schema/swagger-ui/

---
