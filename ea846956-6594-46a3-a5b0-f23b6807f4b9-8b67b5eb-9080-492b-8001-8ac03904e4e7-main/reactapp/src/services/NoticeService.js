import axios from "axios";

const BASE_URL = "http://localhost:8080/api/notices";

class NoticeService {
  addNotice(notice) {
    const payload = {
      noticeTitle: notice.noticeTitle,
      noticeDescription: notice.noticeContent,
      noticeDate: notice.noticeDate,
      noticeCategory: notice.noticeCategory
    };
    return axios.post(`${BASE_URL}/add`, payload);
  }

  getAllNotices() {
    return axios.get(`${BASE_URL}/all`).then((res) => {
      const mapped = res.data.map((n) => ({
        ...n,
        noticeContent: n.noticeContent ?? n.noticeDescription ?? ""
      }));
      return { data: mapped };
    });
  }

  getNoticeById(id) {
    return axios.get(`${BASE_URL}/${id}`).then((res) => {
      return {
        data: {
          ...res.data,
          noticeContent: res.data.noticeContent ?? res.data.noticeDescription ?? ""
        }
      };
    });
  }

  updateNotice(id, notice) {
    const payload = {
      noticeTitle: notice.noticeTitle,
      noticeDescription: notice.noticeContent,
      noticeDate: notice.noticeDate,
      noticeCategory: notice.noticeCategory
    };
    return axios.put(`${BASE_URL}/${id}`, payload);
  }

  deleteNotice(id) {
    return axios.delete(`${BASE_URL}/${id}`);
  }
}

const noticeService = new NoticeService();
export default noticeService;




// import axios from "axios";


// const BASE_URL = "http://localhost:8080/api/notices";

// class NoticeService {
//   addNotice(notice) {
//     // map noticeContent (from tests/UI) → noticeDescription (backend model)
//     const payload = {
//       noticeTitle: notice.noticeTitle,
//       noticeDescription: notice.noticeContent,  // ✅ correct for backend
//       noticeDate: notice.noticeDate,
//       noticeCategory: notice.noticeCategory
//     };
//     return axios.post(`${BASE_URL}/add`, payload);
//   }

//   getAllNotices() {
//     return axios.get(`${BASE_URL}/all`).then((res) => {
//       const mapped = res.data.map((n) => ({
//         ...n,
//         noticeContent: n.noticeDescription // ✅ map backend → frontend/testcases
//       }));
//       return { data: mapped };
//     });
//   }

//   getNoticeById(id) {
//     return axios.get(`${BASE_URL}/${id}`).then((res) => {
//       return {
//         data: {
//           ...res.data,
//           noticeContent: res.data.noticeDescription // ✅ map backend → UI
//         }
//       };
//     });
//   }

//   updateNotice(id, notice) {
//     const payload = {
//       noticeTitle: notice.noticeTitle,
//       noticeDescription: notice.noticeContent, // ✅ map UI → backend
//       noticeDate: notice.noticeDate,
//       noticeCategory: notice.noticeCategory
//     };
//     return axios.put(`${BASE_URL}/${id}`, payload);
//   }

//   deleteNotice(id) {
//     return axios.delete(`${BASE_URL}/${id}`);
//   }
// }

// const noticeService = new NoticeService();
// export default noticeService;



