import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import SettingsScreen from '../screens/Settings';
import RegisterScreen from '../screens/RegisterScreen';
import BottomTabs from '../navigation/BottomTabs';
import UserRegisterScreen from '../screens/UserRegisterScreen';
import RoleAssignScreen from '../screens/RoleAssignScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import UploadLessonScreen from '../screens/UploadLessonScreen';
import ViewLessonsScreen from '../screens/ViewLessonsScreen';
import HomeScreen from '../screens/Home';
import PDFViewerScreen from '../screens/PDFViewerScreen';
import ClassManager from '../screens/ClassManager';
import ClassLessonsScreen from '../screens/ClassLessonsScreen';
import LessonDetailScreen from '../screens/LessonDetailScreen';
import SubjectManager from '../screens/SubjectManager';
import LessonManager from '../screens/LessonManager';
import ClassSubjects from '../screens/ClassSubjects';
import ClassSubjectSelector from '../screens/ClassSubjectSelector';
import SingleLesson from '../screens/SingleLesson';
import RoleBasedUI  from '../screens/RoleBasedUI';
import StudentRegistrationScreen  from '../screens/StudentRegistrationScreen';
import UploadCurriculumScreen  from '../screens/UploadCurriculumScreen';
import GuardianDetailsScreen  from '../screens/GuardianDetailsScreen';



const Stack = createNativeStackNavigator();

const AppNavigator = () => {

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={BottomTabs} />
        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
        <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
        <Stack.Screen name="UserRegisterScreen" component={UserRegisterScreen} />
        <Stack.Screen name="RoleAssignScreen" component={RoleAssignScreen} />
        <Stack.Screen name="ForgotPasswordScreen" component={ForgotPasswordScreen} />
        <Stack.Screen name="ResetPasswordScreen" component={ResetPasswordScreen} />
        <Stack.Screen name="UploadLessonScreen" component={UploadLessonScreen} />
        <Stack.Screen name="ViewLessonsScreen" component={ViewLessonsScreen} />
        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen name="PDFViewerScreen" component={PDFViewerScreen} />
        <Stack.Screen name="ClassManager" component={ClassManager} />
        <Stack.Screen name="ClassLessonsScreen" component={ClassLessonsScreen} />
        <Stack.Screen name="LessonDetailScreen" component={LessonDetailScreen} />
        <Stack.Screen name="SubjectManager" component={SubjectManager} />
        <Stack.Screen name="LessonManager" component={LessonManager} />
        <Stack.Screen name="ClassSubjects" component={ClassSubjects} />
        <Stack.Screen name="ClassSubjectSelector" component={ClassSubjectSelector} />
        <Stack.Screen name="SingleLesson" component={SingleLesson} />
        <Stack.Screen name="RoleBasedUI" component={RoleBasedUI} />
        <Stack.Screen name="StudentRegistrationScreen" component={StudentRegistrationScreen} />
        <Stack.Screen name="UploadCurriculumScreen" component={UploadCurriculumScreen} />
        <Stack.Screen name="GuardianDetailsScreen" component={GuardianDetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;