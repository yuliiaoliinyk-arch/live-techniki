# Live-Techniki – System ankiet Live z wykorzystaniem WebSockets

## 📌 Opis projektu

Live-Techniki jest aplikacją internetową umożliwiającą przeprowadzanie ankiet w czasie rzeczywistym z wykorzystaniem technologii WebSockets.

Projekt składa się z dwóch paneli:

* **Panel administratora** – tworzenie ankiety oraz resetowanie wyników.
* **Panel użytkownika** – oddawanie głosów i podgląd wyników na żywo.

Komunikacja pomiędzy frontendem a backendem realizowana jest przy pomocy biblioteki **Socket.IO**, dzięki czemu wszystkie zmiany są natychmiast widoczne u wszystkich połączonych użytkowników, bez konieczności odświeżania strony.

---

# 🏗️ Architektura projektu

Projekt składa się z trzech kontenerów Docker uruchamianych za pomocą Docker Compose.

```text
                    Docker Compose
                          │
      ┌───────────────────┼───────────────────┐
      │                   │                   │
      ▼                   ▼                   ▼
Frontend User      Frontend Admin      Backend
localhost:3000     localhost:3001     localhost:4000
       │                 │
       └──────── WebSocket ─────────┘
                    │
             Node.js + Express
                 Socket.IO
```

---

# 📂 Struktura projektu

```text
live-techniki/
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── docker-compose.yml
├── .env.example
├── .dockerignore
├── .gitignore
└── README.md
```

---

# ⚙️ Wykorzystane technologie

## Frontend

* React
* Vite
* Socket.IO Client

## Backend

* Node.js
* Express
* Socket.IO

## Konteneryzacja

* Docker
* Docker Compose
* Nginx (Alpine)
* Node.js (Alpine)

---

# 🚀 Uruchomienie projektu

## 1. Sklonowanie repozytorium

```bash
git clone https://github.com/yuliiaoliinyk-arch/live-techniki.git
cd live-techniki
```

---

## 2. Konfiguracja środowiska

Projekt wykorzystuje plik `.env`.

Jeżeli plik nie istnieje, należy utworzyć go na podstawie `.env.example`.

Przykładowa zawartość:

```env
FRONTEND_USER_PORT=3000
FRONTEND_ADMIN_PORT=3001
BACKEND_PORT=4000
VITE_SOCKET_URL=http://localhost:4000
```

---

## 3. Budowanie oraz uruchomienie

```bash
docker compose up -d --build
```

---

## 4. Sprawdzenie uruchomionych kontenerów

```bash
docker ps
```

---

## 5. Dostęp do aplikacji

Panel użytkownika:

```text
http://localhost:3000
```

Panel administratora:

```text
http://localhost:3001
```

Backend:

```text
http://localhost:4000
```

---

# 🛑 Zatrzymanie projektu

```bash
docker compose down
```

---

# 📦 Ponowne zbudowanie obrazów

```bash
docker compose up -d --build
```

lub z wyczyszczeniem cache:

```bash
docker compose build --no-cache
docker compose up -d
```

---

# 📊 Funkcjonalności

## Panel administratora

* tworzenie nowej ankiety,
* definiowanie odpowiedzi,
* resetowanie wyników głosowania.

## Panel użytkownika

* odbieranie ankiety w czasie rzeczywistym,
* oddawanie głosu,
* podgląd wyników bez odświeżania strony.

## Backend

* zarządzanie aktywną ankietą,
* obsługa połączeń WebSocket,
* rozsyłanie aktualnych wyników do wszystkich klientów.

---

# 🐳 Konteneryzacja

Projekt wykorzystuje trzy kontenery:

* **Frontend User** – panel użytkownika,
* **Frontend Admin** – panel administratora,
* **Backend** – serwer Node.js z Socket.IO.

Frontend został przygotowany z wykorzystaniem **Docker Multi-Stage Build**:

### Etap 1

* obraz `node:20-alpine`,
* instalacja zależności,
* budowanie aplikacji React.

### Etap 2

* obraz `nginx:alpine`,
* serwowanie statycznych plików aplikacji.

---

# 📉 Optymalizacja

W projekcie zastosowano:

* Docker Multi-Stage Build,
* obrazy `node:20-alpine`,
* obrazy `nginx:alpine`,
* plik `.dockerignore`,
* oddzielenie środowiska budowania od środowiska produkcyjnego.

---

# 🔐 Zmienne środowiskowe

Projekt wykorzystuje pliki:

```text
.env
.env.example
```

Plik `.env` nie jest przechowywany w repozytorium i został dodany do `.gitignore`.

