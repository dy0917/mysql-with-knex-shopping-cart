# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Stripe sandbox setup

This project includes a Stripe checkout flow for testing payments locally.

### 1. Stripe account and test mode
- Create or sign in to a Stripe account.
- Make sure you are in Stripe Test mode.
- Copy your test secret key from Developers -> API keys. It should start with `sk_test_`.

### 2. Environment variables
In the API environment file, add:

```env
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
CLIENT_URL=http://localhost:5173
```

In the frontend environment file, add:

```env
VITE_API_BASE_URL=http://localhost:3000
```

### 3. Local webhook testing with Stripe CLI
Stripe cannot reach localhost directly, so use the Stripe CLI for local webhook testing.

```bash
stripe login
stripe listen --forward-to localhost:3000/api/payments/webhook
```

The CLI will print a webhook signing secret. Use that value for `STRIPE_WEBHOOK_SECRET`.

### 4. Stripe Dashboard webhook configuration
In Stripe Dashboard:
- Go to Developers -> Webhooks.
- Add a new endpoint with URL:
  `http://localhost:3000/api/payments/webhook`
- Select the event:
  `checkout.session.completed`
- Use the signing secret returned by the CLI.

### 5. Test payment card
Use this Stripe test card during checkout:
- Card number: `4242 4242 4242 4242`
- Expiry: any future date
- CVC: any 3 digits

### 6. How payments are saved
When a user clicks Checkout, the frontend calls the API endpoint `/api/payments/checkout`.
Stripe then redirects the user to the hosted checkout page. After the payment succeeds, Stripe sends a webhook event to `/api/payments/webhook`, and the backend saves the payment record in the database.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
