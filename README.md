# 🎓 ระบบจัดการข้อมูลมหาวิทยาลัย (University Management System)

ระบบจัดการข้อมูลสำหรับมหาวิทยาลัยที่พัฒนาด้วยเทคโนโลยีล่าสุด

## 🚀 เทคโนโลยีที่ใช้

### Backend
- **Node.js** with ES Modules
- **Express.js** - Web framework
- **Prisma ORM** - Database ORM with SQLite
- **CORS** - Cross-origin resource sharing

### Frontend
- **Vanilla JavaScript** (ES6+)
- **HTML5 & CSS3** with modern features
- **Responsive Design** with CSS Grid and Flexbox

## 📁 โครงสร้างโปรเจกต์

```
/workspace
├── backend/
│   ├── src/
│   │   └── index.js          # Main server file
│   ├── prisma/
│   │   └── schema.prisma     # Database schema
│   ├── .env                  # Environment variables
│   ├── .gitignore
│   └── package.json
├── frontend/
│   └── index.html            # Single page application
└── README.md
```

## 🔧 การติดตั้งและรันโปรแกรม

### 1. ติดตั้ง Dependencies

```bash
cd backend
npm install express cors dotenv @prisma/client
```

### 2. สร้างฐานข้อมูล

```bash
cd backend
npx prisma migrate dev --name init
```

หรือถ้าไม่มี Prisma CLI:

```bash
cd backend
npx prisma generate
npx prisma db push
```

### 3. รัน Backend Server

```bash
cd backend
npm run dev
```

Server จะทำงานที่ `http://localhost:3000`

### 4. เปิด Frontend

เปิดไฟล์ `frontend/index.html` ในเบราว์เซอร์ หรือใช้ live server:

```bash
# ถ้ามี Python
cd frontend
python -m http.server 8080
```

จากนั้นเปิด `http://localhost:8080` ในเบราว์เซอร์

## 📊 คุณสมบัติของระบบ

### 1. จัดการนักศึกษา (Students)
- เพิ่ม/แก้ไข/ลบ ข้อมูลนักศึกษา
- ดูรายการนักศึกษาทั้งหมด
- ข้อมูล: รหัส, ชื่อ, นามสกุล, อีเมล, โทร, สาขา, ชั้นปี, GPA

### 2. จัดการอาจารย์ (Professors)
- เพิ่ม/แก้ไข/ลบ ข้อมูลอาจารย์
- ดูรายการอาจารย์ทั้งหมด
- ข้อมูล: รหัส, ชื่อ, นามสกุล, อีเมล, ภาควิชา, ตำแหน่ง

### 3. จัดการรายวิชา (Courses)
- เพิ่ม/แก้ไข/ลบ รายวิชา
- กำหนดอาจารย์ผู้สอน
- ข้อมูล: รหัสวิชา, ชื่อวิชา, หน่วยกิต, ภาคการศึกษา, ปีการศึกษา

### 4. การลงทะเบียน (Enrollments)
- ลงทะเบียนเรียน
- ดูสถานะการลงทะเบียน
- บันทึกเกรด

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/students` | ดึงข้อมูลนักศึกษาทั้งหมด |
| POST | `/api/students` | เพิ่มนักศึกษาใหม่ |
| GET | `/api/students/:id` | ดึงข้อมูลนักศึกษาตาม ID |
| PUT | `/api/students/:id` | แก้ไขข้อมูลนักศึกษา |
| DELETE | `/api/students/:id` | ลบนักศึกษา |
| GET | `/api/professors` | ดึงข้อมูลอาจารย์ทั้งหมด |
| POST | `/api/professors` | เพิ่มอาจารย์ใหม่ |
| GET | `/api/courses` | ดึงข้อมูลรายวิชาทั้งหมด |
| POST | `/api/courses` | เพิ่มรายวิชาใหม่ |
| POST | `/api/enrollments` | ลงทะเบียนเรียน |

## 💾 Database Schema

ระบบใช้ SQLite database พร้อม schema ดังนี้:

- **Student**: ข้อมูลนักศึกษา
- **Professor**: ข้อมูลอาจารย์
- **Course**: ข้อมูลรายวิชา
- **Enrollment**: การลงทะเบียนเรียน

## 🎨 UI Features

- Dashboard แสดงสถิติ
- Tab-based navigation
- Responsive design
- Thai language support
- Modern gradient background
- Card-based layout

## 🔒 ความปลอดภัย

ระบบนี้เป็นการสาธิต ควรเพิ่มความปลอดภัยดังนี้สำหรับการใช้งานจริง:
- Authentication & Authorization
- Input validation
- Rate limiting
- HTTPS
- Database backup

## 📝 License

MIT License
