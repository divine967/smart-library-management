# Smart Library Management System — Scratch Se Kaise Banayein (Build From Scratch)

**Developed by: Krishna Kumar Bharti (BCA)**

Ye guide un students ke liye hai jo is website ko zero se, khud code likhkar banana seekhna chahte hain.
Isme hai: book catalog, members, issue/return, overdue fine and activity log.

## Folder me kya-kya hai

| File | Kaam |
|---|---|
| `index.html` | Page ka structure — headings, forms, buttons, tables |
| `style.css` | Design — colors, layout, cards, buttons ki look |
| `script.js` | Logic — data save karna, calculations, button clicks |
| `README.md` | Project ki jaankari aur features |
| `BUILD-FROM-SCRATCH.md` | Ye step-by-step guide |

## Step 1 — Setup (5 minute)
1. Computer par ek naya folder banao, naam do: `smart-library`
2. Usme 3 files banao: `index.html`, `style.css`, `script.js`
3. Koi bhi code editor chalega — VS Code best hai (free hai).
4. Internet/server ki zaroorat nahi. Data browser ke LocalStorage me save hota hai.

## Step 2 — HTML banao (`index.html`)
1. Page ka basic dhacha likho: `<!DOCTYPE html>`, `<head>`, `<body>`.
2. Head me CSS jodo: `<link rel="stylesheet" href="style.css">`
3. Body me upar title/header, phir form (inputs + buttons), phir data dikhane wali table/cards banao.
4. Body ke end me JS jodo: `<script src="script.js"></script>`
5. Har input/button ko ek `id` do, taaki JavaScript use pakad sake.
   Isi repo ki `index.html` kholo aur dekho har hisse par id kaise di gayi hai.

## Step 3 — CSS se design karo (`style.css`)
1. Pehle body ka font, background color aur spacing set karo.
2. Header/topbar ko ek alag color do taaki project professional lage.
3. Form aur table ko card jaisa banao: white background, halki shadow, gol kone (`border-radius`).
4. Buttons ke liye alag-alag colors rakho: main action, delete (red), success (green).
5. Mobile ke liye `@media` query se chhoti screen par layout adjust karo.

## Step 4 — JavaScript logic likho (`script.js`)
1. Data ko ek array me rakho, jaise `let data = []`.
2. `localStorage` se purana data load karo aur har change par save karo (`persist()` function dekho).
3. Add button par: inputs ki values padho, check karo khaali to nahi, array me jodo, save karo, screen dobara banao (`render()`).
4. Calculations (total, percentage, fine, bill aadi) alag chhote functions me likho.
5. Delete/edit ke liye har row ke button par us item ka index bhejo.
6. Demo data: pehle kuch sample records array me daal do taaki page khaali na lage.
   "Demo Band Karo" button wahi demo data saaf karke apna data dalne deta hai.

## Step 5 — Test karo
1. `index.html` ko browser me kholo (double-click).
2. Ek record add karo, page refresh karo — data bacha rehna chahiye (LocalStorage).
3. Galat/khaali input dekar dekho, error message aana chahiye.
4. Mobile view ke liye browser window chhoti karke dekho.

## Step 6 — Apna banao (customize)
- Title aur developer name `index.html` me badlo.
- Colors `style.css` ke upar wale hisse se badlo.
- Demo data `script.js` ke shuru wale array se badlo.
- Naya feature chahiye to pehle HTML me button/input, phir CSS me look, phir JS me logic — hamesha isi order me.

## Step 7 — GitHub par dalo (free live link)
1. github.com par account banao, "New repository" se public repo banao.
2. Saari files upload karo (`index.html`, `style.css`, `script.js`, `README.md`).
3. Repo ke Settings → Pages → Branch: `main`, folder: `/ (root)` → Save.
4. 1-2 minute me live link milega: `https://<username>.github.io/<repo-name>/`

## Viva ke liye yaad rakho
- HTML = structure, CSS = design, JavaScript = logic.
- LocalStorage browser me data save karta hai; isiliye bina server ke bhi data refresh ke baad bachta hai.
- Har feature teen hisso me banta hai: pehle dikhne wala hissa (HTML), phir look (CSS), phir kaam (JS).

Credit: Krishna Kumar Bharti (BCA) — code seekhne aur apne college project ke liye use kar sakte ho, bas credit rakho.
