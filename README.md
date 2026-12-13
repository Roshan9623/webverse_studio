# WebVerse Studio — Website Marketplace (Next.js)

Anime-style premium website jahan aap apni websites **Buy / Rent** ke liye dikha sakte ho.
Frontend + backend dono **JavaScript (Next.js)** me hain, isliye Vercel pe free host ho jati hai.

## Kya kya hai

**Public website**
- Anime / neon-glass design, sakura animation, mobile friendly
- Home: hero, featured websites, services, process, reviews, FAQ, enquiry form
- `/websites` — search, category filter, Buy/Rent filter, price sorting
- `/websites/<slug>` — details, features, gallery, **Buy / Rent on WhatsApp** buttons, live demo
- 6 policies: Privacy, Terms, Refund, Rental, Payment & Delivery, Support (`/policies`)
- Floating WhatsApp button (number: 9315122793) har page pe
- Enquiry form → admin ke Leads me save hota hai

**Admin panel — `/admin`**
- Dashboard (views, WhatsApp clicks, new leads, top websites)
- Websites: add / edit / duplicate / delete / show-hide / featured / sold / order change, image upload
- Pricing: buy price, purana price (discount % auto), rent price + period
- Categories, Services, Process steps, FAQ, Testimonials
- Policies editor (add / edit / hide)
- Settings: brand, WhatsApp number, theme colors, hero text, announcement bar, WhatsApp message templates, social links, SEO
- Leads: status (new/contacted/closed), WhatsApp reply, CSV export
- **Storage**: kitna storage use hua / kitna bacha, har uploaded image ki size, kaun si website me lagi hai, aur bade ya unused images delete karne ka option
- Backup export / import, reset

> Admin me changes ke baad upar **💾 Save Changes** dabana zaroori hai.

---

## Vercel pe deploy (free) — step by step

### 1. Code GitHub pe daalo
1. github.com pe naya repository banao (private bhi chalega).
2. Is folder ki saari files upload karo (`node_modules` aur `.data` nahi).

### 2. Vercel pe import karo
1. vercel.com → **Add New → Project** → apni GitHub repo select karo.
2. Framework **Next.js** apne aap detect hoga. **Deploy** abhi mat dabao — pehle step 3 karo.

### 3. Environment Variables (Settings → Environment Variables)
| Name | Value |
|---|---|
| `ADMIN_PASSWORD` | apna strong password (admin login ke liye) |
| `ADMIN_SECRET` | koi bhi lamba random text (30+ characters) |
| `STORAGE_LIMIT_MB` | (optional) Storage tab me dikhne wali limit. Default 256 (Upstash free). Plan alag ho to yahan badlo |

### 4. Database connect karo (zaroori!)
Vercel ka file system read-only hota hai, isliye admin panel ke changes save karne ke liye database chahiye.
1. Vercel project → **Storage** tab → **Create / Connect Database** → **Upstash Redis** (free plan) choose karo.
2. Project se connect karo. Vercel `KV_REST_API_URL` aur `KV_REST_API_TOKEN` apne aap daal dega.
3. Ab **Deployments → Redeploy** karo (ya pehli baar Deploy dabao).

### 5. Use karo
- Website: `https://your-project.vercel.app`
- Admin: `https://your-project.vercel.app/admin`

Agar admin me "Database connect nahi hai" ka warning dikhe to step 4 dobara check karo.

---

## Local pe chalana (optional)
```bash
npm install
npm run dev
```
- Site: http://localhost:3000 — Admin: http://localhost:3000/admin
- Local me `ADMIN_PASSWORD` set na ho to password `admin123` chalta hai (sirf development me).
- Local data `.data/store.json` me save hota hai.

## Customize kaise karein
- **Sab content** (naam, number, prices, policies, colors) admin panel se badlo.
- Optional: `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` env var daalo to WhatsApp messages me custom domain ka link jayega.
- Policies me `{{brand}}`, `{{whatsapp}}`, `{{email}}` variables apne aap fill hote hain.

## Zaroori notes
- Policies **template** hain. Apne business ke hisaab se padh ke edit karo; zarurat ho to kisi legal advisor se check karwa lo.
- Testimonials me sample reviews diye gaye hain — launch se pehle inhe **apne asli customers ke reviews se replace karo ya delete kar do**.
- Sample websites (Anime Merch Store, etc.) demo ke liye hain — apni websites add karke inhe delete kar do.
- Images: upload ki gayi images database me save hoti hain (chhoti rakho). Bahut saari badi images ke liye Imgur / Cloudinary ka link paste karna behtar hai.





<!-- # WebVerse Studio — Website Marketplace (Next.js)

Anime-style premium website jahan aap apni websites **Buy / Rent** ke liye dikha sakte ho.
Frontend + backend dono **JavaScript (Next.js)** me hain, isliye Vercel pe free host ho jati hai.

## Kya kya hai

**Public website**
- Anime / neon-glass design, sakura animation, mobile friendly
- Home: hero, featured websites, services, process, reviews, FAQ, enquiry form
- `/websites` — search, category filter, Buy/Rent filter, price sorting
- `/websites/<slug>` — details, features, gallery, **Buy / Rent on WhatsApp** buttons, live demo
- 6 policies: Privacy, Terms, Refund, Rental, Payment & Delivery, Support (`/policies`)
- Floating WhatsApp button (number: 9315122793) har page pe
- Enquiry form → admin ke Leads me save hota hai

**Admin panel — `/admin`**
- Dashboard (views, WhatsApp clicks, new leads, top websites)
- Websites: add / edit / duplicate / delete / show-hide / featured / sold / order change, image upload
- Pricing: buy price, purana price (discount % auto), rent price + period
- Categories, Services, Process steps, FAQ, Testimonials
- Policies editor (add / edit / hide)
- Settings: brand, WhatsApp number, theme colors, hero text, announcement bar, WhatsApp message templates, social links, SEO
- Leads: status (new/contacted/closed), WhatsApp reply, CSV export
- Backup export / import, reset

> Admin me changes ke baad upar **💾 Save Changes** dabana zaroori hai.

---

## Vercel pe deploy (free) — step by step

### 1. Code GitHub pe daalo
1. github.com pe naya repository banao (private bhi chalega).
2. Is folder ki saari files upload karo (`node_modules` aur `.data` nahi).

### 2. Vercel pe import karo
1. vercel.com → **Add New → Project** → apni GitHub repo select karo.
2. Framework **Next.js** apne aap detect hoga. **Deploy** abhi mat dabao — pehle step 3 karo.

### 3. Environment Variables (Settings → Environment Variables)
| Name | Value |
|---|---|
| `ADMIN_PASSWORD` | apna strong password (admin login ke liye) |
| `ADMIN_SECRET` | koi bhi lamba random text (30+ characters) |

### 4. Database connect karo (zaroori!)
Vercel ka file system read-only hota hai, isliye admin panel ke changes save karne ke liye database chahiye.
1. Vercel project → **Storage** tab → **Create / Connect Database** → **Upstash Redis** (free plan) choose karo.
2. Project se connect karo. Vercel `KV_REST_API_URL` aur `KV_REST_API_TOKEN` apne aap daal dega.
3. Ab **Deployments → Redeploy** karo (ya pehli baar Deploy dabao).

### 5. Use karo
- Website: `https://your-project.vercel.app`
- Admin: `https://your-project.vercel.app/admin`

Agar admin me "Database connect nahi hai" ka warning dikhe to step 4 dobara check karo.

---

## Local pe chalana (optional)
```bash
npm install
npm run dev
```
- Site: http://localhost:3000 — Admin: http://localhost:3000/admin
- Local me `ADMIN_PASSWORD` set na ho to password `admin123` chalta hai (sirf development me).
- Local data `.data/store.json` me save hota hai.

## Customize kaise karein
- **Sab content** (naam, number, prices, policies, colors) admin panel se badlo.
- Optional: `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` env var daalo to WhatsApp messages me custom domain ka link jayega.
- Policies me `{{brand}}`, `{{whatsapp}}`, `{{email}}` variables apne aap fill hote hain.

## Zaroori notes
- Policies **template** hain. Apne business ke hisaab se padh ke edit karo; zarurat ho to kisi legal advisor se check karwa lo.
- Testimonials me sample reviews diye gaye hain — launch se pehle inhe **apne asli customers ke reviews se replace karo ya delete kar do**.
- Sample websites (Anime Merch Store, etc.) demo ke liye hain — apni websites add karke inhe delete kar do.
- Images: upload ki gayi images database me save hoti hain (chhoti rakho). Bahut saari badi images ke liye Imgur / Cloudinary ka link paste karna behtar hai. -->
