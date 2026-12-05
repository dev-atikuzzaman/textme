# ফিল্ড মার্কেটিং PWA (Next.js + Tailwind + Supabase)

## ১. Supabase
1. supabase.com এ নতুন প্রজেক্ট খুলুন।
2. SQL Editor এ `supabase/schema.sql` পেস্ট করে Run করুন।
3. Project Settings → API থেকে **Project URL** ও **anon public key** কপি করুন।
4. Authentication → Providers → Email এ "Confirm email" বন্ধ রাখলে সাইন-আপের পরপরই লগইন করা যাবে।

## ২. GitHub
এই ফোল্ডার GitHub এ push করুন (`.env` push হবে না)।

## ৩. Vercel
1. Vercel এ **Add New → Project** → GitHub রিপো Import করুন।
2. **Environment Variables** এ দিন: `NEXT_PUBLIC_SUPABASE_URL` ও `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy চাপুন। মোবাইলে ব্রাউজার মেনু থেকে "Add to Home screen"।

## লোকাল টেস্ট
`cp .env.example .env.local` → মান বসান → `npm install && npm run dev`

## আপডেট (এডিট, অফলাইন, রিপোর্ট)
যদি আগেই `schema.sql` চালিয়ে থাকেন, Supabase SQL Editor-এ শুধু `supabase/update-v2.sql` চালান।

## রোল, ছবি ও Google লগইন
1. Supabase SQL Editor-এ `supabase/update-v3.sql` চালান (প্রথম/সবচেয়ে পুরনো ইউজার অ্যাডমিন হবে)।
2. Google Cloud Console → OAuth client (Web) তৈরি করে Authorized redirect URI দিন: `https://<PROJECT-REF>.supabase.co/auth/v1/callback`
3. Supabase → Authentication → Providers → Google চালু করে Client ID ও Secret বসান।
4. Supabase → Authentication → URL Configuration: Site URL = আপনার Vercel লিংক; Redirect URLs-এ `https://আপনার-অ্যাপ.vercel.app/**` যোগ করুন।

## ভিজিট লগ
Supabase SQL Editor-এ `supabase/update-v4.sql` চালান (শেষের backfill অংশ শুধু একবার)।

## পরবর্তী ভিজিট ও এলাকা ভাগ
Supabase SQL Editor-এ `supabase/update-v5.sql` চালান।

## পুশ নোটিফিকেশন ও GPS
1. Supabase SQL Editor-এ `supabase/update-v6.sql` চালান।
2. কম্পিউটারে `npx web-push generate-vapid-keys` চালিয়ে Public ও Private key নিন।
3. Vercel → Environment Variables:
   - `NEXT_PUBLIC_VAPID_PUBLIC_KEY` = Public key
   - `VAPID_PRIVATE_KEY` = Private key
   - `VAPID_SUBJECT` = `mailto:আপনার-ইমেইল`
   - `SUPABASE_SERVICE_ROLE_KEY` = Supabase → Settings → API → service_role (গোপন, কাউকে দেবেন না)
   - `CRON_SECRET` = যেকোনো লম্বা র‍্যান্ডম লেখা
4. Redeploy করুন। প্রতিদিন সকাল ৮:৩০ (বাংলাদেশ) এ Vercel Cron রিমাইন্ডার পাঠাবে (`vercel.json`)।
5. অ্যাপের হোমে "🔔 রিমাইন্ডার চালু করুন" চাপুন (প্রতিটি ফোনে একবার)।

## অর্ডার, চেক-ইন, টার্গেট
Supabase SQL Editor-এ `supabase/update-v7.sql` চালান।

## ডুপ্লিকেট ও মার্জ
Supabase SQL Editor-এ `supabase/update-v8.sql` চালান।

## থিম, Kalpurush ফন্ট, ঠিকানা ও ম্যাপ সার্চ
Supabase SQL Editor-এ `supabase/update-v9.sql` চালান। থিম বদলাতে হেডারের ইমোজি বাটন চাপুন।
