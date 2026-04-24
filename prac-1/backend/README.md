# React Exam Practice API

This is a mock standard backend API created specifically so you can build out a real-world frontend to practice the topics on your exam!

## Getting Started
First, start the backend server:

```bash
cd backend
npm run dev
```

The server will be running at `http://localhost:5000`.

## 📚 How to practice your topics

### 1. `useEffect` & `useState`
Practice fetching data when components mount and storing it in state. We've added an intentional simulated network delay to the API responses so you can practice building beautiful `Loading...` states!

- **Endpoints:** 
  - `GET /api/products` - Returns a list of products.
  - `GET /api/products/:id` - Returns a single product.

### 2. `Routing in React`
Set up `react-router-dom` to build different pages for the app and practice navigation.

- **Routes to build:**
  - `/` (Home page)
  - `/products` (List of products)
  - `/product/:id` (Product details)
  - `/cart` (Shopping cart)
  - `/login` (Login screen)

### 3. `Context API`
Practice creating global state that can be accessed by any component without prop-drilling.

- **Authentication state:** 
  - `POST /api/login` (Body: `{ "username": "student", "password": "123" }`) 
  - `GET /api/profile` (Fetch profile details)
  - Use `Context` to store the logged-in user profile, and show different navigation links depending on auth state.
- **Cart state:**
  - Fetch cart from `GET /api/cart` and keep it synced in your React Context so the cart icon in the Navbar can show the number of items.

### 4. `useCallback`
Practice passing functions down to child components so that they don't unnecessarily re-render.

- **Scenario:** Build a `<ProductCard />` component within the list.
- Pass functions like `handleAddToCart` or `handleOpenDetails` to the child component using `useCallback`.
- Call `POST /api/cart` to add items.

### 5. `useMemo` & `React.memo`
Optimize your app's performance with memoization. The API returns 50 randomly generated mock products.

- **Scenario:** Build a local filter and search bar on the frontend.
- Use `useMemo` to sort and filter your fetched products without re-running expensive loops on every keystroke.
- Wrap your `<ProductCard />` or `<CartItem />` components in `React.memo` so they only re-render if their exact props have changed!

---
Good luck on your dev contest! Let your AI tutor know if you need help starting the frontend folder!
