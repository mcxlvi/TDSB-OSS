import {
  API_BASE_URL,
  CLIENT_ID,
  GET_SCHOOL_ANNOUNCEMENTS_PATH,
  GET_SCHOOL_TIMETABLE_PATH,
  GET_USER_INFO_PATH,
  SIGN_IN_PATH,
  SIGN_OUT_PATH,
} from "@/constants/api-config";
import { normalizeBirthDate, stripLeadingZeros } from "@/lib/utils";
import { ApiAnnouncement, ApiSchoolTimetable, ApiUserInfo } from "@/types/api";
import { SchoolCourse, SchoolNews } from "@/types/school";
import { UserInfo } from "@/types/user";

export class ApiError extends Error {}

export async function signIn(username: string, password: string): Promise<string> {
  let response: Response;

  try {
    response = await fetch(API_BASE_URL + SIGN_IN_PATH, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "X-Client-App-Info": CLIENT_ID,
      },
      body: new URLSearchParams({
        grant_type: "password",
        username,
        password,
      }).toString(),
    });
  } catch (error) {
    throw new ApiError("Unable to connect. Please check your internet connection and try again.");
  }

  if (!response.ok) {
    if (response.status === 401) throw new ApiError("Invalid student ID or password.");
    if (response.status === 429) throw new ApiError("Too many attempts. Please try again later.");
    if (response.status >= 500) throw new ApiError("Server error. Please try again later.");
    throw new ApiError(`Failed to sign in (error ${response.status})`);
  }

  const data = await response.json();
  return data.access_token;
}

export async function signOut(token: string): Promise<void> {
  const response = await fetch(API_BASE_URL + SIGN_OUT_PATH, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "X-Client-App-Info": CLIENT_ID,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to sign out: ${response.status}`);
  }
}

export async function getRawUserInfo(token: string): Promise<ApiUserInfo> {
  const response = await fetch(API_BASE_URL + GET_USER_INFO_PATH, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "X-Client-App-Info": CLIENT_ID,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get user info: ${response.status}`);
  }

  const data: ApiUserInfo = await response.json();
  return data;
}

// Makes getting user info a bit easier
export async function getUserInfo(token: string): Promise<UserInfo> {
  const apiUserInfo = await getRawUserInfo(token);

  if (apiUserInfo.SchoolCodeList.length === 0 || apiUserInfo.SchoolList.length === 0) {
    throw new Error("User has no schools.");
  }
  const studentInfo = apiUserInfo.SchoolCodeList[0].StudentInfo;

  const birthDate =
    normalizeBirthDate(studentInfo.BirthDate) ||
    normalizeBirthDate(apiUserInfo.StudentInfo.BirthDate) ||
    normalizeBirthDate(apiUserInfo.BirthDate);

  return {
    userId: apiUserInfo.UserId,
    firstName: studentInfo.FirstName || apiUserInfo.StudentInfo.FirstName || apiUserInfo.FirstName,
    lastName: studentInfo.LastName || apiUserInfo.StudentInfo.LastName || apiUserInfo.LastName,
    email: apiUserInfo.Email,
    birthDate,
    age: studentInfo.Age || apiUserInfo.StudentInfo.Age || apiUserInfo.Age,
    gender: studentInfo.Gender || apiUserInfo.StudentInfo.Gender || apiUserInfo.Gender,
    grade: studentInfo.CurrentGradeLevel || apiUserInfo.StudentInfo.CurrentGradeLevel || "",
    schoolCode: apiUserInfo.SchoolCodeList[0].SchoolCode,
    schoolName: apiUserInfo.SchoolList[0].SchoolName,
    schoolYearStart: apiUserInfo.SchoolList[0].SchoolSetting.SessionStart,
    schoolYearEnd: apiUserInfo.SchoolList[0].SchoolSetting.SessionEnd,
    isStudent: apiUserInfo.IsStudent,
  };
}

export async function getRawSchoolAnnouncements(
  token: string,
  schoolCode: string,
  start: number,
  end: number,
): Promise<ApiAnnouncement[]> {
  const response = await fetch(
    API_BASE_URL + GET_SCHOOL_ANNOUNCEMENTS_PATH(schoolCode, start, end),
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "X-Client-App-Info": CLIENT_ID,
      },
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to get school announcements: ${response.status}`);
  }

  const data: ApiAnnouncement[] = await response.json();
  return data;
}

export async function getSchoolNews(
  token: string,
  schoolCode: string,
  start: number,
  end: number,
): Promise<SchoolNews[]> {
  // https://github.com/Badbird5907/TDSB-Connects-API/wiki/Announcements#announcements
  const strippedSchoolCode = stripLeadingZeros(schoolCode);

  const apiAnnouncements = await getRawSchoolAnnouncements(token, strippedSchoolCode, start, end);

  if (apiAnnouncements.length === 0) {
    throw new Error("School has no announcements.");
  }

  const schoolNews: SchoolNews[] = apiAnnouncements.map((announcement) => {
    const newsItem = announcement.NewsItem;
    return {
      title: newsItem.Title,
      body: newsItem.Body.Text || newsItem.Body.Html,
      bodyType: newsItem.Body.Text ? "text" : "html",
      publishedDate: newsItem.StartDate,
    };
  });

  return schoolNews;
}

export async function getRawSchoolTimetable(
  token: string,
  schoolCode: string,
  date: string,
): Promise<ApiSchoolTimetable> {
  const response = await fetch(API_BASE_URL + GET_SCHOOL_TIMETABLE_PATH(schoolCode, date), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "X-Client-App-Info": CLIENT_ID,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to get school timetable: ${response.status}`);
  }

  const data: ApiSchoolTimetable = await response.json();
  return data;
}

export async function getSchoolTimetable(
  token: string,
  schoolCode: string,
  date: string,
): Promise<SchoolCourse[]> {
  const apiSchoolTimetable = await getRawSchoolTimetable(token, schoolCode, date);

  const timetable = apiSchoolTimetable.CourseTable.map((course) => {
    const studentCourse = course.StudentCourse;
    return {
      className: studentCourse.ClassName,
      classCode: studentCourse.ClassCode,
      period: studentCourse.Period,
      roomNumber: studentCourse.RoomNo,
      teacherName: studentCourse.TeacherName,
      startTime: studentCourse.StartTime,
      endTime: studentCourse.EndTime,
    };
  });

  return timetable;
}
