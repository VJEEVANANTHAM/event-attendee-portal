-- Create events table
CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  location VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create attendees table
CREATE TABLE IF NOT EXISTS attendees (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample events
INSERT INTO events (name, date, location, description) VALUES
('Tech Conference 2024', '2024-06-15', 'San Francisco', 'Annual technology conference'),
('Product Launch', '2024-07-20', 'New York', 'New product unveiling event'),
('Workshop: Web Dev', '2024-08-10', 'Austin', 'Hands-on web development workshop');

-- Insert sample attendees
INSERT INTO attendees (name, email, event_id) VALUES
('John Doe', 'john@example.com', 1),
('Jane Smith', 'jane@example.com', 1),
('Bob Johnson', 'bob@example.com', 2);
