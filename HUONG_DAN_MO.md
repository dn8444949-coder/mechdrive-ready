# Hướng dẫn mở & chỉnh sửa MechDrive Ready trên laptop khác

## Cách 1: Mở chạy thử trên trình duyệt (nhanh nhất)
1. Giải nén file `MechDrive-Ready.zip`.
2. Mở terminal / PowerShell bên trong thư mục `mech-ready` vừa giải nén.
3. Chạy lệnh:
   ```powershell
   python -m http.server 8766
   ```
   *(Hoặc nếu dùng VS Code: cài extension **Live Server** → bấm chuột phải vào `index.html` → **Open with Live Server**).*
4. Mở trình duyệt và vào địa chỉ: `http://localhost:8766/`

---

## Cách 2: Mở bằng Antigravity để 2 người cùng sửa song song
1. **Trên máy người gửi:** Tạo 1 repo trên GitHub, đẩy thư mục `mech-ready` lên nhánh `main`, rồi mời tài khoản GitHub của người nhận vào mục *Settings → Collaborators*.
2. **Trên máy người nhận:**
   - Mở **Antigravity** (đăng nhập bằng tài khoản Antigravity của mình).
   - Clone repo về máy:
     ```bash
     git clone <link-repo-github>
     cd mech-ready
     ```
   - Tạo nhánh riêng trước khi nhờ Antigravity chỉnh sửa:
     ```bash
     git checkout -b feat/phan-viec-cua-toi
     ```
3. **Khi sửa xong:** Push nhánh lên GitHub (`git push -u origin feat/phan-viec-cua-toi`) và tạo **Pull Request** để gộp vào `main`.
