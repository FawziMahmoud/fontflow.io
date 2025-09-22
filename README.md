# Font Flow - محول الخط اليدوي

<div dir="rtl">

## 🌍 اللغة | Language
[English](#english) | [العربية](#arabic)

</div>

---

<div id="arabic" dir="rtl">

# النسخة العربية

## 📝 وصف المشروع
تطبيق ويب متطور لتحويل النصوص الرقمية إلى خط يدوي جميل وطبيعي. يوفر التطبيق واجهة سهلة الاستخدام مع إمكانيات تخصيص متقدمة للخط والألوان والتنسيق.

## ✨ المميزات
- تحويل فوري للنص إلى خط يدوي
- دعم اللغة العربية والإنجليزية
- إمكانية تخصيص حجم ولون الخط
- تصدير النتيجة كصورة PNG
- واجهة مستخدم حديثة ومتجاوبة
- دعم الوضع الليلي

## 🔗 العرض المباشر
[قريباً - Live Demo](#)

## 📋 المتطلبات الأساسية
- Node.js الإصدار 20 أو أحدث
- npm أو yarn
- Git
- Claude Code (اختياري للمهام التعليمية)

## 🚀 خطوات التثبيت

### 1. استنساخ المشروع
```bash
git clone https://github.com/FawziMahmoud/fontflow.io.git
cd fontflow.io
```

### 2. تثبيت الحزم المطلوبة
```bash
npm install
```

### 3. تشغيل المشروع محلياً
```bash
npm start
```
افتح المتصفح على العنوان `http://localhost:4200`

### 4. بناء النسخة النهائية
```bash
npm run build
```

## 🖥️ تثبيت Claude Code على Windows مع WSL

Claude Code هو أداة ذكاء اصطناعي قوية للبرمجة. إليك دليل شامل لتثبيته على Windows:

### الخطوة 1: تثبيت WSL (Windows Subsystem for Linux)
افتح PowerShell كمسؤول وقم بتنفيذ:
```powershell
wsl --install
```
أعد تشغيل الكمبيوتر بعد انتهاء التثبيت.

### الخطوة 2: إعداد Ubuntu في WSL
- افتح Ubuntu من قائمة Start
- قم بإنشاء اسم مستخدم وكلمة مرور
- قم بتحديث النظام:
```bash
sudo apt update && sudo apt upgrade -y
```

### الخطوة 3: تثبيت Node.js
```bash
# تثبيت nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# تثبيت Node.js
nvm install 20
nvm use 20
```

### الخطوة 4: تثبيت Git
```bash
sudo apt install git -y
git config --global user.name "اسمك"
git config --global user.email "بريدك@example.com"
```

### الخطوة 5: تثبيت Claude Desktop
- قم بتحميل Claude Desktop من: https://claude.ai/download
- قم بتثبيته على Windows
- افتح التطبيق وسجل الدخول

### الخطوة 6: تمكين Claude Code في الإعدادات
1. افتح Claude Desktop
2. اذهب إلى Settings
3. فعّل خيار "Claude Code"
4. حدد مجلد العمل الافتراضي

### الخطوة 7: ربط WSL مع Claude Code
```bash
# في WSL Ubuntu
cd /mnt/c/Users/[اسم المستخدم]/Desktop
mkdir claude_code_projects
cd claude_code_projects
```

### الخطوة 8: التحقق من التثبيت
- افتح مشروع جديد في Claude Code
- اكتب: "Create a simple HTML file"
- إذا تم إنشاء الملف بنجاح، فالتثبيت صحيح!

## 📚 المهمة التعليمية الأولى

### المهمة: إضافة زر "مسح النص"

**الهدف**: إضافة زر جديد يمسح كل النص المكتوب في منطقة الإدخال.

**الخطوات**:
1. افتح الملف `src/app/components/text-input/text-input.component.html`
2. أضف زر "مسح" بجانب زر "تحويل"
3. أضف دالة `clearText()` في ملف TypeScript
4. اربط الزر بالدالة باستخدام `(click)="clearText()"`

**الكود المطلوب**:
```html
<!-- في ملف HTML -->
<button (click)="clearText()" class="btn-clear">
  مسح النص
</button>
```

```typescript
// في ملف TypeScript
clearText() {
  this.inputText = '';
}
```

**معايير النجاح**:
- ✅ الزر يظهر في الواجهة
- ✅ النقر على الزر يمسح النص
- ✅ التصميم متناسق مع باقي الأزرار

## 🤝 المساهمة
نرحب بالمساهمات! الرجاء قراءة دليل المساهمة قبل البدء.

## 📄 الرخصة
MIT License

</div>

---

<div id="english">

# English Version

## 📝 Project Description
An advanced web application for converting digital text into beautiful, natural handwriting. The app provides an easy-to-use interface with advanced customization options for font, colors, and formatting.

## ✨ Features
- Instant text to handwriting conversion
- Support for Arabic and English languages
- Customizable font size and color
- Export results as PNG images
- Modern and responsive UI
- Dark mode support

## 🔗 Live Demo
[Coming Soon - Live Demo](#)

## 📋 Prerequisites
- Node.js version 20 or higher
- npm or yarn
- Git
- Claude Code (optional for learning tasks)

## 🚀 Installation Steps

### 1. Clone the Repository
```bash
git clone https://github.com/FawziMahmoud/fontflow.io.git
cd fontflow.io
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Locally
```bash
npm start
```
Open your browser at `http://localhost:4200`

### 4. Build for Production
```bash
npm run build
```

## 🖥️ Installing Claude Code on Windows with WSL

Claude Code is a powerful AI programming assistant. Here's a comprehensive guide to install it on Windows:

### Step 1: Install WSL (Windows Subsystem for Linux)
Open PowerShell as Administrator and run:
```powershell
wsl --install
```
Restart your computer after installation completes.

### Step 2: Set up Ubuntu in WSL
- Open Ubuntu from the Start menu
- Create a username and password
- Update the system:
```bash
sudo apt update && sudo apt upgrade -y
```

### Step 3: Install Node.js
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# Install Node.js
nvm install 20
nvm use 20
```

### Step 4: Install Git
```bash
sudo apt install git -y
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

### Step 5: Install Claude Desktop
- Download Claude Desktop from: https://claude.ai/download
- Install it on Windows
- Open the app and sign in

### Step 6: Enable Claude Code in Settings
1. Open Claude Desktop
2. Go to Settings
3. Enable "Claude Code" option
4. Set your default working directory

### Step 7: Connect WSL with Claude Code
```bash
# In WSL Ubuntu
cd /mnt/c/Users/[YourUsername]/Desktop
mkdir claude_code_projects
cd claude_code_projects
```

### Step 8: Verify Installation
- Open a new project in Claude Code
- Type: "Create a simple HTML file"
- If the file is created successfully, installation is complete!

## 📚 First Learning Task

### Task: Add a "Clear Text" Button

**Goal**: Add a new button that clears all text written in the input area.

**Steps**:
1. Open the file `src/app/components/text-input/text-input.component.html`
2. Add a "Clear" button next to the "Convert" button
3. Add a `clearText()` function in the TypeScript file
4. Bind the button to the function using `(click)="clearText()"`

**Required Code**:
```html
<!-- In HTML file -->
<button (click)="clearText()" class="btn-clear">
  Clear Text
</button>
```

```typescript
// In TypeScript file
clearText() {
  this.inputText = '';
}
```

**Success Criteria**:
- ✅ Button appears in the interface
- ✅ Clicking the button clears the text
- ✅ Design is consistent with other buttons

## 🤝 Contributing
We welcome contributions! Please read the contribution guide before starting.

## 📄 License
MIT License

## 👨‍💻 Author
Fawzi Mahmoud

## 🙏 Acknowledgments
- Angular Team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- All contributors who help improve this project

</div>

---

<div align="center">

### Made with ❤️ by Fawzi Mahmoud

</div>