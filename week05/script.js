// มันจะแสดงข้อความใน console
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");


const fullName = "ภาคิน โชติอัครวัฒนา";
const favoriteSubjects = ["HTML", "CSS", "JavaScript" ];
let yearsOfStudy = 1;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);



// เกรด
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

// ทดสอบเรียกฟังก์ชันอย่างน้อย 5 ค่าที่แตกต่างกัน
console.log(getGrade(95)); // A
console.log(getGrade(75)); // B
console.log(getGrade(65)); // C
console.log(getGrade(50)); // F
console.log(getGrade(40)); // F

// ตรวจตัวเองที่ค่าขอบของแต่ละเงื่อนไข (ต้องขึ้น true ทั้ง 6 บรรทัด)
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");



for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}