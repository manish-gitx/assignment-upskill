DROP DATABASE IF EXISTS community_portal;
CREATE DATABASE community_portal;
USE community_portal;

CREATE TABLE Users (
  user_id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  city VARCHAR(100) NOT NULL,
  registration_date DATE NOT NULL
);

CREATE TABLE Events (
  event_id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  city VARCHAR(100) NOT NULL,
  start_date DATETIME NOT NULL,
  end_date DATETIME NOT NULL,
  status ENUM('upcoming','completed','cancelled') NOT NULL,
  organizer_id INT,
  FOREIGN KEY (organizer_id) REFERENCES Users(user_id)
);

CREATE TABLE Sessions (
  session_id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  speaker_name VARCHAR(100) NOT NULL,
  start_time DATETIME NOT NULL,
  end_time DATETIME NOT NULL,
  FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

CREATE TABLE Registrations (
  registration_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  registration_date DATE NOT NULL,
  FOREIGN KEY (user_id) REFERENCES Users(user_id),
  FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

CREATE TABLE Feedback (
  feedback_id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  rating INT CHECK (rating BETWEEN 1 AND 5),
  comments TEXT,
  feedback_date DATE NOT NULL,
  FOREIGN KEY (user_id) REFERENCES Users(user_id),
  FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

CREATE TABLE Resources (
  resource_id INT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  resource_type ENUM('pdf','image','link') NOT NULL,
  resource_url VARCHAR(255) NOT NULL,
  uploaded_at DATETIME NOT NULL,
  FOREIGN KEY (event_id) REFERENCES Events(event_id)
);

INSERT INTO Users(full_name,email,city,registration_date) VALUES
('Alice Johnson','alice@example.com','New York','2024-12-01'),
('Bob Smith','bob@example.com','Los Angeles','2024-12-05'),
('Charlie Lee','charlie@example.com','Chicago','2024-12-10'),
('Diana King','diana@example.com','New York','2025-01-15'),
('Ethan Hunt','ethan@example.com','Los Angeles','2025-02-01');

INSERT INTO Events(title,description,city,start_date,end_date,status,organizer_id) VALUES
('Tech Innovators Meetup','A meetup for tech enthusiasts.','New York','2025-06-10 10:00:00','2025-06-10 16:00:00','completed',1),
('AI & ML Conference','Conference on AI and ML advancements.','Los Angeles','2025-05-15 09:00:00','2025-05-15 17:00:00','completed',2),
('Frontend Development Bootcamp','Hands-on training on frontend tech.','Chicago','2027-07-01 10:00:00','2027-07-03 16:00:00','upcoming',2),
('Cloud Expo','Upcoming cloud sessions.','New York','2027-09-12 10:00:00','2027-09-12 17:00:00','upcoming',1);

INSERT INTO Sessions(event_id,title,speaker_name,start_time,end_time) VALUES
(1,'Opening Keynote','Dr. Tech','2025-06-10 10:00:00','2025-06-10 11:00:00'),
(1,'Future of Web Dev','Alice Johnson','2025-06-10 11:15:00','2025-06-10 12:30:00'),
(2,'AI in Healthcare','Charlie Lee','2025-05-15 09:30:00','2025-05-15 11:00:00'),
(3,'Intro to HTML5','Bob Smith','2027-07-01 10:00:00','2027-07-01 12:00:00'),
(3,'CSS Layouts','Bob Smith','2027-07-01 11:00:00','2027-07-01 13:00:00');

INSERT INTO Registrations(user_id,event_id,registration_date) VALUES
(1,1,'2025-05-01'),(2,1,'2025-05-02'),(3,2,'2025-04-30'),(4,2,'2025-04-28'),(5,3,'2025-06-15');

INSERT INTO Feedback(user_id,event_id,rating,comments,feedback_date) VALUES
(3,2,4,'Great insights!','2025-05-16'),(4,2,5,'Very informative.','2025-05-16'),(2,1,3,'Could be better.','2025-06-11');

INSERT INTO Resources(event_id,resource_type,resource_url,uploaded_at) VALUES
(1,'pdf','https://portal.com/resources/tech_meetup_agenda.pdf','2025-05-01 10:00:00'),
(2,'image','https://portal.com/resources/ai_poster.jpg','2025-04-20 09:00:00'),
(3,'link','https://portal.com/resources/html5_docs','2025-06-25 15:00:00');

-- 1. User Upcoming Events
SELECT u.full_name, e.title, e.start_date
FROM Users u JOIN Registrations r ON r.user_id = u.user_id JOIN Events e ON e.event_id = r.event_id
WHERE e.status = 'upcoming' AND e.city = u.city
ORDER BY e.start_date;

-- 2. Top Rated Events
SELECT e.title, AVG(f.rating) average_rating, COUNT(*) feedback_count
FROM Events e JOIN Feedback f ON f.event_id = e.event_id
GROUP BY e.event_id, e.title
HAVING COUNT(*) >= 10
ORDER BY average_rating DESC;

-- 3. Inactive Users
SELECT u.* FROM Users u
WHERE NOT EXISTS (SELECT 1 FROM Registrations r WHERE r.user_id = u.user_id AND r.registration_date >= CURRENT_DATE - INTERVAL 90 DAY);

-- 4. Peak Session Hours
SELECT e.title, COUNT(*) sessions_10_to_12
FROM Events e JOIN Sessions s ON s.event_id = e.event_id
WHERE TIME(s.start_time) < '12:00:00' AND TIME(s.end_time) > '10:00:00'
GROUP BY e.event_id, e.title;

-- 5. Most Active Cities
SELECT u.city, COUNT(DISTINCT r.user_id) registered_users
FROM Users u JOIN Registrations r ON r.user_id = u.user_id
GROUP BY u.city ORDER BY registered_users DESC LIMIT 5;

-- 6. Event Resource Summary
SELECT e.title,
  SUM(r.resource_type = 'pdf') pdfs,
  SUM(r.resource_type = 'image') images,
  SUM(r.resource_type = 'link') links
FROM Events e LEFT JOIN Resources r ON r.event_id = e.event_id
GROUP BY e.event_id, e.title;

-- 7. Low Feedback Alerts
SELECT u.full_name, e.title, f.rating, f.comments
FROM Feedback f JOIN Users u ON u.user_id = f.user_id JOIN Events e ON e.event_id = f.event_id
WHERE f.rating < 3;

-- 8. Sessions per Upcoming Event
SELECT e.title, COUNT(s.session_id) session_count
FROM Events e LEFT JOIN Sessions s ON s.event_id = e.event_id
WHERE e.status = 'upcoming'
GROUP BY e.event_id, e.title;

-- 9. Organizer Event Summary
SELECT u.full_name organizer, e.status, COUNT(*) event_count
FROM Events e JOIN Users u ON u.user_id = e.organizer_id
GROUP BY u.user_id, u.full_name, e.status;

-- 10. Feedback Gap
SELECT e.title FROM Events e
WHERE EXISTS (SELECT 1 FROM Registrations r WHERE r.event_id = e.event_id)
AND NOT EXISTS (SELECT 1 FROM Feedback f WHERE f.event_id = e.event_id);

-- 11. Daily New User Count
SELECT registration_date, COUNT(*) new_users
FROM Users
WHERE registration_date >= CURRENT_DATE - INTERVAL 7 DAY
GROUP BY registration_date;

-- 12. Event with Maximum Sessions
WITH session_counts AS (
  SELECT e.event_id, e.title, COUNT(s.session_id) total_sessions
  FROM Events e LEFT JOIN Sessions s ON s.event_id = e.event_id
  GROUP BY e.event_id, e.title
)
SELECT * FROM session_counts WHERE total_sessions = (SELECT MAX(total_sessions) FROM session_counts);

-- 13. Average Rating per City
SELECT e.city, AVG(f.rating) average_rating
FROM Events e JOIN Feedback f ON f.event_id = e.event_id
GROUP BY e.city;

-- 14. Most Registered Events
SELECT e.title, COUNT(r.registration_id) total_registrations
FROM Events e JOIN Registrations r ON r.event_id = e.event_id
GROUP BY e.event_id, e.title ORDER BY total_registrations DESC LIMIT 3;

-- 15. Event Session Time Conflict
SELECT a.event_id, a.title session_a, b.title session_b
FROM Sessions a JOIN Sessions b ON a.event_id = b.event_id AND a.session_id < b.session_id
WHERE a.start_time < b.end_time AND b.start_time < a.end_time;

-- 16. Unregistered Active Users
SELECT u.* FROM Users u
WHERE u.registration_date >= CURRENT_DATE - INTERVAL 30 DAY
AND NOT EXISTS (SELECT 1 FROM Registrations r WHERE r.user_id = u.user_id);

-- 17. Multi-Session Speakers
SELECT speaker_name, COUNT(*) session_count
FROM Sessions GROUP BY speaker_name HAVING COUNT(*) > 1;

-- 18. Resource Availability Check
SELECT e.title FROM Events e LEFT JOIN Resources r ON r.event_id = e.event_id
WHERE r.resource_id IS NULL;

-- 19. Completed Events with Feedback Summary
SELECT e.title, COUNT(DISTINCT r.registration_id) registrations, AVG(f.rating) average_rating
FROM Events e LEFT JOIN Registrations r ON r.event_id = e.event_id LEFT JOIN Feedback f ON f.event_id = e.event_id
WHERE e.status = 'completed'
GROUP BY e.event_id, e.title;

-- 20. User Engagement Index
SELECT u.full_name, COUNT(DISTINCT r.event_id) attended_events, COUNT(DISTINCT f.feedback_id) feedbacks_submitted
FROM Users u LEFT JOIN Registrations r ON r.user_id = u.user_id LEFT JOIN Feedback f ON f.user_id = u.user_id
GROUP BY u.user_id, u.full_name;

-- 21. Top Feedback Providers
SELECT u.full_name, COUNT(f.feedback_id) feedback_count
FROM Users u JOIN Feedback f ON f.user_id = u.user_id
GROUP BY u.user_id, u.full_name ORDER BY feedback_count DESC LIMIT 5;

-- 22. Duplicate Registrations Check
SELECT user_id, event_id, COUNT(*) duplicates
FROM Registrations GROUP BY user_id, event_id HAVING COUNT(*) > 1;

-- 23. Registration Trends
SELECT DATE_FORMAT(registration_date, '%Y-%m') month, COUNT(*) registration_count
FROM Registrations
WHERE registration_date >= CURRENT_DATE - INTERVAL 12 MONTH
GROUP BY DATE_FORMAT(registration_date, '%Y-%m')
ORDER BY month;

-- 24. Average Session Duration per Event
SELECT e.title, AVG(TIMESTAMPDIFF(MINUTE, s.start_time, s.end_time)) average_duration_minutes
FROM Events e JOIN Sessions s ON s.event_id = e.event_id
GROUP BY e.event_id, e.title;

-- 25. Events Without Sessions
SELECT e.title FROM Events e LEFT JOIN Sessions s ON s.event_id = e.event_id
WHERE s.session_id IS NULL;
