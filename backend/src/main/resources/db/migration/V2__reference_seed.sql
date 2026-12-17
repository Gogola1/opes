/* ============================================================================
   OPES — V2 reference data
   Languages, roles, news types, blog categories, site settings, social links.
   The first administrator is created by the backend bootstrap command at
   scaffold time; no password or hash is stored in the repository.
   ============================================================================ */

INSERT INTO dbo.locales (code, native_name, is_default, is_active, sort_order) VALUES
    ('en', N'English', 1, 1, 1),
    ('ka', N'ქართული', 0, 1, 2),
    ('ru', N'Русский', 0, 1, 3);
GO

INSERT INTO dbo.roles (code, name, description) VALUES
    ('admin',  N'ადმინისტრატორი', N'სრული წვდომა CMS-ის ყველა მოდულზე'),
    ('editor', N'რედაქტორი',     N'კონტენტის შექმნა და გამოქვეყნება');
GO

INSERT INTO dbo.news_types (code, sort_order) VALUES
    ('announcement', 1),
    ('industry', 2),
    ('interview', 3),
    ('event', 4),
    ('video', 5);
GO

DECLARE @announcement INT = (SELECT id FROM dbo.news_types WHERE code = 'announcement');
DECLARE @industry     INT = (SELECT id FROM dbo.news_types WHERE code = 'industry');
DECLARE @interview    INT = (SELECT id FROM dbo.news_types WHERE code = 'interview');
DECLARE @event        INT = (SELECT id FROM dbo.news_types WHERE code = 'event');
DECLARE @video        INT = (SELECT id FROM dbo.news_types WHERE code = 'video');

INSERT INTO dbo.news_type_translations (news_type_id, locale_code, name) VALUES
    (@announcement, 'en', N'Announcements'),
    (@announcement, 'ka', N'განცხადებები'),
    (@announcement, 'ru', N'Объявления'),
    (@industry, 'en', N'Industry'),
    (@industry, 'ka', N'ინდუსტრია'),
    (@industry, 'ru', N'Индустрия'),
    (@interview, 'en', N'Interviews'),
    (@interview, 'ka', N'ინტერვიუები'),
    (@interview, 'ru', N'Интервью'),
    (@event, 'en', N'Events'),
    (@event, 'ka', N'ღონისძიებები'),
    (@event, 'ru', N'События'),
    (@video, 'en', N'Video'),
    (@video, 'ka', N'ვიდეო'),
    (@video, 'ru', N'Видео');
GO

INSERT INTO dbo.blog_categories (code, sort_order) VALUES
    ('strategy', 1),
    ('finance', 2),
    ('people', 3);
GO

DECLARE @strategy INT = (SELECT id FROM dbo.blog_categories WHERE code = 'strategy');
DECLARE @finance  INT = (SELECT id FROM dbo.blog_categories WHERE code = 'finance');
DECLARE @people   INT = (SELECT id FROM dbo.blog_categories WHERE code = 'people');

INSERT INTO dbo.blog_category_translations (category_id, locale_code, slug, name) VALUES
    (@strategy, 'en', 'strategy', N'Strategy'),
    (@strategy, 'ka', N'strategia', N'სტრატეგია'),
    (@strategy, 'ru', N'strategiya', N'Стратегия'),
    (@finance, 'en', 'finance', N'Finance'),
    (@finance, 'ka', N'finansebi', N'ფინანსები'),
    (@finance, 'ru', N'finansy', N'Финансы'),
    (@people, 'en', 'people', N'People'),
    (@people, 'ka', N'adamianebi', N'ადამიანები'),
    (@people, 'ru', N'lyudi', N'Люди');
GO

INSERT INTO dbo.site_settings (setting_key, locale_code, setting_value) VALUES
    ('site.name', NULL, N'OPES'),
    ('site.tagline', 'en', N'International standards. Local insight.'),
    ('site.tagline', 'ka', N'საერთაშორისო სტანდარტები. ლოკალური ცოდნა.'),
    ('site.tagline', 'ru', N'Международные стандарты. Локальная экспертиза.'),
    ('contact.email', NULL, N'hello@opes.ge'),
    ('contact.phone', NULL, N'+995 32 200 00 00'),
    ('contact.address', 'en', N'Tbilisi, Georgia'),
    ('contact.address', 'ka', N'თბილისი, საქართველო'),
    ('contact.address', 'ru', N'Тбилиси, Грузия'),
    ('contact.hours', 'en', N'Monday to Friday, 09:00 – 18:00 (GMT+4)'),
    ('contact.hours', 'ka', N'ორშაბათიდან პარასკევამდე, 09:00 – 18:00 (GMT+4)'),
    ('contact.hours', 'ru', N'С понедельника по пятницу, 09:00 – 18:00 (GMT+4)'),
    ('contact.office_note', 'en', N'Meetings by appointment'),
    ('contact.office_note', 'ka', N'შეხვედრები წინასწარი შეთანხმებით'),
    ('contact.office_note', 'ru', N'Встречи по предварительной записи');
GO

INSERT INTO dbo.social_links (platform, url, sort_order) VALUES
    ('linkedin',  N'https://www.linkedin.com', 1),
    ('facebook',  N'https://www.facebook.com', 2),
    ('instagram', N'https://www.instagram.com', 3);
GO
