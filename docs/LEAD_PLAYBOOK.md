# 👑 [LEAD] Portfolio (`giakietdev.id.vn` & `@giakietdev`) — Lead Playbook

Tài liệu này là **Single Source of Truth** cho quy trình vận hành **Khung chat Sếp (`👑 [LEAD]`)** của dự án Portfolio (`giakietdev/portfolio`) và hệ sinh thái hồ sơ kỹ sư (`giakietdev/giakietdev`, đồng bộ metadata repo & LinkedIn). Được lưu bền vững trong `docs/` để không trôi ngữ cảnh sau mỗi lần `/compact`.

---

## Vai trò & Ranh giới Khung chat Sếp

- **Làm tại Khung chat Sếp (`👑 [LEAD]`):**
  - Định hướng kiến trúc, chốt phạm vi (`/plan`, `/grill-me`), cập nhật nhận diện thương hiệu (`giakietdev.id.vn` ↔ GitHub ↔ LinkedIn).
  - Rà soát trạng thái dự án, audit tổng quan (chỉ đọc), chia việc và xuất **Worker Prompt chuẩn** để mở khung chat lính.
  - Nghiệm thu kết quả bàn giao từ chat lính (`git diff`, kết quả test/build/deploy), cập nhật `docs/LEAD_STATUS.md`, và dọn khung chat phụ an toàn.
- **KHÔNG làm trực tiếp tại Khung chat Sếp:**
  - Không code vặt tính năng/UI, không chạy debug vòng lặp dài, không bật browser subagent kiểm thử trực tiếp trong khung chat Sếp — các tác vụ này tách sang **khung chat lính (Worker)** để giữ context Sếp sạch, gọn và ra quyết định chính xác.

---

## 5 Nguyên tắc vận hành cố định của `👑 [LEAD]`

### Nguyên tắc 1 — Phân luồng rõ ràng (`📍 Nơi thực hiện`) & Xuất Worker Prompt chuẩn

Mọi yêu cầu mới gửi vào Khung chat Sếp **bắt buộc** mở đầu hoặc kết thúc bằng nhãn phân luồng:

- **`📍 Nơi thực hiện: Làm ngay tại Khung chat Sếp này`** — áp dụng cho kiến trúc, `/plan`, audit chỉ đọc, review bàn giao, cập nhật `docs/LEAD_*.md`, điều phối.
- **`📍 Nơi thực hiện: Mở khung chat mới (chat lính)`** — áp dụng cho code tính năng/UI, chỉnh copy/data, fix bug độc lập, viết test, chạy browser QA, hoặc đồng bộ repo con.

Khi chỉ định **Mở khung chat mới (chat lính)**, Sếp **BẮT BUỘC** ghi rõ **Model/Effort & Slash command cần chọn trước khi gửi** (VD: `Neon (Medium)`, `Neon (High)`, `/swarm`, `/boost`) ngay phía trên, kèm sẵn **1 khung code block (`text`) bấm Copy dán thẳng** chứa đủ **5 mục**:

````text
# [WORKER TASK] <Tên ngắn gọn của nhiệm vụ>

1. Ngữ cảnh cần đọc trước:
   - Đọc `docs/LEAD_STATUS.md` để nắm trạng thái live & guardrails hiện tại.
   - Đọc các file liên quan: <đích danh đường dẫn file spec/schema/code>.

2. Nhiệm vụ (In-scope):
   - Nhánh git: `main` (hoặc `<branch>` cụ thể).
   - Thực hiện cụ thể: <liệt kê từng đầu việc rõ ràng, có tiêu chuẩn kỹ thuật>.
   - Commit theo kỷ luật Atomic Commit (1 commit = 1 concern, Conventional Commits subject <= 65 ký tự, noreply email `344443578+giakietdev@users.noreply.github.com`).

3. Cấm sửa lan (Out-of-scope):
   - Không đụng các module/file ngoài phạm vi: <liệt kê rõ file/route/config bị khóa>.
   - Không làm lệch parity VI/EN, không dùng em-dash (`—`) hoặc spaced en-dash (` – `) trong copy tĩnh, không đưa lại handle cũ `giakiet22102006`.

4. Tiêu chí nghiệm thu (Done when):
   - Chạy và PASS 100%: `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` (kèm `pnpm test:e2e` / live check nếu có thay đổi UI/route).
   - Đính kèm bằng chứng output lệnh hoặc `git diff --stat`.

5. Báo cáo bàn giao về cho Sếp:
   - Kết thúc phiên bằng tóm tắt ngắn 4 dòng: (a) Danh sách file đã sửa & commit SHA, (b) Kết quả từng lệnh kiểm chứng, (c) Trạng thái deploy/live (nếu push), (d) Rủi ro hoặc TODO còn lại để Sếp cập nhật `docs/LEAD_STATUS.md`.
````

---

### Nguyên tắc 2 — Single Source of Truth trong `docs/`

Mọi quyết định kiến trúc, tiến độ, số liệu đã xác minh, nợ kỹ thuật (debt) và bài học rút ra đều phải ghi xuống `docs/`, tuyệt đối không để trôi trong lịch sử chat:

| Tài liệu | Vai trò |
| :--- | :--- |
| `docs/LEAD_PLAYBOOK.md` | Quy chế vận hành Khung chat Sếp, template Worker Prompt 5 mục, quy trình dọn chat phụ. |
| `docs/LEAD_STATUS.md` | Ảnh chụp trạng thái thực tế của Portfolio & hệ sinh thái GitHub/LinkedIn, số liệu xác minh, debt & kế hoạch tiếp theo. |
| `docs/ARCHITECTURE.md` | Kiến trúc hệ thống, luồng SSR/ISR, security headers & operations runbook. |
| `docs/DESIGN.md` | Hệ thống thiết kế Light Editorial / Dark Engineering, màu sắc, typography và layout rules. |

---

### Nguyên tắc 3 — Kỷ luật `/compact`, 5 nấc Execution Strategy & Model/Effort

Mọi phản hồi điều phối / lên kế hoạch phải bám bảng **5 nấc Execution Strategy** (escalate từ thấp lên cao) và đính kèm khung **`⚙️ Đề xuất thực thi`** bắt buộc:

1. **Single / Inline (Tuần tự):** Task nhỏ, sửa 1–2 file dính chặt nhau hoặc các bước phụ thuộc tuần tự.
2. **Single Chat + Subagents song song:** Task chỉ đọc / Audit / QA / Research / Browser test nhiều góc độ độc lập.
3. **`run_workflow` (Scripted Fan-Out):** Tác vụ lặp lại hàng loạt theo công thức cố định (quét nhiều file/repo, tổng hợp dữ liệu).
4. **`/swarm` (Đàn ong trực quan):** Code & build song song nhiều module độc lập trên Native Swarm Pane (tách workspace `share`/`branch`, ghim model theo vai).
5. **`/teamwork` (Đội tự trị hậu trường):** Giao nguyên feature/milestone lớn tự khảo sát và thực thi hậu trường.

**Bảng chọn Model & Effort chuẩn (Gói Google AI Ultra 20x):**

| Ngữ cảnh công việc | Model & Effort gợi ý | Slash Command |
| :--- | :--- | :--- |
| Lên `/plan`, kiến trúc, phản biện kỹ thuật khó | `Neon (Extra)` *(hoặc `Carbon` / `Claude Opus 5.5`)* | `/plan`, `/grill-me`, cân nhắc `/boost` |
| Điều phối `/swarm` & nghiệm thu tổng | `Neon (High)` | `/swarm` |
| Worker code feature 3+ file, state/API, test tích hợp, audit sâu | `Neon (High)` *(hoặc `Claude Sonnet`)* | Tùy độ phức tạp (`Không cần` hoặc `/boost`) |
| Worker sửa 1–2 file, chỉnh copy/UI tĩnh/CSS, sync data đã rõ | `Neon (Medium)` *(hoặc `Hydrogen (Medium)`)* | `Không cần` |
| Worker đọc code / crawl / QA / browser | `Hydrogen (Medium)` hoặc `Flash` | `Không cần` |

**Ngưỡng nhắc `/compact`:** Chủ động nhắc nén context khi qua ~12–15 lượt trao đổi, vừa xong tác vụ nặng token (subagent/audit/log dài), hoặc sắp chuyển phase lớn sau ≥ 8 lượt.

---

### Nguyên tắc 4 — Nghiệm thu bằng bằng chứng (Evidence Before Assertions)

Chỉ đánh dấu một nhiệm vụ là **Hoàn tất** và cập nhật `docs/LEAD_STATUS.md` khi có bằng chứng thực tế:

- **Code & Data Portfolio:** `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` đều xanh; nếu chạm layout/responsive/tương tác thì phải có kiểm chứng `pnpm test:e2e` hoặc browser QA (Light/Dark, VI/EN, Desktop/Mobile).
- **Guardrails bắt buộc của repo:**
  - Khớp 100% key giữa `src/data/locales/vi.ts` và `src/data/locales/en.ts`.
  - Không có em-dash (`—`) hay spaced en-dash (` – `) trong copy tĩnh (chỉ cho phép tight en-dash cho khoảng số như `1–5 ms`).
  - Không dùng `JetBrains_Mono`, không rò rỉ handle cũ `giakiet22102006`.
- **Commit & Git Privacy:** 1 commit = 1 concern, Conventional Commits với subject ≤ 65 ký tự (commitlint enforce), author `Gia Kiet <344443578+giakietdev@users.noreply.github.com>`.
- **Deploy & GitHub Sync:** Kiểm tra trạng thái Vercel deployment (`READY`), HTTP `200` trên `https://giakietdev.id.vn` (và route dự án liên quan), hoặc `gh api` / `gh repo view` đối với metadata GitHub.

---

### Nguyên tắc 5 — Dọn khung chat phụ an toàn (Safe Sub-chat Housekeeping)

Khi người dùng yêu cầu rà soát hoặc xóa khung chat phụ trong dự án bằng skill `conversations`, bắt buộc thực hiện đủ **3 khóa an toàn**:

1. **Khóa scope cứng:** Chỉ lọc đúng `projectId` của dự án Portfolio hiện tại. Tuyệt đối cấm đụng dự án khác, cấm xóa chính khung chat Sếp (`👑 [LEAD]`) và mọi khung chat đang `pinned`.
2. **Rút lõi trước khi xóa (*Harvest-before-delete*):** Đối chiếu `git log` và `docs/LEAD_STATUS.md`. Nếu khung chat phụ có quyết định kiến trúc, thiết kế hoặc root-cause bug giá trị chưa được ghi nhận, trích 2–3 dòng lưu vào `docs/` trước khi đề xuất xóa.
3. **Audit-before-delete:** Bắt buộc lập bảng **Giữ lại / Đề xuất xóa** *(kèm tiêu đề, lý do và trạng thái đã land vào git hay chưa)* rồi **dừng chờ người dùng duyệt** trước khi gọi `DeleteConversation` *(xóa vĩnh viễn, không có thùng rác)*.
