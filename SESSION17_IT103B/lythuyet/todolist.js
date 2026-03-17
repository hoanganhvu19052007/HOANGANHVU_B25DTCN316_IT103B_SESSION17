// khởi tạo dữ liệu ban đầu cho danh sách công việc

const jobs = [
  { id: 1, name: "Thiết kế giao diện Dashboard cho khách hàng", status: true },
  { id: 2, name: "Gửi báo cáo tuần", status: false },
];

const renderData = (jobs) => {
  if (Array.isArray(jobs)) {
    const jobMaps = jobs.map((job) => {
      return ` `
    });
    // chuyển đổi 1 mảng thành 1 chuỗi
    const html = jobMaps.join("");
  }
};

renderData();
