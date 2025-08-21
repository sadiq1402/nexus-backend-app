# **Nexus Backend** 🌌

_The complete backend service for the Nexus social media platform._

## **Table of Contents**

-   [Features](#features)
-   [Tech Stack](#tech-stack)
-   [Installation](#installation)
-   [Configuration](#configuration)
-   [Running the Server](#running-the-server)
-   [API Endpoints](#api-endpoints)
-   [Database Schema](#database-schema)
-   [Contributing](#contributing)
-   [License](#license)

## **Features**

-   **User Authentication**: Secure user registration and login using JSON Web Tokens (JWT).
-   **User Profiles**: Users can create and update their profiles.
-   **Post Management**: Full CRUD (Create, Read, Update, Delete) functionality for posts.
-   **Social Features**: Users can follow/unfollow each other, and like posts and comments.
-   **Search**: Search for users by their name.
-   **Scalable Architecture**: Built with a modular and scalable architecture using Express.js.

## **Tech Stack**

-   **Backend**: Node.js, Express.js
-   **Database**: PostgreSQL with Prisma ORM
-   **Authentication**: JSON Web Tokens (JWT)
-   **API**: RESTful API

## **Installation**

1.  Clone the repository:
    ```sh
    git clone [https://github.com/yourusername/Nexus-backend.git](https://github.com/yourusername/Nexus-backend.git)
    ```
2.  Navigate to the project directory:
    ```sh
    cd Nexus-backend
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```
4.  Set up your PostgreSQL database and add the connection URL to your `.env` file.
5.  Run the database migrations:
    ```sh
    npx prisma migrate dev
    ```

## **Configuration**

Create a `.env` file in the root of your project and add the following environment variables:

```env
DATABASE_URL="your_postgresql_database_url"
JWT_SECRET="your_jwt_secret"