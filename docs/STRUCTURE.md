# Project Architecture & Structure

## Directory Structure

```text
aplikasi/
├── docs/
│   └── STRUCTURE.md
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── whatsapp.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── assessmentController.js
│   │   ├── dashboardController.js
│   │   ├── messageController.js
│   │   ├── notificationController.js
│   │   └── webhookController.js
│   ├── middlewares/
│   │   ├── authMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── validationMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── School.js
│   │   ├── Class.js
│   │   ├── TeacherAssignment.js
│   │   ├── Question.js
│   │   ├── Assessment.js
│   │   ├── AssessmentPeriod.js
│   │   ├── AssessmentSession.js
│   │   ├── StudentMessage.js
│   │   ├── EducationContent.js
│   │   ├── NotificationLog.js
│   │   └── NotificationAcknowledgement.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── assessmentRoutes.js
│   │   ├── dashboardRoutes.js
│   │   ├── messageRoutes.js
│   │   ├── notificationRoutes.js
│   │   └── webhookRoutes.js
│   ├── services/
│   │   ├── assessmentService.js
│   │   ├── notificationService.js
│   │   ├── whatsappService.js
│   │   └── scoringService.js
│   ├── utils/
│   │   ├── responseHandler.js
│   │   └── dto.js
│   ├── .env
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── components/
    │   │   ├── common/
    │   │   ├── student/
    │   │   ├── teacher/
    │   │   └── admin/
    │   ├── layouts/
    │   │   ├── StudentLayout.vue
    │   │   ├── TeacherLayout.vue
    │   │   └── AdminLayout.vue
    │   ├── views/
    │   │   ├── auth/
    │   │   │   └── Login.vue
    │   │   ├── student/
    │   │   │   ├── Dashboard.vue
    │   │   │   ├── AssessmentInstructions.vue
    │   │   │   ├── AssessmentWorking.vue
    │   │   │   ├── AssessmentFinished.vue
    │   │   │   ├── SupportCorner.vue
    │   │   │   ├── History.vue
    │   │   │   └── Education.vue
    │   │   ├── teacher/
    │   │   │   ├── Dashboard.vue
    │   │   │   ├── Notifications.vue
    │   │   │   ├── CaseFollowUp.vue
    │   │   │   └── SupportCorner.vue
    │   │   └── admin/
    │   │       ├── SchoolManagement.vue
    │   │       ├── ClassManagement.vue
    │   │       ├── TeacherAssignment.vue
    │   │       └── Configuration.vue
    │   ├── services/
    │   │   ├── authService.js
    │   │   └── api.js
    │   ├── store/
    │   │   ├── authStore.js
    │   │   └── assessmentStore.js
    │   ├── router/
    │   │   └── index.js
    │   ├── utils/
    │   │   └── storage.js
    │   ├── App.vue
    │   └── main.js
    ├── package.json
    └── vite.config.js
```
