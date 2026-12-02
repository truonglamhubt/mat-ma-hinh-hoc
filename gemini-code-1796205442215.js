// =========================================================================
// DỮ LIỆU 12 CĂN PHÒNG MẬT MÃ HÌNH HỌC LỚP 5
// Đáp án được mã hóa số học để hạn chế xem trộm trực tiếp trong mã nguồn
// =========================================================================

function encodeAnswerToken(str) {
  return Array.from(str).map((ch) => ch.charCodeAt(0) * 7 + 13);
}

function verifyEncodedAnswer(input, encodedArr, allowDecimalComma = false) {
  let clean = input.trim();
  if (allowDecimalComma) {
    clean = clean.replace(/,/g, ".");
  }
  const encodedInput = encodeAnswerToken(clean);
  if (encodedInput.length !== encodedArr.length) return false;
  return encodedInput.every((val, idx) => val === encodedArr[idx]);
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

  <!-- Các đốm sáng ấm áp -->
  <circle cx="85" cy="68" r="5" fill="#fff" opacity="0.85"/>
  <circle cx="435" cy="75" r="4" fill="#fff" opacity="0.8"/>
  <circle cx="130" cy="240" r="3.5" fill="#fff" opacity="0.75"/>
  <circle cx="395" cy="225" r="5" fill="#fff" opacity="0.8"/>

  <!-- Trái tim nhỏ lơ lửng -->
  <path d="M260 44 C260 36, 248 34, 248 44 C248 52, 260 60, 260 60 C260 60, 272 52, 272 44 C272 34, 260 36, 260 44 Z" fill="#ff6b81" opacity="0.9"/>

  <!-- Người cha (bên trái, cúi đầu âu yếm) -->
  <path d="M90 320 C95 235, 130 190, 185 190 C225 190, 245 225, 250 320 Z" fill="#3b82f6"/>
  <circle cx="178" cy="135" r="42" fill="#ffdbb5"/>
  <path d="M136 128 C140 85, 212 82, 220 125 C208 110, 180 105, 148 118 Z" fill="#2d3436"/>
  <!-- Mắt cười và miệng cười của cha -->
  <path d="M178 134 Q186 127 194 134" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M198 138 Q205 132 211 138" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M185 153 Q196 163 206 153" fill="none" stroke="#c0392b" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="176" cy="147" r="6" fill="#ff9ff3" opacity="0.45"/>

  <!-- Người mẹ (bên phải, cúi đầu dịu dàng) -->
  <path d="M270 320 C275 225, 298 190, 342 190 C395 190, 428 235, 434 320 Z" fill="#fb7185"/>
  <path d="M312 115 C325 78, 405 88, 406 165 C406 200, 385 215, 368 210 C376 180, 378 145, 365 125 Z" fill="#3d2c2e"/>
  <circle cx="342" cy="138" r="40" fill="#ffe0bd"/>
  <path d="M304 128 C312 88, 378 88, 382 132 C365 112, 332 108, 304 128 Z" fill="#3d2c2e"/>
  <!-- Mắt cười và miệng cười của mẹ -->
  <path d="M312 140 Q319 133 326 140" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M332 136 Q339 129 346 136" fill="none" stroke="#2d3436" stroke-width="3" stroke-linecap="round"/>
  <path d="M318 155 Q329 164 339 155" fill="none" stroke="#c0392b" stroke-width="2.8" stroke-linecap="round"/>
  <circle cx="346" cy="149" r="6" fill="#ff9ff3" opacity="0.5"/>

  <!-- Vòng tay ba mẹ ôm trọn em bé -->
  <path d="M148 258 C182 288, 232 292, 260 282 C290 292, 340 288, 374 256" fill="none" stroke="#ffdbb5" stroke-width="26" stroke-linecap="round"/>

  <!-- Khăn quấn em bé -->
  <ellipse cx="260" cy="248" rx="64" ry="44" fill="#fef08a" stroke="#facc15" stroke-width="3"/>
  <path d="M210 248 Q260 278 310 248" fill="none" stroke="#fde047" stroke-width="4"/>

  <!-- Gương mặt em bé vừa cất tiếng khóc chào đời -->
  <circle cx="260" cy="212" r="30" fill="#ffe4c4"/>
  <!-- Chỏm tóc bé -->
  <path d="M254 184 Q260 174 268 184" fill="none" stroke="#3d2c2e" stroke-width="3" stroke-linecap="round"/>
  <!-- Đôi mắt nhắm chặt đang khóc chào đời -->
  <path d="M244 209 L253 213 L244 217" fill="none" stroke="#2d3436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M276 209 L267 213 L276 217" fill="none" stroke="#2d3436" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Giọt nước mắt chào đời long lanh -->
  <circle cx="241" cy="219" r="3" fill="#38bdf8"/>
  <circle cx="279" cy="219" r="3" fill="#38bdf8"/>
  <!-- Má hồng & miệng nhỏ cất tiếng khóc -->
  <circle cx="242" cy="222" r="5" fill="#fda4af" opacity="0.7"/>
  <circle cx="278" cy="222" r="5" fill="#fda4af" opacity="0.7"/>
  <ellipse cx="260" cy="226" rx="8" ry="9" fill="#e11d48"/>
  <ellipse cx="260" cy="230" rx="5" ry="3.5" fill="#fda4af"/>
  <!-- Sóng âm tiếng khóc đầu đời -->
  <path d="M220 198 Q212 206 218 214" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M300 198 Q308 206 302 214" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
</svg>
`;

const GAME_ROOMS = [
  // ===================== TẦNG 1: PHÒNG 1 - 4 =====================
  {
    id: 1,
    tier: 1,
    tierName: "Tầng 1: Hành Lang Khởi Nguyên",
    title: "Phòng 01: Lõi Vuông Năng Lượng",
    shapeBadge: "Hình Vuông",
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
        <!-- Bóng đèn trần -->
        <line x1="400" y1="0" x2="400" y2="48" stroke="#94a3b8" stroke-width="5"/>
        <circle cx="400" cy="60" r="18" fill="${lit ? '#fde047' : '#475569'}" stroke="#fff" stroke-width="2"/>
        ${lit ? '<polygon points="400,76 170,390 630,390" fill="#fef08a" opacity="0.16"/>' : ''}

        <!-- Sàn hình vuông trung tâm -->
        <g>
          <rect x="275" y="135" width="250" height="250" rx="12" fill="${lit ? '#2dd4bf' : '#1e293b'}" fill-opacity="${lit ? '0.28' : '0.6'}" stroke="${lit ? '#5eead4' : '#334155'}" stroke-width="5"/>
          ${lit ? `
            <!-- Ký hiệu góc vuông -->
            <rect x="275" y="135" width="22" height="22" fill="none" stroke="#fde047" stroke-width="3"/>
            <rect x="503" y="363" width="22" height="22" fill="none" stroke="#fde047" stroke-width="3"/>
            <!-- 4 vạch bằng nhau -->
            <line x1="400" y1="126" x2="400" y2="144" stroke="#fde047" stroke-width="4"/>
            <line x1="400" y1="376" x2="400" y2="394" stroke="#fde047" stroke-width="4"/>
            <line x1="266" y1="260" x2="284" y2="260" stroke="#fde047" stroke-width="4"/>
            <line x1="516" y1="260" x2="534" y2="260" stroke="#fde047" stroke-width="4"/>
            <!-- Nhãn kích thước -->
            <rect x="342" y="102" width="116" height="32" rx="8" fill="#0f172a" stroke="#5eead4" stroke-width="2"/>
            <text x="400" y="124" text-anchor="middle" fill="#fde047" font-size="20" font-weight="800">a = 9 m</text>
            <!-- Hai ổ khóa P và S -->
            <rect x="315" y="232" width="70" height="58" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
            <text x="350" y="269" text-anchor="middle" fill="#38bdf8" font-size="28" font-weight="800">P</text>
            <rect x="415" y="232" width="70" height="58" rx="12" fill="#0f172a" stroke="#34d399" stroke-width="3"/>
            <text x="450" y="269" text-anchor="middle" fill="#34d399" font-size="28" font-weight="800">S</text>
          ` : `
            <text x="400" y="265" text-anchor="middle" fill="#64748b" font-size="22" font-weight="700">??? (Phòng đang tối)</text>
          `}
        </g>

        <!-- Hotspot 1: Công tắc đèn -->
        <g class="hotspot ${lit ? 'done' : 'pulse'}" onclick="inspectClue('light')">
          <rect x="85" y="170" width="66" height="96" rx="12" fill="#f8fafc" stroke="#38bdf8" stroke-width="4"/>
          <rect x="103" y="${lit ? '186' : '212'}" width="30" height="38" rx="6" fill="${lit ? '#22c55e' : '#ef4444'}"/>
          <text x="118" y="288" text-anchor="middle" fill="#e2e8f0" font-size="14" font-weight="700">Công tắc</text>
        </g>

        <!-- Hotspot 2: Tờ giấy dán tường -->
        <g class="hotspot ${paperRead ? 'done' : 'pulse'}" onclick="inspectClue('paper')">
          <rect x="625" y="148" width="96" height="118" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="3" transform="rotate(4 673 207)"/>
          <line x1="642" y1="180" x2="704" y2="180" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <line x1="642" y1="202" x2="695" y2="202" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <line x1="642" y1="224" x2="685" y2="224" stroke="#b45309" stroke-width="4" stroke-linecap="round"/>
          <circle cx="673" cy="154" r="7" fill="#ef4444"/>
          <text x="673" y="290" text-anchor="middle" fill="#fef08a" font-size="14" font-weight="700">Tờ mật lệnh</text>
        </g>

        <!-- Vật gây nhiễu: Chậu xương rồng -->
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
        <!-- Cánh cửa hình chữ nhật -->
        <rect x="200" y="95" width="340" height="220" rx="14" fill="#334155" stroke="#fb923c" stroke-width="6"/>
        <rect x="220" y="115" width="300" height="180" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
        <!-- Tia laser chắn cửa -->
        <line x1="205" y1="150" x2="535" y2="150" stroke="#ef4444" stroke-width="4" stroke-dasharray="12 6"/>
        <line x1="205" y1="205" x2="535" y2="205" stroke="#ef4444" stroke-width="4" stroke-dasharray="12 6"/>
        <line x1="205" y1="260" x2="535" y2="260" stroke="#ef4444" stroke-width="4" stroke-dasharray="12 6"/>

        ${measured ? `
          <!-- Đường đo chiều dài -->
          <line x1="200" y1="70" x2="540" y2="70" stroke="#38bdf8" stroke-width="4"/>
          <rect x="315" y="48" width="110" height="34" rx="8" fill="#0284c7"/>
          <text x="370" y="71" text-anchor="middle" fill="#fff" font-size="19" font-weight="800">a = 12 dm</text>
          <!-- Đường đo chiều rộng -->
          <line x1="170" y1="95" x2="170" y2="315" stroke="#facc15" stroke-width="4"/>
          <rect x="52" y="185" width="112" height="36" rx="8" fill="#ca8a04"/>
          <text x="108" y="209" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">b = 80 cm</text>
        ` : `
          <text x="370" y="212" text-anchor="middle" fill="#94a3b8" font-size="19" font-weight="700">Chưa đo kích thước cửa</text>
        `}

        <!-- Hotspot 1: Cuộn thước kẻ -->
        <g class="hotspot ${measured ? 'done' : 'pulse'}" onclick="inspectClue('ruler')">
          <rect x="195" y="346" width="140" height="44" rx="10" fill="#facc15" stroke="#fff" stroke-width="3"/>
          <line x1="215" y1="346" x2="215" y2="364" stroke="#713f12" stroke-width="3"/>
          <line x1="240" y1="346" x2="240" y2="360" stroke="#713f12" stroke-width="3"/>
          <line x1="265" y1="346" x2="265" y2="364" stroke="#713f12" stroke-width="3"/>
          <line x1="290" y1="346" x2="290" y2="360" stroke="#713f12" stroke-width="3"/>
          <line x1="315" y1="346" x2="315" y2="364" stroke="#713f12" stroke-width="3"/>
          <text x="265" y="412" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">Cuộn thước đo</text>
        </g>

        <!-- Hotspot 2: Chú Robot cảnh báo -->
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
        <!-- Bầu trời sao nhẹ -->
        <circle cx="110" cy="70" r="3" fill="#fff" opacity="0.6"/>
        <circle cx="690" cy="85" r="4" fill="#fde047" opacity="0.7"/>
        <circle cx="210" cy="120" r="2.5" fill="#38bdf8" opacity="0.7"/>

        <!-- Kim tự tháp tam giác -->
        <polygon points="400,88 180,330 620,330" fill="#0ea5e9" fill-opacity="0.22" stroke="#38bdf8" stroke-width="5" stroke-linejoin="round"/>

        ${hasGem ? `
          <!-- Đường cao tia sáng -->
          <line x1="400" y1="88" x2="400" y2="330" stroke="#fde047" stroke-width="4" stroke-dasharray="10 7"/>
          <rect x="400" y="308" width="22" height="22" fill="none" stroke="#fde047" stroke-width="3"/>
          <rect x="415" y="205" width="112" height="34" rx="8" fill="#854d0e" stroke="#fde047" stroke-width="2"/>
          <text x="471" y="228" text-anchor="middle" fill="#fef08a" font-size="18" font-weight="800">h = 14 cm</text>
        ` : ''}

        ${hasTablet ? `
          <!-- Số đo 3 cạnh -->
          <rect x="336" y="344" width="128" height="34" rx="8" fill="#0369a1" stroke="#7dd3fc" stroke-width="2"/>
          <text x="400" y="367" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">a = 20 cm</text>
          <rect x="195" y="180" width="84" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="237" y="202" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">17 cm</text>
          <rect x="525" y="180" width="84" height="32" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="567" y="202" text-anchor="middle" fill="#7dd3fc" font-size="16" font-weight="800">17 cm</text>
        ` : ''}

        <!-- Hotspot 1: Viên ngọc đỉnh tháp -->
        <g class="hotspot ${hasGem ? 'done' : 'pulse'}" onclick="inspectClue('gem')">
          <polygon points="400,40 426,70 400,100 374,70" fill="#facc15" stroke="#fff" stroke-width="3"/>
          <text x="400" y="28" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">Viên ngọc đỉnh tháp</text>
        </g>

        <!-- Hotspot 2: Tấm bia đá dưới chân -->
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
        <!-- Bệ đá -->
        <polygon points="300,395 500,395 470,348 330,348" fill="#4c1d95" stroke="#a78bfa" stroke-width="3"/>

        <!-- Viên pha lê hình thoi -->
        <polygon points="400,65 565,195 400,325 235,195" fill="#9333ea" fill-opacity="0.35" stroke="#c084fc" stroke-width="5"/>

        ${hasXray ? `
          <!-- Hai đường chéo vuông góc -->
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

        <!-- Hotspot 1: Kính X-quang -->
        <g class="hotspot ${hasXray ? 'done' : 'pulse'}" onclick="inspectClue('xray')">
          <circle cx="115" cy="215" r="40" fill="#0ea5e9" fill-opacity="0.35" stroke="#38bdf8" stroke-width="6"/>
          <line x1="143" y1="244" x2="176" y2="278" stroke="#e2e8f0" stroke-width="10" stroke-linecap="round"/>
          <text x="115" y="221" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">X-RAY</text>
          <text x="115" y="298" text-anchor="middle" fill="#7dd3fc" font-size="14" font-weight="700">Kính quét X-quang</text>
        </g>

        <!-- Hotspot 2: Cuộn mật thư -->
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

  // ===================== TẦNG 2: PHÒNG 5 - 8 =====================
  {
    id: 5,
    tier: 2,
    tierName: "Tầng 2: Khu Vực Kỹ Thuật Hình Học",
    title: "Phòng 05: Cây Cầu Hình Bình Hành",
    shapeBadge: "Hình Bình Hành",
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
        <!-- Vực năng lượng -->
        <rect x="0" y="330" width="800" height="110" fill="#1d4ed8" opacity="0.25"/>
        <!-- Mặt cầu hình bình hành -->
        <polygon points="240,140 580,140 500,305 160,305" fill="#0ea5e9" fill-opacity="0.28" stroke="#38bdf8" stroke-width="5"/>
        <!-- Đường cao nét đứt -->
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

        <!-- Hotspot 1: Bảng điện tử -->
        <g class="hotspot ${hasBoard ? 'done' : 'pulse'}" onclick="inspectClue('board')">
          <rect x="46" y="62" width="138" height="82" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
          <text x="115" y="98" text-anchor="middle" fill="#38bdf8" font-size="15" font-weight="800">BẢNG QUÉT</text>
          <text x="115" y="122" text-anchor="middle" fill="#e2e8f0" font-size="13">Bấm xem số đo</text>
        </g>

        <!-- Hotspot 2: Hộp dụng cụ kỹ sư -->
        <g class="hotspot ${hasTools ? 'done' : 'pulse'}" onclick="inspectClue('toolbox')">
          <rect x="630" y="286" width="118" height="74" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          <path d="M665 286 L665 268 L713 268 L713 286" fill="none" stroke="#e2e8f0" stroke-width="6"/>
          <rect x="678" y="314" width="22" height="16" rx="3" fill="#facc15"/>
          <text x="689" y="384" text-anchor="middle" fill="#fca5a5" font-size="14" font-weight="700">Hộp kỹ sư</text>
        </g>

        <!-- Decoy: Mèo robot -->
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
        <!-- Hình thang ABCD -->
        <polygon points="270,115 510,115 610,335 190,335" fill="#f59e0b" fill-opacity="0.22" stroke="#fbbf24" stroke-width="5"/>

        ${hasRope ? `
          <!-- Tam giác BCD được tô xanh -->
          <polygon points="510,115 610,335 190,335" fill="#10b981" fill-opacity="0.38" stroke="#34d399" stroke-width="4"/>
          <line x1="510" y1="115" x2="190" y2="335" stroke="#fde047" stroke-width="5" stroke-dasharray="10 6"/>
          <!-- Chiều cao chung nét mảnh -->
          <line x1="510" y1="115" x2="510" y2="335" stroke="#f8fafc" stroke-width="3" stroke-dasharray="6 6"/>
          <rect x="492" y="317" width="18" height="18" fill="none" stroke="#f8fafc" stroke-width="2.5"/>
          <rect x="370" y="232" width="144" height="36" rx="8" fill="#065f46" stroke="#6ee7b7" stroke-width="2"/>
          <text x="442" y="256" text-anchor="middle" fill="#ecfdf5" font-size="16" font-weight="800">S(BCD) = 90 cm²</text>
        ` : ''}

        <!-- Nhãn 4 đỉnh và 2 đáy -->
        <text x="252" y="108" fill="#fef08a" font-size="22" font-weight="800">A</text>
        <text x="518" y="108" fill="#fef08a" font-size="22" font-weight="800">B</text>
        <text x="622" y="346" fill="#fef08a" font-size="22" font-weight="800">C</text>
        <text x="166" y="346" fill="#fef08a" font-size="22" font-weight="800">D</text>

        <rect x="330" y="74" width="120" height="32" rx="8" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
        <text x="390" y="96" text-anchor="middle" fill="#fef3c7" font-size="16" font-weight="800">AB = 12 cm</text>
        <rect x="330" y="348" width="130" height="32" rx="8" fill="#78350f" stroke="#fbbf24" stroke-width="2"/>
        <text x="395" y="370" text-anchor="middle" fill="#fef3c7" font-size="16" font-weight="800">CD = 18 cm</text>

        <!-- Hotspot 1: Cuộn dây nối đoạn -->
        <g class="hotspot ${hasRope ? 'done' : 'pulse'}" onclick="inspectClue('rope')">
          <circle cx="96" cy="245" r="38" fill="#059669" stroke="#6ee7b7" stroke-width="4"/>
          <circle cx="96" cy="245" r="22" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="8 5"/>
          <text x="96" y="306" text-anchor="middle" fill="#6ee7b7" font-size="14" font-weight="700">Cuộn dây nối BD</text>
        </g>

        <!-- Hotspot 2: Tấm thẻ hốc tường -->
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
        <!-- Tứ giác vuông ABCD -->
        ${hasLaser ? `
          <!-- Hai vùng màu tách biệt -->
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

        <!-- Ký hiệu góc vuông tại A và D -->
        <rect x="220" y="105" width="22" height="22" fill="none" stroke="#ef4444" stroke-width="3.5"/>
        <rect x="220" y="323" width="22" height="22" fill="none" stroke="#ef4444" stroke-width="3.5"/>

        <!-- Đỉnh & kích thước -->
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

        <!-- Hotspot 1: Bút laser kẻ phụ -->
        <g class="hotspot ${hasLaser ? 'done' : 'pulse'}" onclick="inspectClue('laserpen')">
          <rect x="615" y="120" width="126" height="40" rx="20" fill="#22c55e" stroke="#fff" stroke-width="3" transform="rotate(-22 678 140)"/>
          <circle cx="622" cy="162" r="8" fill="#fde047"/>
          <text x="678" y="205" text-anchor="middle" fill="#86efac" font-size="14" font-weight="700">Bút laser kẻ BH</text>
        </g>

        <!-- Hotspot 2: Mảnh giấy trên khiên -->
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
    intro: "Tia sét AH đang khóa chặt lõi! Hãy bấm nút Xoay lăng kính để đổi góc nhìn và bấm vào tia sét AH để xem yêu cầu.",
    requiredClues: ["prism", "bolt"],
    cluesInfo: {
      prism: "🔄 Góc nhìn lăng kính sáng lên: Tam giác ABC <strong>vuông tại A</strong> có 2 cạnh góc vuông <strong>AB = 6 cm, AC = 8 cm</strong> và cạnh huyền <strong>BC = 10 cm</strong>. Hãy tính diện tích trước!",
      bolt: "⚡ Tia sét AH ⊥ BC yêu cầu: <em>\"Nhập chính xác độ dài đường cao <strong>AH (cm)</strong> dưới dạng số thập phân (ví dụ: 4,8)!\"</em>"
    },
    decoys: {},
    allowDecimalComma: true,
    encodedAnswer: [377, 335, 405], // 4.8 (chấp nhận cả 4,8 và 4.8)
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
        <!-- Tam giác ABC vuông tại A (đỉnh A ở trên cho dễ nhìn đường cao AH) -->
        <polygon points="340,95 190,320 620,320" fill="#1e3a8a" fill-opacity="0.35" stroke="${hasPrism ? '#facc15' : '#38bdf8'}" stroke-width="5" stroke-linejoin="round"/>

        <!-- Làm nổi bật 2 cạnh góc vuông khi bấm lăng kính -->
        ${hasPrism ? `
          <line x1="340" y1="95" x2="190" y2="320" stroke="#fde047" stroke-width="7"/>
          <line x1="340" y1="95" x2="620" y2="320" stroke="#fde047" stroke-width="7"/>
        ` : ''}

        <!-- Ký hiệu góc vuông tại A -->
        <path d="M326 116 L347 130 L361 109" fill="none" stroke="#ef4444" stroke-width="4"/>

        <!-- Hotspot 2: Tia sét đường cao AH -->
        <g class="hotspot ${hasBolt ? 'done' : 'pulse'}" onclick="inspectClue('bolt')">
          <line x1="340" y1="95" x2="340" y2="320" stroke="#22d3ee" stroke-width="6" stroke-dasharray="10 6"/>
          <rect x="340" y="298" width="22" height="22" fill="none" stroke="#22d3ee" stroke-width="3"/>
          <rect x="352" y="195" width="96" height="36" rx="10" fill="#0e7490" stroke="#67e8f9" stroke-width="2.5"/>
          <text x="400" y="219" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">AH = ? cm</text>
        </g>

        <!-- Đỉnh & kích thước -->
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

        <!-- Hotspot 1: Nút Xoay lăng kính -->
        <g class="hotspot ${hasPrism ? 'done' : 'pulse'}" onclick="inspectClue('prism')">
          <rect x="615" y="55" width="144" height="58" rx="16" fill="#7c3aed" stroke="#ddd6fe" stroke-width="3"/>
          <text x="687" y="81" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">🔄 XOAY</text>
          <text x="687" y="101" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">LĂNG KÍNH</text>
        </g>
      </svg>`;
    }
  },

  // ===================== TẦNG 3: PHÒNG 9 - 12 =====================
  {
    id: 9,
    tier: 3,
    tierName: "Tầng 3: Vùng Lõi Tối Thượng",
    title: "Phòng 09: Sàn Lõi Chữ L Hợp Nhất",
    shapeBadge: "Ghép Hình Chữ L",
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
          <!-- Hai khối đã tách màu -->
          <rect x="230" y="75" width="120" height="300" fill="#0ea5e9" fill-opacity="0.38" stroke="#38bdf8" stroke-width="5"/>
          <rect x="350" y="225" width="180" height="150" fill="#10b981" fill-opacity="0.38" stroke="#34d399" stroke-width="5"/>
          <line x1="350" y1="225" x2="350" y2="375" stroke="#fde047" stroke-width="6" stroke-dasharray="10 6"/>
          <!-- Nhãn số đo -->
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

        <!-- Hotspot 1: Cần gạt phân vùng -->
        <g class="hotspot ${hasLever ? 'done' : 'pulse'}" onclick="inspectClue('lever')">
          <rect x="52" y="250" width="84" height="110" rx="14" fill="#334155" stroke="#94a3b8" stroke-width="3"/>
          <line x1="94" y1="305" x2="${hasLever ? '122' : '66'}" y2="262" stroke="#e2e8f0" stroke-width="8" stroke-linecap="round"/>
          <circle cx="${hasLever ? '122' : '66'}" cy="262" r="14" fill="${hasLever ? '#22c55e' : '#ef4444'}"/>
          <text x="94" y="384" text-anchor="middle" fill="#fde047" font-size="14" font-weight="700">Cần gạt tách khối</text>
        </g>

        <!-- Hotspot 2: Màn hình lõi -->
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

      // Tạo 10 bàn máy tính xếp kín cạnh đáy từ x = 100 đến x = 700 (mỗi bàn 60px)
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

      // Tạo 6 ô gạch sáng xếp kín dọc đường cao từ y = 65 đến y = 345 (mỗi ô 46.6px)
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
        <!-- Sàn phòng tam giác lớn -->
        <polygon points="400,65 100,345 700,345" fill="#1d4ed8" fill-opacity="0.22" stroke="#60a5fa" stroke-width="4" stroke-linejoin="round"/>
        <!-- Ký hiệu vuông góc -->
        <rect x="422" y="327" width="18" height="18" fill="none" stroke="#fde047" stroke-width="2.5"/>

        <!-- 6 ô gạch chiều cao -->
        ${tilesSVG}

        <!-- 10 bàn máy tính cạnh đáy -->
        ${desksSVG}
        <text x="400" y="408" text-anchor="middle" fill="#93c5fd" font-size="14" font-weight="700">Dãy bàn máy tính xếp kín cạnh đáy (bấm vào bàn bất kỳ)</text>

        <!-- Hotspot 3: Màn hình máy chủ trên đỉnh -->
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
        <!-- Sàn phòng hình chữ nhật -->
        <rect x="135" y="75" width="530" height="295" rx="14" fill="#1f2937" stroke="#6366f1" stroke-width="5"/>
        ${hasPlan ? `
          <rect x="335" y="54" width="130" height="32" rx="8" fill="#4f46e5"/>
          <text x="400" y="76" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">Dài = 12 m</text>
          <rect x="52" y="206" width="108" height="32" rx="8" fill="#4f46e5"/>
          <text x="106" y="228" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">Rộng = 7 m</text>
        ` : ''}

        <!-- Bệ đá giữa phòng & Chiếc tai nghe -->
        <ellipse cx="400" cy="285" rx="86" ry="26" fill="#312e81" stroke="#818cf8" stroke-width="3"/>

        <!-- Hotspot 2: Chiếc tai nghe -->
        <g class="hotspot ${hasPhone ? 'done' : 'pulse'}" onclick="inspectClue('headphone')">
          <!-- Vòm tai nghe -->
          <path d="M352 232 A48 48 0 0 1 448 232" fill="none" stroke="#facc15" stroke-width="11" stroke-linecap="round"/>
          <!-- Chụp tai trái & phải -->
          <rect x="338" y="224" width="24" height="48" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          <rect x="438" y="224" width="24" height="48" rx="10" fill="#ef4444" stroke="#fff" stroke-width="3"/>
          <!-- Sóng âm phẳng lặng khi đã đeo -->
          ${hasPhone ? `
            <rect x="305" y="122" width="190" height="44" rx="10" fill="#0f172a" stroke="#ef4444" stroke-width="2.5"/>
            <line x1="322" y1="144" x2="478" y2="144" stroke="#ef4444" stroke-width="3"/>
            <text x="400" y="138" text-anchor="middle" fill="#fca5a5" font-size="12" font-weight="700">🔇 KHÔNG CÓ ÂM THANH...</text>
          ` : `
            <text x="400" y="160" text-anchor="middle" fill="#fde047" font-size="15" font-weight="800">🎧 Bấm để đeo tai nghe</text>
          `}
        </g>

        <!-- Hotspot 1: Bản vẽ phòng -->
        <g class="hotspot ${hasPlan ? 'done' : 'pulse'}" onclick="inspectClue('blueprint')">
          <rect x="172" y="258" width="106" height="76" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3"/>
          <rect x="186" y="272" width="78" height="46" fill="none" stroke="#bfdbfe" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="225" y="300" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">BẢN VẼ</text>
        </g>

        <!-- Hotspot 3: Tấm bảng cạnh cửa -->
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
    intro: "Một căn phòng tràn ngập ánh sao ấm áp. Ở chính giữa hiện lên một hình bóng đang chờ bạn bước vào...",
    isDynamicDob: true,
    hideHints: true, // Tuyệt đối không có nút Gợi ý ở Phòng 12
    requiredClues: ["silhouette", "heart"],
    cluesInfo: {
      silhouette: "✨ Bạn đã bước vào vòng ánh sáng. Hãy lắng lòng đọc bức thư dành riêng cho bạn, rồi chạm vào Đốm Sáng Trái Tim.",
      heart: "💛 Manh mối cuối cùng đã hiện ra."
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
        <!-- Đom đóm ánh sao -->
        <circle cx="110" cy="80" r="3" fill="#fef08a" opacity="0.8"/>
        <circle cx="195" cy="145" r="2.5" fill="#fde047" opacity="0.6"/>
        <circle cx="670" cy="95" r="3.5" fill="#fef08a" opacity="0.85"/>
        <circle cx="615" cy="290" r="2.5" fill="#38bdf8" opacity="0.7"/>
        <circle cx="145" cy="315" r="3" fill="#fda4af" opacity="0.7"/>
        <circle cx="715" cy="210" r="2" fill="#fff" opacity="0.8"/>

        <!-- Vầng hào quang trung tâm -->
        <circle cx="400" cy="220" r="155" fill="url(#aura12)"/>

        <!-- Hotspot 1: Hình bóng nhân vật ở giữa phòng -->
        <g class="hotspot ${stepped ? 'done' : 'pulse'}" onclick="inspectClue('silhouette')">
          <!-- Bệ ánh sáng dưới chân -->
          <ellipse cx="400" cy="348" rx="95" ry="20" fill="#fde047" fill-opacity="0.28" stroke="#fde047" stroke-width="2.5"/>
          <!-- Hình bóng người dang nhẹ vòng tay -->
          <circle cx="400" cy="140" r="34" fill="${stepped ? '#fef08a' : '#1e293b'}" stroke="#fde047" stroke-width="3.5"/>
          <path d="M332 238 C346 190, 368 180, 400 180 C432 180, 454 190, 468 238 C452 246, 438 238, 430 218 L434 340 L408 340 L400 268 L392 340 L366 340 L370 218 C362 238, 348 246, 332 238 Z"
                fill="${stepped ? '#fde68a' : '#1e293b'}" stroke="#fde047" stroke-width="3.5" stroke-linejoin="round"/>
          <text x="400" y="395" text-anchor="middle" fill="#fef08a" font-size="18" font-weight="800">
            ${stepped ? (player ? player.name : 'Bạn đang ở đây') : '✨ Hãy bước vào đây...'}
          </text>
        </g>

        <!-- Hotspot 2: Trái tim ánh sáng (chỉ xuất hiện sau khi bước vào hình bóng) -->
        ${stepped ? `
          <g class="hotspot ${openedHeart ? 'done' : 'pulse'}" onclick="inspectClue('heart')">
            <circle cx="620" cy="200" r="46" fill="#fb7185" fill-opacity="0.24" stroke="#fda4af" stroke-width="3"/>
            <path d="M620 188 C620 174, 598 172, 598 188 C598 204, 620 220, 620 220 C620 220, 642 204, 642 188 C642 172, 620 174, 620 188 Z" fill="#fb7185" stroke="#fff" stroke-width="2.5"/>
            <text x="620" y="268" text-anchor="middle" fill="#fecdd3" font-size="14" font-weight="800">Chạm vào trái tim</text>
          </g>
        ` : ''}
      </svg>`;
    }
  }
];