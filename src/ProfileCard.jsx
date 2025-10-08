import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);

    // ฟังก์ชันสำหรับแสดง Avatar (ตัวอักษรแรกของชื่อ)
    const getInitials = (name) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    // ฟังก์ชันจัดการเมื่อคลิกปุ่ม Contact
    const handleContactClick = () => {
        alert(`สวัสดี! ติดต่อ ${profile.name} ที่อีเมล ${profile.email}`);
    };

    // ฟังก์ชันจัดการเมื่อคลิกที่ skill
    const handleSkillClick = (skill) => {
        alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
    };

    // toggle theme
    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };
    
    const handleCardClick = () => {
        setViewCount(viewCount + 1);
};

    const toggleFavoriteHobby = (hobby) => {
        if (favoriteHobbies.includes(hobby)) {
            setFavoriteHobbies(favoriteHobbies.filter(h => h !== hobby));
        } else {
            setFavoriteHobbies([...favoriteHobbies, hobby]);
        }
    };



    // className เงื่อนไข
    const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

    return (
        <div className={cardClassName}>
            {/* ส่วนหัว - รูปและชื่อ */}
            <div className="profile-header">
                <div className="profile-avatar">
                    {getInitials(profile.name)}
                </div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="student-id">{profile.studentId}</div>
                <button onClick={toggleTheme} className="theme-toggle-button">
                    {isDarkMode ? '☀️ โหมดสว่าง' : '🌙 โหมดมืด'}
                </button>
            </div>

            {/* ข้อมูลพื้นฐาน */}
            <div className="profile-info">
                <div className="info-item">
                    <div className="info-label">สาขา</div>
                    <div className="info-value">{profile.major}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">ชั้นปี</div>
                    <div className="info-value">{profile.year}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">อายุ</div>
                    <div className="info-value">{profile.age} ปี</div>
                </div>
                <div className="info-item">
                    <div className="info-label">เกรด</div>
                    <div className="info-value">
                        {profile.gpa.toFixed(2)}
                        {profile.gpa >= 3.5 && ' 🌟'}
                    </div>
                </div>
            </div>

           <div className={cardClassName} onClick={handleCardClick}>
                    {/* เพิ่ม view counter */}
                        <div className="view-counter">
                            👁️ Views: {viewCount}
                    </div>
    
                    {/* แก้ไข hobbies list */}
                        <ul className="hobbies-list">
                            {profile.hobbies.map((hobby, index) => (
                                  <li 
                             key={index} 
                            className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
                            onClick={(e) => {
                             e.stopPropagation();
                                 toggleFavoriteHobby(hobby);
                }}
            >
                {hobby} {favoriteHobbies.includes(hobby) && '💖'}
            </li>
        ))}
    </ul>
    
    {/* Contact Form */}
    {showContactForm && (
        <div className="contact-form">
            {/* TODO: สร้าง simple form */}
        </div>
    )}
</div>

            {/* ทักษะ */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, index) => (
                        <div
                            key={index}
                            className="skill-tag"
                            onClick={() => handleSkillClick(skill)}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Achievements */}
            <div className="profile-section">
                <h3>🏆 Achievements</h3>
                <div className="achievements">
                    {profile.gpa >= 3.5 && (
                        <span className="achievement-badge">🌟 เกียรตินิยม</span>
                    )}
                    {profile.skills.length >= 5 && (
                        <span className="achievement-badge">💪 Multi-skilled</span>
                    )}
                    {profile.experience && profile.experience.length > 0 && (
                        <span className="achievement-badge">💼 Internship/Work Exp</span>
                    )}
                    {profile.volunteerHours && profile.volunteerHours >= 50 && (
                        <span className="achievement-badge">❤️ Volunteer Spirit</span>
                    )}
                </div>
            </div>

            {/* Social Links */}
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {profile.socialLinks.map((link, index) => (
                            <div key={index} className="social-link">
                                <a href={link.url} target="_blank" rel="noopener noreferrer">
                                    {link.platform}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* ปุ่ม Contact */}
            <button className="contact-button" onClick={handleContactClick}>
                📧 ติดต่อ {profile.name}
            </button>
        </div>
    );
}

export default ProfileCard;
