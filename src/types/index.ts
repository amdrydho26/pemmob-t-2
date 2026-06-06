export type Course = {
  id: string;
  nama: string;
  kode: string;
  sks: number;
  dosen: string;
  deskripsi: string;
};

export type RootStackParamList = {
  SplashScreen: undefined;
  MainTabs: undefined;
  CourseDetailScreen: { course: Course };
};

export type BottomTabParamList = {
  HomeScreen: undefined;
  CoursesScreen: undefined;
  ProfileScreen: undefined;
};
