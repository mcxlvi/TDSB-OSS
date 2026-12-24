// My types mapping of the API with the help of https://github.com/Badbird5907/TDSB-Connects-API/wiki

/** Returned by `/api/Account/GetUserInfo` */
export type ApiUserInfo = {
  /** ID of the user (student ID) */
  UserId: string;
  /** Username of the user in `LAST NAME, FIRST NAME` format */
  UserName: string;
  /** List of user roles */
  Role: number[];
  /** List of user school codes (also contains student info???) */
  SchoolCodeList: ApiSchoolCode[];
  /** List of user schools */
  SchoolList: ApiSchool[];
  /** Email of the user */
  Email: string;
  /** Department of the user (possibly school) */
  Department: string;
  /** List of principal emails (empty on mine) */
  PrincipalEmailsList: unknown[];
  /** List of vice principal emails (empty on mine) */
  VicePrincipalEmailsList: unknown[];
  /** List of superintendent emails (empty on mine) */
  SuperintendentEmailsList: unknown[];
  /** Gender of the user (empty on mine) */
  Gender: string;
  /** Age of the user (empty on mine) */
  Age: string;
  /** Desire2Learn User ID (?) */
  D2LUserId: number;
  /** Trillium Person ID (empty on mine) */
  TrilliumPersonId: string;
  /** First name of the user (empty on mine) */
  FirstName: string;
  /** Last name of the user (empty on mine) */
  LastName: string;
  /** Date of birth of the user (0001-01-01T00:00:00 on mine) */
  BirthDate: string;
  /** Picture of the user (null on mine) */
  Picture: unknown;
  /** Thumbnail of the user (null on mine) */
  Thumbnail: unknown;
  /** List of user navigation menus (for each school?) */
  UserNavMenus: ApiUserNavMenu[];
  /** List of user feature permissions (not sure purpose) */
  UserFeaturePermissions: ApiUserFeaturePermission[];
  /** Information of the student (all null on mine) */
  StudentInfo: ApiStudentInfo;
  /** Whether the user is a staff */
  IsStaff: boolean;
  /** Whether the user is a Soe (whatever that means) */
  IsSoe: boolean;
  /** Whether the user is a student */
  IsStudent: boolean;
  /** Timetable cache of user (?) */
  TimetableCache: string;
};

/** Contains student information for some reason??? */
export type ApiSchoolCode = {
  /** Role ID of the school (?) */
  AssignedRoleId: number;
  /** School code of the school */
  SchoolCode: string;
  /** Information of the student */
  StudentInfo: ApiStudentInfo;
};

export type ApiStudentInfo = {
  /** PersonId of the student (not sure where it comes from) */
  PersonId: string | null;
  /** Last name of the student */
  LastName: string | null;
  /** First name of the student */
  FirstName: string | null;
  /** Gender of the student */
  Gender: string | null;
  /** Date of Birth in `dd/mm/yy` format, e.g. `01/JAN/2000` */
  BirthDate: string | null;
  /** Age in `<years> yrs <months> mth` format, e.g. `12 yrs 2 mth` */
  Age: string | null;
  /** Year track of the student ("null" on mine) */
  SchoolYearTrack: string | null;
  /** Current grade level of the student */
  CurrentGradeLevel: string | null;
};

export type ApiSchool = {
  /** School code of the school */
  SchoolCode: number;
  /** Name of the school */
  SchoolName: string;
  /** Whether the student is onboard the school (?) */
  IsOnboard: boolean;
  /** Setting of the school */
  SchoolSetting: ApiSchoolSetting;
};

export type ApiSchoolSetting = {
  /** ID of the school setting (not sure what it means) */
  Id: number;
  /** School code of the school (empty on mine) */
  SchoolCode: string;
  /** Year start and end of the current session in `YYYYYYYY` format, e.g. `20262027` */
  CurrentSession: string;
  /** Year track of the school, e.g. `Regular` */
  SchoolYearTrack: string;
  /** Start date of the current session in `YYYY-MM-DDTHH:mm:ss` format */
  SessionStart: string;
  /** End date of the current session in `YYYY-MM-DDTHH:mm:ss` format */
  SessionEnd: string;
};

export type ApiUserNavMenu = {
  /** School code of the school */
  SchoolCode: string;
  /** Role ID of the user */
  UserRoleId: number;
  /** List of user menus */
  UserMenus: ApiUserMenu[];
};

export type ApiUserMenu = {
  /** ID of the menu */
  Id: number;
  /** Title of the menu */
  Title: string;
  /** Icon source of the menu, e.g. `md-home` */
  IconSource: string;
  /** Launch background color of the menu */
  LaunchBackgroundColor: string;
  /** Target type of the menu (null on mine) */
  TargetType: unknown;
  /** Target type parameter of the menu (null on mine) */
  TargetTypeParameter: unknown;
  /** Required permission for the menu, e.g. `Read` */
  RequiredPermissionName: string;
  /** Display order of the menu */
  DisplayOrder: number;
  /** Whether to show the menu in the bottom toolbar */
  ShowInBottomToolBar: boolean;
  /** Whether to show the menu in the launch pad */
  ShowInLaunchPad: boolean;
  /** Whether to show the menu in the menu */
  ShowInMenu: boolean;
  /** Whether to open the menu in the browser */
  OpenInBrowser: boolean;
  /** Browser URL of the menu (empty on mine) */
  BrowserUrl: string;
};

export type ApiUserFeaturePermission = {
  /** Role ID of the user */
  UserRoleId: number;
  /** List of user feature permissions (again) */
  UserFeaturePermissions: ApiUserFeaturePermission2[];
};

export type ApiUserFeaturePermission2 = {
  /** ID of the feature */
  FeatureId: number;
  /** ID of the permission type */
  PermissionTypeId: number;
};

/** Returned by `/api/Announcement/D2L/GetNews/<school id>/filter/Published/skip/<start>/take/<end>/sort/0` */
export type ApiAnnouncement = {
  /** School code of the announcement (zero on mine) */
  SchoolCode: number;
  /** Org unit ID of the announcement */
  OrgUnitId: number;
  /** Access token of the announcement (null on mine) */
  AccessToken: unknown;
  /** The actual news item */
  NewsItem: ApiNewsItem;
};

export type ApiNewsItem = {
  /** ID of the news item */
  Id: number;
  /** Whether the news item is hidden */
  IsHidden: boolean;
  /** Attachments of the news item */
  Attachments: unknown[];
  /** Title of the news item */
  Title: string;
  /** Body of the news item */
  Body: ApiNewsItemBody;
  /** Start date of the news item in `YYYY-MM-DDTHH:mm:ssZ` format */
  StartDate: string;
  /** End date of the news item in `YYYY-MM-DDTHH:mm:ssZ` format */
  EndDate: string | null;
  /** Whether the news item is global (not sure) */
  IsGlobal: boolean;
  /** Whether the news item is published */
  IsPublished: boolean;
  /** Who created the news item */
  CreatedBy: number;
  /** When the news item was created in `YYYY-MM-DDTHH:mm:ssZ` format */
  CreatedDate: string;
  /** Who last modified the news item */
  LastModifiedBy: number | null;
  /** When the news item was last modified in `YYYY-MM-DDTHH:mm:ssZ` format */
  LastModifiedDate: string;
  /** Whether the news item is only shown in course offerings (not sure where it's used) */
  ShowOnlyInCourseOfferings: boolean;
  /** Whether the author info is shown */
  IsAuthorInfoShown: boolean;
};

export type ApiNewsItemBody = {
  /** The text content of the news item */
  Text: string;
  /** The HTML content of the news item */
  Html: string;
};

/** Returned by `/api/TimeTable/GetTimeTable/Student/<school id>/<date>/<date>` */
export type ApiSchoolTimetable = {
  /** List of courses on the timetable */
  CourseTable: ApiCourseTable[];
  /** List of planner types */
  PlannerTypes: ApiPlannerTypes[];
  /** Base exception string (not sure what it is) */
  BaseExceptionString: string;
  /** Status code of the timetable */
  StatusCode: number;
  /** Message of the timetable */
  Message: unknown;
  /** Whether the timetable has an error */
  HasError: boolean;
};

export type ApiCourseTable = {
  /** Information of the course */
  StudentCourse: ApiStudentCourse;
  /** Student number of the student */
  StudentNumber: string;
  /** Course key of the course */
  CourseKey: string;
  /** List of attached planners (empty on mine) */
  AttachedPlanners: unknown[];
  /** Base exception string */
  BaseExceptionString: string;
  /** Status code of the course */
  StatusCode: number;
  /** Message of the course */
  Message: unknown;
  /** Whether the course has an error */
  HasError: boolean;
};

export type ApiStudentCourse = {
  /** Class code of the course */
  ClassCode: string;
  /** Period of the course */
  Period: string;
  /** Block of the course (null on mine) */
  Block: unknown;
  /** Teacher name of the course */
  TeacherName: string;
  /** Room number of the course */
  RoomNo: string;
  /** School code of the course */
  SchoolCode: string;
  /** Date of the course in `YYYY-MM-DDTHH:mm:ss` format */
  Date: string;
  /** Cycle day of the course */
  CycleDay: number;
  /** Start time of the course in `YYYY-MM-DDTHH:mm:ss` format */
  StartTime: string;
  /** End time of the course in `YYYY-MM-DDTHH:mm:ss` format */
  EndTime: string;
  /** Class name of the course */
  ClassName: string;
  /** Teacher email of the course */
  TeacherEmail: string;
  /** Semester of the course */
  Semester: number;
  /** Term of the course */
  Term: number;
  /** Timeline of the course */
  Timeline: string;
  /** Year track of the course (null on mine) */
  SchoolYearTrack: unknown;
};

export type ApiPlannerTypes = {
  /** ID of the planner type */
  TypeId: number;
  /** Name of the planner type */
  TypeName: string;
  /** Key of the planner type */
  TypeKey: string;
  /** Colour code (in Hex) of the planner type */
  TypeHexCode: string;
  /** Icon text of the planner type */
  TypeIconText: string;
  /** Feature ID of the planner type */
  FeatureId: number;
  /** Whether the planner type is active */
  IsActive: boolean;
  /** Display order of the planner type */
  DisplayOrder: number;
};
