export type SchoolNews = {
  title: string;
  body: string;
  bodyType: "text" | "html";
  publishedDate: string;
};

export type SchoolCourse = {
  className: string;
  classCode: string;
  period: string;
  roomNumber: string;
  teacherName: string;
  startTime: string;
  endTime: string;
};
