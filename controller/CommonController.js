import Config from 'react-native-config';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// const token = await AsyncStorage.getItem('accessToken');




const postLogin = async formdata => {
  try {
    console.log('API URL:', Config.API_URL);
    const res = await fetch(`${Config.API_URL}auth/login`, {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata)
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};




const postAssignSubjectToClass = async (classId, formdata) => {
  try {
    const response = await fetch(`${Config.API_URL}academic-subject/${classId}/assign`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const postAssignRole = async (userId, formdata) => {
  try {
    const response = await fetch(`${Config.API_URL}user-role/${userId}/roles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const postUserRegister = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'user/create', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const updateEditRole = async (id, formData) => {
  try {
    const res = await fetch(Config.API_URL + 'role/' + id, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    return error;
  }
};

const updateLessonData = async (id, formData) => {
  try {
    const res = await fetch(Config.API_URL + 'lesson-material/' + id, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    return error;
  }
};


const deleteUser = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'user/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const deleteUserWithRole = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'user-role/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const deleteRole = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'role/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const deleteClassSubject = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'academic-subject/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const deleteSubjectLesson = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'lesson/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const deleteLessonFile = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'lesson-material/file/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const deleteSubjects = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'subject/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const deleteLessonTopic = async _id => {
  try {
    const res = await fetch(Config.API_URL + 'lesson-material/' + _id, {
      method: 'delete',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getUsers = async () => {
  try {
    const res = await fetch(
      `${Config.API_URL}user`,
      {
        method: 'get',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    const data = await res.json();
    return data;
  } catch (error) { }
};

const postRole = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'role', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const postRoleAssign = async (formdata, id) => {
  try {
    const res = await fetch(Config.API_URL + `role-module/${id}/assign`, {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const getStudentDetails = async (id) => {
  try {
    const res = await fetch(
      `${Config.API_URL}student/${id}/details`,
      {
        method: 'get',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    const data = await res.json();
    return data;
  } catch (error) { }
};

const getAssignedModule = async (id) => {
  try {
    const res = await fetch(
      `${Config.API_URL}role-module/${id}/modules`,
      {
        method: 'get',
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );
    const data = await res.json();
    return data;
  } catch (error) { }
};


const postStudentAddress = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'student/address-manage', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const postParentDetails = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'student/guardian-manage', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const postCreateSubjects = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'subject', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const updateClass = async (formData, id) => {
  try {
    const res = await fetch(
      Config.API_URL + `academic-level/${id}`,
      {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      },
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const updateSubjects = async (formData, id) => {
  try {
    const res = await fetch(
      Config.API_URL + `subject/${id}`,
      {
        method: 'put',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      },
    );
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const postCreateClass = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'academic-level', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const postClassLession = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'lesson-material/create', {
      method: 'post',
      body: formdata,
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const postCreateLession = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'lesson', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const postStudentRegistration = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'student/register', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const postStudentMoreDetails = async formdata => {
  try {
    const res = await fetch(Config.API_URL + 'student/profile-create', {
      method: 'post',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formdata),
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getLessionsBySubject = async (classId, subjectId) => {
  try {
    const res = await fetch(`${Config.API_URL}lesson/${classId}/${subjectId}`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getLessonMaterials = async (classId, subjectId, lessonId) => {
  try {
    const url = `${Config.API_URL}lesson-material?academicLevel=${classId}&subject=${subjectId}&lesson=${lessonId}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await res.json();
    return data;

  } catch (error) {
    console.log('getLessonMaterials error:', error);
  }
};

const getLessions = async () => {
  try {
    const res = await fetch(`${Config.API_URL}lesson`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getAllSubjects = async () => {
  try {
    const res = await fetch(`${Config.API_URL}subject`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getClass = async () => {
  try {
    const res = await fetch(`${Config.API_URL}academic-level`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const getSubjectsByClass = async (classId) => {
  try {
    const res = await fetch(`${Config.API_URL}academic-subject/${classId}`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getAllSubjectOfClass = async () => {
  try {
    const res = await fetch(`${Config.API_URL}academic-subject`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getLessonData = async () => {
  try {
    const res = await fetch(`${Config.API_URL}lesson-material`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};


const getRoleType = async () => {
  try {
    const res = await fetch(`${Config.API_URL}role`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};

const getStudentList = async () => {
  try {
    const res = await fetch(`${Config.API_URL}student`, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await res.json();
    return data;
  } catch (error) {
    console.log(error);
  }
};



const getModuleType = async (roleId) => {
  try {

    const url = roleId
      ? `${Config.API_URL}module?roleId=${roleId}`
      : `${Config.API_URL}module`;

    const res = await fetch(url, {
      method: 'get',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await res.json();

    return data;

  } catch (error) {

    console.log(error);
  }
};

export {
  postLogin, postUserRegister, getUsers, postRole, getRoleType, postClassLession,
  getLessonData, postAssignRole, getClass, postCreateClass, postCreateSubjects, postCreateLession,
  getAllSubjects, updateSubjects, postAssignSubjectToClass, getSubjectsByClass, getAllSubjectOfClass,
  getLessions, getLessionsBySubject, getLessonMaterials, updateLessonData, deleteLessonFile, deleteLessonTopic,
  deleteClassSubject, deleteSubjectLesson, deleteSubjects, updateClass, updateEditRole, deleteRole,
  deleteUserWithRole, deleteUser, getModuleType, postRoleAssign, getAssignedModule, postStudentRegistration,
  getStudentList, postStudentMoreDetails, getStudentDetails,postParentDetails,postStudentAddress
}