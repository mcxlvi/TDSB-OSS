export const CLIENT_ID = "TDSBConnectsAPI||||0.0.0||2147483647|";

export const API_BASE_URL = "https://zappsmaprd.tdsb.on.ca";

export const SIGN_IN_PATH = "/token";
export const SIGN_OUT_PATH = "/api/Account/LogOut";

export const GET_USER_INFO_PATH = "/api/Account/GetUserInfo";

export const GET_SCHOOL_ANNOUNCEMENTS_PATH = (schoolCode: string, start: number, end: number) =>
  `/api/Announcement/D2L/GetNews/${schoolCode}/filter/Published/skip/${start}/take/${end}/sort/0`;

export const GET_SCHOOL_TIMETABLE_PATH = (schoolCode: string, date: string) =>
  `/api/TimeTable/GetTimeTable/Student/${schoolCode}/${date}/${date}`;
