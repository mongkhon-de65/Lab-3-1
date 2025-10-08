import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
    // ข้อมูลโปรไฟล์ตัวอย่าง
    const sampleProfile = {
        name: "Mongkhon Deema",
        studentId: "65543404083-9",
        major: "Industrial Engineering",
        year: 4,
        age: 24,
        gpa: 2.5,
        email: "mongkhon.deema@student.university.ac.th",
        hobbies: [
            "เขียนโค้ด",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "อ่านหนังสือ",
            "เดินทาง",
            "ถ่ายภาพ",
            "ทำอาหาร"
        ],
        skills: [
            "JavaScript",
            "React.js",
            "HTML/CSS",
            "Python",
            "Git",
            "Node.js",
            "Economy Engineering",
            "Operations Research"
        ],
        // TODO: นักศึกษาจะเพิ่ม fields เพิ่มเติมใน Challenge
        socialLinks: [
            { platform: "GitHub", url: "https://github.com/mongkhon-de65" },
            { platform: "LinkedIn", url: "https://www.linkedin.com/in/mongkon-deema-8a1577364/" },
            { platform: "Facebook", url: "https://www.facebook.com/mongkon.deema" }
        ]
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;