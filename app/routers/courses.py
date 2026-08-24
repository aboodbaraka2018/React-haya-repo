from fastapi import APIRouter, HTTPException
from typing import Optional
from app.schemas import CourseCreate, CourseUpdate

router = APIRouter(
    prefix="/courses",
    tags=["Courses"]
)

# قائمة الكورسات المؤقتة
courses = [
    {
        "id": 1,
        "name": "Introduction to AI",
        "instructor": "Dr. Ahmad",
        "hours": 3
    }
]

# 1. جلب جميع الكورسات مع البحث والفلترة
@router.get("/")
def get_courses(instructor: Optional[str] = None, limit: Optional[int] = None):
    results = courses
    if instructor:
        results = [c for c in results if instructor.lower() in c["instructor"].lower()]
    if limit:
        results = results[:limit]
    return results

# 2. جلب كورس محدد عبر الـ ID
@router.get("/{course_id}")
def get_course(course_id: int):
    for course in courses:
        if course["id"] == course_id:
            return course
    raise HTTPException(status_code=404, detail="Course not found")

# 3. إضافة كورس جديد
@router.post("/", status_code=201)
def create_course(course: CourseCreate):
    new_id = courses[-1]["id"] + 1 if courses else 1
    new_course = {
        "id": new_id,
        "name": course.name,
        "instructor": course.instructor,
        "hours": course.hours
    }
    courses.append(new_course)
    return {"message": "Course created successfully", "course": new_course}

# 4. تعديل بيانات كورس
@router.put("/{course_id}")
def update_course(course_id: int, updated_course: CourseUpdate):
    for course in courses:
        if course["id"] == course_id:
            if updated_course.name is not None:
                course["name"] = updated_course.name
            if updated_course.instructor is not None:
                course["instructor"] = updated_course.instructor
            if updated_course.hours is not None:
                course["hours"] = updated_course.hours
            return {"message": "Course updated successfully", "course": course}
    raise HTTPException(status_code=404, detail="Course not found")

# 5. حذف كورس
@router.delete("/{course_id}")
def delete_course(course_id: int):
    for index, course in enumerate(courses):
        if course["id"] == course_id:
            deleted_course = courses.pop(index)
            return {"message": "Course deleted successfully", "course": deleted_course}
    raise HTTPException(status_code=404, detail="Course not found")