# Báo cáo cải thiện UX

Ngày 24.12.2026. Trang giữ nguyên ý tưởng, câu chuyện và phong cách sổ dán ảnh; chỉ sửa và tinh chỉnh.

## 1. Skill đã dùng

| Skill | Cách dùng thật sự |
|---|---|
| Anthropic frontend-design | Đã cài sẵn trên máy, dùng trực tiếp |
| frontend-design-audit | Chưa cài. Đọc SKILL.md, áp dụng 15 nguyên tắc và cách xếp mức độ |
| impeccable | Chưa cài. Đọc các phần polish, craft-floor, delight, animate |
| better-web-ui | Chưa cài. Đọc phần animate và các mẹo về nhịp chuyển động |
| ui-ux-audit | Chưa cài. Đọc phần mobile, tiếp cận, chuyển động |

Không cài thêm skill hay thư viện nào, và không chạy script của các repo đó. Số đo bên dưới do script tự viết, chạy bằng Chrome ẩn.
Hai chỗ skill trái với brief thì theo brief: giữ nhãn "Chapter one…" và font serif.

## 2. Đánh giá ban đầu

Thử với ảnh và chữ giả, để thấy trang như lúc người nhận mở.

### P0: nghiêm trọng
1. Ảnh dọc trong album bị cắt mất phần đầu; nhãn ngày ở chương 1 che mặt.
2. Trang đề tặng "For… with love, from…" chỉ hiện dưới 0,2 giây rồi trang tự cuộn đi.

### P1: ảnh hưởng rõ
3. Không có gì cho biết ảnh bấm được, nên câu chuyện dài của ảnh dễ bị bỏ sót. Xem ảnh kế phải đóng rồi mở lại.
4. Mở thư dài: phong bì tách khỏi lá thư. Người dùng bàn phím và VoiceOver bị mất vị trí đọc.
5. Câu cuối gãy thành "I / love you."
6. Trái tim bí mật ở đoạn kết không có gợi ý.
7. Nút nhạc che thỏ và chữ; ruy băng số chương che ảnh.
8. Ở 768px, chương 1 bị bóp: tiêu đề gãy 4 dòng.
9. 130 chuyển động chạy cùng lúc dù phần lớn ngoài màn hình.

### P2: tinh chỉnh
10. Bốn nút "Continue our story" giống hệt nhau.
11. Giấy ô ly chương 3 cắt ngang đột ngột.
12. Giấy phẳng, thiếu chất liệu; khung xem ảnh bật ra không có chuyển tiếp.
13. Chế độ giảm chuyển động tắt luôn cả phản hồi.
14. Bìa cao hơn màn hình 8px ở 1280 x 800.

## 3. Đã sửa

**Kể chuyện**
- Sách mở, bóng bìa quét qua, lời đề tặng hiện ra và ở lại khoảng 2,5 giây mới sang chương 1. Người xem chạm hoặc cuộn trước thì trang không tự cuộn nữa.
- Mỗi nút nói trước chương sau có gì: "On to our little moments", "Now, the tiny things", "There's a letter for you", "One last page".
- "I love you." đứng riêng một dòng, chữ to nhất thiệp.
- Đoạn kết có gợi ý "One last thing: tap the heart". Bấm thì hai người tuyết nghiêng đầu lại gần nhau, tim bay lên, lời nhắn hiện ra.
- Thỏ con ở bìa xuất hiện lại sau phong bì, thụp xuống khi thư mở.

**Dễ dùng**
- Ảnh ưu tiên giữ phần trên, nơi có khuôn mặt; nhãn ngày dời ra mép khung.
- Có dòng "Tap a photo to look closer". Khung xem ảnh có nút trước/sau, vuốt ngang, phím mũi tên.
- Ruy băng số chương thả xuống khi sang chương rồi tự rút lên (điện thoại).
- Nút nhạc nằm giữa hai chú thỏ ở bìa, sau đó thu thành nút tròn.
- Tiêu điểm bàn phím đi đúng chỗ khi mở sách, mở thư, đóng ảnh, quay lại bìa.

**Hình ảnh**
- Vân giấy nhẹ cho nhật ký, lá thư, thiệp chúc; lỗ đục gáy vở trên máy tính.
- Giấy ô ly tan dần sang chương lá thư.
- 768px: chương 1 xếp dọc, chương 3 còn 2 cột cho dễ đọc.

**Chuyển động**
- Ảnh bay từ album ra khung lớn rồi bay về chỗ cũ (0,42 giây).
- Lá thư trượt ra từ bên trong phong bì; bố cục chỉ đổi một lần nên không giật.
- Dấu sáp bong ra rơi xuống; băng keo dán sau khi ảnh nằm yên; thiệp đung đưa một lần.
- Ra khỏi màn hình thì mọi chuyển động tạm dừng.
- Chế độ giảm chuyển động vẫn giữ hiện mờ nhẹ để biết thao tác có tác dụng.

## 4. Kết quả kiểm tra

| Khổ | Tràn ngang | Lỗi console | Nút nhỏ hơn 44px | Chữ thiếu tương phản |
|---|---|---|---|---|
| 360 x 700 | Không | 0 | 0 | 0 |
| 390 x 780 | Không | 0 | 0 | 0 |
| 440 x 800 và 956 | Không | 0 | 0 | 0 |
| 768 x 1024 | Không | 0 | 0 | 0 |
| 1280 x 800 | Không | 0 | 0 | 0 |

- **Bàn phím:** đi hết từ bìa tới cuối và quay lại được.
- **Chuyển động chạy cùng lúc:** từ 130 còn 0 ở chương 1 đến 3, khoảng 60 đến 69 ở bìa và đoạn kết (nơi có tuyết).
- **Cuộn khi giả lập máy chậm 4 lần:** trung vị 16,7 ms mỗi khung hình, 1 khung chậm hơn 50 ms.
- **Dung lượng nén:** JS 93 kB, CSS 11 kB. Không thêm thư viện.
- **Build:** không lỗi.

Độ dài trên iPhone 18 Pro Max (khổ 440, thanh Safari đang hiện, cao 800):
bìa 800, chương 1 800, chương 2 994, chương 3 919, chương 4 800, chương 5 1004.

### Chưa kiểm tra được
- iPhone và Safari thật. Mọi số đo là từ Chrome giả lập.
- VoiceOver thật. Mới kiểm tra thứ tự tiêu điểm và nhãn.
- Ảnh thật của hai người: vị trí cắt có thể cần chỉnh bằng `focus`.

## 5. File đã đổi

- **Nội dung:** `src/content/story.ts` (thêm chữ dẫn chương, gợi ý, nhãn nút; không đổi nội dung cũ)
- **Thành phần:** `Cover`, `Beginning`, `Album`, `LittleThings`, `Letter`, `Ending`, `Bookmark`, `NextLink`, `PhotoFrame`, `SnowCouple`
- **Mới:** `src/lib/morph.ts` (ảnh bay), `src/lib/usePauseOffscreen.ts` (tạm dừng ngoài màn hình)
- **Khác:** `src/App.tsx`, `src/index.css`, `HUONG-DAN.md`

## 6. Còn chờ bạn điền

Tên người nhận, tên thân mật, tên bạn; ngày, tên và câu chuyện của kỷ niệm đầu tiên; 6 ảnh kèm chú thích;
8 điều đáng yêu; lời mở đầu, nội dung và chữ ký lá thư. Nhạc là tùy chọn. Cách điền ở `HUONG-DAN.md`.
