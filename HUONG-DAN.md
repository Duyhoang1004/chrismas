# Hướng dẫn điền nội dung

Mọi thứ cần điền nằm trong **một file**: `src/content/story.ts`.
Chỗ nào còn trống (`''`) thì trên trang hiện ô vàng. Điền vào là ô vàng tự mất.

## Xem trang trên máy

```powershell
npm install
```

```powershell
npm run dev
```

Mở địa chỉ hiện ra (thường là http://localhost:5173). Sửa file rồi lưu, trang tự cập nhật.

## Danh sách cần điền

| Ô vàng trên trang | Ở đâu | Trường trong `story.ts` |
|---|---|---|
| Điền tên | Bìa sách, trang lót | `recipientName` |
| Điền tên bạn | Trang lót (sau khi mở bìa) | `senderName` |
| Điền tên thân mật | Lời chúc cuối | `recipientNickname` |
| Điền ngày | Chương 1 | `firstMemory.date` |
| Điền tên kỷ niệm đầu tiên | Chương 1 | `firstMemory.title` |
| Điền câu chuyện của ảnh (không bắt buộc) | Bấm vào ảnh ở chương 2 | `longStory` của từng ảnh |
| Điền một điều (5 tấm thiệp) | Chương 3 | `littleThings.items` |
| Điền lời mở đầu, nội dung thư, chữ ký | Chương 4 (bấm mở thư) | `letter` |

Chương 1 đang không có câu chuyện (`firstMemory.text` để trống), điền vào là đoạn chữ tự hiện.

Trang đang dùng tiếng Việt. Riêng tên sách và câu giới thiệu ở bìa giữ tiếng Anh; bản tiếng Việt có sẵn trong ghi chú ngay phía trên mục `cover`.

## Ảnh nằm ở đâu

- `anh-goc/`: ảnh gốc, chia theo folder chủ đề. Không bị đăng lên mạng.
- `public/photos/`: bản đã thu nhỏ để hiện trên trang, tên dạng `dalat-1.jpg`. **Mọi thứ trong đây đều lên mạng khi đăng web.**

## Sửa album

Album chia theo chủ đề, mỗi chủ đề là một khối trong `album.pages`:

```ts
{
  id: 'dalat',        // trùng tên folder
  title: 'Đà Lạt',    // nhãn hiện trên trang
  photos: [
    { src: 'dalat-1.jpg', alt: 'Anh ngồi trong quán', caption: 'Lạnh mà vui', focus: '50% 40%' },
  ],
},
```

- **Đổi thứ tự:** cắt cả khối rồi dán lên trên hoặc xuống dưới.
- **Thêm chủ đề:** chép một khối, đổi `id`, `title` và ảnh. Mặc định xếp hai ảnh vuông một hàng.
- **Xếp ảnh kiểu khác:** sửa khối `[data-page='...']` trong `src/index.css`.
- **Muốn có chú thích dưới ảnh:** thêm `caption: '...'` vào ảnh đó. Không có dòng này thì ảnh không có chú thích.
- **Thêm câu chuyện khi bấm vào ảnh:** thêm `longStory: '...'`.
- **Ảnh bị cắt mặt:** thêm `focus: 'top'` hoặc `focus: '50% 20%'`.
- **Thêm ảnh mới:** thu nhỏ còn khoảng 1440px cạnh dài, lưu `.jpg` vào `public/photos`. Ảnh `.HEIC` của iPhone phải đổi sang `.jpg` trước.
- Hiện "Không tìm thấy ảnh" nghĩa là tên file chưa khớp, kể cả chữ hoa và đuôi `.jpg`/`.JPG`.

## Đổi chữ dẫn chuyện

Chữ trên nút cuối mỗi chương nằm ở `next` của chương đó. Các dòng gợi ý như "Chạm vào ảnh để xem lớn hơn" nằm ở `hint`, còn lời nhắn bí mật cuối trang ở `ending.secret`.

## Thêm nhạc (không bắt buộc)

Chép file vào `public`, ví dụ `our-song.mp3`, rồi điền `musicSrc: 'our-song.mp3'`.
Nút nhạc chỉ hiện khi đã điền, và nhạc chỉ phát khi người nhận bấm.

## Gửi cho người ấy

Trong thư mục này, chạy:

```powershell
npx vercel --prod
```

Đăng nhập Vercel, chấp nhận các lựa chọn mặc định rồi gửi link nhận được.
Trước khi gửi, lướt hết trang và mở lá thư để chắc rằng không còn ô vàng nào.

Trang đã được đánh dấu để Google không đưa vào kết quả tìm kiếm, nhưng **ai có link đều xem được**.
