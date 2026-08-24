from fastapi import FastAPI
from app.routers import courses

app = FastAPI()

app.include_router(courses.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Course Management API"}