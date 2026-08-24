<<<<<<< HEAD
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
=======
# React-haya-repo
React
>>>>>>> 5865ac221583d54a2cbb7b92a6046aaf06e5cfbd

# 📚 Course Management API (FastAPI)

مشروع RESTful API متكامل لبناء وإدارة الكورسات باستخدام **FastAPI**، يتبع أفضل الممارسات في تقسيم الهيكلية (Modular Structure) ومعالجة الأخطاء.

---

## 🛠️ التقنيات المستخدمة (Technologies Used)

* **Python 3.12+**
* **FastAPI** - لبناء الـ Web API
* **Pydantic** - للتحقق من صحة البيانات (Data Validation)
* **Uvicorn** - خادم الـ ASGI لتشغيل التطبيق

---

## 📂 هيكلية المشروع (Project Structure)

تم تقسيم المشروع إلى ملفات مخصصة لضمان سهولة القراءة والتعديل (Part 12):

```text
react-practice/
│
├── app/
│   ├── main.py          # الملف الرئيسي لتشغيل FastAPI وتجميع الـ Routers
│   ├── schemas.py       # نماذج Pydantic للتحقق من المدخلات والمخرجات
│   └── routers/
│       └── courses.py   # جميع المسارات (Endpoints) الخاصة بالكورسات
│
└── README.md
