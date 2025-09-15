const fs = require('fs');
const path = require('path');

const envContent = `# Database
DATABASE_URL="postgresql://postgres:password@localhost:5432/greenledger"

# Authentication
NEXTAUTH_SECRET="your-nextauth-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Supabase (placeholder values - replace with your actual Supabase credentials)
NEXT_PUBLIC_SUPABASE_URL="https://your-project.supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-key"

# Stripe (placeholder values - replace with your actual Stripe credentials)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-publishable-key"
STRIPE_SECRET_KEY="sk_test_your-stripe-secret-key"
STRIPE_WEBHOOK_SECRET="whsec_your-stripe-webhook-secret"
STRIPE_PRO_PRICE_ID="price_pro_monthly"
STRIPE_ENTERPRISE_PRICE_ID="price_enterprise_monthly"

# Pricing Plans (in cents)
PRICE_PRO_MONTHLY=1000
PRICE_ENTERPRISE_MONTHLY=50000
`;

const envPath = path.join(__dirname, '.env.local');

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Created .env.local file with placeholder values');
  console.log('📝 Please update the environment variables with your actual credentials');
} else {
  console.log('⚠️  .env.local already exists');
}

console.log('\n🚀 You can now run: npm run dev');
