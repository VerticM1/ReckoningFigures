// UI guidance only. Firestore rules independently authorize assignments, starts and results.
export function schoolCourseAccess(school){
 if(!['pilot','active'].includes(school?.status)||!Array.isArray(school?.license?.courses)||!school.license.courses.includes('algebra1'))return {open:false,message:'This classroom is inactive. Check with your school administrator.'};
 return {open:true,message:'Algebra 1 included · All 63 figures'};
}
// Rules activation for 061–063 was reported by the owner on 2026-10-13.
export const schoolLessonCatalog=course=>course.flatMap(unit=>unit.lessons).filter(l=>l.available&&l.questions?.length);
