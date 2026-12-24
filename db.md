# MakTech Institute — Database Design

> Derived from the live Next.js codebase (features, DTOs, admin/affiliate/student/instructor/checkout surfaces).  
> Target: **PostgreSQL 16+**. All money is **Bangladeshi Taka (BDT)** only — stored as **integer paisa** (`bigint`). No USD / multi-currency.  
> Locale copy uses **`jsonb`** `{ "en": "...", "bn": "..." }` where the UI is bilingual.

---

## 1. Goals & conventions

| Convention | Choice |
| :--- | :--- |
| Primary keys | `uuid` (`gen_random_uuid()`) |
| Timestamps | `timestamptz`, `created_at` / `updated_at` |
| Soft delete | `deleted_at timestamptz NULL` on user-facing content |
| Money | `bigint` paisa only (BDT). Example: ৳8,000 → `800000`. No `currency` column. |
| Slugs | `citext` unique where public URLs exist |
| Status fields | PostgreSQL `ENUM` or checked `text` (enums listed below) |
| Auth | Password hash only in `user_credentials`; never store plaintext |
| Mock → DB | Current mock IDs (`course-dm-masterclass`, `upsell-1`) become UUIDs at migrate time |

**Not stored as first-class tables** (CMS/static or computed): home testimonials/partnerships blurb, legal page HTML, SAE landing UI (design-only for now) — keep in CMS/files. **Categories are hierarchical** (`parent_id`: category → subcategory). **SAE** later = rows in that same tree + normal `courses` — **no separate SAE tables**. **Analytics** = SQL views over transactional tables.

---

## 2. Domain map (code → schema)

| App area | Primary tables |
| :--- | :--- |
| Auth / roles | `users`, `user_credentials`, `user_profiles`, `moderators`, `moderator_permissions` |
| Catalog | `categories`, `courses`, `course_instructors`, `course_modules`, `lessons`, `course_tools`, `course_reviews` |
| Commerce | `carts`, `cart_items`, `promo_codes`, `promo_code_courses`, `upsell_offers`, `orders`, `order_items`, `payments`, `promo_redemptions` |
| Store | `products`, `product_orders`, `product_order_items` |
| Learning | `enrollments`, `lesson_progress`, `quizzes`, `quiz_questions`, `quiz_options`, `quiz_attempts`, `assignments`, `assignment_submissions` |
| Affiliate | `affiliate_accounts`, `affiliate_commissions`, `payout_requests`, `payout_accounts` |
| Instructor ops | `class_sessions`, `assessment_submissions`, `instructor_earnings_ledger` |
| Community | `community_posts`, `community_comments`, `community_reactions`, `community_attachments` |
| Chat / AI | `chat_conversations`, `chat_participants`, `chat_messages`, `ai_conversations`, `ai_messages` |
| Certificates | `certificates` |
| Support | `help_requests`, `faq_items`, `instructor_applications` |
| Notifications | `notifications` |

---

## 3. ER overview (logical)

```mermaid
erDiagram
  users ||--o| user_credentials : has
  users ||--o{ password_resets : requests
  users ||--o| user_profiles : has
  users ||--o| affiliate_accounts : may_be
  users ||--o{ moderators : may_be
  users ||--o{ enrollments : student
  users ||--o{ orders : buyer
  users ||--o{ certificates : earns
  users ||--o{ notifications : receives

  categories ||--o{ categories : parent_of_subcategories
  categories ||--o{ courses : contains_leaf
  courses ||--o{ course_modules : has
  course_modules ||--o{ lessons : has
  courses ||--o{ course_instructors : taught_by
  users ||--o{ course_instructors : instructor

  courses ||--o{ enrollments : enrolled
  courses ||--o{ upsell_offers : offered_as
  categories ||--o{ upsell_offers : triggers
  promo_codes ||--o{ promo_code_courses : scopes
  courses ||--o{ promo_code_courses : scoped

  users ||--o{ carts : owns
  carts ||--o{ cart_items : contains
  courses ||--o{ cart_items : may_be
  products ||--o{ cart_items : may_be

  orders ||--o{ order_items : lines
  orders ||--o| payments : paid_by
  orders ||--o{ promo_redemptions : uses
  orders ||--o{ affiliate_commissions : generates
  users ||--o{ orders : must_login_to_buy

  products ||--o{ order_items : sold_as

  lessons ||--o| quizzes : may_have
  lessons ||--o| assignments : may_have
  quizzes ||--o{ quiz_questions : has
  quiz_questions ||--o{ quiz_options : has
  enrollments ||--o{ quiz_attempts : takes
  enrollments ||--o{ assignment_submissions : submits
  enrollments ||--o{ lesson_progress : tracks

  affiliate_accounts ||--o{ affiliate_commissions : earns
  affiliate_accounts ||--o{ payout_requests : withdraws
  users ||--o{ payout_requests : instructor_or_affiliate

  community_posts ||--o{ community_comments : has
  community_posts ||--o{ community_reactions : has
  users ||--o{ community_posts : authors

  certificates }o--|| courses : for
  certificates }o--|| users : student
```

---

## 4. Enums

```sql
CREATE TYPE user_role AS ENUM ('student', 'instructor', 'affiliate', 'admin');
CREATE TYPE user_status AS ENUM ('active', 'suspended', 'disabled', 'pending');

CREATE TYPE course_type AS ENUM ('live', 'recorded', 'offline', 'free');
CREATE TYPE course_status AS ENUM ('draft', 'upcoming', 'active', 'completed', 'archived');

CREATE TYPE lesson_type AS ENUM (
  'live_class', 'recording', 'resources', 'text_instruction', 'assignment', 'quiz', 'video', 'project'
);

CREATE TYPE enrollment_status AS ENUM ('active', 'completed', 'dropped', 'refunded');

CREATE TYPE order_status AS ENUM ('pending', 'paid', 'failed', 'refunded', 'cancelled');
CREATE TYPE payment_method AS ENUM ('card', 'mobile_banking');
CREATE TYPE mobile_provider AS ENUM ('bkash', 'nagad', 'cashbaba', 'pathao', 'gpay', 'tap', 'ook_wallet');

CREATE TYPE promo_discount_type AS ENUM ('percentage', 'fixed');
CREATE TYPE promo_status AS ENUM ('active', 'disabled', 'expired');

CREATE TYPE upsell_trigger_type AS ENUM ('category', 'course');
CREATE TYPE upsell_status AS ENUM ('active', 'disabled');

CREATE TYPE product_status AS ENUM ('draft', 'published', 'archived');

CREATE TYPE affiliate_status AS ENUM ('new', 'active', 'suspended');
CREATE TYPE payout_status AS ENUM ('pending', 'approved', 'paid', 'rejected');
CREATE TYPE commission_status AS ENUM ('pending', 'approved', 'paid', 'cancelled');

CREATE TYPE help_request_status AS ENUM ('new', 'resolved', 'rejected');
CREATE TYPE certificate_status AS ENUM ('pending', 'verified', 'revoked', 'expired');

CREATE TYPE community_post_type AS ENUM ('question', 'post', 'update');
CREATE TYPE evaluation_status AS ENUM ('not_submitted', 'pending', 'evaluated');

CREATE TYPE notification_category AS ENUM (
  'system', 'course', 'payment', 'community', 'affiliate', 'certificate'
);
```

---

## 5. Core identity

### `users`
Maps to `AuthUserDto` + role dashboards.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `email` | `citext` UNIQUE NOT NULL | |
| `role` | `user_role` NOT NULL | student / instructor / affiliate / admin |
| `status` | `user_status` NOT NULL DEFAULT `'active'` | |
| `full_name` | `text` NOT NULL | |
| `phone` | `text` NULL | |
| `avatar_url` | `text` NULL | |
| `headline` | `text` NULL | |
| `email_verified_at` | `timestamptz` NULL | |
| `joined_at` | `timestamptz` NOT NULL DEFAULT now() | |
| `created_at` / `updated_at` / `deleted_at` | `timestamptz` | |

### `user_credentials`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `user_id` | `uuid` PK → `users` | |
| `password_hash` | `text` NOT NULL | argon2id / bcrypt |
| `password_changed_at` | `timestamptz` | |

### `password_resets`
Hashed OTP for forgot-password. The plaintext code is never stored.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `user_id` | `uuid` → `users` | |
| `otp_hash` | `text` NOT NULL | scrypt, same as passwords |
| `expires_at` | `timestamptz` NOT NULL | |
| `attempt_count` | `int` NOT NULL DEFAULT 0 | lock after 5 misses |
| `verified_at` | `timestamptz` NULL | set after a matching OTP |
| `consumed_at` | `timestamptz` NULL | used, replaced, or locked |
| `created_at` | `timestamptz` NOT NULL DEFAULT now() | |

### `user_profiles`
Role-specific extras (student registration date UI, instructor title, etc.).

| Column | Type | Notes |
| :--- | :--- | :--- |
| `user_id` | `uuid` PK → `users` | |
| `title` | `jsonb` NULL | instructor title `{en,bn}` |
| `address` | `text` NULL | |
| `speciality` | `text` NULL | instructor / applications |
| `locale` | `text` NOT NULL DEFAULT `'en'` | `en` \| `bn` |
| `meta` | `jsonb` NOT NULL DEFAULT `'{}'` | extensible |

### `moderators` + `moderator_permissions`
Admin **Role & Permission** (`AdminModeratorDto`).

| `moderators` | |
| :--- | :--- |
| `id` uuid PK | |
| `user_id` uuid UNIQUE → `users` | admin-sub account |
| `status` text CHECK (`active`\|`disabled`) | |
| `invited_by` uuid NULL → `users` | |
| `created_at` | |

| `moderator_permissions` | |
| :--- | :--- |
| `moderator_id` uuid → `moderators` | |
| `access_id` text NOT NULL | e.g. `overview`, `bookings`, … |
| PK (`moderator_id`, `access_id`) | |

---

## 6. Catalog

### `categories` (parent + subcategory, same table)
Admin Categories + mega-menu + future SAE/etc.  
**Self-referential tree:** `parent_id IS NULL` → top-level **category**; `parent_id` set → **subcategory**.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `parent_id` | `uuid` NULL → `categories(id)` | NULL = root category; set = subcategory |
| `key` | `citext` UNIQUE | e.g. `digital-marketing`, `sae`, `sae-electrical` |
| `name` | `jsonb` NOT NULL | `{en,bn}` |
| `icon` | `text` NULL | usually on root; optional on sub |
| `sort_order` | `int` NOT NULL DEFAULT 0 | order within same parent |
| `is_active` | `boolean` NOT NULL DEFAULT true | |
| CHECK | `id <> parent_id` | no self-parent |
| CHECK | depth practice: prefer **2 levels** (category → subcategory) for v1 | deeper later if needed |

**Example rows (future SAE included in same model):**

| key | parent | Meaning |
| :--- | :--- | :--- |
| `digital-marketing` | NULL | Category |
| `dm-seo` | digital-marketing | Subcategory |
| `sae` | NULL | Category (future; landing design now) |
| `sae-electrical` | sae | Subcategory |
| `sae-electronics` | sae | Subcategory |

**Indexes:** `(parent_id, sort_order)`, `(key)`, unique partial optional: one `key` globally is enough.

**Rules:**
- Mega-menu / admin list: roots + children grouped by `parent_id`.
- **`courses.category_id` points to a subcategory (leaf)** whenever a sub exists; if a root has no children yet, course may point at root.
- Upsell / promo `trigger`/`applicable` category: may be root **or** leaf — if root, match all courses under that subtree.

### `courses`
Public `CourseDto` / admin `AdminManagedCourseDto`.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `category_id` | `uuid` NOT NULL → `categories` | prefer **subcategory** (leaf); see categories rules |
| `slug` | `citext` UNIQUE NOT NULL | |
| `title` | `jsonb` NOT NULL | |
| `description` | `jsonb` NULL | |
| `thumbnail_url` | `text` NOT NULL | |
| `course_type` | `course_type` NOT NULL | live / recorded / offline / free (UI: course type) |
| `status` | `course_status` NOT NULL DEFAULT `'draft'` | |
| `price_minor` | `bigint` NOT NULL | BDT paisa |
| `original_price_minor` | `bigint` NULL | |
| `seats_total` | `int` NULL | |
| `seats_available` | `int` NULL | maintain via trigger or app |
| `start_at` | `timestamptz` NULL | |
| `schedule_time` | `text` NULL | display string if needed |
| `video_preview_url` | `text` NULL | |
| `certificate_included` | `boolean` NOT NULL DEFAULT true | |
| `lifetime_access` | `boolean` NOT NULL DEFAULT false | |
| `batch_label` | `jsonb` NULL | optional batch pill e.g. `{en:"Batch 01", bn:"ব্যাচ ০১"}` — see note |
| `learning_outcomes` | `jsonb` NULL | |
| `about_paragraphs` | `jsonb` NULL | |
| `sticky_checklist` | `jsonb` NULL | |
| `published_at` | `timestamptz` NULL | |

**Indexes:** `(category_id)`, `(status, course_type)`, `(slug)`.

**Badges (important):** UI te “Live / Recorded / Offline / Free” **`course_type` theke derive** (i18n) — store koro na. Discount chip **`original_price_minor` vs `price_minor`** theke.  
`batch_label` = course detail hero er optional **batch pill** (`CourseDetailsHero.batchLabel`). NULL = batch chip dekhabe na.

### `course_instructors`
M2M users(instructor) ↔ courses.

| Column | Type |
| :--- | :--- |
| `course_id` uuid → `courses` | |
| `instructor_id` uuid → `users` | |
| `sort_order` int DEFAULT 0 | |
| `is_lead` boolean DEFAULT false | |
| PK (`course_id`, `instructor_id`) | |

### `course_modules` / `lessons`
Student learning + instructor module builder.

**`course_modules`:** `id`, `course_id`, `number` (text or int), `title` jsonb, `sort_order`, counts denormalized optional.

**`lessons`:** `id`, `module_id`, `type` `lesson_type`, `title` jsonb, `sort_order`, `duration_seconds` int NULL, `video_url`, `poster_url`, `content` jsonb (instructions / resources meta), `live_starts_at`, `resource_urls` jsonb, `is_published` boolean.

### `course_tools` / `course_reviews`
Optional detail-page data: tool name + logo; review author/rating/content + `user_id` nullable.

---

## 7. Commerce (persistent cart + durable orders)

**Business rules (product):**
1. Cart e multiple courses/products thakte pare; checkout e user **select** kore koyta kinbe (`cart_items.is_selected`).
2. **Checkout / purchase = login required** — guest order nai (`orders.user_id` NOT NULL).
3. Guest (without login) cart e add korte pare (browser `session_token`); login hole guest cart **merge** hoy user cart e.

### `carts`
One open cart per logged-in user; guests use `session_token` until merge.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `user_id` | `uuid` NULL UNIQUE → `users` | set after login; one cart per user |
| `session_token` | `text` NULL UNIQUE | anonymous cookie/local id before login |
| `merged_into_cart_id` | `uuid` NULL → `carts` | guest cart closed after merge |
| `created_at` / `updated_at` | `timestamptz` | |
| CHECK | `user_id IS NOT NULL OR session_token IS NOT NULL` | |

**Indexes:** `(user_id)`, `(session_token)` WHERE not merged.

### `cart_items` → `carts` + (`courses` \| `products`)

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `cart_id` | `uuid` NOT NULL → `carts` | |
| `item_type` | `text` NOT NULL CHECK (`course`\|`product`) | |
| `course_id` | `uuid` NULL → `courses` | |
| `product_id` | `uuid` NULL → `products` | |
| `quantity` | `int` NOT NULL DEFAULT 1 | courses usually 1 |
| `is_selected` | `boolean` NOT NULL DEFAULT true | checkout e kinbe kina (partial checkout) |
| `added_at` | `timestamptz` NOT NULL DEFAULT now() | |
| CHECK | course XOR product set | |
| UNIQUE | (`cart_id`, `course_id`) WHERE course | no duplicate course lines |
| UNIQUE | (`cart_id`, `product_id`) WHERE product | |

**Merge on login (app transaction):**
1. Load guest cart by `session_token` + user cart by `user_id` (create user cart if missing).
2. For each guest `cart_item`: if same course/product already on user cart → keep one line (prefer `is_selected = true` if either selected); else move `cart_id` to user cart.
3. Set guest `merged_into_cart_id`, clear/rotate `session_token`.

**Checkout:** only `is_selected = true` lines → `orders` / `order_items`; then remove those lines (or whole cart if empty). Unselected lines stay in cart.

### `promo_codes`
Admin Promo Code + instructor affiliate promos.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `code` | `citext` UNIQUE NOT NULL | redeemable code |
| `name` | `jsonb` NOT NULL | display name |
| `discount_type` | `promo_discount_type` | |
| `discount_value` | `numeric(12,2)` NOT NULL | % or major units — prefer minor for fixed |
| `discount_minor` | `bigint` NULL | when `fixed`, store paisa |
| `status` | `promo_status` NOT NULL | |
| `expires_at` | `date` NULL | |
| `applicable_category_id` | `uuid` NULL → `categories` | |
| `owner_user_id` | `uuid` NULL → `users` | affiliate/instructor-owned promo |
| `affiliate_discount_percent` | `numeric(5,2)` NULL | admin affiliate detail |
| `affiliate_commission_percent` | `numeric(5,2)` NULL | |

### `promo_code_courses`
| `promo_code_id` | `course_id` | PK both |

### `upsell_offers`
Admin Upsell Offers → checkout modal.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `trigger_type` | `upsell_trigger_type` NOT NULL | |
| `trigger_category_id` | `uuid` NULL → `categories` | required if category |
| `trigger_course_id` | `uuid` NULL → `courses` | required if course |
| `offer_course_id` | `uuid` NOT NULL → `courses` | |
| `description` | `jsonb` NOT NULL | |
| `features` | `jsonb` NOT NULL | string or localized |
| `original_price_minor` | `bigint` NOT NULL | BDT paisa |
| `discounted_price_minor` | `bigint` NOT NULL | BDT paisa |
| `status` | `upsell_status` NOT NULL DEFAULT `'active'` | |
| CHECK | category XOR course trigger set | |
| CHECK | `discounted_price_minor < original_price_minor` | |
| CHECK | `trigger_course_id IS DISTINCT FROM offer_course_id` | |

**Checkout query:** active offers where `trigger_type = 'category' AND trigger_category_id = :cartCategory` (extend later for course triggers).

### `orders`
Checkout `CheckoutOrderDto`.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `order_number` | `text` UNIQUE | e.g. `MAK-123456` |
| `user_id` | `uuid` NOT NULL → `users` | login required — no guest purchase |
| `buyer_full_name` | `text` NOT NULL | snapshot from profile/form |
| `buyer_email` | `citext` NOT NULL | |
| `buyer_phone` | `text` NOT NULL | |
| `status` | `order_status` NOT NULL | |
| `subtotal_minor` | `bigint` NOT NULL | BDT paisa |
| `discount_minor` | `bigint` NOT NULL DEFAULT 0 | course + coupon (paisa) |
| `total_minor` | `bigint` NOT NULL | BDT paisa |
| `promo_code_id` | `uuid` NULL → `promo_codes` | |
| `affiliate_account_id` | `uuid` NULL → `affiliate_accounts` | attributed referral |
| `upsell_offer_id` | `uuid` NULL → `upsell_offers` | if accepted |
| `placed_at` | `timestamptz` NOT NULL DEFAULT now() | |

### `order_items`

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `order_id` | `uuid` → `orders` | |
| `item_type` | `text` CHECK (`course`\|`product`\|`upsell_course`) | |
| `course_id` | `uuid` NULL → `courses` | |
| `product_id` | `uuid` NULL → `products` | |
| `title_snapshot` | `jsonb` NOT NULL | freeze at purchase |
| `unit_price_minor` | `bigint` NOT NULL | |
| `original_price_minor` | `bigint` NULL | |
| `quantity` | `int` NOT NULL DEFAULT 1 | |

### `payments`

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `order_id` | `uuid` UNIQUE → `orders` | |
| `method` | `payment_method` NOT NULL | |
| `provider` | `mobile_provider` NULL | |
| `amount_minor` | `bigint` NOT NULL | BDT paisa |
| `provider_txn_id` | `text` NULL | |
| `status` | `order_status` NOT NULL | |
| `paid_at` | `timestamptz` NULL | |
| `raw_payload` | `jsonb` NULL | gateway response |

### `promo_redemptions`
Analytics “promo effectiveness”.

| Column | Type |
| :--- | :--- |
| `id` uuid PK | |
| `promo_code_id` uuid → `promo_codes` | |
| `order_id` uuid → `orders` | |
| `user_id` uuid NULL → `users` | |
| `discount_minor` bigint NOT NULL | |
| `redeemed_at` timestamptz | |
| UNIQUE (`order_id`, `promo_code_id`) | |

---

## 8. Store (ebooks)

### `products`
`ProductDto` / admin ebook store.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `slug` | `citext` UNIQUE | |
| `title` / `description` / `subtitle` | `jsonb` | |
| `category` | `text` OR fk → store categories | keep text if separate taxonomy |
| `author` | `text` | |
| `thumbnail_url` | `text` | |
| `gallery` | `jsonb` | |
| `price_minor` / `original_price_minor` | `bigint` | BDT paisa |
| `status` | `product_status` | |
| `pages` | `int` NULL | |
| `is_bestseller` | `boolean` DEFAULT false | |
| `specifications` | `jsonb` NULL | |
| `why_this_book` / `what_youll_learn` | `jsonb` NULL | |
| `published_at` | `timestamptz` NULL | |

### `product_orders` / `product_order_items`
Admin Book Orders (`ORD-1001`). Same pattern as course orders; can alternatively unify into `orders` + `order_items` with `item_type`. **Recommendation:** single `orders` / `order_items` for both courses and ebooks (simpler affiliate + analytics). Keep `product_orders` only if store checkout must stay isolated — prefer **unified orders**.

---

## 9. Learning

### `enrollments`
Admin student roster + student “My Courses”.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `user_id` | `uuid` → `users` | |
| `course_id` | `uuid` → `courses` | |
| `order_item_id` | `uuid` NULL → `order_items` | |
| `status` | `enrollment_status` | |
| `progress_percent` | `numeric(5,2)` DEFAULT 0 | |
| `attendance_percent` | `numeric(5,2)` DEFAULT 0 | |
| `enrolled_at` | `timestamptz` | |
| UNIQUE (`user_id`, `course_id`) | | |

### `lesson_progress`
| `enrollment_id`, `lesson_id`, `completed_at`, `last_position_seconds` | UNIQUE (`enrollment_id`, `lesson_id`) |

### `quizzes` / `quiz_questions` / `quiz_options`
Tied to `lessons` (type quiz) or module.

### `quiz_attempts`
| `enrollment_id`, `quiz_id`, `score`, `max_score`, `answers jsonb`, `submitted_at` |

### `assignments` / `assignment_submissions`
Assignment brief, deliverables, due_at, points; submission file URLs + `evaluation_status`, score, feedback, criteria jsonb (matches student learning DTO).

---

## 10. Affiliate & payouts

### `affiliate_accounts`
Admin Affiliate Management + affiliate dashboard.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `user_id` | `uuid` UNIQUE → `users` | role affiliate **or** instructor-as-affiliate |
| `promo_code_id` | `uuid` NULL → `promo_codes` | |
| `discount_percent` | `numeric(5,2)` NOT NULL | |
| `commission_percent` | `numeric(5,2)` NOT NULL | |
| `status` | `affiliate_status` NOT NULL | |
| `total_earnings_minor` | `bigint` NOT NULL DEFAULT 0 | denormalized OK |
| `available_minor` / `pending_minor` / `withdrawn_minor` | `bigint` | dashboard KPIs |

### `affiliate_commissions`
Purchases & Commissions table.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `affiliate_account_id` | `uuid` → `affiliate_accounts` | |
| `order_id` / `order_item_id` | `uuid` | |
| `student_user_id` | `uuid` NULL | |
| `course_id` | `uuid` NULL | |
| `course_price_minor` | `bigint` | |
| `discount_percent` | `numeric(5,2)` | |
| `commission_minor` | `bigint` | |
| `status` | `commission_status` | |
| `earned_at` | `timestamptz` | |

### `payout_accounts`
bKash / Nagad (affiliate withdraw modal) + instructor payout methods.

| Column | Type |
| :--- | :--- |
| `id` uuid PK | |
| `user_id` uuid → `users` | |
| `provider` `mobile_provider` or `bkash`\|`nagad` | |
| `account_number` text | store full; mask in UI |
| `is_default` boolean | |

### `payout_requests`
Admin Payout Requests + affiliate/instructor withdraw history.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `user_id` | `uuid` → `users` | |
| `role` | `user_role` CHECK instructor\|affiliate | |
| `affiliate_account_id` | `uuid` NULL | |
| `amount_minor` | `bigint` NOT NULL | BDT paisa |
| `payout_account_id` | `uuid` → `payout_accounts` | |
| `status` | `payout_status` | |
| `requested_at` / `resolved_at` | `timestamptz` | |
| `admin_note` | `text` NULL | |

### `instructor_earnings_ledger`
Optional append-only ledger for instructor earnings chart (course_id, amount_minor, period, source_order_item_id).

---

## 11. Instructor operations

### `class_sessions`
Instructor Classes calendar.

| Column | Type |
| :--- | :--- |
| `id` uuid PK | |
| `course_id` uuid → `courses` | |
| `instructor_id` uuid → `users` | |
| `title` jsonb | |
| `starts_at` / `ends_at` timestamptz | |
| `meeting_url` text NULL | |
| `color_theme` text NULL | |
| `status` text | scheduled / completed / cancelled |

### `assessment_submissions`
Instructor Exams table (student assignment/quiz evaluations list). Can reference `assignment_submissions` / `quiz_attempts` via polymorphic `source_type` + `source_id`.

---

## 12. Community, chat, AI

### `community_posts` / `community_comments` / `community_reactions` / `community_attachments`
Matches `StudentCommunityPostDto` (question/post/update, category, counts). Reactions: UNIQUE (`post_id`, `user_id`) or comment-level likes.

### `chat_conversations` / `chat_participants` / `chat_messages`
Direct + group (`ChatConversationDto`). Soft-delete messages optional.

### `ai_conversations` / `ai_messages`
Mak AI (`AiConversationDto`). Store role `user`\|`assistant`, content, created_at.

---

## 13. Certificates

### `certificates`
Verify Certificate + student certificates.

| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` PK | |
| `certificate_code` | `citext` UNIQUE | public verify id |
| `user_id` | `uuid` → `users` | |
| `course_id` | `uuid` → `courses` | |
| `enrollment_id` | `uuid` NULL | |
| `student_name_snapshot` | `text` | |
| `course_title_snapshot` | `jsonb` | |
| `instructor_name_snapshot` | `text` | |
| `issue_date` | `date` | |
| `expiry_date` | `date` NULL | |
| `grade` | `text` NULL | |
| `credential_hash` | `text` UNIQUE | |
| `image_url` / `pdf_url` | `text` | |
| `status` | `certificate_status` | |
| `accreditation` | `text` NULL | |

---

## 14. Support, FAQ, applications

### `help_requests`
Admin Help Center — name, email, phone, subject, message, `help_request_status`.

### `faq_items`
| `id`, `category_key` (enrollment/live/…), `question` jsonb, `answer` jsonb, `sort_order`, `is_published` |

Public Help Center + admin FAQ management share this table.

### `instructor_applications`
Marketing instructor form + admin Instructor Requests.

| Column | Type |
| :--- | :--- |
| `id` uuid PK | |
| `name`, `email`, `phone`, `address`, `speciality` | |
| `status` text DEFAULT `'new'` | new / reviewing / accepted / rejected |
| `payload` jsonb | extra form fields |
| `created_at` | |

**SAE:** No separate tables. Later insert `categories` row(s) (`sae` + subcategories) and normal `courses` with `course_type` live/recorded/… — same enrollments/orders/learning.

### `notifications`
Shared `NotificationsListView`.

| Column | Type |
| :--- | :--- |
| `id` uuid PK | |
| `user_id` uuid → `users` | |
| `category` `notification_category` | |
| `title` jsonb | |
| `body` jsonb | |
| `href` text NULL | |
| `read_at` timestamptz NULL | |
| `created_at` | |

---

## 15. Recommended indexes (high traffic)

```sql
CREATE INDEX idx_categories_parent ON categories (parent_id, sort_order);
CREATE INDEX idx_courses_category_status ON courses (category_id, status);
CREATE INDEX idx_enrollments_user ON enrollments (user_id);
CREATE INDEX idx_enrollments_course ON enrollments (course_id);
CREATE INDEX idx_carts_user ON carts (user_id) WHERE user_id IS NOT NULL;
CREATE INDEX idx_carts_session ON carts (session_token) WHERE session_token IS NOT NULL;
CREATE INDEX idx_cart_items_cart ON cart_items (cart_id);
CREATE INDEX idx_cart_items_selected ON cart_items (cart_id) WHERE is_selected = true;
CREATE INDEX idx_orders_buyer_email ON orders (buyer_email);
CREATE INDEX idx_orders_placed_at ON orders (placed_at DESC);
CREATE INDEX idx_orders_user ON orders (user_id);
CREATE INDEX idx_order_items_course ON order_items (course_id);
CREATE INDEX idx_commissions_affiliate ON affiliate_commissions (affiliate_account_id, earned_at DESC);
CREATE INDEX idx_promo_codes_code ON promo_codes (code);
CREATE INDEX idx_upsell_active_category ON upsell_offers (trigger_category_id)
  WHERE status = 'active' AND trigger_type = 'category';
CREATE INDEX idx_certificates_code ON certificates (certificate_code);
CREATE INDEX idx_notifications_user_unread ON notifications (user_id) WHERE read_at IS NULL;
CREATE INDEX idx_community_posts_created ON community_posts (created_at DESC);
```

---

## 16. Analytics (views — not tables)

Map admin Analytics / Overview KPIs to views, e.g.:

- `v_monthly_revenue` — `orders` paid, split course vs product via `order_items.item_type`
- `v_course_type_mix` — enrollments/orders by `courses.course_type`
- `v_top_products` — group sales by course/product
- `v_category_performance` — join categories
- `v_affiliate_performance` — commissions paid/pending
- `v_promo_effectiveness` — redemptions + attributed order totals

Materialize nightly if dashboards get heavy.

---

## 17. Migration order (suggested)

1. Extensions: `pgcrypto`, `citext`
2. Enums  
3. `users` → credentials → profiles  
4. `categories` → `courses` → modules → lessons  
5. `promo_codes` → `upsell_offers`  
6. `products`  
7. `carts` → `cart_items`  
8. `orders` → items → payments → redemptions  
9. `enrollments` → progress → quizzes/assignments  
10. `affiliate_accounts` → commissions → payout_*  
11. Community, chat, AI, certificates, support, notifications  
12. Moderators  
13. Analytics views  

---

## 18. Security & ops notes

- RLS (optional): `user_id = auth.uid()` on enrollments, notifications, chat, community likes.
- Never log full payment payloads in app logs; keep `payments.raw_payload` access admin-only.
- Payout `account_number`: encrypt at rest (pgcrypto / app-level KMS).
- Affiliate attribution: set `orders.affiliate_account_id` from cookie/promo at checkout (matches current promo UX).
- Unified `orders` preferred so Upsell + Promo + Affiliate commission fire in one transaction:

```text
BEGIN;
  assert user authenticated;
  read cart_items WHERE is_selected;
  insert order + items (from selected cart lines);
  insert payment;
  insert enrollments for course items;
  insert promo_redemption;
  insert affiliate_commission;
  delete selected cart_items (or mark purchased);
COMMIT;
```

- Cart merge + checkout selection are **required** product rules — do not reintroduce guest checkout or client-only cart as source of truth.

---

## 19. Mapping checklist (UI → tables)

| UI route / feature | Tables |
| :--- | :--- |
| Login / demo roles | `users`, `user_credentials` |
| Forgot password | `users`, `user_credentials`, `password_resets` |
| Courses catalog / PDP | `categories`, `courses`, modules, lessons, reviews |
| Cart / Checkout / Upsell | `carts` + `cart_items` (select + guest merge) → login → `orders`, `upsell_offers`, `promo_codes` |
| Admin Upsell Offers | `upsell_offers` |
| Admin Promo Codes | `promo_codes`, `promo_code_courses` |
| Admin Students / Progress | `enrollments`, `lesson_progress` |
| Admin Instructors | `users` + `course_instructors` |
| Admin Affiliates | `affiliate_accounts`, commissions |
| Affiliate Purchases & Payments | `affiliate_commissions`, `payout_requests` |
| Store / Book orders | `products`, `order_items` |
| Student learning / quiz | `lessons`, `quizzes*`, `assignments*` |
| Community | `community_*` |
| Certificate verify | `certificates` |
| Help / FAQ / Instructor request | `help_requests`, `faq_items`, `instructor_applications` |
| SAE landing (now) | Design only; later = `categories` (parent/sub) + `courses` |
| Role & Permission | `moderators`, `moderator_permissions` |

---

## 20. Out of scope (v1)

- Full CMS for marketing pages  
- Separate SAE schema (SAE = future rows in `categories` parent/sub + `courses`)  
- Multi-tenant institutes  
- Inventory for physical books  
- Real-time presence (use Redis later for chat)  
- Search engine (Postgres `tsvector` on courses/products is enough initially)

---

*This schema is the backend contract the current mock repositories should grow into via `ApiRepository` + `USE_MOCK_DATA=false`.*
