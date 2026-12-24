/* ============================================================
   ĐÂY LÀ FILE DUY NHẤT BẠN CẦN SỬA ĐỂ ĐIỀN NỘI DUNG

   - Chỗ nào còn để trống '' thì trên trang sẽ hiện ô vàng
     "Điền ảnh", "Điền nội dung"... Điền vào là ô vàng tự mất.
   - Đoạn văn dài: viết giữa hai dấu ` ` và cách đoạn bằng
     một dòng trống.
   - Ảnh: chép file vào thư mục  public/photos  rồi ghi đúng
     tên file, ví dụ  src: 'dalat-1.jpg'
   ============================================================ */

export type Photo = {
  /** Tên file trong public/photos, ví dụ 'dalat-1.jpg' */
  src: string
  /** Mô tả ngắn ảnh có gì (cho trình đọc màn hình) */
  alt: string
  /** Dòng chữ viết tay dưới ảnh. Xóa hẳn dòng này nếu ảnh không cần chú thích */
  caption?: string
  /** Không bắt buộc: câu chuyện dài hơn, hiện khi bấm vào ảnh trong album */
  longStory?: string
  /** Không bắt buộc: giữ phần nào khi ảnh bị cắt, ví dụ 'top' hoặc '50% 20%'.
      Mặc định đã ưu tiên phần trên, nơi thường có khuôn mặt. */
  focus?: string
}

export type AlbumPage = {
  /** Mã của trang, trùng tên folder ảnh. Cách xếp ảnh theo mã này nằm trong index.css */
  id: string
  /** Nhãn chủ đề hiện trên trang */
  title: string
  photos: Photo[]
}

export type NoteIcon =
  | 'heart' | 'coffee' | 'moon' | 'smile' | 'cookie' | 'music' | 'snow' | 'star'

export type Story = typeof story

export const story = {
  /** Ngôn ngữ chính của nội dung: 'en' hoặc 'vi' */
  lang: 'vi',

  // ---------- TÊN ----------
  recipientName: 'Nguyễn Huỳnh Bảo Uyên', // tên người nhận, hiện ở bìa sách
  recipientNickname: 'cục dàng', //          tên gọi thân mật, hiện ở lời chúc cuối
  senderName: 'Nguyen Duy Hoang', //         tên bạn, hiện ở trang lót sau bìa

  // ---------- BÌA ----------
  // Tên sách và câu giới thiệu giữ tiếng Anh vì trong phiếu bạn chọn không đổi.
  // Muốn tiếng Việt: đổi titleLang thành 'vi', title: 'Cuốn sách nhỏ về hai đứa mình',
  // subtitle: 'Vài khoảnh khắc, vài kỷ niệm, và những điều nhỏ xíu anh yêu ở em.'
  cover: {
    eyebrow: 'Món quà Giáng Sinh nhỏ',
    titleLang: 'en',
    title: 'A Little Book About Us',
    subtitle:
      'A tiny collection of moments, memories, and all the little things I love about you.',
    dedication: 'Dành riêng cho', // phía sau là recipientName
    button: 'Mở câu chuyện',
  },

  // ---------- CHƯƠNG 1: KHỞI ĐẦU (ảnh: quaylai) ----------
  firstMemory: {
    chapter: 'Chương một',
    heading: 'Về lại bên nhau',
    date: '02.02.2025',
    title: 'Quay lại sau gần 2 năm chia tay',
    text: ``, // để trống thì trang chỉ hiện ngày, tiêu đề và ảnh
    note: 'Viết tiếp câu chuyện anh thích nhất',
    next: 'Xem những nơi mình đã đi', // chữ dẫn sang chương sau
    photo: {
      src: 'quaylai-1.jpg',
      alt: 'Hai đứa ngồi tựa vào nhau chụp ảnh qua gương, em đội mũ nồi đen cầm điện thoại',
      focus: '40% 20%',
    } as Photo,
    // ảnh nhỏ cài ở góc
    smallPhoto: {
      src: 'quaylai-2.jpg',
      alt: 'Em đội mũ nồi đen, chụp nghiêng và chu môi',
      focus: '50% 45%',
    } as Photo,
  },

  // ---------- CHƯƠNG 2: ALBUM, mỗi chủ đề một trang ----------
  // Đổi thứ tự các chuyến: cắt cả khối { id: ... } rồi dán lên trên hoặc xuống dưới.
  // Muốn có chú thích dưới ảnh: thêm  caption: '...'  sau alt của ảnh đó.
  // Muốn thêm câu chuyện khi bấm vào ảnh: thêm  longStory: '...'
  album: {
    chapter: 'Chương hai',
    heading: 'Mình đã đi cùng nhau',
    hint: 'Chạm vào ảnh để xem lớn hơn',
    next: 'Giờ đến những điều nhỏ xíu',
    pages: [
      {
        id: 'dalat',
        title: 'Đà Lạt',
        photos: [
          { src: 'dalat-1.jpg', alt: 'Anh ngồi trong quán, cúi nhìn tô mì cay', focus: '50% 40%' },
          { src: 'dalat-2.jpg', alt: 'Em mặc áo len xám đang ăn mì cay', focus: '50% 60%' },
        ],
      },
      {
        id: 'waterbus',
        title: 'Waterbus',
        photos: [
          { src: 'waterbus-2.jpg', alt: 'Hai đứa cười thật tươi ở bến tàu lúc trời tối, phía sau là dây đèn' },
          { src: 'waterbus-1.jpg', alt: 'Em chụp ảnh, anh đội mũ cười phía sau' },
        ],
      },
      {
        id: 'badminton',
        title: 'Cầu lông',
        photos: [
          { src: 'badminton-1.jpg', alt: 'Hai đứa đeo kính, cầm vợt ở sân cầu lông', focus: '50% 38%' },
          { src: 'badminton-2.jpg', alt: 'Hai đứa ở sân cầu lông, em bĩu môi phía sau anh' },
        ],
      },
      {
        id: 'phanthiet',
        title: 'Phan Thiết',
        photos: [
          { src: 'phanthiet-2.jpg', alt: 'Hai đứa tựa đầu vào nhau trước bức tường màu cam' },
          { src: 'phanthiet-3.jpg', alt: 'Em trùm mũ len nâu, cầm micro hát', focus: '50% 60%' },
          { src: 'phanthiet-4.jpg', alt: 'Em cúi sát nhìn vào máy ảnh trong nắng' },
          { src: 'phanthiet-1.jpg', alt: 'Anh cầm máy ảnh đứng bên đường buổi tối', focus: '72% 50%' },
        ],
      },
      {
        id: 'couple',
        title: 'Hai đứa mình',
        photos: [
          { src: 'couple-3.jpg', alt: 'Hai đứa chụp ảnh trong quán, anh mở to mắt' },
          { src: 'couple-1.jpg', alt: 'Em lè lưỡi, anh làm mặt nghiêm', focus: '50% 42%' },
          { src: 'couple-2.jpg', alt: 'Em tựa vai anh và chu môi', focus: '50% 40%' },
        ],
      },
    ] as AlbumPage[],
  },

  // ---------- CHƯƠNG 3: NHỮNG ĐIỀU ĐÁNG YÊU ----------
  // icon: heart, coffee, moon, smile, cookie, music, snow, star
  littleThings: {
    chapter: 'Chương ba',
    heading: 'Những điều nhỏ anh thương ở em',
    next: 'Có một lá thư cho em',
    // ảnh lớn mở đầu chương (folder baouyen)
    portrait: {
      src: 'baouyen-1.jpg',
      alt: 'Em mặc váy đen, đứng cạnh bức tường phủ dây leo xanh',
      caption: 'Cục cưng',
      focus: '50% 62%',
    } as Photo,
    // Lời của bạn, giữ nguyên cách viết (kể cả "dể thương")
    items: [
      { icon: 'star', text: 'Một cô gái bướng bỉnh' },
      { icon: 'snow', text: 'Một cô gái đanh đá' },
      { icon: 'smile', text: 'Một cô gái dể thương' },
      { icon: 'moon', text: 'Một cô gái tuy cau có' },
      { icon: 'heart', text: 'Nhưng đầy tình cảm cho người mình yêu' },
    ] as { icon: NoteIcon; text: string }[],
    // ảnh nhỏ kẹp xen giữa các tấm thiệp (folder cute)
    photos: [
      { src: 'cute-2.jpg', alt: 'Em gọi video với hiệu ứng mũ kỳ lân xanh, nhắm mắt lè lưỡi', focus: '50% 85%' },
      { src: 'cute-3.jpg', alt: 'Em gọi video với hiệu ứng mũ xanh, trùm chăn' },
      { src: 'cute-4.jpg', alt: 'Em tựa đầu vào vai anh, đưa ngón tay lên che mũi', focus: '50% 60%' },
    ] as Photo[],
  },

  // ---------- CHƯƠNG 4: LÁ THƯ (khoảng 100 đến 220 từ) ----------
  letter: {
    chapter: 'Chương bốn',
    heading: 'Một lá thư cho em',
    hint: 'Chạm vào trái tim để mở thư',
    next: 'Còn một trang cuối',
    // Thư của bạn, giữ nguyên cách viết (kể cả "nhìu", "lun", "tui")
    greeting: 'Gửi cục dàng của tui (mủn),',
    text: `Giáng sinh này hai đứa mình mỗi đứa một nơi, anh cảm thấy tiếc khi không thể dắt em đi chơi vào dịp này.

Đầu tiên là cảm ơn em vì luôn quan tâm, luôn cố gắng sắp xếp dành thời gian cho anh kể cả những ngày bận rộn, em luôn tìm cách để có một khoảng thời gian dù ngắn hay dài để có thể gọi điện và trò chuyện cùng anh, anh rất cảm kích điều đó. Em cũng là người luôn cố gắng giúp đỡ anh, đồng hành cùng anh trong mọi hoàn cảnh, mọi con đường, mọi hành trình mà anh đang theo đuổi, anh thật sự biết ơn em nhìu lắm.

Giáng sinh này cũng thật may mắn khi đã có gia đình em quây quần, vui vẻ cùng em khi anh không thể, chứ không thì anh thấy có lỗi lắm lun.

Cảm ơn em vì tất cả, chúc cục ị có một giáng sinh thật vui vẻ, hạnh phúc cùng gia đình.`,
    signature: 'Anh yêu em <3', // dòng viết tay cuối thư, cạnh ảnh bạn
    // ảnh bạn cạnh chữ ký (folder cute, ảnh 1)
    photo: {
      src: 'cute-1.jpg',
      alt: 'Anh đội mũ nồi, chống tay lên má',
      focus: '50% 100%',
    } as Photo,
  },

  // ---------- CHƯƠNG 5: LỜI CHÚC ----------
  ending: {
    chapter: 'Chương năm',
    heading: 'Thêm một mùa Giáng Sinh bên em',
    text: `Anh không biết những mùa Giáng Sinh sau này sẽ ra sao, nhưng anh mong mình luôn có thêm nhiều khoảnh khắc nhỏ để cất giữ, thêm nhiều tấm ảnh ngớ ngẩn để chụp, và thêm nhiều lý do để cười cùng nhau.`,
    wish: `Chúc em một Giáng Sinh ấm áp, dễ thương và diệu kỳ như niềm vui em mang đến cho anh.`,
    finalBefore: 'Giáng Sinh vui vẻ,', // phía sau là recipientNickname
    finalAfter: 'Anh yêu em.',
    hint: 'Điều cuối cùng: chạm vào trái tim',
    secret: 'Tái bút: Em vẫn là món quà anh thích nhất.', // hiện khi bấm trái tim
    replay: 'Về lại bìa sách',
  },

  // ---------- NHẠC (không bắt buộc) ----------
  // Chép file vào public rồi ghi tên, ví dụ 'our-song.mp3'.
  // Để trống thì nút nhạc không hiện. Nhạc không bao giờ tự phát.
  musicSrc: '',

  // ---------- CHỮ TRÊN CÁC NÚT ----------
  labels: {
    next: 'Xem tiếp câu chuyện',
    insideFor: 'Gửi',
    insideFrom: 'với thật nhiều yêu thương, từ',
    close: 'Đóng',
    openPhoto: 'Mở ảnh',
    previousPhoto: 'Ảnh trước',
    nextPhoto: 'Ảnh sau',
    openLetter: 'Mở lá thư',
    heart: 'Mở một điều bất ngờ nhỏ',
    play: 'Bật nhạc của mình',
    pause: 'Tắt nhạc',
    progress: 'Chương',
  },
}
