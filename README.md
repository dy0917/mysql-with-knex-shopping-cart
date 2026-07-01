# How to set up the project

1. Run `npm i` to install all packages for all projects.
2. Navigate to the API folder and run `docker compose -f .\compose.mysql.yml up -d`.
3. Navigate to the API folder and run `npx knex migrate:latest`.
4. Navigate to every project folder and run `npm run dev` to start the project.

User is not created yet; a user needs to be created before checkout.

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
