from pydantic import BaseModel
from typing import Optional

class CourseCreate(BaseModel):
    name: str
    instructor: str
    hours: int

class CourseUpdate(BaseModel):
    name: Optional[str] = None
    instructor: Optional[str] = None
    hours: Optional[int] = None