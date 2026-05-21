# Node Hotel Application

A Node.js based hotel management system built with Express.js and MongoDB. Manages hotel staff and menu items with full CRUD operations.

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose

## Setup

1. Clone the repo
2. Install dependencies

3. Create a `.env` file

4. Run the server

## Endpoints

### Persons
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/person` | Add a person |
| GET | `/person` | Get all persons |
| GET | `/person/:workType` | Get persons by work type |
| PUT | `/person/:id` | Update a person |
| DELETE | `/person/:id` | Delete a person |

### Menu Items
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/menu` | Add a menu item |
| GET | `/menu` | Get all menu items |
| GET | `/menu/:taste` | Get items by taste |
| PUT | `/menu/:id` | Update a menu item |
| DELETE | `/menu/:id` | Delete a menu item |

## Data Models

### Person
| Field | Type |
|-------|------|
| name | String |
| age | Number |
| work | chef / waiter / manager |
| mobile | String |
| email | String (unique) |
| address | String |
| salary | Number |

### Menu Item
| Field | Type |
|-------|------|
| name | String |
| price | Number |
| taste | sweet / spicy / sour |
| is_drink | Boolean |
| ingredients | Array |
| num_sales | Number |
