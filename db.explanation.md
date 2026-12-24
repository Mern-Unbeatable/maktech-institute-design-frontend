# Database Explanation — Connections & Column Reasons

> Companion to [`db.md`](./db.md).  
> Ekhane **kon model kar sathe connected** + **protiti column keno lekha** — plain language e.

---

## 0. Common columns (almost every table)

| Column | Keno |
| :--- | :--- |
| `id` (uuid) | Stable primary key; mock string ID er jaigay production-safe |
| `created_at` | Audit / sorting (“kobe create”) |
| `updated_at` | Last change track |
| `deleted_at` | Soft delete — UI theke hide, data history thake |

**Money columns (`*_minor`):** Shob hisab **Bangladeshi Taka (BDT)** only. Float error avoid korte integer **paisa** (`bigint`). UI te `৳8,000` = `800000` paisa. **USD / dollar / `currency` column nai** — multi-currency support dorkar nai.

**`jsonb` `{en, bn}`:** Site bilingual (`next-intl`); ek column e duita locale, alada `_en`/`_bn` column explosion chara.

---

## 1. Connection map (short)

```
users
 ├── user_credentials          (1:1 login secret)
 ├── user_profiles              (1:1 extra profile)
 ├── moderators → moderator_permissions
 ├── affiliate_accounts → affiliate_commissions
 │                      → payout_requests
 ├── payout_accounts → payout_requests
 ├── enrollments → lesson_progress
 │              → quiz_attempts
 │              → assignment_submissions
 ├── carts → cart_items → (courses | products)   [guest session_token OR user_id; merge on login]
 ├── orders → order_items → (courses | products)  [login required; from selected cart_items]
 │        → payments
 │        → promo_redemptions
 │        → affiliate_commissions
 ├── certificates
 ├── community_posts → comments / reactions / attachments
 ├── chat_participants → chat_messages
 ├── ai_conversations → ai_messages
 └── notifications

categories (parent)
    └── categories (subcategory via parent_id)
            └── courses → course_modules → lessons
                       → course_instructors → users
                       → upsell_offers (offer_course / trigger_course)
                       → enrollments
                       → promo_code_courses ← promo_codes
                       → class_sessions
                       → certificates

promo_codes → promo_code_courses
            → orders / promo_redemptions
            → affiliate_accounts
            → categories (applicable root or sub)

upsell_offers → categories (trigger root or sub) OR courses (trigger)
              → courses (offer)
              → orders (jodi accept)

products → order_items (ebook line)

lessons → quizzes → questions → options
       → assignments → assignment_submissions
```

### Cart tables **ase** — keno?

Ager assumption (client-only cart) **galat** ei product rules er against:

1. Cart e 5 course thakleo user **select** kore koyta kinbe → DB te `cart_items.is_selected` dorkar.
2. **Purchase / checkout = login mandatory** → guest order nai.
3. Without login cart e add kora jay; login e **guest cart merge** → durable `carts` + `session_token` chara merge reliable hoy na (device/refresh e hariye jabe).

Tai: `carts` + `cart_items` source of truth; `CartContext` UI cache matro.

---

## 2. Identity models

### `users` ↔ connected to almost everything
**Role:** Platform er manush (student/instructor/affiliate/admin).

| Column | Keno |
| :--- | :--- |
| `email` | Login + unique identity (`AuthUserDto.email`) |
| `role` | Kon dashboard / permission (`UserRole`) |
| `status` | Suspend / disable (admin affiliate/instructor status er parallel) |
| `full_name` | UI te name show |
| `phone` | Checkout, profile, admin tables |
| `avatar_url` | Profile / community / instructor card |
| `headline` | Login demo / profile tagline |
| `email_verified_at` | Future verify flow |
| `joined_at` | “Joined” label admin/affiliate details |

**Connections:** `enrollments`, `orders`, `certificates`, `notifications`, `affiliate_accounts`, `course_instructors`, community/chat — shob `user_id` diye.

---

### `user_credentials` → `users` (1:1)
**Keno alada table?** Password hash user row theke separate — security boundary; profile read korle hash expose hoy na.

| Column | Keno |
| :--- | :--- |
| `user_id` | Owner FK |
| `password_hash` | argon2/bcrypt only — never plaintext (demo passwords UI only) |
| `password_changed_at` | Force re-login / security audit |

---

### `user_profiles` → `users` (1:1)
**Keno alada?** Core identity chhoto rakha; role-specific extras grow korte `meta` jsonb.

| Column | Keno |
| :--- | :--- |
| `title` | Instructor title (admin instructor details) |
| `address` | Instructor application / requests |
| `speciality` | Instructor request filter |
| `locale` | Preferred `en`/`bn` |
| `meta` | Future fields without migration every time |

---

### `moderators` → `users`  
### `moderator_permissions` → `moderators`
**UI:** Admin Role & Permission.

| Column | Keno |
| :--- | :--- |
| `user_id` | Moderator o ekjon user |
| `status` | Active/disabled toggle |
| `invited_by` | Ke invite koreche (invite card) |
| `access_id` | Checkbox permissions (`overview`, `messages`, …) — M2M permission list |

---

## 3. Catalog models

### `categories` → self (`parent_id`) + `courses`, `upsell_offers`, `promo_codes`
**UI:** Admin Categories, mega-menu, filters, upsell/promo scope.  
**Hierarchy:** ek table e category + subcategory (`parent_id`).

| Column | Keno |
| :--- | :--- |
| `parent_id` | NULL = main category; set = subcategory (e.g. SAE → Electrical) |
| `key` | Stable id (`digital-marketing`, `sae`, `sae-electrical`) — upsell/filter match |
| `name` | Display en/bn |
| `icon` | Mega-menu (usually root) |
| `sort_order` | Same parent er vitore order |
| `is_active` | Hide without delete |

**Example:** `sae` (parent) → `sae-electrical` / `sae-electronics` (sub). Course `category_id` prefer **sub** (leaf). Upsell trigger root hole subtree er shob course match.

---

### `courses` → `categories` (usually subcategory), modules, enrollments, orders, upsell, certificates…
**UI:** `/courses`, admin course CRUD, cart line.

| Column | Keno |
| :--- | :--- |
| `category_id` | Prefer **subcategory**; filter + upsell (leaf or via parent tree) |
| `slug` | URL `/courses/...` |
| `title` / `description` | Card + PDP copy |
| `thumbnail_url` | Cards / cart / upsell image |
| `course_type` | live / recorded / offline / free — filters + **type badge derive** (UI: কোর্সের ধরন) |
| `status` | draft/upcoming/active… — admin course status (list filter; usually **not** a card badge) |
| `price_minor` / `original_price_minor` | Sale vs strike; **discount % chip derive** jodi original > price |
| `seats_total` / `seats_available` | “Seats left” UI |
| `start_at` / `schedule_time` | Live course schedule |
| `video_preview_url` | PDP preview |
| `certificate_included` / `lifetime_access` | Feature flags on card/PDP |
| `batch_label` | Optional **batch pill** (“Batch 01”) — PDP `CourseDetailsHero.batchLabel`; NULL = hide |
| `learning_outcomes` / `about_paragraphs` / `sticky_checklist` | PDP sections |
| `published_at` | Go-live time |

**Card/PDP chips kotha theke ashe:**

| Chip | Source |
| :--- | :--- |
| Live / Recorded / Offline / Free | **`course_type`** → i18n (store noi) |
| Discount % | **`price` vs `original_price`** calculate |
| Batch 01 / ব্যাচ … | **`batch_label`** (manual; mainly batch er jonno) |

---

### `course_instructors` → `courses` + `users`
**Keno junction?** Ek course e multiple instructor (carousel); ek instructor e multiple course.

| Column | Keno |
| :--- | :--- |
| `sort_order` | Carousel order |
| `is_lead` | Certificate “lead instructor” |

---

### `course_modules` → `courses`  
### `lessons` → `course_modules`
**UI:** Student learning accordion, instructor module builder.

| Module columns | Keno |
| :--- | :--- |
| `number` / `title` / `sort_order` | “Module 01” UI |
| Lesson `type` | live/recording/quiz/assignment… — different actions |
| `duration_seconds` | Video length |
| `video_url` / `poster_url` | Classroom player |
| `content` jsonb | Text instructions / resource meta |
| `live_starts_at` | Join live timing |
| `resource_urls` | Download/view links |
| `is_published` | Draft lesson hide |

---

### `course_tools` / `course_reviews` → `courses`
PDP “tools you learn” + review list. Review te optional `user_id` — logged-in reviewer.

---

## 4. Commerce models

### `carts` → `users` (optional) + `cart_items`
### `cart_items` → `carts` + `courses` / `products`

**UI rules:** multi-item cart, partial select checkout, guest→login merge.

| Column | Keno |
| :--- | :--- |
| `user_id` | Logged-in user er cart (UNIQUE — ekjon er ekta open cart) |
| `session_token` | Login er age anonymous cart (cookie); merge er por retire |
| `merged_into_cart_id` | Guest cart close — audit / no double-merge |
| `item_type` + `course_id` / `product_id` | Ki add hoyeche |
| `quantity` | Ebooks; courses usually 1 |
| `is_selected` | Checkout e ei line kinbe kina (5 thakle 2 select possible) |
| `added_at` | Order / UX |

**Merge:** guest lines → user cart; duplicate course/product hole ek line; `is_selected` OR logic.  
**Checkout:** selected lines only → `orders` (user must be logged in) → selected lines delete/clear.

### `promo_codes` → `categories`, `users` (owner), `promo_code_courses`, `orders`, `affiliate_accounts`
**UI:** Admin Promo Codes, instructor affiliate promo, checkout coupon.

| Column | Keno |
| :--- | :--- |
| `code` | Student type kore (`SAVE10`) |
| `name` | Admin display name (“Save 100”) |
| `discount_type` / `discount_value` / `discount_minor` | % vs fixed taka |
| `status` | active/disabled/expired |
| `expires_at` | Expiry filter |
| `applicable_category_id` | Category **or** subcategory scoped promo |
| `owner_user_id` | Instructor/affiliate nijer promo |
| `affiliate_discount_percent` / `affiliate_commission_percent` | Admin affiliate detail sliders |

### `promo_code_courses` → `promo_codes` + `courses`
Many-to-many: “ei promo shudhu ei course gulate”.

---

### `upsell_offers` → `categories` OR `courses` (trigger) + `courses` (offer) → `orders`
**UI:** Admin Upsell Offers + CheckoutUpsellModal.

| Column | Keno |
| :--- | :--- |
| `trigger_type` | Category cart vs specific course cart |
| `trigger_category_id` | Root ba sub category — “ei category/sub er cart hole…” |
| `trigger_course_id` | “Ei course kinle…” |
| `offer_course_id` | Bonus course je special price e |
| `description` / `features` | Modal copy |
| `original_price_minor` / `discounted_price_minor` | Strike + offer price |
| `status` | Admin enable/disable (disabled checkout e ashe na) |

---

### `orders` → `users`, `promo_codes`, `affiliate_accounts`, `upsell_offers` → `order_items`, `payments`
**UI:** Checkout submit — **login required**.

| Column | Keno |
| :--- | :--- |
| `order_number` | Human id (`MAK-123456`) |
| `user_id` NOT NULL | Without login purchase bandho |
| `buyer_*` | Form/profile snapshot (invoice e freeze) |
| `status` | pending → paid / failed |
| `subtotal_minor` / `discount_minor` / `total_minor` | Order summary math |
| `promo_code_id` | Applied coupon |
| `affiliate_account_id` | Referral attribution |
| `upsell_offer_id` | Upsell accept hole track |
| `placed_at` | Admin/book-order time |

### `order_items` → `orders` + (`courses` \| `products`)
| Column | Keno |
| :--- | :--- |
| `item_type` | course / product / upsell_course — analytics split |
| `course_id` / `product_id` | FK to catalog |
| `title_snapshot` | Price/title change holeo old invoice thik thake |
| `unit_price_minor` / `original_price_minor` | Line totals |
| `quantity` | Ebooks usually 1; future multi |

### `payments` → `orders` (1:1)
| Column | Keno |
| :--- | :--- |
| `method` / `provider` | Card vs bKash/Nagad grid |
| `amount_minor` | Paid amount |
| `provider_txn_id` | Gateway reconcile |
| `status` / `paid_at` | Success timing |
| `raw_payload` | Debug / dispute (admin only) |

### `promo_redemptions` → `promo_codes` + `orders` + `users`
Keno alada? Analytics “koto bar use, koto discount” — order update holeo history thake.

---

## 5. Store

### `products` → `order_items`
**UI:** `/store`, admin ebook store.

| Column | Keno |
| :--- | :--- |
| `slug` | `/store/[slug]` |
| `title` / `description` / `subtitle` | Listing + detail |
| `category` / `author` | Filters + book meta |
| `thumbnail_url` / `gallery` | Hero + gallery |
| `price_minor` / `original_price_minor` | Pricing |
| `status` | draft/published (admin) |
| `pages` / `is_bestseller` | Specs + badge |
| `specifications` / `why_this_book` / `what_youll_learn` | Book detail sections |
| `published_at` | Sort / “new” |

**Note:** Alada `product_orders` optional; prefer same `orders` so revenue KPIs ek query te.

---

## 6. Learning

### `enrollments` → `users` + `courses` + optional `order_items`
**UI:** My Courses, admin students, progress %.

| Column | Keno |
| :--- | :--- |
| `order_item_id` | Paid enrollment proof |
| `status` | active/completed/dropped/refunded |
| `progress_percent` / `attendance_percent` | Admin student table |
| `enrolled_at` | Roster date |
| UNIQUE(user, course) | Double enroll prevent |

### `lesson_progress` → `enrollments` + `lessons`
Watch page resume + completion ticks.

### `quizzes` → `lessons`  
### `quiz_questions` → `quizzes`  
### `quiz_options` → `quiz_questions`  
### `quiz_attempts` → `enrollments` + `quizzes`
Instructor create quiz + student take quiz. `is_correct` option e; attempt e `answers` jsonb + score.

### `assignments` → `lessons`  
### `assignment_submissions` → `enrollments` + `assignments`
Brief, due, points; submission files + `evaluation_status` / score / feedback (student assignment UI + instructor exams).

---

## 7. Affiliate & payouts

### `affiliate_accounts` → `users` + `promo_codes` → commissions, payouts
**UI:** Admin affiliates, affiliate overview KPIs.

| Column | Keno |
| :--- | :--- |
| `promo_code_id` | Tar shareable code |
| `discount_percent` | Buyer discount |
| `commission_percent` | Affiliate cut |
| `status` | new/active/suspended |
| `total_earnings_minor` / `available_minor` / `pending_minor` / `withdrawn_minor` | Payments & Earnings KPI cards (fast read; ledger theke sync) |

### `affiliate_commissions` → `affiliate_accounts` + `orders` / `order_items` + `courses` + student `users`
**UI:** Purchases & Commissions table.

| Column | Keno |
| :--- | :--- |
| `order_id` / `order_item_id` | Source sale |
| `student_user_id` | “Student name” column |
| `course_id` / `course_price_minor` / `discount_percent` | Table columns |
| `commission_minor` | Earned amount |
| `status` | pending → paid |
| `earned_at` | Sort/filter |

### `payout_accounts` → `users` → used by `payout_requests`
Withdraw modal e bKash/Nagad number save.

| Column | Keno |
| :--- | :--- |
| `provider` | bkash/nagad glyph |
| `account_number` | Full number DB; UI mask |
| `is_default` | Prefill |

### `payout_requests` → `users` + `payout_accounts` + optional `affiliate_accounts`
**UI:** Affiliate withdraw history + admin Payouts + instructor earnings withdraw.

| Column | Keno |
| :--- | :--- |
| `role` | Instructor vs affiliate filter |
| `amount_minor` | Requested amount (BDT paisa) |
| `status` | pending/approved/paid/rejected |
| `requested_at` / `resolved_at` | Timeline |
| `admin_note` | Reject reason |

### `instructor_earnings_ledger` → `users` + `courses` + `order_items`
Append-only: earnings chart bar per course/period — history rewrite hoy na.

---

## 8. Instructor ops

### `class_sessions` → `courses` + `users` (instructor)
Classes calendar: time range, meeting link, color theme.

### `assessment_submissions` → polymorphic → `quiz_attempts` / `assignment_submissions`
Exams page ek list e quiz+assignment — `source_type` + `source_id` diye link.

---

## 9. Community / Chat / AI

### `community_posts` → `users`  
### `community_comments` → `posts` (+ parent for replies)  
### `community_reactions` → `posts`/`comments` + `users`  
### `community_attachments` → `posts`

| Idea | Keno |
| :--- | :--- |
| `post_type` | question/post/update filters |
| `category` | Community category chips |
| counts / likes | Feed cards; reaction table truth, counts cache optional |

### `chat_conversations` → `chat_participants` → `users`  
### `chat_messages` → conversation + sender `users`
Direct + group messaging.

### `ai_conversations` → `users`  
### `ai_messages` → conversation (`role` user/assistant)
Mak AI history.

---

## 10. Certificates

### `certificates` → `users` + `courses` + optional `enrollments`
**UI:** Student certificates + `/certificate/verify`.

| Column | Keno |
| :--- | :--- |
| `certificate_code` | Public search id |
| `*_snapshot` fields | Course/student rename holeo credential same thake |
| `credential_hash` | Tamper check |
| `issue_date` / `expiry_date` | Validity |
| `grade` / `accreditation` | Verify result card |
| `image_url` / `pdf_url` | Download / preview |
| `status` | verified/revoked/expired/pending |

---

## 11. Support / Notifications

### `help_requests` (standalone → later assign `user_id`)
Contact/help form → admin Help Center status workflow.

### `faq_items`
Public Help + admin FAQ; `category_key` diye accordion groups.

### `instructor_applications`
Marketing “become instructor” → admin Instructor Requests (`name/phone/email/address/speciality`).

### SAE — **alada table nai**; hierarchy te fit
`/sae-admission` ekhon design. Pore: `categories` e parent `sae` + subcategories, then normal `courses` (`course_type` live/recorded/…) — `enrollments` / `orders` reuse.

### `notifications` → `users`
Shared notification feed; `category`, `title`/`body` jsonb, `href`, `read_at`.

---

## 12. “Keno ei connection?” — critical flows

### A) Student course kore
Guest/user `carts` → select items → **login** → `orders` → `order_items` → `enrollments` → `lesson_progress` / quiz / assignment → `certificates`

### B) Affiliate link e sale
`promo_codes` / cookie → `orders.affiliate_account_id` → `affiliate_commissions` → `payout_requests`

### C) Checkout upsell
Selected `cart_items` category → `upsell_offers` → accept → `orders.upsell_offer_id` + extra `order_items` (upsell_course)

### C2) Cart merge
Anonymous `carts.session_token` → login → merge into `carts.user_id` → guest cart `merged_into_cart_id` set

### D) Instructor pay
Course sales → `instructor_earnings_ledger` → `payout_requests` (role=instructor)

### E) Admin moderation
`users` → `moderators` → `moderator_permissions` (kon admin page open)

---

## 13. Intentionally NOT modeled as tables

| Thing | Keno skip |
| :--- | :--- |
| Client-only cart as source of truth | Digiye `carts`/`cart_items` use — select + merge rules |
| Analytics KPI tables | Views over orders/enrollments/commissions |
| Home testimonials / legal HTML | Static/CMS; transactional na |
| SAE separate DB | Later = `categories` parent/sub + `courses` |

---

## 14. Quick FK cheat-sheet

| From | To | Relationship |
| :--- | :--- | :--- |
| `user_credentials.user_id` | `users` | 1:1 |
| `user_profiles.user_id` | `users` | 1:1 |
| `categories.parent_id` | `categories` | tree (sub → parent) |
| `courses.category_id` | `categories` | N:1 (prefer leaf/sub) |
| `course_instructors` | `courses` + `users` | N:M |
| `course_modules.course_id` | `courses` | N:1 |
| `lessons.module_id` | `course_modules` | N:1 |
| `upsell_offers.trigger_*` / `offer_course_id` | `categories` / `courses` | N:1 |
| `promo_code_courses` | `promo_codes` + `courses` | N:M |
| `carts.user_id` / `session_token` | `users` / cookie | 1 open cart |
| `cart_items.cart_id` | `carts` | N:1 |
| `orders.user_id` | `users` | N:1 (**required**) |
| `order_items.order_id` | `orders` | N:1 |
| `payments.order_id` | `orders` | 1:1 |
| `enrollments` | `users` + `courses` | N:1 each, unique pair |
| `affiliate_accounts.user_id` | `users` | 1:1 |
| `affiliate_commissions` | `affiliate_accounts` + `orders` | N:1 |
| `payout_requests` | `users` + `payout_accounts` | N:1 |
| `certificates` | `users` + `courses` | N:1 |
| `community_*` | `users` / posts | tree |
| `notifications.user_id` | `users` | N:1 |

---

*Schema source of truth: `db.md`. E file = human explanation of connections + column intent.*
