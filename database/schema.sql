-- =============================================
-- SURVEY MANAGEMENT SYSTEM - DATABASE SCHEMA
-- For Supabase/PostgreSQL
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- 1. USERS & AUTHENTICATION
-- =============================================

-- Departments table (for organizing staff and students)
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User roles enum
CREATE TYPE user_role AS ENUM ('admin', 'staff', 'student');

-- Users table (extends Supabase auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(255) NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 2. SURVEYS
-- =============================================

-- Survey status enum
CREATE TYPE survey_status AS ENUM ('draft', 'active', 'closed', 'archived');

-- Surveys table
CREATE TABLE surveys (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    created_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    status survey_status DEFAULT 'draft',
    is_anonymous BOOLEAN DEFAULT FALSE,
    start_date TIMESTAMP WITH TIME ZONE,
    end_date TIMESTAMP WITH TIME ZONE,
    max_responses INTEGER,
    allow_multiple_responses BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 3. QUESTIONS
-- =============================================

-- Question type enum
CREATE TYPE question_type AS ENUM (
    'multiple_choice',
    'checkbox',
    'rating_scale',
    'text_input',
    'textarea',
    'dropdown',
    'date',
    'file_upload'
);

-- Questions table
CREATE TABLE questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    question_type question_type NOT NULL,
    is_required BOOLEAN DEFAULT FALSE,
    order_index INTEGER NOT NULL DEFAULT 0,
    settings JSONB DEFAULT '{}',
    -- settings can include: min_rating, max_rating, min_length, max_length, etc.
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Question options (for multiple choice, checkbox, dropdown)
CREATE TABLE question_options (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_text VARCHAR(500) NOT NULL,
    order_index INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 4. RESPONSES
-- =============================================

-- Survey responses (one per user per survey attempt)
CREATE TABLE survey_responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    respondent_id UUID REFERENCES users(id) ON DELETE SET NULL,
    -- NULL if anonymous
    is_complete BOOLEAN DEFAULT FALSE,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    ip_address INET,
    user_agent TEXT
);

-- Individual question answers
CREATE TABLE answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_response_id UUID NOT NULL REFERENCES survey_responses(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    answer_text TEXT,
    -- For text responses
    answer_number NUMERIC,
    -- For rating scales
    selected_options UUID[],
    -- Array of question_option ids for multiple choice/checkbox
    file_url TEXT,
    -- For file uploads
    ai_suggested BOOLEAN DEFAULT FALSE,
    -- Flag if AI helped with this answer
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 5. AI ANALYSIS
-- =============================================

-- AI analysis results for surveys
CREATE TABLE survey_analysis (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    analysis_type VARCHAR(50) NOT NULL,
    -- 'summary', 'sentiment', 'insights', 'trends'
    analysis_result JSONB NOT NULL,
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    generated_by UUID REFERENCES users(id) ON DELETE SET NULL
);

-- AI suggested responses log (for students)
CREATE TABLE ai_suggestions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    suggestion_text TEXT NOT NULL,
    was_used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 6. NOTIFICATIONS
-- =============================================

-- Notification types enum
CREATE TYPE notification_type AS ENUM (
    'survey_invitation',
    'survey_reminder',
    'survey_deadline',
    'survey_closed',
    'new_response',
    'analysis_ready'
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES users(id) ON DELETE SET NULL,
    type notification_type NOT NULL,
    title VARCHAR(255) NOT NULL,
    message TEXT,
    survey_id UUID REFERENCES surveys(id) ON DELETE CASCADE,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 7. PDF REPORTS
-- =============================================

-- Generated reports log
CREATE TABLE reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    generated_by UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    report_type VARCHAR(50) NOT NULL,
    -- 'summary', 'detailed', 'department'
    file_url TEXT,
    settings JSONB DEFAULT '{}',
    -- Report configuration
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- 8. SURVEY ASSIGNMENTS (for targeting specific groups)
-- =============================================

-- Survey target audiences
CREATE TABLE survey_targets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    survey_id UUID NOT NULL REFERENCES surveys(id) ON DELETE CASCADE,
    target_type VARCHAR(50) NOT NULL,
    -- 'all', 'department', 'specific_users'
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_department ON users(department_id);
CREATE INDEX idx_users_email ON users(email);

CREATE INDEX idx_surveys_created_by ON surveys(created_by);
CREATE INDEX idx_surveys_department ON surveys(department_id);
CREATE INDEX idx_surveys_status ON surveys(status);
CREATE INDEX idx_surveys_dates ON surveys(start_date, end_date);

CREATE INDEX idx_questions_survey ON questions(survey_id);
CREATE INDEX idx_questions_order ON questions(survey_id, order_index);

CREATE INDEX idx_question_options_question ON question_options(question_id);

CREATE INDEX idx_survey_responses_survey ON survey_responses(survey_id);
CREATE INDEX idx_survey_responses_respondent ON survey_responses(respondent_id);
CREATE INDEX idx_survey_responses_complete ON survey_responses(is_complete);

CREATE INDEX idx_answers_response ON answers(survey_response_id);
CREATE INDEX idx_answers_question ON answers(question_id);

CREATE INDEX idx_notifications_recipient ON notifications(recipient_id);
CREATE INDEX idx_notifications_unread ON notifications(recipient_id, is_read);

CREATE INDEX idx_survey_targets_survey ON survey_targets(survey_id);

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE surveys ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_analysis ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_suggestions ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE survey_targets ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Admins can view all users" ON users
    FOR SELECT USING (
        EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

CREATE POLICY "Admins can manage users" ON users
    FOR ALL USING (
        EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Departments policies
CREATE POLICY "Anyone can view departments" ON departments
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage departments" ON departments
    FOR ALL USING (
        EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Surveys policies
CREATE POLICY "Users can view active surveys targeted to them" ON surveys
    FOR SELECT USING (
        status = 'active' 
        OR created_by = auth.uid()
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

CREATE POLICY "Staff and admins can create surveys" ON surveys
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'staff'))
    );

CREATE POLICY "Users can update their own surveys" ON surveys
    FOR UPDATE USING (
        created_by = auth.uid()
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

CREATE POLICY "Users can delete their own surveys" ON surveys
    FOR DELETE USING (
        created_by = auth.uid()
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Questions policies
CREATE POLICY "Users can view questions for accessible surveys" ON questions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM surveys 
            WHERE surveys.id = questions.survey_id 
            AND (surveys.status = 'active' OR surveys.created_by = auth.uid())
        )
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

CREATE POLICY "Survey creators can manage questions" ON questions
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM surveys 
            WHERE surveys.id = questions.survey_id 
            AND surveys.created_by = auth.uid()
        )
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Question options policies
CREATE POLICY "Users can view options for accessible questions" ON question_options
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM questions q
            JOIN surveys s ON s.id = q.survey_id
            WHERE q.id = question_options.question_id
            AND (s.status = 'active' OR s.created_by = auth.uid())
        )
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

CREATE POLICY "Survey creators can manage options" ON question_options
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM questions q
            JOIN surveys s ON s.id = q.survey_id
            WHERE q.id = question_options.question_id
            AND s.created_by = auth.uid()
        )
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Survey responses policies
CREATE POLICY "Users can create responses" ON survey_responses
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view their own responses" ON survey_responses
    FOR SELECT USING (
        respondent_id = auth.uid()
        OR EXISTS (
            SELECT 1 FROM surveys 
            WHERE surveys.id = survey_responses.survey_id 
            AND surveys.created_by = auth.uid()
        )
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Answers policies
CREATE POLICY "Users can submit answers" ON answers
    FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Users can view their own answers" ON answers
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM survey_responses sr
            WHERE sr.id = answers.survey_response_id
            AND (
                sr.respondent_id = auth.uid()
                OR EXISTS (
                    SELECT 1 FROM surveys s 
                    WHERE s.id = sr.survey_id 
                    AND s.created_by = auth.uid()
                )
            )
        )
        OR EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'admin')
    );

-- Notifications policies
CREATE POLICY "Users can view their notifications" ON notifications
    FOR SELECT USING (recipient_id = auth.uid());

CREATE POLICY "Users can update their notifications" ON notifications
    FOR UPDATE USING (recipient_id = auth.uid());

CREATE POLICY "Staff and admins can create notifications" ON notifications
    FOR INSERT WITH CHECK (
        EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role IN ('admin', 'staff'))
    );

-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply updated_at trigger to tables
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_departments_updated_at
    BEFORE UPDATE ON departments
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_surveys_updated_at
    BEFORE UPDATE ON surveys
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_questions_updated_at
    BEFORE UPDATE ON questions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_answers_updated_at
    BEFORE UPDATE ON answers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Function to get survey response statistics
CREATE OR REPLACE FUNCTION get_survey_stats(survey_uuid UUID)
RETURNS JSON AS $$
DECLARE
    result JSON;
BEGIN
    SELECT json_build_object(
        'total_responses', COUNT(*),
        'completed_responses', COUNT(*) FILTER (WHERE is_complete = true),
        'in_progress', COUNT(*) FILTER (WHERE is_complete = false),
        'completion_rate', ROUND(
            (COUNT(*) FILTER (WHERE is_complete = true)::NUMERIC / 
            NULLIF(COUNT(*), 0) * 100), 2
        )
    ) INTO result
    FROM survey_responses
    WHERE survey_id = survey_uuid;
    
    RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to handle new user creation after signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.users (id, email, full_name, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
        COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'student')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile after signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW
    EXECUTE FUNCTION handle_new_user();

-- =============================================
-- SAMPLE DATA (for testing)
-- =============================================

-- Insert sample departments
INSERT INTO departments (name, description) VALUES
    ('Computer Science', 'Department of Computer Science and Information Technology'),
    ('Engineering', 'Department of Engineering and Applied Sciences'),
    ('Business', 'Department of Business Administration'),
    ('Arts & Sciences', 'Department of Arts and Sciences');

-- Note: Users will be created through Supabase Auth
-- Sample surveys and questions can be added through the application

