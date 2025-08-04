## 🔧 Installation

1. **Download the folder from Drive link**

2. **Install dependencies**

Using npm:
```bash
npm install
```

Or using pnpm:
```bash
pnpm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory with the following variables:

```
RESEND_API_KEY=re_YMt826N4_GuPriQEhrkfz5M81VNykFiqY
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_JAc2gl5XKTzuiiIl_qCWmSCjazQwbo4yxmAXEtu1X4qzpXD
NEXTAUTH_URL=http://localhost:3000
NEXT_PUBLIC_STACK_PROJECT_ID=abc1c910-842c-4ae9-b23b-95d4d5f671c9
PGUSER=neondb_owner
POSTGRES_URL_NO_SSL=postgres://neondb_owner:npg_aY7zZGlXs8ne@ep-dark-mountain-ad72vel8-pooler.c-2.us-east-1.aws.neon.tech/neondb
POSTGRES_HOST=ep-dark-mountain-ad72vel8-pooler.c-2.us-east-1.aws.neon.tech
NEXT_PUBLIC_STACK_PUBLISHABLE_CLIENT_KEY=pck_765h5peqw7tj3sd7ws73r7mn6zfgtz19yhdjtjb2q9fqg
NEON_PROJECT_ID=lively-poetry-71830476
POSTGRES_URL=postgres://neondb_owner:npg_aY7zZGlXs8ne@ep-dark-mountain-ad72vel8-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
POSTGRES_PRISMA_URL=postgres://neondb_owner:npg_aY7zZGlXs8ne@ep-dark-mountain-ad72vel8-pooler.c-2.us-east-1.aws.neon.tech/neondb?connect_timeout=15&sslmode=require
DATABASE_URL_UNPOOLED=postgresql://neondb_owner:npg_aY7zZGlXs8ne@ep-dark-mountain-ad72vel8.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
POSTGRES_URL_NON_POOLING=postgres://neondb_owner:npg_aY7zZGlXs8ne@ep-dark-mountain-ad72vel8.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
PGHOST=ep-dark-mountain-ad72vel8-pooler.c-2.us-east-1.aws.neon.tech
POSTGRES_USER=neondb_owner
STACK_SECRET_SERVER_KEY=ssk_31vzv69aa3q5edazjdkv4g2sdq54vj23zgjqtdg6sxbc8
DATABASE_URL=postgres://neondb_owner:npg_aY7zZGlXs8ne@ep-dark-mountain-ad72vel8-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require
POSTGRES_PASSWORD=npg_aY7zZGlXs8ne
POSTGRES_DATABASE=neondb
PGPASSWORD=npg_aY7zZGlXs8ne
PGDATABASE=neondb
PGHOST_UNPOOLED=ep-dark-mountain-ad72vel8.c-2.us-east-1.aws.neon.tech
GMAIL_APP_PASSWORD=jospulpboqidxkxt
GMAIL_USER=kusagra962@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=${GMAIL_USER}
SMTP_PASS=${GMAIL_APP_PASSWORD}
SMTP_FROM=kushagratrivedi962@gmail.com
```

## 🚀 Running the Application

### Development Mode

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Production Build

```bash
npm run build
npm start
# or
pnpm build
pnpm start
```


### Test User Accounts

- **Admin**: admin@pixelforge.com / admin@123
- **Project Lead**: john.lead@pixelforge.com / lead123
- **Developer**: alice.dev@pixelforge.com / dev123