// =========================================================================
// DỮ LIỆU 12 CĂN PHÒNG MẬT MÃ HÌNH HỌC LỚP 5 (BẢN QUẢN TRỊ N MÃ NẠP XU)
// Tích hợp: SHA-256 thuần JS, Thuật toán xáo trộn Fisher-Yates & chống trùng
// =========================================================================

// 1. Hàm băm SHA-256 thuần JavaScript (chạy ổn định cả HTTPS lẫn mở file offline)
function sha256Hex(str) {
  const bytes = Array.from(new TextEncoder().encode(String(str)));
  const bitLen = bytes.length * 8;
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ];

  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);

  const hi = Math.floor(bitLen / 4294967296) >>> 0;
  const lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 0xff, (hi >>> 16) & 0xff, (hi >>> 8) & 0xff, hi & 0xff);
  bytes.push((lo >>> 24) & 0xff, (lo >>> 16) & 0xff, (lo >>> 8) & 0xff, lo & 0xff);

  const rotr = (n, x) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < bytes.length; offset += 64) {
    const W = new Array(64);
    for (let i = 0; i < 16; i++) {
      const j = offset + i * 4;
      W[i] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
    }
    for (let i = 16; i < 64; i++) {
      const s0 = (rotr(7, W[i - 15]) ^ rotr(18, W[i - 15]) ^ (W[i - 15] >>> 3)) >>> 0;
      const s1 = (rotr(17, W[i - 2]) ^ rotr(19, W[i - 2]) ^ (W[i - 2] >>> 10)) >>> 0;
      W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const S1 = (rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)) >>> 0;
      const ch = ((e & f) ^ ((~e) & g)) >>> 0;
      const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
      const S0 = (rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const temp2 = (S0 + maj) >>> 0;
      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }

  return H.map((v) => v.toString(16).padStart(8, "0")).join("");
}

// 2. Xác thực tài khoản quản trị viên (chỉ lưu mã băm SHA-256, không lộ mật khẩu gốc)
const ADMIN_AUTH_SALT = "MMHH_ADMIN_2026_V3";
const ADMIN_AUTH_HASH = "a8deaac4f8117a7760b09d84749fd88444697b107e6adab4bfb7ef1d6a0a70f1";

function computeAdminAuthHash(email, password) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  const cleanPass = String(password || "");
  return sha256Hex(`${cleanEmail}|${cleanPass}|${ADMIN_AUTH_SALT}`);
}

function verifyAdminCredentials(email, password) {
  return computeAdminAuthHash(email, password) === ADMIN_AUTH_HASH;
}

// 3. Mã hóa & kiểm tra đáp án các căn phòng
function encodeAnswerToken(str) {
  return Array.from(str).map((ch) => ch.charCodeAt(0) * 7 + 13);
}

function verifyEncodedAnswer(input, encodedArr, allowDecimalComma = false) {
  let clean = String(input || "").trim();
  if (allowDecimalComma) {
    clean = clean.replace(/,/g, ".");
  }
  const encodedInput = encodeAnswerToken(clean);
  if (encodedInput.length !== encodedArr.length) return false;
  return encodedInput.every((val, idx) => val === encodedArr[idx]);
}

// 4. THUẬT TOÁN SINH & XÁO TRỘN N MÃ NẠP XU (FISHER-YATES + CSPRNG + CHECKSUM CHỐNG TRÙNG)
// Bảng 32 ký tự sạch (đã bỏ 0, O, 1, I, L để tránh nhìn nhầm khi gửi qua Zalo)
const TOPUP_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const TOPUP_SIGN_SECRET = "MMHH_CODE_SIGN_LAM_2026";
const ALLOWED_DENOM_K = [50, 100, 200, 500];

function getSecureRandomInt(maxExclusive) {
  if (typeof window !== "undefined" && window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    const limit = Math.floor(4294967296 / maxExclusive) * maxExclusive;
    let val = 0;
    do {
      window.crypto.getRandomValues(arr);
      val = arr[0];
    } while (val >= limit);
    return val % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
}

// Thuật toán xáo trộn Fisher-Yates chuẩn ngẫu nhiên đều
function fisherYatesShuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = getSecureRandomInt(i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function computeTopupChecksum(denomK, body) {
  const digest = sha256Hex(`${TOPUP_SIGN_SECRET}|${denomK}|${body}`);
  const b0 = parseInt(digest.slice(0, 2), 16);
  const b1 = parseInt(digest.slice(2, 4), 16);
  return TOPUP_ALPHABET[b0 % TOPUP_ALPHABET.length] + TOPUP_ALPHABET[b1 % TOPUP_ALPHABET.length];
}

// Sinh N mã nạp xu mới, xáo trộn đa tầng và kiểm tra không bao giờ trùng với kho mã cũ
function generateShuffledTopupCodes(count, amountVnd, existingCodesIterable) {
  const n = Math.max(1, Math.min(500, parseInt(count, 10) || 10));
  const denomK = Math.round((parseInt(amountVnd, 10) || 100000) / 1000);
  const safeDenomK = ALLOWED_DENOM_K.includes(denomK) ? denomK : 100;

  const existingSet = new Set();
  if (existingCodesIterable) {
    for (const c of existingCodesIterable) {
      existingSet.add(String(c || "").trim().toUpperCase());
    }
  }

  const alphabetChars = Array.from(TOPUP_ALPHABET);
  const generated = [];
  let safetyGuard = 0;

  while (generated.length < n && safetyGuard < n * 40) {
    safetyGuard++;
    // Bước 1: Xáo trộn toàn bộ bảng 32 ký tự bằng Fisher-Yates
    const shuffledPool = fisherYatesShuffle(alphabetChars);

    // Bước 2: Lấy ngẫu nhiên 6 ký tự từ bảng đã xáo trộn kết hợp CSPRNG
    const picked = [];
    for (let k = 0; k < 6; k++) {
      const idx = getSecureRandomInt(shuffledPool.length);
      picked.push(shuffledPool[idx]);
    }

    // Bước 3: Xáo trộn lần 2 vị trí 6 ký tự vừa chọn bằng Fisher-Yates
    const body = fisherYatesShuffle(picked).join("");

    // Bước 4: Gắn 2 ký tự chữ ký kiểm tra SHA-256
    const chk = computeTopupChecksum(safeDenomK, body);
    const fullCode = `LAM${safeDenomK}-${body}-${chk}`;

    // Bước 5: Kiểm tra chống trùng tuyệt đối
    if (!existingSet.has(fullCode)) {
      existingSet.add(fullCode);
      generated.push({
        code: fullCode,
        amount: safeDenomK * 1000,
        status: "Chưa dùng",
        note: "",
        usedBy: "",
        createdAt: new Date().toLocaleString("vi-VN"),
        usedAt: ""
      });
    }
  }

  // Xáo trộn thứ tự toàn bộ danh sách N mã đầu ra một lần cuối
  return fisherYatesShuffle(generated);
}

// Xác thực mã nạp xu (hỗ trợ mọi mã sinh từ hệ thống quản trị)
function parseAndVerifyTopupCode(rawInput) {
  const clean = String(rawInput || "").trim().toUpperCase();
  const match = /^LAM(50|100|200|500)-([A-Z2-9]{6})-([A-Z2-9]{2})$/.exec(clean);
  if (!match) return { valid: false };

  const denomK = parseInt(match[1], 10);
  const body = match[2];
  const chk = match[3];
  const expectedChk = computeTopupChecksum(denomK, body);

  if (chk !== expectedChk) return { valid: false };
  return {
    valid: true,
    code: clean,
    amount: denomK * 1000
  };
}


// 5. BỘ 8 AVATAR HOẠT HÌNH (4 NAM + 4 NỮ THEO 8 PHONG CÁCH KHÁC NHAU)
const HERO_AVATARS = [
  // ==================== 4 AVATAR NAM ====================
  {
    id: "boy_astro",
    gender: "nam",
    name: "Phi Hành Gia",
    styleTag: "Vũ trụ",
    accent: "#38bdf8",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg1" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#0ea5e9"/><stop offset="100%" stop-color="#0c2d57"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg1)"/>
      <circle cx="22" cy="28" r="2.5" fill="#fde047"/><circle cx="96" cy="24" r="2" fill="#fff"/><circle cx="98" cy="86" r="2.5" fill="#7dd3fc"/>
      <!-- Áo phi hành gia -->
      <path d="M22 118 C25 90, 40 84, 60 84 C80 84, 95 90, 98 118 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="46" y="94" width="28" height="14" rx="4" fill="#0284c7"/>
      <circle cx="53" cy="101" r="3" fill="#fde047"/><circle cx="67" cy="101" r="3" fill="#22c55e"/>
      <!-- Mũ bảo hộ phi hành gia -->
      <circle cx="60" cy="54" r="34" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
      <circle cx="60" cy="56" r="26" fill="#ffdbb5"/>
      <!-- Tóc nam gọn gàng -->
      <path d="M35 50 C37 31, 82 30, 85 50 C76 41, 64 38, 48 44 C42 46, 38 48, 35 50 Z" fill="#1e293b"/>
      <!-- Mặt tươi vui -->
      <circle cx="50" cy="56" r="3.4" fill="#0f172a"/><circle cx="70" cy="56" r="3.4" fill="#0f172a"/>
      <circle cx="51.2" cy="54.8" r="1.1" fill="#fff"/><circle cx="71.2" cy="54.8" r="1.1" fill="#fff"/>
      <circle cx="43" cy="63" r="4.2" fill="#fb7185" opacity="0.45"/><circle cx="77" cy="63" r="4.2" fill="#fb7185" opacity="0.45"/>
      <path d="M51 67 Q60 75 69 67" fill="none" stroke="#b91c1c" stroke-width="3" stroke-linecap="round"/>
      <!-- Viền kính phản sáng -->
      <path d="M39 39 Q50 31 64 33" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" opacity="0.8"/>
    </svg>`
  },
  {
    id: "boy_detective",
    gender: "nam",
    name: "Thám Tử Nhí",
    styleTag: "Suy luận",
    accent: "#f59e0b",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg2" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#451a03"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg2)"/>
      <!-- Áo khoác thám tử -->
      <path d="M22 118 C25 90, 40 84, 60 84 C80 84, 95 90, 98 118 Z" fill="#92400e"/>
      <polygon points="48,84 60,104 72,84" fill="#fef3c7"/>
      <polygon points="57,88 63,88 61,106 59,106" fill="#dc2626"/>
      <!-- Tai & Khuôn mặt -->
      <circle cx="33" cy="60" r="6" fill="#f7cfa6"/><circle cx="87" cy="60" r="6" fill="#f7cfa6"/>
      <circle cx="60" cy="58" r="27" fill="#ffe0bd"/>
      <!-- Tóc nâu -->
      <path d="M34 52 C36 33, 84 33, 86 52 C74 44, 46 44, 34 52 Z" fill="#451a03"/>
      <!-- Mũ thám tử -->
      <ellipse cx="60" cy="36" rx="34" ry="8" fill="#b45309" stroke="#78350f" stroke-width="2"/>
      <path d="M34 36 C36 16, 84 16, 86 36 Z" fill="#d97706" stroke="#78350f" stroke-width="2"/>
      <rect x="36" y="31" width="48" height="5" fill="#78350f"/>
      <!-- Kính tròn thông minh -->
      <circle cx="49" cy="59" r="8.5" fill="#e0f2fe" fill-opacity="0.35" stroke="#1e293b" stroke-width="2.6"/>
      <circle cx="71" cy="59" r="8.5" fill="#e0f2fe" fill-opacity="0.35" stroke="#1e293b" stroke-width="2.6"/>
      <line x1="57.5" y1="59" x2="62.5" y2="59" stroke="#1e293b" stroke-width="2.6"/>
      <circle cx="49" cy="59" r="3" fill="#0f172a"/><circle cx="71" cy="59" r="3" fill="#0f172a"/>
      <path d="M52 72 Q60 78 68 71" fill="none" stroke="#991b1b" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "boy_hero",
    gender: "nam",
    name: "Siêu Anh Hùng",
    styleTag: "Dũng cảm",
    accent: "#ef4444",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg3" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#3b0764"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg3)"/>
      <!-- Áo choàng & Giáp anh hùng -->
      <path d="M18 118 L34 86 L86 86 L102 118 Z" fill="#dc2626"/>
      <path d="M26 118 C30 92, 42 86, 60 86 C78 86, 90 92, 94 118 Z" fill="#1d4ed8"/>
      <polygon points="60,92 64,102 74,102 66,108 69,117 60,111 51,117 54,108 46,102 56,102" fill="#facc15"/>
      <!-- Mặt & Tóc dựng năng động -->
      <circle cx="33" cy="60" r="6" fill="#f7cfa6"/><circle cx="87" cy="60" r="6" fill="#f7cfa6"/>
      <circle cx="60" cy="59" r="27" fill="#ffe0bd"/>
      <path d="M31 54 L36 30 L48 36 L58 20 L68 35 L81 27 L88 52 C78 42, 42 42, 31 54 Z" fill="#0f172a"/>
      <!-- Mặt nạ anh hùng -->
      <path d="M34 53 Q60 47 86 53 L84 65 Q60 61 36 65 Z" fill="#1d4ed8"/>
      <ellipse cx="49" cy="58" rx="6" ry="4.2" fill="#fff"/><ellipse cx="71" cy="58" rx="6" ry="4.2" fill="#fff"/>
      <circle cx="49" cy="58" r="2.5" fill="#0f172a"/><circle cx="71" cy="58" r="2.5" fill="#0f172a"/>
      <path d="M51 73 Q60 81 69 73" fill="none" stroke="#991b1b" stroke-width="3" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "boy_cyber",
    gender: "nam",
    name: "Kỹ Sư Hacker",
    styleTag: "Công nghệ",
    accent: "#22c55e",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg4" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#10b981"/><stop offset="100%" stop-color="#052e16"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg4)"/>
      <!-- Áo hoodie công nghệ -->
      <path d="M22 118 C25 90, 40 84, 60 84 C80 84, 95 90, 98 118 Z" fill="#0f172a"/>
      <path d="M45 86 L60 100 L75 86" fill="none" stroke="#22c55e" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Tai nghe chụp đầu -->
      <path d="M29 58 A31 31 0 0 1 91 58" fill="none" stroke="#22c55e" stroke-width="6.5" stroke-linecap="round"/>
      <rect x="23" y="49" width="11" height="22" rx="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
      <rect x="86" y="49" width="11" height="22" rx="5" fill="#0f172a" stroke="#4ade80" stroke-width="2"/>
      <!-- Khuôn mặt & Tóc mái chéo -->
      <circle cx="60" cy="59" r="26" fill="#ffdbb5"/>
      <path d="M34 54 C34 32, 86 30, 86 55 C76 42, 62 48, 46 42 C40 44, 36 48, 34 54 Z" fill="#1e293b"/>
      <!-- Kính neon chữ nhật -->
      <rect x="40" y="53" width="17" height="11" rx="3" fill="#22c55e" fill-opacity="0.25" stroke="#0f172a" stroke-width="2.4"/>
      <rect x="63" y="53" width="17" height="11" rx="3" fill="#22c55e" fill-opacity="0.25" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="57" y1="58" x2="63" y2="58" stroke="#0f172a" stroke-width="2.4"/>
      <circle cx="48.5" cy="58.5" r="2.7" fill="#0f172a"/><circle cx="71.5" cy="58.5" r="2.7" fill="#0f172a"/>
      <path d="M52 73 Q60 79 68 72" fill="none" stroke="#b91c1c" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },

  // ==================== 4 AVATAR NỮ ====================
  {
    id: "girl_pilot",
    gender: "nu",
    name: "Nữ Phi Công",
    styleTag: "Năng động",
    accent: "#f43f5e",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg5" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#fb7185"/><stop offset="100%" stop-color="#4c0519"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg5)"/>
      <!-- Tóc đuôi ngựa phía sau -->
      <path d="M82 46 C98 48, 102 72, 92 86 C86 76, 86 64, 80 56 Z" fill="#3b1d1e"/>
      <circle cx="85" cy="48" r="5" fill="#facc15"/>
      <!-- Áo phi công -->
      <path d="M22 118 C25 90, 40 84, 60 84 C80 84, 95 90, 98 118 Z" fill="#0ea5e9"/>
      <path d="M46 84 Q60 98 74 84" fill="#fef08a"/>
      <!-- Mặt & Tóc mái -->
      <circle cx="60" cy="59" r="26" fill="#ffe4c4"/>
      <path d="M33 58 C32 30, 88 30, 87 58 C78 44, 66 40, 56 44 C46 40, 38 46, 33 58 Z" fill="#3b1d1e"/>
      <!-- Kính phi công gài trên trán -->
      <rect x="38" y="34" width="20" height="12" rx="6" fill="#38bdf8" stroke="#facc15" stroke-width="2.6"/>
      <rect x="62" y="34" width="20" height="12" rx="6" fill="#38bdf8" stroke="#facc15" stroke-width="2.6"/>
      <line x1="58" y1="40" x2="62" y2="40" stroke="#facc15" stroke-width="2.6"/>
      <!-- Mắt to sáng & Má hồng -->
      <circle cx="49" cy="60" r="3.6" fill="#1e293b"/><circle cx="71" cy="60" r="3.6" fill="#1e293b"/>
      <circle cx="50.3" cy="58.6" r="1.3" fill="#fff"/><circle cx="72.3" cy="58.6" r="1.3" fill="#fff"/>
      <circle cx="42" cy="67" r="4.5" fill="#fb7185" opacity="0.5"/><circle cx="78" cy="67" r="4.5" fill="#fb7185" opacity="0.5"/>
      <path d="M52 72 Q60 80 68 72" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "girl_scholar",
    gender: "nu",
    name: "Cô Bé Thông Thái",
    styleTag: "Học giả",
    accent: "#a855f7",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg6" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#2e1065"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg6)"/>
      <!-- Tóc dài hai bên -->
      <path d="M30 56 C28 84, 34 98, 42 102 L78 102 C86 98, 92 84, 90 56 Z" fill="#2c1810"/>
      <!-- Áo cổ trắng + nơ tím -->
      <path d="M24 118 C27 92, 42 86, 60 86 C78 86, 93 92, 96 118 Z" fill="#7c3aed"/>
      <polygon points="46,86 60,97 74,86" fill="#fff"/>
      <circle cx="60" cy="95" r="4.5" fill="#facc15"/>
      <!-- Mặt -->
      <circle cx="60" cy="59" r="25" fill="#ffe4c4"/>
      <path d="M34 55 C34 32, 86 32, 86 55 C76 42, 44 42, 34 55 Z" fill="#2c1810"/>
      <!-- Mũ nồi dễ thương -->
      <path d="M32 39 C36 18, 86 18, 88 38 C76 34, 46 34, 32 39 Z" fill="#f472b6" stroke="#db2777" stroke-width="2"/>
      <!-- Kính tròn nhỏ -->
      <circle cx="49" cy="60" r="7.5" fill="#fff" fill-opacity="0.25" stroke="#4c1d95" stroke-width="2.4"/>
      <circle cx="71" cy="60" r="7.5" fill="#fff" fill-opacity="0.25" stroke="#4c1d95" stroke-width="2.4"/>
      <line x1="56.5" y1="60" x2="63.5" y2="60" stroke="#4c1d95" stroke-width="2.4"/>
      <circle cx="49" cy="60" r="2.8" fill="#1e293b"/><circle cx="71" cy="60" r="2.8" fill="#1e293b"/>
      <circle cx="42" cy="68" r="4" fill="#f472b6" opacity="0.45"/><circle cx="78" cy="68" r="4" fill="#f472b6" opacity="0.45"/>
      <path d="M53 72 Q60 78 67 72" fill="none" stroke="#be185d" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "girl_star",
    gender: "nu",
    name: "Chiến Binh Sao",
    styleTag: "Ánh sáng",
    accent: "#facc15",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg7" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#1e1b4b"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg7)"/>
      <!-- Hai búi tóc tròn xinh -->
      <circle cx="32" cy="38" r="13" fill="#4a1d1f"/><circle cx="88" cy="38" r="13" fill="#4a1d1f"/>
      <circle cx="32" cy="38" r="13" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="88" cy="38" r="13" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="6 4"/>
      <!-- Áo giáp ánh sao -->
      <path d="M22 118 C25 90, 40 84, 60 84 C80 84, 95 90, 98 118 Z" fill="#ec4899"/>
      <polygon points="60,91 63,99 71,99 65,104 67,112 60,107 53,112 55,104 49,99 57,99" fill="#fef08a"/>
      <!-- Mặt & Tóc mái -->
      <circle cx="60" cy="59" r="26" fill="#ffe4c4"/>
      <path d="M34 55 C35 32, 85 32, 86 55 C74 44, 66 42, 60 48 C54 42, 46 44, 34 55 Z" fill="#4a1d1f"/>
      <!-- Vương miện ngôi sao -->
      <polygon points="60,22 64,32 74,32 66,38 69,47 60,41 51,47 54,38 46,32 56,32" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
      <!-- Mắt cười rạng rỡ -->
      <circle cx="49" cy="61" r="3.6" fill="#0f172a"/><circle cx="71" cy="61" r="3.6" fill="#0f172a"/>
      <circle cx="50.2" cy="59.6" r="1.3" fill="#fff"/><circle cx="72.2" cy="59.6" r="1.3" fill="#fff"/>
      <circle cx="41" cy="68" r="4.5" fill="#fb7185" opacity="0.5"/><circle cx="79" cy="68" r="4.5" fill="#fb7185" opacity="0.5"/>
      <path d="M51 72 Q60 81 69 72" fill="none" stroke="#e11d48" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: "girl_tech",
    gender: "nu",
    name: "Kỹ Sư Robot",
    styleTag: "Cá tính",
    accent: "#14b8a6",
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="avBg8" cx="50%" cy="40%" r="65%"><stop offset="0%" stop-color="#14b8a6"/><stop offset="100%" stop-color="#0f172a"/></radialGradient></defs>
      <circle cx="60" cy="60" r="58" fill="url(#avBg8)"/>
      <!-- Tóc bob ngang vai -->
      <path d="M30 56 C28 76, 32 88, 40 90 L80 90 C88 88, 92 76, 90 56 Z" fill="#0f172a"/>
      <!-- Áo khoác năng động -->
      <path d="M22 118 C25 90, 40 84, 60 84 C80 84, 95 90, 98 118 Z" fill="#0d9488"/>
      <rect x="52" y="88" width="16" height="30" fill="#f8fafc"/>
      <!-- Tai nghe tai mèo công nghệ -->
      <polygon points="34,39 39,21 50,34" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
      <polygon points="86,39 81,21 70,34" fill="#38bdf8" stroke="#fff" stroke-width="2"/>
      <path d="M30 56 A30 30 0 0 1 90 56" fill="none" stroke="#38bdf8" stroke-width="5.5" stroke-linecap="round"/>
      <rect x="24" y="48" width="10" height="20" rx="5" fill="#0284c7" stroke="#e0f2fe" stroke-width="2"/>
      <rect x="86" y="48" width="10" height="20" rx="5" fill="#0284c7" stroke="#e0f2fe" stroke-width="2"/>
      <!-- Mặt & Tóc mái bằng -->
      <circle cx="60" cy="59" r="25" fill="#ffe4c4"/>
      <path d="M35 52 C36 32, 84 32, 85 52 L80 50 L40 50 Z" fill="#0f172a"/>
      <circle cx="49" cy="61" r="3.5" fill="#0f172a"/><circle cx="71" cy="61" r="3.5" fill="#0f172a"/>
      <circle cx="50.2" cy="59.7" r="1.2" fill="#fff"/><circle cx="72.2" cy="59.7" r="1.2" fill="#fff"/>
      <circle cx="42" cy="68" r="4.2" fill="#fb7185" opacity="0.48"/><circle cx="78" cy="68" r="4.2" fill="#fb7185" opacity="0.48"/>
      <path d="M52 73 Q60 79 68 72" fill="none" stroke="#e11d48" stroke-width="2.7" stroke-linecap="round"/>
    </svg>`
  }
];

function getAvatarById(avatarId) {
  return HERO_AVATARS.find((a) => a.id === avatarId) || HERO_AVATARS[0];
}

function renderAvatarHTML(avatarId, sizePx = 40) {
  const av = getAvatarById(avatarId);
  return `<span class="avatar-circle" style="width:${sizePx}px;height:${sizePx}px;border-color:${av.accent};">${av.svg}</span>`;
}


// 6. THUẬT TOÁN MÃ GIỚI THIỆU CỘNG TÁC VIÊN (MÃ HÓA SHA-256 + CHECKSUM)
const REFERRAL_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const REFERRAL_SIGN_SECRET = "MMHH_REFERRAL_CTV_LAM_2026";

function computeReferralBodyChecksum(body) {
  const digest = sha256Hex(`${REFERRAL_SIGN_SECRET}|BODY|${body}`);
  const c0 = parseInt(digest.slice(0, 2), 16);
  const c1 = parseInt(digest.slice(2, 4), 16);
  return REFERRAL_ALPHABET[c0 % REFERRAL_ALPHABET.length] + REFERRAL_ALPHABET[c1 % REFERRAL_ALPHABET.length];
}

function generateReferralCode(playerKey) {
  const cleanKey = String(playerKey || "").trim().toLowerCase();
  const digest = sha256Hex(`${REFERRAL_SIGN_SECRET}|${cleanKey}`);
  let body = "";
  for (let i = 0; i < 6; i++) {
    const byteVal = parseInt(digest.slice(i * 2, i * 2 + 2), 16);
    body += REFERRAL_ALPHABET[byteVal % REFERRAL_ALPHABET.length];
  }
  const chk = computeReferralBodyChecksum(body);
  return `CTV-${body}-${chk}`;
}

function verifyReferralCodeFormat(rawCode) {
  const clean = String(rawCode || "").trim().toUpperCase();
  const match = /^CTV-([A-Z2-9]{6})-([A-Z2-9]{2})$/.exec(clean);
  if (!match) return { valid: false, code: clean };
  const body = match[1];
  const chk = match[2];
  return { valid: chk === computeReferralBodyChecksum(body), code: clean };
}

// Tranh hoạt hình SVG dự phòng cho Phòng 12 (tự hiển thị nếu chưa có images/phong12.png)
const ROOM12_FALLBACK_SVG = `
<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;border-radius:18px;box-shadow:0 12px 35px rgba(255,193,7,0.28);">
  <defs>
    <radialGradient id="warmGlow12" cx="50%" cy="48%" r="60%">
      <stop offset="0%" stop-color="#fff6d6"/>
      <stop offset="55%" stop-color="#ffd59e"/>
      <stop offset="100%" stop-color="#f7a97c"/>
    </radialGradient>
    <radialGradient id="halo12" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="100%" stop-color="#ffe082" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="520" height="320" fill="url(#warmGlow12)"/>
  <circle cx="260" cy="165" r="135" fill="url(#halo12)"/>
  <circle cx="85" cy="68" r="5" fill="#fff" opacity="0.85"/>
  <circle cx="435" cy="75" r="4" fill="#fff" opacity="0.8"/>
  <circle cx="130" cy="240" r="3.5" fill="#fff" opacity="0.75"/>
  <circle cx="395" cy="225" r="5" fill="#fff" opacity="0.8"/>
  <path d="M260 44 C260 36, 248 34, 248 44 C248 52, 260 60, 260 60 C260 60, 272 52, 272 44 C272 34, 260 36, 260 44 Z" fill="#ff6b81" opacity="0.9"/>
  <path d="M90 320 C95 235, 130 190, 185 190 C225 190, 245 225, 250 320 Z" fill="#3b82f6"/>
  <circle cx="178" cy="135" r="42" fill="#ffdbb5"/>
  <path d="M136 128 C140 85, 212 82, 220 125 C208 110, 180 105, 148 118 Z" fill="#2d3436"/>
  <path d="M178 134 Q186 127 194 134" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M198 138 Q205 132 211 138" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M185 153 Q196 163 206 153" fill="none" stroke="#c0392b" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="176" cy="147" r="6" fill="#ff9ff3" opacity="0.45"/>
  <path d="M270 320 C275 225, 298 190, 342 190 C395 190, 428 235, 434 320 Z" fill="#fb7185"/>
  <path d="M312 115 C325 78, 405 88, 406 165 C406 200, 385 215, 368 210 C376 180, 378 145, 365 125 Z" fill="#3d2c2e"/>
  <circle cx="342" cy="138" r="40" fill="#ffe0bd"/>
  <path d="M304 128 C312 88, 378 88, 382 132 C365 112, 332 108, 304 128 Z" fill="#3d2c2e"/>
  <path d="M312 140 Q319 133 326 140" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M332 136 Q339 129 346 136" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M318 155 Q329 164 339 155" fill="none" stroke="#c0392b" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="346" cy="149" r="6" fill="#ff9ff3" opacity="0.5"/>
  <path d="M148 258 C182 288, 232 292, 260 282 C290 292, 340 288, 374 256" fill="none" stroke="#ffdbb5" stroke-width="26" stroke-linecap="round"/>
  <ellipse cx="260" cy="248" rx="64" ry="44" fill="#fef08a" stroke="#facc15" stroke-width="3"/>
  <path d="M210 248 Q260 278 310 248" fill="none" stroke="#fde047" stroke-width="4"/>
  <circle cx="260" cy="212" r="30" fill="#ffe4c4"/>
  <path d="M254 184 Q260 174 268 184" fill="none" stroke="#3d2c2e" stroke-width="3" stroke-linecap="round"/>
  <path d="M244 209 L253 213 L244 217" fill="none" stroke="#2d3436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M276 209 L267 213 L276 217" fill="none" stroke="#2d3436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="241" cy="219" r="3" fill="#38bdf8"/>
  <circle cx="279" cy="219" r="3" fill="#38bdf8"/>
  <circle cx="242" cy="222" r="5" fill="#fda4af" opacity="0.7"/>
  <circle cx="278" cy="222" r="5" fill="#fda4af" opacity="0.7"/>
  <ellipse cx="260" cy="226" rx="8" ry="9" fill="#e11d48"/>
  <ellipse cx="260" cy="230" rx="5" ry="3.5" fill="#fda4af"/>
  <path d="M220 198 Q212 206 218 214" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M300 198 Q308 206 302 214" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
</svg>
`;

const GAME_ROOMS = [
  // ===================== TẦNG 1: PHÒNG 1 - 4 (Gợi ý: 10.000 VNĐ/lượt) =====================
  {
    id: 1,
    tier: 1,
    tierName: "Tầng 1: Hành Lang Khởi Nguyên",
    title: "Phòng 01: Lõi Vuông Năng Lượng",
    shapeBadge: "Hình Vuông",
    hintCost: 10000,
    intro: "Căn phòng đang tối mờ! Hãy tìm công tắc bật sáng và xem mảnh giấy dán cạnh cánh cửa.",
    requiredClues: ["light", "paper"],
    cluesInfo: {
      light: "💡 Đèn bật sáng! Sàn căn phòng là <strong>hình vuông</strong> có cạnh <strong>a = 9 m</strong>.",
      paper: "📜 Mật lệnh giấy: <em>\"Ghép liền kết quả Chu vi (P) và Diện tích (S) thành mật mã 4 chữ số!\"</em>"
    },
    decoys: {
      cactus: "🌵 Chậu xương rồng bảo: \"Đừng chọc tớ, gai nhọn lắm! Hãy bấm vào công tắc đèn đi kìa!\""
    },
    encodedAnswer: [370, 391, 405, 356], // 3681
    hints: [
      "Nhớ công thức Hình vuông cạnh a: Chu vi P = a × 4, Diện tích S = a × a.",
      "Với a = 9 m: P = 9 × 4 = 36 (m); S = 9 × 9 = 81 (m²). Viết liền hai số 36 và 81 lại!"
    ],
    successMsg: "Cánh cửa đầu tiên đã bật mở! Nguồn điện dự phòng vừa sáng bừng trở lại. {name} đã nắm vững chìa khóa Hình Vuông — tiến ngay sang Phòng 02!",
    renderSVG: (found) => {
      const lit = found.includes("light");
      const paperRead = found.includes("paper");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${lit ? '#134e4a' : '#0f172a'}"/>
            <stop offset="100%" stop-color="${lit ? '#0f766e' : '#1e293b'}"/>
          </linearGradient>
        </defs>
        <rect width="800" height="440" fill="url(#bg1)"/>
        <line x1="400" y1="0" x2="400" y2="48" stroke="#94a3b8" stroke-width="5"/>
        <circle cx="400" cy="60" r="18" fill="${lit ? '#fde047' : '#475569'}" stroke="#fff" stroke-width="2"/>
        ${lit ? '<polygon points="400,76 170,390 630,390" fill="#fef08a" opacity="0.16"/>' : ''}
        <g>
          <rect x="275" y="135" width="250" height="250" rx="12" fill="${lit ? '#2dd4bf' : '#1e293b'}" fill-opacity="${lit ? '0.28' : '0.6'}" stroke="${lit ? '#5eead4' : '#334155'}" stroke-width="5"/>
          ${lit ? `
            <rect x="275" y="135" width="22" height="22" fill="none" stroke="#fde047" stroke-width="3"/>
            <rect x="503" y="363" width="22" height="22" fill="none" stroke="#fde047" stroke-width="3"/>
            <line x1="400" y1="126" x2="400" y2="144" stroke="#fde047" stroke-width="4"/>
            <line x1="400" y1="376" x2="400" y2="394" stroke="#fde047" stroke-width="4"/>
            <line x1="266" y1="260" x2="284" y2="260" stroke="#fde047" stroke-width="4"/>
            <line x1="516" y1="260" x2="534" y2="260" stroke="#fde047" stroke-width="4"/>
            <rect x="342" y="102" width="116" height="32" rx="8" fill="#0f172a" stroke="#5eead4" stroke-width="2"/>
            <text x="400" y="124" text-anchor="middle" fill="#fde047" font-size="20" font-weight="800">a = 9 m</text>
            <rect x="315" y="232" width="70" height="58" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
            <text x="350" y="269" text-anchor="middle" fill="#38bdf8" font-size="28" font-weight="800">P</text>
            <rect x="415" y="232" width="70" height="58" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="3"/>
            <text x="450" y="269" text-anchor="middle" fill="#34d399" font-size="28" font-weight="800">S</text>
          ` : `
            <text x="400" y="265" text-anchor="middle" fill="#64748b" font-size="22" font-weight="700">??? (Phòng đang tối)</text>
          `}
        </g>
        <g class="hotspot ${lit ? 'done' : 'pulse'}" onclick="inspectClue('light')">
          <rect x="85" y="170" width="66" height="96" rx="12" fill="#f8fafc" stroke="#38bdf8" stroke-width="4"/>
          <rect x="103" y="${lit ? '186' : '212'}" width="30" height="38" rx="6" fill="${lit ? '#22c55e' : '#ef4444'}"/>
          <text x="118" y="288" text-anchor="middle" fill="#e2e8f0" font-size="14" font-weight="700">Công tắc</text>
        </g>
        <g class="hotspot ${paperRead ? 'done' : 'pulse'}" onclick="inspectClue('paper')">
          <rect x="625" y="148" width="96" height="118" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="3" transform="rotate(4 673 207)"/>
          <line x1="642" y1="180" x2="704" y2="180" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <line x1="642" y1="202" x2="695" y2="202" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <line x1="642" y1="224" x2="685" y2="224" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <circle cx="673" cy="154" r="7" fill="#ef4444"/>
          <text x="673" y="290" text-anchor="middle" fill="#fef08a" font-size="14" font-weight="700">Tờ mật lệnh</text>
        </g>
        <g class="hotspot decoy" onclick="inspectDecoy('cactus')">
          <polygon points="90,395 144,395 136,348 98,348" fill="#d97706"/>
          <rect x="108" y="302" width="18" height="48" rx="9" fill="#22c55e"/>
          <path d="M108 328 Q94 328 94 316" fill="none" stroke="#22c55e" stroke-width="10" stroke-linecap="round"/>
          <path d="M126 322 Q140 322 140 310" fill="none" stroke="#22c55e" stroke-width="10" stroke-linecap="round"/>
          <circle cx="114" cy="316" r="2" fill="#0f172a"/>
          <circle cx="121" cy="316" r="2" fill="#0f172a"/>
        </g>
      </svg>`;
    }
  },

  {
    id: 2,
    tier: 1,
    tierName: "Tầng 1: Hành Lang Khởi Nguyên",
    title: "Phòng 02: Khoang Chắn Chữ Nhật",
    shapeBadge: "Hình Chữ Nhật",
    hintCost: 10000,
    intro: "Tia laser đang chắn ngang cánh cửa thép! Hãy dùng cuộn thước kẻ đo cửa và kiểm tra màn hình chú Robot nhỏ.",
    requiredClues: ["ruler", "robot"],
    cluesInfo: {
      ruler: "📏 Thước đo được cánh cửa hình chữ nhật có chiều dài <strong>a = 12 dm</strong> và chiều rộng <strong>b = 80 cm</strong>.",
      robot: "🤖 Chú Robot cảnh báo: <em>\"Nhập Diện tích cánh cửa theo đơn vị <strong>dm²</strong>! Đừng để hai đơn vị khác nhau đánh lừa!\"</em>"
    },
    decoys: {},
    encodedAnswer: [412, 391], // 96
    hints: [
      "Kiểm tra đơn vị đo trước khi nhân! Đổi 80 cm sang đề-xi-mét (dm): 80 cm = 8 dm.",
      "Diện tích hình chữ nhật: S = a × b = 12 × 8 = 96 (dm²)."
    ],
    successMsg: "Quá tỉnh táo! Cạm bẫy đổi đơn vị không thể đánh lừa được {name}! Tia laser đã tắt ngấm — tiến tới Kim Tự Tháp ở Phòng 03!",
    renderSVG: (found) => {
      const measured = found.includes("ruler");
      const botRead = found.includes("robot");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#1e1b4b"/>
        <rect x="200" y="95" width="340" height="220" rx="14" fill="#334155" stroke="#fb923c" stroke-width="6"/>
        <rect x="220" y="115" width="300" height="180" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <line x1="205" y1="150" x2="535" y2="150" stroke="#ef4444" stroke-width="4" stroke-dasharray="12 6"/>
        <line x1="205" y1="205" x2="535" y2="205" stroke="#ef4444" stroke-width="4" stroke-dasharray="12 6"/>
        <line x1="205" y1="260" x2="535" y2="260" stroke="#ef4444" stroke-width="4" stroke-dasharray="12 6"/>
        ${measured ? `
          <line x1="200" y1="70" x2="540" y2="70" stroke="#38bdf8" stroke-width="4"/>
          <rect x="315" y="48" width="110" height="34" rx="8" fill="#0284c7"/>
          <text x="370" y="71" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">a = 12 dm</text>
          <line x1="170" y1="95" x2="170" y2="315" stroke="#facc15" stroke-width="4"/>
          <rect x="52" y="185" width="112" height="36" rx="8" fill="#ca8a04"/>
          <text x="108" y="209" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">b = 80 cm</text>
        ` : `
          <text x="370" y="212" text-anchor="middle" fill="#94a3b8" font-size="19" font-weight="700">Chưa đo kích thước cửa</text>
        `}
        <g class="hotspot ${measured ? 'done' : 'pulse'}" onclick="inspectClue('ruler')">
          <rect x="195" y="346" width="140" height="44" rx="10" fill="#facc15" stroke="#fff" stroke-width="3"/>
          <line x1="215" y1="346" x2="215" y2="364" stroke="#713f12" stroke-width="3"/>
          <line x1="240" y1="346" x2="240" y2="360" stroke="#713f12" stroke-width="3"/>
          <line x1="265" y1="346" x2="265" y2="364" stroke="#713f12" stroke-width="3"/>
          <line x1="290" y1="346" x2="290" y2="360" stroke="#713f12" stroke-width="3"/>
          <line x1="315" y1="346" x2="315" y2="364" stroke="#713f12" stroke-width="3"/>
          <text x="265" y="412" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">Cuộn thước đo</text>
        </g>
        <g class="hotspot ${botRead ? 'done' : 'pulse'}" onclick="inspectClue('robot')">
          <line x1="665" y1="188" x2="665" y2="164" stroke="#94a3b8" stroke-width="5"/>
          <circle cx="665" cy="158" r="9" fill="${botRead ? '#22c55e' : '#facc15'}"/>
          <rect x="615" y="188" width="100" height="72" rx="18" fill="#38bdf8" stroke="#fff" stroke-width="3"/>
          <rect x="630" y="204" width="70" height="36" rx="8" fill="#0f172a"/>
          <circle cx="648" cy="222" r="6" fill="#34d399"/>
          <circle cx="682" cy="222" r="6" fill="#34d399"/>
          <rect x="605" y="268" width="120" height="92" rx="16" fill="#0284c7" stroke="#fff" stroke-width="3"/>
          <rect x="622" y="286" width="86" height="54" rx="8" fill="${botRead ? '#fef08a' : '#0f172a'}"/>
          <text x="665" y="318" text-anchor="middle" fill="${botRead ? '#92400e' : '#38bdf8'}" font-size="15" font-weight="800">${botRead ? 'dm² !' : 'BẤM XEM'}</text>
          <text x="665" y="388" text-anchor="middle" fill="#e0f2fe" font-size="14" font-weight="700">Robot cảnh báo</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 3,
    tier: 1,
    tierName: "Tầng 1: Hành Lang Khởi Nguyên",
    title: "Phòng 03: Tháp Kim Tự Tháp Ánh Sáng",
    shapeBadge: "Hình Tam Giác",
    hintCost: 10000,
    intro: "Một Kim Tự Tháp pha lê đang lơ lửng giữa phòng. Hãy chạm vào tấm bia đá và viên ngọc trên đỉnh tháp!",
    requiredClues: ["tablet", "gem"],
    cluesInfo: {
      tablet: "🪨 Bia đá cổ ghi: Tam giác pha lê có <strong>cạnh đáy a = 20 cm</strong> và <strong>hai cạnh bên đều dài 17 cm</strong>.",
      gem: "💎 Tia sáng đỉnh tháp chiếu thẳng đứng lộ <strong>chiều cao h = 14 cm</strong> và thông điệp: <em>\"Mật mã = Tổng của Chu vi (P) và Diện tích (S)\"</em>."
    },
    decoys: {},
    encodedAnswer: [356, 412, 377], // 194
    hints: [
      "Tính Chu vi P = tổng 3 cạnh = 20 + 17 + 17. Tính Diện tích S = (đáy × cao) : 2.",
      "P = 54 (cm), S = (20 × 14) : 2 = 140 (cm²). Cộng hai số lại: 54 + 140 = 194!"
    ],
    successMsg: "Tuyệt vời! Trụ pha lê đã bừng sáng cả hành lang! {name} chinh phục trọn vẹn hình tam giác — tiến sang Phòng 04!",
    renderSVG: (found) => {
      const hasTablet = found.includes("tablet");
      const hasGem = found.includes("gem");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#0c192c"/>
        <circle cx="110" cy="70" r="3" fill="#fff" opacity="0.6"/>
        <circle cx="690" cy="85" r="4" fill="#fde047" opacity="0.7"/>
        <circle cx="210" cy="120" r="2.5" fill="#38bdf8" opacity="0.7"/>
        <polygon points="400,88 180,330 620,330" fill="#0ea5e9" fill-opacity="0.22" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>
        ${hasGem ? `
          <line x1="400" y1="88" x2="400" y2="330" stroke="#fde047" stroke-width="4" stroke-dasharray="10 7"/>
          <rect x="400" y="308" width="22" height="22" fill="none" stroke="#fde047" stroke-width="3"/>
          <rect x="415" y="205" width="112" height="34" rx="8" fill="#854d0e" stroke="#fde047" stroke-width="2"/>
          <text x="471" y="228" text-anchor="middle" fill="#fef08a" font-size="18" font-weight="800">h = 14 cm</text>
        ` : ''}
        ${hasTablet ? `
          <rect x="336" y="344" width="128" height="34" rx="8" fill="#0369a1" stroke="#7dd3fc" stroke-width="2"/>
          <text x="400" y="367" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">a = 20 cm</text>
          <rect x="195" y="180" width="84" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="237" y="202" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">17 cm</text>
          <rect x="525" y="180" width="84" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="567" y="202" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">17 cm</text>
        ` : ''}
        <g class="hotspot ${hasGem ? 'done' : 'pulse'}" onclick="inspectClue('gem')">
          <polygon points="400,40 426,70 400,100 374,70" fill="#facc15" stroke="#fff" stroke-width="3"/>
          <text x="400" y="28" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">Viên ngọc đỉnh tháp</text>
        </g>
        <g class="hotspot ${hasTablet ? 'done' : 'pulse'}" onclick="inspectClue('tablet')">
          <rect x="60" y="290" width="96" height="106" rx="14" fill="#475569" stroke="#cbd5e1" stroke-width="3"/>
          <text x="108" y="338" text-anchor="middle" fill="#f8fafc" font-size="15" font-weight="800">BIA ĐÁ</text>
          <text x="108" y="360" text-anchor="middle" fill="#93c5fd" font-size="13" font-weight="700">Bấm đọc</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 4,
    tier: 1,
    tierName: "Tầng 1: Hành Lang Khởi Nguyên",
    title: "Phòng 04: Viên Pha Lê Hình Thoi",
    shapeBadge: "Hình Thoi",
    hintCost: 10000,
    intro: "Viên pha lê tím đang hút năng lượng Trái Đất! Dùng kính quét X-quang trên bàn soi vào lõi pha lê và đọc mật thư sau bệ đá.",
    requiredClues: ["xray", "scroll"],
    cluesInfo: {
      xray: "🔬 Kính X-quang quét xuyên lõi pha lê hình thoi, lộ hai đường chéo vuông góc: <strong>m = 16 m</strong> và <strong>n = 15 m</strong>.",
      scroll: "📜 Bức mật thư ghi: <em>\"Nhập Diện tích mặt pha lê hình thoi (m²) để ngắt kết nối hút năng lượng!\"</em>"
    },
    decoys: {},
    encodedAnswer: [356, 363, 349], // 120
    hints: [
      "Diện tích hình thoi bằng tích độ dài hai đường chéo chia cho 2: S = (m × n) : 2.",
      "Thay số: S = (16 × 15) : 2 = 240 : 2 = 120 (m²)."
    ],
    successMsg: "XUẤT SẮC! Toàn bộ Tầng 1 đã được giải phóng! Trái Đất vừa khôi phục 35% năng lượng. Sẵn sàng bước vào Tầng 2 cùng {name}!",
    renderSVG: (found) => {
      const hasXray = found.includes("xray");
      const hasScroll = found.includes("scroll");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#1e1035"/>
        <polygon points="300,395 500,395 470,348 330,348" fill="#4c1d95" stroke="#a78bfa" stroke-width="3"/>
        <polygon points="400,65 565,195 400,325 235,195" fill="#9333ea" fill-opacity="0.35" stroke="#c084fc" stroke-width="5"/>
        ${hasXray ? `
          <line x1="235" y1="195" x2="565" y2="195" stroke="#38bdf8" stroke-width="4" stroke-dasharray="10 6"/>
          <line x1="400" y1="65" x2="400" y2="325" stroke="#4ade80" stroke-width="4" stroke-dasharray="10 6"/>
          <rect x="400" y="175" width="20" height="20" fill="none" stroke="#fde047" stroke-width="3"/>
          <rect x="455" y="160" width="96" height="30" rx="8" fill="#0284c7"/>
          <text x="503" y="181" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">m = 16 m</text>
          <rect x="352" y="242" width="96" height="30" rx="8" fill="#15803d"/>
          <text x="400" y="263" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">n = 15 m</text>
        ` : `
          <text x="400" y="200" text-anchor="middle" fill="#d8b4fe" font-size="18" font-weight="700">Lõi pha lê đang bị che kín</text>
        `}
        <g class="hotspot ${hasXray ? 'done' : 'pulse'}" onclick="inspectClue('xray')">
          <circle cx="115" cy="215" r="40" fill="#0ea5e9" fill-opacity="0.35" stroke="#38bdf8" stroke-width="6"/>
          <line x1="143" y1="244" x2="176" y2="278" stroke="#e2e8f0" stroke-width="10" stroke-linecap="round"/>
          <text x="115" y="221" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">X-RAY</text>
          <text x="115" y="298" text-anchor="middle" fill="#7dd3fc" font-size="14" font-weight="700">Kính quét X-quang</text>
        </g>
        <g class="hotspot ${hasScroll ? 'done' : 'pulse'}" onclick="inspectClue('scroll')">
          <rect x="615" y="268" width="115" height="62" rx="14" fill="#fde68a" stroke="#f59e0b" stroke-width="4"/>
          <circle cx="622" cy="299" r="14" fill="#d97706"/>
          <circle cx="723" cy="299" r="14" fill="#d97706"/>
          <text x="672" y="305" text-anchor="middle" fill="#78350f" font-size="15" font-weight="800">MẬT THƯ</text>
          <text x="672" y="356" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="700">Mở mật thư</text>
        </g>
      </svg>`;
    }
  },

  // ===================== TẦNG 2: PHÒNG 5 - 8 (Gợi ý: 10.000 VNĐ/lượt) =====================
  {
    id: 5,
    tier: 2,
    tierName: "Tầng 2: Khu Vực Kỹ Thuật Hình Học",
    title: "Phòng 05: Cây Cầu Hình Bình Hành",
    shapeBadge: "Hình Bình Hành",
    hintCost: 10000,
    intro: "Cây cầu năng lượng đang thiếu trụ đỡ độ cao! Hãy kiểm tra bảng điện tử và mở hộp dụng cụ kỹ sư.",
    requiredClues: ["board", "toolbox"],
    cluesInfo: {
      board: "🖥️ Bảng điện tử quét mặt cầu hình bình hành: <strong>cạnh đáy a = 25 m</strong>, cạnh nghiêng <strong>b = 14 m</strong>, <strong>diện tích S = 300 m²</strong>.",
      toolbox: "🧰 Sổ tay kỹ sư ghi chú: <em>\"Nhập <strong>chiều cao h (mét)</strong> của mặt cầu. Mẹo: Cạnh nghiêng không phải chiều cao — cẩn thận số gây nhiễu!\"</em>"
    },
    decoys: {
      cat: "🐱 Mèo Robot đang ngáy khò khò trên thành cầu: \"Meow... tớ không biết chiều cao đâu, hỏi hộp dụng cụ ấy!\""
    },
    encodedAnswer: [356, 363], // 12
    hints: [
      "Công thức diện tích hình bình hành là S = a × h (số 14 m là cạnh bên gây nhiễu, không dùng!).",
      "Tìm chiều cao h = S : a = 300 : 25 = 12 (m)."
    ],
    successMsg: "Bản lĩnh lắm {name}! Bạn đã né trọn con số gây nhiễu và nâng cây cầu ánh sáng lên đúng độ cao an toàn. Tiến thẳng tới Phòng 06!",
    renderSVG: (found) => {
      const hasBoard = found.includes("board");
      const hasTools = found.includes("toolbox");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#0f172a"/>
        <rect x="0" y="330" width="800" height="110" fill="#1d4ed8" opacity="0.25"/>
        <polygon points="240,140 580,140 500,305 160,305" fill="#0ea5e9" fill-opacity="0.28" stroke="#38bdf8" stroke-width="5"/>
        <line x1="240" y1="140" x2="240" y2="305" stroke="#fde047" stroke-width="4" stroke-dasharray="9 6"/>
        <rect x="240" y="285" width="20" height="20" fill="none" stroke="#fde047" stroke-width="3"/>
        <text x="262" y="232" fill="#fde047" font-size="22" font-weight="800">h = ? m</text>
        ${hasBoard ? `
          <rect x="285" y="318" width="120" height="32" rx="8" fill="#0284c7"/>
          <text x="345" y="340" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">a = 25 m</text>
          <rect x="526" y="210" width="96" height="30" rx="8" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
          <text x="574" y="231" text-anchor="middle" fill="#cbd5e1" font-size="15" font-weight="700">b = 14 m</text>
          <rect x="340" y="195" width="136" height="36" rx="10" fill="#065f46" stroke="#34d399" stroke-width="2"/>
          <text x="408" y="219" text-anchor="middle" fill="#a7f3d0" font-size="18" font-weight="800">S = 300 m²</text>
        ` : ''}
        <g class="hotspot ${hasBoard ? 'done' : 'pulse'}" onclick="inspectClue('board')">
          <rect x="46" y="62" width="138" height="82" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
          <text x="115" y="98" text-anchor="middle" fill="#38bdf8" font-size="15" font-weight="800">BẢNG QUÉT</text>
          <text x="115" y="122" text-anchor="middle" fill="#e2e8f0" font-size="13">Bấm xem số đo</text>
        </g>
        <g class="hotspot ${hasTools ? 'done' : 'pulse'}" onclick="inspectClue('toolbox')">
          <rect x="630" y="286" width="118" height="74" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          <path d="M665 286 L665 268 L713 268 L713 286" fill="none" stroke="#e2e8f0" stroke-width="6"/>
          <rect x="678" y="314" width="22" height="16" rx="3" fill="#facc15"/>
          <text x="689" y="384" text-anchor="middle" fill="#fca5a5" font-size="14" font-weight="700">Hộp kỹ sư</text>
        </g>
        <g class="hotspot decoy" onclick="inspectDecoy('cat')">
          <ellipse cx="670" cy="112" rx="34" ry="24" fill="#cbd5e1"/>
          <polygon points="642,96 650,74 662,92" fill="#cbd5e1"/>
          <polygon points="698,96 690,74 678,92" fill="#cbd5e1"/>
          <path d="M654 112 Q660 118 666 112" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <path d="M674 112 Q680 118 686 112" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <text x="712" y="88" fill="#94a3b8" font-size="14" font-weight="800">Zzz</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 6,
    tier: 2,
    tierName: "Tầng 2: Khu Vực Kỹ Thuật Hình Học",
    title: "Phòng 06: Cổng Thang Vàng & Chiều Cao Chung",
    shapeBadge: "Hình Thang • Nối Đoạn",
    hintCost: 10000,
    intro: "Cánh cổng hình thang ABCD bị thiếu số đo chiều cao! Hãy dùng cuộn dây phát sáng góc phòng để nối đường chéo và tìm thẻ gợi ý.",
    requiredClues: ["rope", "card"],
    cluesInfo: {
      rope: "🪢 Dây nối đường chéo <strong>BD</strong> đã hiện diện tích tam giác xanh: <strong>S(BCD) = 90 cm²</strong> (đáy bé AB = 12 cm, đáy lớn CD = 18 cm).",
      card: "🃏 Tấm thẻ trong hốc tường: <em>\"Hình thang ABCD và tam giác BCD có <strong>chung chiều cao</strong>! Hãy tính Diện tích cả cánh cổng hình thang ABCD (cm²).\"</em>"
    },
    decoys: {},
    encodedAnswer: [356, 384, 349], // 150
    hints: [
      "Tìm chiều cao chung h từ tam giác BCD trước: h = (S(BCD) × 2) : CD = (90 × 2) : 18 = 10 (cm).",
      "Tính diện tích hình thang ABCD: S = ((12 + 18) × 10) : 2 = 150 (cm²)."
    ],
    successMsg: "Quá đỉnh! Kỹ thuật nhìn ra \"chiều cao chung\" giúp {name} phá tan cánh cổng thang vàng! Phía trước là Phòng 07!",
    renderSVG: (found) => {
      const hasRope = found.includes("rope");
      const hasCard = found.includes("card");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#1c1917"/>
        <polygon points="270,115 510,115 610,335 190,335" fill="#f59e0b" fill-opacity="0.22" stroke="#fbbf24" stroke-width="5"/>
        ${hasRope ? `
          <polygon points="510,115 610,335 190,335" fill="#10b981" fill-opacity="0.38" stroke="#34d399" stroke-width="4"/>
          <line x1="510" y1="115" x2="190" y2="335" stroke="#fde047" stroke-width="5" stroke-dasharray="10 6"/>
          <line x1="510" y1="115" x2="510" y2="335" stroke="#f8fafc" stroke-width="3" stroke-dasharray="6 6"/>
          <rect x="492" y="317" width="18" height="18" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
          <rect x="370" y="232" width="144" height="36" rx="8" fill="#065f46" stroke="#6ee7b7" stroke-width="2"/>
          <text x="442" y="256" text-anchor="middle" fill="#ecfdf5" font-size="16" font-weight="800">S(BCD) = 90 cm²</text>
        ` : ''}
        <text x="252" y="108" fill="#fef08a" font-size="22" font-weight="800">A</text>
        <text x="518" y="108" fill="#fef08a" font-size="22" font-weight="800">B</text>
        <text x="622" y="346" fill="#fef08a" font-size="22" font-weight="800">C</text>
        <text x="166" y="346" fill="#fef08a" font-size="22" font-weight="800">D</text>
        <rect x="330" y="74" width="120" height="32" rx="8" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
        <text x="390" y="96" text-anchor="middle" fill="#fef3c7" font-size="16" font-weight="800">AB = 12 cm</text>
        <rect x="330" y="348" width="130" height="32" rx="8" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
        <text x="395" y="370" text-anchor="middle" fill="#fef3c7" font-size="16" font-weight="800">CD = 18 cm</text>
        <g class="hotspot ${hasRope ? 'done' : 'pulse'}" onclick="inspectClue('rope')">
          <circle cx="96" cy="245" r="38" fill="#059669" stroke="#6ee7b7" stroke-width="4"/>
          <circle cx="96" cy="245" r="22" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="8 5"/>
          <text x="96" y="306" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="700">Cuộn dây nối BD</text>
        </g>
        <g class="hotspot ${hasCard ? 'done' : 'pulse'}" onclick="inspectClue('card')">
          <rect x="655" y="140" width="94" height="114" rx="12" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/>
          <text x="702" y="190" text-anchor="middle" fill="#92400e" font-size="15" font-weight="800">THẺ</text>
          <text x="702" y="212" text-anchor="middle" fill="#92400e" font-size="15" font-weight="800">GỢI Ý</text>
          <text x="702" y="278" text-anchor="middle" fill="#fde68a" font-size="14" font-weight="700">Bấm đọc thẻ</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 7,
    tier: 2,
    tierName: "Tầng 2: Khu Vực Kỹ Thuật Hình Học",
    title: "Phòng 07: Khiên Khuyết Góc & Đường Kẻ Phụ",
    shapeBadge: "Tứ Giác • Chia Hình",
    hintCost: 10000,
    intro: "Tấm khiên tứ giác ABCD có góc A và D vuông nhưng cạnh BC vát chéo. Hãy cầm cây bút laser kẻ đường phụ BH để chia hình!",
    requiredClues: ["laserpen", "note7"],
    cluesInfo: {
      laserpen: "🖊️ Bút laser kẻ đường <strong>BH ⊥ DC</strong> tách tấm khiên (AB = 10 m, AD = 12 m, DC = 15 m) thành <strong>Hình chữ nhật ABHD</strong> và <strong>Tam giác vuông BHC</strong>.",
      note7: "📋 Mảnh giấy kẹp trên khiên: <em>\"Tính tổng diện tích hai mảnh vừa chia (m²) để vô hiệu hóa tấm khiên!\"</em>"
    },
    decoys: {},
    encodedAnswer: [356, 384, 349], // 150
    hints: [
      "Hình chữ nhật ABHD có S = 10 × 12 = 120 (m²). Tam giác vuông BHC có đáy HC = 15 - 10 = 5 (m), chiều cao BH = 12 (m).",
      "Diện tích tam giác BHC = (5 × 12) : 2 = 30 (m²). Tổng diện tích = 120 + 30 = 150 (m²)."
    ],
    successMsg: "Tuyệt đỉnh tư duy không gian! {name} vừa dùng đường kẻ phụ cắt gọn ổ khóa số 07. Chuẩn bị đối mặt với tia sét tại Phòng 08!",
    renderSVG: (found) => {
      const hasLaser = found.includes("laserpen");
      const hasNote = found.includes("note7");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#0f172a"/>
        ${hasLaser ? `
          <rect x="220" y="105" width="220" height="240" fill="#0284c7" fill-opacity="0.35" stroke="#38bdf8" stroke-width="4"/>
          <polygon points="440,105 550,345 440,345" fill="#ea580c" fill-opacity="0.4" stroke="#fb923c" stroke-width="4"/>
          <line x1="440" y1="105" x2="440" y2="345" stroke="#4ade80" stroke-width="5" stroke-dasharray="10 6"/>
          <rect x="440" y="325" width="20" height="20" fill="none" stroke="#4ade80" stroke-width="3"/>
          <text x="434" y="372" fill="#4ade80" font-size="20" font-weight="800">H</text>
          <text x="330" y="232" text-anchor="middle" fill="#bae6fd" font-size="16" font-weight="800">HCN ABHD</text>
          <text x="482" y="285" text-anchor="middle" fill="#fed7aa" font-size="15" font-weight="800">△ BHC</text>
        ` : `
          <polygon points="220,105 440,105 550,345 220,345" fill="#334155" stroke="#38bdf8" stroke-width="5"/>
        `}
        <rect x="220" y="105" width="22" height="22" fill="none" stroke="#ef4444" stroke-width="3.5"/>
        <rect x="220" y="323" width="22" height="22" fill="none" stroke="#ef4444" stroke-width="3.5"/>
        <text x="200" y="102" fill="#fff" font-size="21" font-weight="800">A</text>
        <text x="446" y="102" fill="#fff" font-size="21" font-weight="800">B</text>
        <text x="562" y="354" fill="#fff" font-size="21" font-weight="800">C</text>
        <text x="198" y="356" fill="#fff" font-size="21" font-weight="800">D</text>
        <rect x="278" y="64" width="104" height="30" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <text x="330" y="85" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">AB = 10 m</text>
        <rect x="100" y="208" width="108" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <text x="154" y="230" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">AD = 12 m</text>
        <rect x="315" y="378" width="120" height="32" rx="8" fill="#1e293b" stroke="#fb923c" stroke-width="2"/>
        <text x="375" y="400" text-anchor="middle" fill="#fdba74" font-size="16" font-weight="800">DC = 15 m</text>
        <g class="hotspot ${hasLaser ? 'done' : 'pulse'}" onclick="inspectClue('laserpen')">
          <rect x="615" y="120" width="126" height="40" rx="20" fill="#22c55e" stroke="#fff" stroke-width="3" transform="rotate(-22 678 140)"/>
          <circle cx="622" cy="162" r="8" fill="#fde047"/>
          <text x="678" y="205" text-anchor="middle" fill="#86efac" font-size="14" font-weight="700">Bút laser kẻ BH</text>
        </g>
        <g class="hotspot ${hasNote ? 'done' : 'pulse'}" onclick="inspectClue('note7')">
          <rect x="635" y="265" width="98" height="86" rx="10" fill="#fef08a" stroke="#eab308" stroke-width="3"/>
          <text x="684" y="304" text-anchor="middle" fill="#713f12" font-size="15" font-weight="800">MỆNH</text>
          <text x="684" y="325" text-anchor="middle" fill="#713f12" font-size="15" font-weight="800">LỆNH</text>
          <text x="684" y="374" text-anchor="middle" fill="#fef08a" font-size="14" font-weight="700">Đọc mệnh lệnh</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 8,
    tier: 2,
    tierName: "Tầng 2: Khu Vực Kỹ Thuật Hình Học",
    title: "Phòng 08: Trụ Sét & Đường Cao Gián Tiếp",
    shapeBadge: "Tam Giác Vuông",
    hintCost: 10000,
    intro: "Tia sét AH đang khóa chặt lõi! Hãy bấm nút Xoay lăng kính để đổi góc nhìn và bấm vào tia sét AH để xem yêu cầu.",
    requiredClues: ["prism", "bolt"],
    cluesInfo: {
      prism: "🔄 Góc nhìn lăng kính sáng lên: Tam giác ABC <strong>vuông tại A</strong> có 2 cạnh góc vuông <strong>AB = 6 cm, AC = 8 cm</strong> và cạnh huyền <strong>BC = 10 cm</strong>. Hãy tính diện tích trước!",
      bolt: "⚡ Tia sét AH ⊥ BC yêu cầu: <em>\"Nhập chính xác độ dài đường cao <strong>AH (cm)</strong> dưới dạng số thập phân (ví dụ: 4,8)!\"</em>"
    },
    decoys: {},
    allowDecimalComma: true,
    encodedAnswer: [377, 335, 405], // 4.8
    hints: [
      "Bước 1: Tính diện tích tam giác vuông ABC bằng 2 cạnh góc vuông: S = (6 × 8) : 2 = 24 (cm²).",
      "Bước 2: Dùng công thức ngược với đáy BC = 10 cm: AH = (S × 2) : BC = (24 × 2) : 10 = 4,8 (cm)."
    ],
    successMsg: "PHI THƯỜNG! Tám cánh cửa kiên cố nhất đã bị {name} khuất phục! Bạn chính thức bước vào Tầng 3: Vùng Lõi Tối Thượng!",
    renderSVG: (found) => {
      const hasPrism = found.includes("prism");
      const hasBolt = found.includes("bolt");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#0b1120"/>
        <polygon points="340,95 190,320 620,320" fill="#1e3a8a" fill-opacity="0.35" stroke="${hasPrism ? '#facc15' : '#38bdf8'}" stroke-width="5" stroke-linejoin="round"/>
        ${hasPrism ? `
          <line x1="340" y1="95" x2="190" y2="320" stroke="#fde047" stroke-width="7"/>
          <line x1="340" y1="95" x2="620" y2="320" stroke="#fde047" stroke-width="7"/>
        ` : ''}
        <path d="M326 116 L347 130 L361 109" fill="none" stroke="#ef4444" stroke-width="4"/>
        <g class="hotspot ${hasBolt ? 'done' : 'pulse'}" onclick="inspectClue('bolt')">
          <line x1="340" y1="95" x2="340" y2="320" stroke="#22d3ee" stroke-width="6" stroke-dasharray="10 6"/>
          <rect x="340" y="298" width="22" height="22" fill="none" stroke="#22d3ee" stroke-width="3"/>
          <rect x="352" y="195" width="96" height="36" rx="10" fill="#0e7490" stroke="#67e8f9" stroke-width="2.5"/>
          <text x="400" y="219" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">AH = ? cm</text>
        </g>
        <text x="332" y="80" fill="#fff" font-size="22" font-weight="800">A</text>
        <text x="166" y="336" fill="#fff" font-size="22" font-weight="800">B</text>
        <text x="632" y="336" fill="#fff" font-size="22" font-weight="800">C</text>
        <text x="332" y="348" fill="#22d3ee" font-size="20" font-weight="800">H</text>
        <rect x="148" y="175" width="106" height="32" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
        <text x="201" y="197" text-anchor="middle" fill="#fef08a" font-size="16" font-weight="800">AB = 6 cm</text>
        <rect x="492" y="175" width="106" height="32" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
        <text x="545" y="197" text-anchor="middle" fill="#fef08a" font-size="16" font-weight="800">AC = 8 cm</text>
        <rect x="372" y="352" width="118" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
        <text x="431" y="374" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">BC = 10 cm</text>
        <g class="hotspot ${hasPrism ? 'done' : 'pulse'}" onclick="inspectClue('prism')">
          <rect x="615" y="55" width="144" height="58" rx="16" fill="#7c3aed" stroke="#ddd6fe" stroke-width="3"/>
          <text x="687" y="81" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">🔄 XOAY</text>
          <text x="687" y="101" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">LĂNG KÍNH</text>
        </g>
      </svg>`;
    }
  },

  // ===================== TẦNG 3: PHÒNG 9 (10k), 10 (20k), 11 (50k), 12 (Trái tim: 100k) =====================
  {
    id: 9,
    tier: 3,
    tierName: "Tầng 3: Vùng Lõi Tối Thượng",
    title: "Phòng 09: Sàn Lõi Chữ L Hợp Nhất",
    shapeBadge: "Ghép Hình Chữ L",
    hintCost: 10000,
    intro: "Sàn lõi năng lượng có hình chữ L liền khối. Hãy gạt cần phân vùng để chia khối và bấm vào màn hình trung tâm!",
    requiredClues: ["lever", "core"],
    cluesInfo: {
      lever: "🕹️ Cần gạt đã tách sàn chữ L thành 2 hình chữ nhật: <strong>Khối đứng trái (10 m × 4 m)</strong> và <strong>Khối ngang phải (6 m × 5 m)</strong>.",
      core: "💻 Màn hình lõi trung tâm yêu cầu: <em>\"Nhập Tổng diện tích toàn bộ sàn chữ L (m²)!\"</em>"
    },
    decoys: {},
    encodedAnswer: [398, 349], // 70
    hints: [
      "Tính riêng diện tích từng hình chữ nhật rồi cộng lại.",
      "Khối trái: 10 × 4 = 40 (m²). Khối phải: 6 × 5 = 30 (m²). Tổng = 40 + 30 = 70 (m²)."
    ],
    successMsg: "CỬA SỐ 09 ĐÃ VỠ TAN! Nguồn năng lượng bóng tối đang rung chuyển dữ dội! Chỉ còn 3 CĂN PHÒNG ĐẶC BIỆT CUỐI CÙNG — hãy mở to đôi mắt quan sát ở Phòng 10!",
    renderSVG: (found) => {
      const hasLever = found.includes("lever");
      const hasCore = found.includes("core");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#091526"/>
        ${hasLever ? `
          <rect x="230" y="75" width="120" height="300" fill="#0ea5e9" fill-opacity="0.38" stroke="#38bdf8" stroke-width="5"/>
          <rect x="350" y="225" width="180" height="150" fill="#10b981" fill-opacity="0.38" stroke="#34d399" stroke-width="5"/>
          <line x1="350" y1="225" x2="350" y2="375" stroke="#fde047" stroke-width="6" stroke-dasharray="10 6"/>
          <text x="172" y="230" fill="#7dd3fc" font-size="18" font-weight="800">10 m</text>
          <text x="290" y="62" text-anchor="middle" fill="#7dd3fc" font-size="18" font-weight="800">4 m</text>
          <text x="440" y="210" text-anchor="middle" fill="#6ee7b7" font-size="18" font-weight="800">6 m</text>
          <text x="556" y="305" fill="#6ee7b7" font-size="18" font-weight="800">5 m</text>
          <text x="290" y="230" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">Khối 1</text>
          <text x="440" y="305" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">Khối 2</text>
        ` : `
          <polygon points="230,75 350,75 350,225 530,225 530,375 230,375" fill="#1e293b" stroke="#38bdf8" stroke-width="5"/>
          <text x="320" y="310" fill="#94a3b8" font-size="18" font-weight="700">Sàn chữ L chưa phân vùng</text>
        `}
        <g class="hotspot ${hasLever ? 'done' : 'pulse'}" onclick="inspectClue('lever')">
          <rect x="52" y="250" width="84" height="110" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="3"/>
          <line x1="94" y1="305" x2="${hasLever ? '122' : '66'}" y2="262" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
          <circle cx="${hasLever ? '122' : '66'}" cy="262" r="14" fill="${hasLever ? '#22c55e' : '#ef4444'}"/>
          <text x="94" y="384" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">Cần gạt tách khối</text>
        </g>
        <g class="hotspot ${hasCore ? 'done' : 'pulse'}" onclick="inspectClue('core')">
          <rect x="610" y="95" width="142" height="106" rx="14" fill="#0f172a" stroke="#34d399" stroke-width="4"/>
          <text x="681" y="142" text-anchor="middle" fill="#34d399" font-size="15" font-weight="800">MÀN HÌNH LÕI</text>
          <text x="681" y="168" text-anchor="middle" fill="#cbd5e1" font-size="13">Bấm xem nhiệm vụ</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 10,
    tier: 3,
    tierName: "Tầng 3: Vùng Lõi Tối Thượng",
    title: "Phòng 10: Tam Giác & Dãy Bàn Máy Tính",
    shapeBadge: "Level Quan Sát",
    hintCost: 20000,
    intro: "Hệ thống đo tự động đã hỏng — không có số đo đáy hay chiều cao! Hãy bấm kiểm tra 1 chiếc bàn máy tính ở đáy, 1 ô gạch sáng ở chiều cao và màn hình máy chủ trên đỉnh!",
    requiredClues: ["desk", "tile", "server"],
    cluesInfo: {
      desk: "💻 Nhãn trên MỖI chiếc bàn máy tính ghi <strong>2 m</strong>! Hãy tự đếm kỹ xem có bao nhiêu bàn xếp kín cạnh đáy nhé!",
      tile: "🟦 Nhãn trên MỖI ô gạch sáng dọc đường cao ghi <strong>3 m</strong>! Hãy tự đếm xem có bao nhiêu ô gạch nối từ đỉnh xuống đáy!",
      server: "🖥️ Màn hình máy chủ yêu cầu: <em>\"Nhập Diện tích mặt sàn hình tam giác (m²) để mở khóa trạm dữ liệu!\"</em>"
    },
    decoys: {},
    encodedAnswer: [356, 405, 349], // 180
    hints: [
      "Đếm thật kỹ trên hình: cạnh đáy có 10 chiếc bàn máy tính (mỗi bàn 2 m), đường cao có 6 ô gạch sáng (mỗi ô 3 m).",
      "Cạnh đáy = 10 × 2 = 20 (m); Chiều cao = 6 × 3 = 18 (m). Diện tích tam giác = (20 × 18) : 2 = 180 (m²)."
    ],
    successMsg: "ĐÔI MẮT TINH ANH CỦA NHÀ THÁM HIỂM! Không một chi tiết nhỏ nào qua mắt được {name}! Chỉ còn 2 CĂN PHÒNG NỮA thôi — tiến tới Phòng 11!",
    renderSVG: (found) => {
      const hasDesk = found.includes("desk");
      const hasTile = found.includes("tile");
      const hasServer = found.includes("server");

      let desksSVG = "";
      for (let i = 0; i < 10; i++) {
        const x = 100 + i * 60;
        desksSVG += `
          <g class="hotspot ${hasDesk ? 'done' : 'pulse'}" onclick="inspectClue('desk')">
            <rect x="${x + 2}" y="348" width="56" height="34" rx="5" fill="#0ea5e9" stroke="#e0f2fe" stroke-width="2"/>
            <rect x="${x + 14}" y="330" width="32" height="18" rx="3" fill="#1e293b" stroke="#7dd3fc" stroke-width="2"/>
            <rect x="${x + 27}" y="346" width="6" height="4" fill="#94a3b8"/>
            <text x="${x + 30}" y="370" text-anchor="middle" fill="${hasDesk ? '#fef08a' : '#bae6fd'}" font-size="13" font-weight="800">${hasDesk ? '2m' : '?'}</text>
          </g>`;
      }

      let tilesSVG = "";
      const tileH = 280 / 6;
      for (let j = 0; j < 6; j++) {
        const y = 65 + j * tileH;
        tilesSVG += `
          <g class="hotspot ${hasTile ? 'done' : 'pulse'}" onclick="inspectClue('tile')">
            <rect x="378" y="${y + 2}" width="44" height="${tileH - 4}" rx="6" fill="#10b981" fill-opacity="0.72" stroke="#a7f3d0" stroke-width="2"/>
            <text x="400" y="${y + tileH / 2 + 5}" text-anchor="middle" fill="${hasTile ? '#fef08a' : '#ecfdf5'}" font-size="14" font-weight="800">${hasTile ? '3m' : '?'}</text>
          </g>`;
      }

      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#0b132b"/>
        <polygon points="400,65 100,345 700,345" fill="#1d4ed8" fill-opacity="0.22" stroke="#60a5fa" stroke-width="4" stroke-linejoin="round"/>
        <rect x="422" y="327" width="18" height="18" fill="none" stroke="#fde047" stroke-width="2.5"/>
        ${tilesSVG}
        ${desksSVG}
        <text x="400" y="408" text-anchor="middle" fill="#93c5fd" font-size="14" font-weight="700">Dãy bàn máy tính xếp kín cạnh đáy (bấm vào bàn bất kỳ)</text>
        <g class="hotspot ${hasServer ? 'done' : 'pulse'}" onclick="inspectClue('server')">
          <rect x="336" y="10" width="128" height="46" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="3"/>
          <text x="400" y="38" text-anchor="middle" fill="#fde047" font-size="14" font-weight="800">🖥️ MÁY CHỦ</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 11,
    tier: 3,
    tierName: "Tầng 3: Vùng Lõi Tối Thượng",
    title: "Phòng 11: Căn Phòng Tĩnh Lặng & Chiếc Tai Nghe",
    shapeBadge: "Suy Luận Mật Mã",
    hintCost: 50000,
    intro: "Giữa căn phòng hình chữ nhật đặt một chiếc tai nghe kỳ lạ. Hãy xem bản vẽ phòng, đeo thử tai nghe lên và đọc tấm bảng cạnh cửa!",
    requiredClues: ["blueprint", "headphone", "plaque"],
    cluesInfo: {
      blueprint: "📐 Bản vẽ kiến trúc: Căn phòng hình chữ nhật có chiều dài <strong>12 m</strong>, chiều rộng <strong>7 m</strong>.",
      headphone: "🎧 <strong>Bạn đeo tai nghe vào...</strong> chỉ nghe một tiếng xè rất nhỏ rồi im bặt! <em>Hoàn toàn không nghe thấy bất kỳ âm thanh nào cả!</em>",
      plaque: "🪧 Tấm bảng khóa cửa ghi công thức: <strong>Mật mã = Diện tích phòng (m²) + Mã số của chiếc tai nghe</strong>."
    },
    decoys: {},
    encodedAnswer: [356, 349, 405], // 108
    hints: [
      "Diện tích phòng = 12 × 7 = 84 (m²). Còn chiếc tai nghe bị hỏng không nghe thấy gì gọi là \"TAI HƯ\" — hãy thử nói lái cụm từ này!",
      "Nói lái: \"TAI HƯ\" → \"TƯ HAI\" → số 24! Cộng lại: 84 + 24 = 108!"
    ],
    successMsg: "QUÁ ĐỈNH CAO! Một pha suy luận ngôn ngữ – toán học xuất thần của {name}! Hắc Ám Vô Cực đã hoàn toàn thất thủ! Giờ đây, cánh cửa PHÒNG 12 đang ở ngay trước mắt bạn!",
    renderSVG: (found) => {
      const hasPlan = found.includes("blueprint");
      const hasPhone = found.includes("headphone");
      const hasPlaque = found.includes("plaque");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <rect width="800" height="440" fill="#111827"/>
        <rect x="135" y="75" width="530" height="295" rx="14" fill="#1f2937" stroke="#6366f1" stroke-width="5"/>
        ${hasPlan ? `
          <rect x="335" y="54" width="130" height="32" rx="8" fill="#4f46e5"/>
          <text x="400" y="76" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">Dài = 12 m</text>
          <rect x="52" y="206" width="108" height="32" rx="8" fill="#4f46e5"/>
          <text x="106" y="228" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">Rộng = 7 m</text>
        ` : ''}
        <ellipse cx="400" cy="285" rx="86" ry="26" fill="#312e81" stroke="#818cf8" stroke-width="3"/>
        <g class="hotspot ${hasPhone ? 'done' : 'pulse'}" onclick="inspectClue('headphone')">
          <path d="M352 232 A48 48 0 0 1 448 232" fill="none" stroke="#facc15" stroke-width="11" stroke-linecap="round"/>
          <rect x="338" y="224" width="24" height="48" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          <rect x="438" y="224" width="24" height="48" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          ${hasPhone ? `
            <rect x="305" y="122" width="190" height="44" rx="10" fill="#0f172a" stroke="#ef4444" stroke-width="2.5"/>
            <line x1="322" y1="144" x2="478" y2="144" stroke="#ef4444" stroke-width="3"/>
            <text x="400" y="138" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">🔇 KHÔNG CÓ ÂM THANH...</text>
          ` : `
            <text x="400" y="160" text-anchor="middle" fill="#fde047" font-size="15" font-weight="800">🎧 Bấm để đeo tai nghe</text>
          `}
        </g>
        <g class="hotspot ${hasPlan ? 'done' : 'pulse'}" onclick="inspectClue('blueprint')">
          <rect x="172" y="258" width="106" height="76" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3"/>
          <rect x="186" y="272" width="78" height="46" fill="none" stroke="#bfdbfe" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="225" y="300" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">BẢN VẼ</text>
        </g>
        <g class="hotspot ${hasPlaque ? 'done' : 'pulse'}" onclick="inspectClue('plaque')">
          <rect x="526" y="246" width="112" height="86" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
          <text x="582" y="284" text-anchor="middle" fill="#78350f" font-size="14" font-weight="800">CÔNG THỨC</text>
          <text x="582" y="306" text-anchor="middle" fill="#b45309" font-size="14" font-weight="800">MỞ CỬA</text>
        </g>
      </svg>`;
    }
  },

  {
    id: 12,
    tier: 3,
    tierName: "Tầng 3: Vùng Lõi Tối Thượng",
    title: "Phòng 12: Căn Phòng Dấu Ấn Khởi Đầu",
    shapeBadge: "Cánh Cửa Cuối Cùng",
    hintCost: 100000,
    intro: "Một căn phòng tràn ngập ánh sao ấm áp. Ở chính giữa hiện lên một hình bóng đang chờ bạn bước vào...",
    isDynamicDob: true,
    hideHints: true,
    requiredClues: ["silhouette", "heart"],
    cluesInfo: {
      silhouette: "✨ Bạn đã bước vào vòng ánh sáng. Hãy lắng lòng đọc bức thư dành riêng cho bạn.",
      heart: "💛 Gợi ý Trái Tim đã được mở khóa."
    },
    decoys: {},
    hints: [],
    successMsg: "CHIẾN THẮNG VĨ ĐẠI! {name} đã giải cứu thế giới và mở được mật mã quý giá nhất: hiểu và trân trọng chính cuộc đời mình!",
    renderSVG: (found, player) => {
      const stepped = found.includes("silhouette");
      const openedHeart = found.includes("heart");
      return `
      <svg viewBox="0 0 800 440" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="sky12" cx="50%" cy="50%" r="65%">
            <stop offset="0%" stop-color="${stepped ? '#1e3a5f' : '#0f172a'}"/>
            <stop offset="100%" stop-color="#040814"/>
          </radialGradient>
          <radialGradient id="aura12" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fde047" stop-opacity="${stepped ? '0.65' : '0.35'}"/>
            <stop offset="100%" stop-color="#fde047" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="800" height="440" fill="url(#sky12)"/>
        <circle cx="110" cy="80" r="3" fill="#fef08a" opacity="0.8"/>
        <circle cx="195" cy="145" r="2.5" fill="#fde047" opacity="0.6"/>
        <circle cx="670" cy="95" r="3.5" fill="#fef08a" opacity="0.85"/>
        <circle cx="615" cy="290" r="2.5" fill="#38bdf8" opacity="0.7"/>
        <circle cx="145" cy="315" r="3" fill="#fda4af" opacity="0.7"/>
        <circle cx="715" cy="210" r="2" fill="#fff" opacity="0.8"/>
        <circle cx="400" cy="220" r="155" fill="url(#aura12)"/>

        <!-- Hotspot 1: Hình bóng nhân vật ở giữa phòng -->
        <g class="hotspot ${stepped ? 'done' : 'pulse'}" onclick="inspectClue('silhouette')">
          <ellipse cx="400" cy="348" rx="95" ry="20" fill="#fde047" fill-opacity="0.28" stroke="#fde047" stroke-width="2.5"/>
          <circle cx="400" cy="140" r="34" fill="${stepped ? '#fef08a' : '#1e293b'}" stroke="#fde047" stroke-width="3.5"/>
          <path d="M332 238 C346 190, 368 180, 400 180 C432 180, 454 190, 468 238 C452 246, 438 238, 430 218 L434 340 L408 340 L400 268 L392 340 L366 340 L370 218 C362 238, 348 246, 332 238 Z"
                fill="${stepped ? '#fde68a' : '#1e293b'}" stroke="#fde047" stroke-width="3.5" stroke-linejoin="round"/>
          <text x="400" y="395" text-anchor="middle" fill="#fef08a" font-size="18" font-weight="800">
            ${stepped ? (player ? player.name : 'Bạn đang ở đây') : '✨ Hãy bước vào đây...'}
          </text>
        </g>

        <!-- Hotspot 2: Gợi ý Trái Tim (mất 100.000 VNĐ để mở) -->
        ${stepped ? `
          <g class="hotspot ${openedHeart ? 'done' : 'pulse'}" onclick="inspectClue('heart')">
            <circle cx="628" cy="196" r="50" fill="#fb7185" fill-opacity="0.24" stroke="#fda4af" stroke-width="3"/>
            <path d="M628 184 C628 170, 606 168, 606 184 C606 200, 628 216, 628 216 C628 216, 650 200, 650 184 C650 168, 628 170, 628 184 Z" fill="#fb7185" stroke="#fff" stroke-width="2.5"/>
            <rect x="546" y="256" width="164" height="44" rx="10" fill="#0f172a" stroke="#fda4af" stroke-width="2"/>
            <text x="628" y="275" text-anchor="middle" fill="#fecdd3" font-size="13" font-weight="800">
              ${openedHeart ? '✔ Đã mở Gợi ý Trái Tim' : '💡 Gợi ý Trái Tim'}
            </text>
            <text x="628" y="292" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">
              ${openedHeart ? 'Bấm để xem lại' : '(-100.000 VNĐ)'}
            </text>
          </g>
        ` : ''}
      </svg>`;
    }
  }
];
