# Gửi em yêu ❤️

Trang web nhỏ: một nhân vật bắn từng trái tim nhỏ, các trái tim ghép lại thành một trái tim lớn biết đập, kèm dòng chữ "I miss you".

## 🚀 Hướng dẫn chạy bằng Docker

### Chạy trực tiếp với Docker:
```bash
docker build -t minion-app .
docker run -d -p 80:80 --name minion_container minion-app
```
Mở trình duyệt truy cập: `http://localhost`

### Chạy bằng Docker Compose:
```bash
docker compose up -d --build
```

## ❤️ Trang hoạt động thế nào

Nhân vật nhỏ trong khung tranh giơ tay bắn từng trái tim ("biu"). Mỗi trái tim bay theo đường vòng cung tới đúng ô của nó, và 74 trái tim nhỏ ghép lại thành một trái tim lớn. Ghép xong thì trái tim lớn đập thình thịch, dòng chữ "I miss you" hiện lên bên dưới, và nút **Bắn lại ❤** hiện ra để xem lại từ đầu.

- Hình trái tim lớn được khai báo bằng mảng `SHAPE` trong `script.js`: mỗi dấu `#` là một trái tim nhỏ, sửa mảng này là đổi được hình.
- Tốc độ bắn chỉnh ở `SHOT_GAP` (khoảng cách giữa hai phát), thời gian bay chỉnh ở `FLIGHT`, còn `AFTER_PAUSE` là quãng nghỉ sau khi tim cuối đáp xuống rồi mới hiện "I miss you".

| File | Vai trò |
| --- | --- |
| `index.html` | Khung tranh, nhân vật "biu" (SVG) |
| `style.css` | Giao diện, hiệu ứng nhịp tim, giật tay khi bắn |
| `script.js` | Dựng lưới tim và bắn từng trái tim |
| `images/heart.svg` | Hình một trái tim nhỏ |
| `tranh-minion.html` | Trang "xưởng vẽ" tranh chì Minion cũ, chạy độc lập |

## 📤 Hướng dẫn đẩy code lên GitHub

```bash
git add .
git commit -m "Add Minion 2D drawing app and Docker deployment files"
git branch -M main
git remote add origin https://github.com/Truong1002/minion.git
git push -u origin main
```
