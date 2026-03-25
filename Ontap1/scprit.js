// Lấy dữ liệu từ Local Storage (nếu không có thì khởi tạo mảng rỗng)
let songs = JSON.parse(localStorage.getItem("songs")) || [];
let editId = null;

const songTable = document.getElementById("songTable");
const submitBtn = document.getElementById("submitBtn");
const titleInput = document.getElementById("title");
const artistInput = document.getElementById("artist");
const formTitle = document.getElementById("formTitle");

// 1. Hàm hiển thị danh sách (Render)
const renderSongs = (data = songs) => {
  songTable.innerHTML = "";
  data.forEach((song) => {
    const row = `
    <tr>
        <td>${song.id}</td>
        <td>${song.title}</td>
        <td>${song.artist}</td>
        <td>
        <button onclick="editSong(${song.id})">Sửa</button>
        <button onclick="deleteSong(${song.id})">Xoá</button>
        </td>
    </tr>
    `;
    songTable.innerHTML += row;
  });
};

// 2. Hàm xử lý Thêm / Cập nhật bài hát
const handleSubmit = () => {
  const title = titleInput.value.trim();
  const artist = artistInput.value.trim();

  // Validate không được để trống
  if (!title || !artist) {
    Swal.fire({
      icon: "error",
      title: "Lỗi",
      text: "Tên bài hát và ca sĩ không được để trống!",
    });
    return;
  }

  if (editId === null) {
    // --- THÊM BÀI HÁT MỚI ---
    const newSong = {
      id: songs.length > 0 ? Math.max(...songs.map((song) => song.id)) + 1 : 1,
      title: title,
      artist: artist,
    };
    songs.push(newSong);
    Swal.fire("Thành công!", "Đã thêm bài hát mới.", "success");
  } else {
    // --- CẬP NHẬT BÀI HÁT ---
    const index = songs.findIndex((song) => song.id === editId);
    if (index !== -1) {
      songs[index].title = title;
      songs[index].artist = artist;
    }

    // Đưa form về lại trạng thái Thêm
    editId = null;
    submitBtn.innerText = "Thêm";
    formTitle.innerText = "🎵 Thêm bài hát";
    Swal.fire("Thành công!", "Đã cập nhật bài hát.", "success");
  }

  saveAndRender();
  resetForm();
};

// 3. Hàm chuẩn bị dữ liệu để SỬA bài hát
const editSong = (id) => {
  const song = songs.find((s) => s.id === id);
  if (song) {
    titleInput.value = song.title;
    artistInput.value = song.artist;

    editId = id;
    submitBtn.innerText = "Cập nhật";
    formTitle.innerText = "✏️ Sửa bài hát";
  }
};

// 4. Hàm XÓA bài hát
const deleteSong = (id) => {
  if (confirm("Bạn có chắc chắn muốn xóa bài hát này?")) {
    songs = songs.filter((song) => song.id !== id);
    saveAndRender();
  }
};

// 5. Hàm TÌM KIẾM bài hát
const searchSong = () => {
  const searchInput = document.getElementById("search").value.toLowerCase();

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(searchInput),
  );

  renderSongs(filteredSongs);
};

// Các hàm hỗ trợ
// HÀM LƯU LÊN LOCAL STORAGE VÀ RENDER
const saveAndRender = () => {
  localStorage.setItem("songs", JSON.stringify(songs));
  document.getElementById("search").value = "";
  renderSongs();
};

const resetForm = () => {
  titleInput.value = "";
  artistInput.value = "";
};

// Gắn sự kiện click cho nút Thêm/Cập nhật
submitBtn.addEventListener("click", handleSubmit);
renderSongs();
