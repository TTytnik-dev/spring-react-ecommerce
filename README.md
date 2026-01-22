# MyShop - Semester Project

## 1. Complex Business Operation (Checkout)
The client application implements a complex business operation: **Order Checkout**. This process is initiated by the user in the frontend application and processed by the backend transactionally.

**Workflow:**
1.  **Selection:** The user adds products to the cart and proceeds to checkout.
2.  **Input:** The user fills in shipping details (address, contact info).
3.  **Processing (Transactional):**
    * The system validates the input data (DTO validation).
    * The system iterates through order items.
    * **Stock Update:** For each item, the system checks availability and decrements the `purchaseCount` (simulating stock reduction) in the `products` table.
    * **Persistence:** The `Order` entity is saved, cascading to all `OrderItem` entities.
    * **Calculation:** The total price is calculated on the server side to ensure security.
4.  **Notification:** Upon successful commit, an asynchronous confirmation email is sent to the user using `JavaMailSender`.

## 2. Data Model
The application uses a relational database (PostgreSQL) with the following entities and relationships:

* **User**: Represents a registered customer.
* **Product**: Represents items available for purchase.
* **Order**: Represents a transaction.
* **OrderItem**: Join entity resolving the relationship between Order and Product (with quantity and snapshot price).
* **Review**: User feedback on products.

### Relationships (ERD)
* **User (1:N) Orders**: One user can place multiple orders.
* **User (1:N) Reviews**: One user can write multiple reviews.
* **Product (1:N) Reviews**: One product can have multiple reviews.
* **Order (1:N) OrderItems**: An order consists of multiple items.
* **Product (1:N) OrderItems**: A product can appear in multiple order items (M:N relationship between Order and Product resolved via OrderItem).

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ REVIEWS : writes
    PRODUCTS ||--o{ REVIEWS : has
    PRODUCTS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ ORDER_ITEMS : includes

    USERS {
        Long id
        String email
        String role
    }
    PRODUCTS {
        Long id
        String name
        Double price
        Integer purchaseCount
    }
    ORDERS {
        Long id
        Double totalPrice
        String status
        LocalDateTime date
    }
    ORDER_ITEMS {
        Long id
        Integer quantity
        Double price
    }
    REVIEWS {
        Long id
        Integer rating
        String text
    }
```

## 3. Complex Query (JPQL)

To analyze user value, the application implements a custom JPQL query that goes beyond standard CRUD operations. It calculates the total amount of money spent by a specific user across all their orders.

Location: src/main/java/com/myshop/repository/OrderRepository.java

Implementation:
Java

@Query("SELECT SUM(o.totalPrice) FROM Order o WHERE o.userEmail = :email")
Double calculateTotalSpentByUser(@Param("email") String email);

## 4. Technology Stack

    Backend: Java 17, Spring Boot (Web, Data JPA, Security, Mail), PostgreSQL, Gradle.

    Frontend: React.js.

    Documentation: Swagger/OpenAPI (available at /swagger-ui.html).

    Testing: JUnit 5, Mockito, Spring Boot Test (Unit, Integration, Slice tests).