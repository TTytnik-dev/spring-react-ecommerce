Markdown

# 🛡️ SafeGuard Store - Full-Stack E-Commerce Platform

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)

A comprehensive, responsive full-stack e-commerce application designed for selling self-defense products. This project demonstrates a solid understanding of backend architecture, secure user authentication, transactional database operations, and modern frontend development.

## 📸 Screenshots
![Homepage](docs/homepage.png)
![Catalog](docs/catalog.png)
![Checkout](docs/checkout.png)
![Profile](docs/profile.png)
## 🚀 Key Features

* **Secure Authentication:** User registration and login using encrypted passwords (`BCrypt`), role-based access control (User/Admin), and a secure token-based password reset flow.
* **Complex Checkout Logic:** Transactional (`@Transactional`) order processing that validates stock, creates point-in-time order snapshots (prices/items), and calculates totals server-side to prevent client-side manipulation.
* **Asynchronous Notifications:** Background email processing (`@Async`) for registration welcomes and order confirmations using `JavaMailSender` (tested with MailHog).
* **Product Management:** Full CRUD operations for products, including image uploads (stored locally with DB pathing) and automated "Top 3 Popular Products" calculation based on purchase history.
* **Customer Reviews:** Users can leave ratings and reviews, which dynamically update the product's overall average rating.

## 🛠️ Technology Stack

**Backend:**
* **Core:** Java 17, Spring Boot 3
* **Data Access:** Spring Data JPA, Hibernate, PostgreSQL
* **Security:** Spring Security, BCrypt
* **Architecture:** 3-Tier (Controller, Service, Repository), DTO Pattern, REST API

**Frontend:**
* **Core:** React.js, React Router
* **State Management:** React Context API (AuthContext, CartContext)
* **Styling:** Custom CSS

**Testing Strategy (Robust Coverage):**
* **Unit Tests:** Business logic validation using `JUnit 5` and `Mockito`.
* **Slice Tests:** API endpoint verification using `@WebMvcTest` and `MockMvc` (including CSRF configuration).
* **Integration Tests:** Custom JPQL queries and database layer testing using `@DataJpaTest` with an in-memory `H2` database.
* **E2E Tests:** Full context loading with `TestRestTemplate`.

## 🏗️ Data Model & Architecture

The application implements a relational database schema resolving Many-to-Many relationships (e.g., Orders to Products via OrderItems) to maintain historical price integrity.

```mermaid
erDiagram
    USERS ||--o{ ORDERS : "places"
    USERS ||--o{ REVIEWS : "writes"
    PRODUCTS ||--o{ REVIEWS : "has"
    PRODUCTS ||--o{ ORDER_ITEMS : "contains"
    ORDERS ||--o{ ORDER_ITEMS : "includes"

    USERS {
        int id
        string email
        string role
    }
    PRODUCTS {
        int id
        string name
        float price
        int purchaseCount
    }
    ORDERS {
        int id
        float totalPrice
        string status
        string created_at
    }
    ORDER_ITEMS {
        int id
        int quantity
        float price
    }
    REVIEWS {
        int id
        int rating
        string text
    }