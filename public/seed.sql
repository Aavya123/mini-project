-- ==========================================================
-- SkillConnect - Seed Data (skills + demo students)
-- Run AFTER schema.sql
-- Demo password for ALL seeded students: Password123
-- (hash below corresponds to that password using bcrypt, 10 rounds)
-- ==========================================================
USE skillconnect;

-- ----------------------------------------------------------
-- SKILL CATEGORIES
-- ----------------------------------------------------------
INSERT INTO skills (name, category) VALUES
('C', 'Programming'), ('C++', 'Programming'), ('Java', 'Programming'),
('Python', 'Programming'), ('JavaScript', 'Programming'),

('HTML', 'Web Development'), ('CSS', 'Web Development'), ('React', 'Web Development'),
('Node.js', 'Web Development'), ('Express.js', 'Web Development'),

('MySQL', 'Database'), ('MongoDB', 'Database'), ('PostgreSQL', 'Database'),

('Machine Learning', 'AI & Machine Learning'), ('Artificial Intelligence', 'AI & Machine Learning'),
('Data Science', 'AI & Machine Learning'), ('Deep Learning', 'AI & Machine Learning'),

('Cyber Security', 'Other'), ('Cloud Computing', 'Other'), ('DevOps', 'Other'),
('Blockchain', 'Other'), ('UI/UX', 'Other'), ('Android Development', 'Other'),
('Competitive Programming', 'Other'), ('Data Structures & Algorithms', 'Other');

-- ----------------------------------------------------------
-- DEMO STUDENTS
-- Password for all: Password123
-- Hash generated with bcrypt (10 rounds)
-- ----------------------------------------------------------
INSERT INTO users (full_name, email, password_hash) VALUES
('Aavya Sharma', 'aavya@skillconnect.edu', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVsBM/hZAeF7RY8SO/8y8yaWn1p9E6'),
('Ayushka Verma', 'ayushka@skillconnect.edu', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVsBM/hZAeF7RY8SO/8y8yaWn1p9E6'),
('Anubhavi Rao', 'anubhavi@skillconnect.edu', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVsBM/hZAeF7RY8SO/8y8yaWn1p9E6'),
('Anjali Gupta', 'anjali@skillconnect.edu', '$2b$10$3euPcmQFCiblsZeEu5s7p.9wVsBM/hZAeF7RY8SO/8y8yaWn1p9E6');

INSERT INTO profiles (user_id, college, course, branch, year, bio, interests, github_link, linkedin_link) VALUES
(1, 'ABC Institute of Technology', 'B.Tech', 'Computer Science', '3rd Year', 'Frontend developer who loves building clean UIs.', 'Web Development, UI Design', 'https://github.com/aavya', 'https://linkedin.com/in/aavya'),
(2, 'ABC Institute of Technology', 'B.Tech', 'Artificial Intelligence', '3rd Year', 'AI/ML enthusiast exploring deep learning.', 'Machine Learning, Data Science', 'https://github.com/ayushka', 'https://linkedin.com/in/ayushka'),
(3, 'XYZ College of Engineering', 'B.Tech', 'Computer Science', '4th Year', 'Cyber security researcher and CTF player.', 'Cyber Security, Networking', 'https://github.com/anubhavi', 'https://linkedin.com/in/anubhavi'),
(4, 'XYZ College of Engineering', 'B.Des', 'UI/UX Design', '2nd Year', 'UI/UX designer passionate about user-centric design.', 'UI/UX, Product Design', 'https://github.com/anjali', 'https://linkedin.com/in/anjali');

-- Skills known (can_teach = TRUE means they can mentor others)
INSERT INTO user_skills (user_id, skill_id, proficiency, can_teach) VALUES
(1, (SELECT id FROM skills WHERE name='HTML'), 'Advanced', TRUE),
(1, (SELECT id FROM skills WHERE name='CSS'), 'Advanced', TRUE),
(1, (SELECT id FROM skills WHERE name='React'), 'Intermediate', TRUE),
(1, (SELECT id FROM skills WHERE name='JavaScript'), 'Advanced', TRUE),

(2, (SELECT id FROM skills WHERE name='Python'), 'Advanced', TRUE),
(2, (SELECT id FROM skills WHERE name='Machine Learning'), 'Advanced', TRUE),
(2, (SELECT id FROM skills WHERE name='Data Science'), 'Intermediate', TRUE),

(3, (SELECT id FROM skills WHERE name='Cyber Security'), 'Advanced', TRUE),
(3, (SELECT id FROM skills WHERE name='Python'), 'Intermediate', TRUE),
(3, (SELECT id FROM skills WHERE name='C++'), 'Advanced', FALSE),

(4, (SELECT id FROM skills WHERE name='UI/UX'), 'Advanced', TRUE),
(4, (SELECT id FROM skills WHERE name='HTML'), 'Intermediate', FALSE),
(4, (SELECT id FROM skills WHERE name='CSS'), 'Intermediate', FALSE);

-- Skills students want to learn (fuels the smart matching)
INSERT INTO learning_skills (user_id, skill_id, level, progress_percent) VALUES
(1, (SELECT id FROM skills WHERE name='Machine Learning'), 'Beginner', 15),
(2, (SELECT id FROM skills WHERE name='React'), 'Beginner', 10),
(3, (SELECT id FROM skills WHERE name='Cloud Computing'), 'Beginner', 20),
(4, (SELECT id FROM skills WHERE name='JavaScript'), 'Beginner', 25);

-- Sample connections
INSERT INTO connections (requester_id, receiver_id, status, responded_at) VALUES
(1, 2, 'accepted', NOW()),
(3, 4, 'pending', NULL);

-- Sample messages between connected students 1 & 2
INSERT INTO messages (sender_id, receiver_id, message_text) VALUES
(1, 2, 'Hi Ayushka! I saw you know ML - I would love to learn from you for the hackathon.'),
(2, 1, 'Hey Aavya! Sure, happy to help. Can you help me with React in return?'),
(1, 2, 'Deal! Let us pair up for Smart India Hackathon.');

-- Sample hackathon
INSERT INTO hackathons (created_by, name, description, event_date, registration_deadline, mode, location, team_size, teammates_required) VALUES
(1, 'Smart India Hackathon', 'National level hackathon to solve real-world problems using tech.', '2026-11-15', '2026-10-20', 'Offline', 'New Delhi', 4, 3);

INSERT INTO hackathon_required_skills (hackathon_id, skill_id) VALUES
(1, (SELECT id FROM skills WHERE name='React')),
(1, (SELECT id FROM skills WHERE name='Node.js')),
(1, (SELECT id FROM skills WHERE name='Machine Learning')),
(1, (SELECT id FROM skills WHERE name='UI/UX'));

INSERT INTO hackathon_teams (hackathon_id, team_name, created_by) VALUES
(1, 'Code Warriors', 1);

INSERT INTO team_members (team_id, user_id, role) VALUES
(1, 1, 'Team Lead'),
(1, 2, 'ML Engineer');

-- Sample workshop
INSERT INTO workshops (created_by, name, topic, organizer, description, event_date, certificate_available, registration_link) VALUES
(2, 'Intro to Deep Learning', 'AI & Machine Learning', 'Tech Club ABC Institute', 'Hands-on workshop covering neural network basics.', '2026-09-25', TRUE, 'https://example.com/register');

INSERT INTO workshop_skills (workshop_id, skill_id) VALUES
(1, (SELECT id FROM skills WHERE name='Machine Learning')),
(1, (SELECT id FROM skills WHERE name='Deep Learning'));

INSERT INTO workshop_status (user_id, workshop_id, status) VALUES
(1, 1, 'Interested'),
(2, 1, 'Completed');

-- Sample records
INSERT INTO projects (user_id, project_name, description, technologies, github_link, completion_date) VALUES
(1, 'Portfolio Website', 'A personal portfolio built with React and Bootstrap.', 'React, Bootstrap, CSS', 'https://github.com/aavya/portfolio', '2026-06-10');

INSERT INTO hackathon_records (user_id, hackathon_name, result, team_members, event_date) VALUES
(2, 'HackVerse 2025', '2nd Runner-up', 'Ayushka Verma, Rohan Mehta', '2025-12-05');

INSERT INTO workshop_records (user_id, workshop_name, organizer, event_date) VALUES
(3, 'Ethical Hacking Bootcamp', 'CyberCell XYZ College', '2026-03-14');

INSERT INTO achievements (user_id, title, description, achievement_date) VALUES
(4, 'Best UI Design Award', 'Won best design award at college design fest.', '2026-02-01');

-- Sample notifications
INSERT INTO notifications (user_id, type, message, related_id) VALUES
(2, 'connection_accepted', 'Aavya Sharma accepted your connection request.', 1),
(4, 'connection_request', 'Anubhavi Rao sent you a connection request.', 2);