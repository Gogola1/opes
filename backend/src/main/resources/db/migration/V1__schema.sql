/* ============================================================================
   OPES — V1 core schema
   Microsoft SQL Server 2019+
   Naming: snake_case, plural tables; every content entity keeps
   language-independent data at the root and text in <entity>_translations.
   ============================================================================ */

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
SET ANSI_PADDING ON;
SET ANSI_WARNINGS ON;
SET ARITHABORT ON;
SET CONCAT_NULL_YIELDS_NULL ON;
SET NUMERIC_ROUNDABORT OFF;
GO

/* ---------------------------------------------------------------------------
   1. Languages
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.locales (
    code            CHAR(2)       NOT NULL,
    native_name     NVARCHAR(60)  NOT NULL,
    is_default      BIT           NOT NULL CONSTRAINT DF_locales_is_default DEFAULT (0),
    is_active       BIT           NOT NULL CONSTRAINT DF_locales_is_active DEFAULT (1),
    sort_order      INT           NOT NULL CONSTRAINT DF_locales_sort_order DEFAULT (0),
    CONSTRAINT PK_locales PRIMARY KEY (code)
);
GO

CREATE UNIQUE INDEX UX_locales_default ON dbo.locales (is_default) WHERE is_default = 1;
GO

/* ---------------------------------------------------------------------------
   2. Security and audit
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.roles (
    id              INT           IDENTITY(1,1) NOT NULL,
    code            VARCHAR(30)   NOT NULL,
    name            NVARCHAR(80)  NOT NULL,
    description     NVARCHAR(255) NULL,
    CONSTRAINT PK_roles PRIMARY KEY (id),
    CONSTRAINT UQ_roles_code UNIQUE (code)
);
GO

CREATE TABLE dbo.users (
    id              INT           IDENTITY(1,1) NOT NULL,
    email           NVARCHAR(255) NOT NULL,
    password_hash   NVARCHAR(255) NOT NULL,
    full_name       NVARCHAR(120) NOT NULL,
    role_id         INT           NOT NULL,
    is_active       BIT           NOT NULL CONSTRAINT DF_users_is_active DEFAULT (1),
    last_login_at   DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_users_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_users_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_users PRIMARY KEY (id),
    CONSTRAINT FK_users_role FOREIGN KEY (role_id) REFERENCES dbo.roles (id)
);
GO

CREATE UNIQUE INDEX UX_users_email ON dbo.users (email);
CREATE INDEX IX_users_role ON dbo.users (role_id);
GO

CREATE TABLE dbo.refresh_tokens (
    id              INT           IDENTITY(1,1) NOT NULL,
    user_id         INT           NOT NULL,
    token_hash      CHAR(64)      NOT NULL,
    expires_at      DATETIME2(0)  NOT NULL,
    revoked_at      DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_refresh_tokens_created_at DEFAULT SYSUTCDATETIME(),
    user_agent      NVARCHAR(400) NULL,
    ip_address      VARCHAR(45)   NULL,
    CONSTRAINT PK_refresh_tokens PRIMARY KEY (id),
    CONSTRAINT FK_refresh_tokens_user FOREIGN KEY (user_id) REFERENCES dbo.users (id) ON DELETE CASCADE
);
GO

CREATE UNIQUE INDEX UX_refresh_tokens_hash ON dbo.refresh_tokens (token_hash);
CREATE INDEX IX_refresh_tokens_user ON dbo.refresh_tokens (user_id, expires_at);
GO

CREATE TABLE dbo.password_reset_tokens (
    id              INT           IDENTITY(1,1) NOT NULL,
    user_id         INT           NOT NULL,
    token_hash      CHAR(64)      NOT NULL,
    expires_at      DATETIME2(0)  NOT NULL,
    used_at         DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_password_reset_tokens_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_password_reset_tokens PRIMARY KEY (id),
    CONSTRAINT FK_password_reset_tokens_user FOREIGN KEY (user_id) REFERENCES dbo.users (id) ON DELETE CASCADE
);
GO

CREATE UNIQUE INDEX UX_password_reset_tokens_hash ON dbo.password_reset_tokens (token_hash);
CREATE INDEX IX_password_reset_tokens_user ON dbo.password_reset_tokens (user_id, expires_at);
GO

CREATE TABLE dbo.audit_log (
    id              BIGINT        IDENTITY(1,1) NOT NULL,
    user_id         INT           NULL,
    action          VARCHAR(60)   NOT NULL,
    entity_type     VARCHAR(60)   NULL,
    entity_id       BIGINT        NULL,
    details         NVARCHAR(MAX) NULL,
    ip_address      VARCHAR(45)   NULL,
    user_agent      NVARCHAR(400) NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_audit_log_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_audit_log PRIMARY KEY (id),
    CONSTRAINT FK_audit_log_user FOREIGN KEY (user_id) REFERENCES dbo.users (id) ON DELETE SET NULL,
    CONSTRAINT CK_audit_log_details CHECK (details IS NULL OR ISJSON(details) = 1)
);
GO

CREATE INDEX IX_audit_log_created ON dbo.audit_log (created_at DESC);
CREATE INDEX IX_audit_log_entity ON dbo.audit_log (entity_type, entity_id);
CREATE INDEX IX_audit_log_user ON dbo.audit_log (user_id);
GO

/* ---------------------------------------------------------------------------
   3. Media library
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.media (
    id              INT           IDENTITY(1,1) NOT NULL,
    file_name       NVARCHAR(255) NOT NULL,
    storage_path    NVARCHAR(500) NOT NULL,
    mime_type       VARCHAR(100)  NOT NULL,
    size_bytes      BIGINT        NOT NULL,
    width           INT           NULL,
    height          INT           NULL,
    uploaded_by     INT           NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_media_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_media PRIMARY KEY (id),
    CONSTRAINT FK_media_uploaded_by FOREIGN KEY (uploaded_by) REFERENCES dbo.users (id) ON DELETE SET NULL,
    CONSTRAINT CK_media_size CHECK (size_bytes >= 0),
    CONSTRAINT CK_media_width CHECK (width IS NULL OR width > 0),
    CONSTRAINT CK_media_height CHECK (height IS NULL OR height > 0)
);
GO

CREATE UNIQUE INDEX UX_media_storage_path ON dbo.media (storage_path);
GO

CREATE TABLE dbo.media_translations (
    media_id        INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    alt_text        NVARCHAR(255) NULL,
    caption         NVARCHAR(500) NULL,
    CONSTRAINT PK_media_translations PRIMARY KEY (media_id, locale_code),
    CONSTRAINT FK_media_translations_media FOREIGN KEY (media_id) REFERENCES dbo.media (id) ON DELETE CASCADE,
    CONSTRAINT FK_media_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

/* ---------------------------------------------------------------------------
   4. Pages, page sections and section items
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.pages (
    id              INT           IDENTITY(1,1) NOT NULL,
    code            VARCHAR(50)   NOT NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_pages_status DEFAULT ('draft'),
    is_system       BIT           NOT NULL CONSTRAINT DF_pages_is_system DEFAULT (0),
    og_image_id     INT           NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_pages_sort_order DEFAULT (0),
    published_at    DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_pages_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_pages_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_pages PRIMARY KEY (id),
    CONSTRAINT UQ_pages_code UNIQUE (code),
    CONSTRAINT FK_pages_og_image FOREIGN KEY (og_image_id) REFERENCES dbo.media (id) ON DELETE SET NULL,
    CONSTRAINT CK_pages_status CHECK (status IN ('draft', 'published', 'archived'))
);
GO

CREATE TABLE dbo.page_translations (
    page_id         INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    slug            NVARCHAR(160) NULL,
    title           NVARCHAR(200) NULL,
    lead            NVARCHAR(500) NULL,
    body_html       NVARCHAR(MAX) NULL,
    meta_title      NVARCHAR(200) NULL,
    meta_description NVARCHAR(320) NULL,
    CONSTRAINT PK_page_translations PRIMARY KEY (page_id, locale_code),
    CONSTRAINT FK_page_translations_page FOREIGN KEY (page_id) REFERENCES dbo.pages (id) ON DELETE CASCADE,
    CONSTRAINT FK_page_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE UNIQUE INDEX UX_page_translations_slug ON dbo.page_translations (locale_code, slug) WHERE slug IS NOT NULL;
GO

CREATE TABLE dbo.page_sections (
    id              INT           IDENTITY(1,1) NOT NULL,
    page_id         INT           NOT NULL,
    section_key     VARCHAR(60)   NOT NULL,
    section_type    VARCHAR(40)   NOT NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_page_sections_sort_order DEFAULT (0),
    is_visible      BIT           NOT NULL CONSTRAINT DF_page_sections_is_visible DEFAULT (1),
    image_id        INT           NULL,
    link_path       NVARCHAR(300) NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_page_sections_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_page_sections_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_page_sections PRIMARY KEY (id),
    CONSTRAINT FK_page_sections_page FOREIGN KEY (page_id) REFERENCES dbo.pages (id) ON DELETE CASCADE,
    CONSTRAINT FK_page_sections_image FOREIGN KEY (image_id) REFERENCES dbo.media (id) ON DELETE SET NULL
);
GO

CREATE UNIQUE INDEX UX_page_sections_key ON dbo.page_sections (page_id, section_key);
CREATE INDEX IX_page_sections_order ON dbo.page_sections (page_id, sort_order);
GO

CREATE TABLE dbo.page_section_translations (
    section_id      INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    eyebrow         NVARCHAR(120) NULL,
    title           NVARCHAR(250) NULL,
    lead            NVARCHAR(500) NULL,
    body_html       NVARCHAR(MAX) NULL,
    quote           NVARCHAR(1000) NULL,
    quote_source    NVARCHAR(150) NULL,
    image_alt       NVARCHAR(255) NULL,
    link_label      NVARCHAR(120) NULL,
    CONSTRAINT PK_page_section_translations PRIMARY KEY (section_id, locale_code),
    CONSTRAINT FK_page_section_translations_section FOREIGN KEY (section_id) REFERENCES dbo.page_sections (id) ON DELETE CASCADE,
    CONSTRAINT FK_page_section_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE TABLE dbo.page_section_items (
    id              INT           IDENTITY(1,1) NOT NULL,
    section_id      INT           NOT NULL,
    number          NVARCHAR(10)  NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_page_section_items_sort_order DEFAULT (0),
    is_visible      BIT           NOT NULL CONSTRAINT DF_page_section_items_is_visible DEFAULT (1),
    link_path       NVARCHAR(300) NULL,
    CONSTRAINT PK_page_section_items PRIMARY KEY (id),
    CONSTRAINT FK_page_section_items_section FOREIGN KEY (section_id) REFERENCES dbo.page_sections (id) ON DELETE CASCADE
);
GO

CREATE INDEX IX_page_section_items_order ON dbo.page_section_items (section_id, sort_order);
GO

CREATE TABLE dbo.page_section_item_translations (
    item_id         INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    title           NVARCHAR(250) NULL,
    text            NVARCHAR(1000) NULL,
    link_label      NVARCHAR(120) NULL,
    CONSTRAINT PK_page_section_item_translations PRIMARY KEY (item_id, locale_code),
    CONSTRAINT FK_page_section_item_translations_item FOREIGN KEY (item_id) REFERENCES dbo.page_section_items (id) ON DELETE CASCADE,
    CONSTRAINT FK_page_section_item_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

/* ---------------------------------------------------------------------------
   5. Services
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.services (
    id              INT           IDENTITY(1,1) NOT NULL,
    code            VARCHAR(50)   NOT NULL,
    number          VARCHAR(10)   NOT NULL,
    image_id        INT           NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_services_status DEFAULT ('draft'),
    sort_order      INT           NOT NULL CONSTRAINT DF_services_sort_order DEFAULT (0),
    published_at    DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_services_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_services_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_services PRIMARY KEY (id),
    CONSTRAINT UQ_services_code UNIQUE (code),
    CONSTRAINT FK_services_image FOREIGN KEY (image_id) REFERENCES dbo.media (id) ON DELETE SET NULL,
    CONSTRAINT CK_services_status CHECK (status IN ('draft', 'published', 'archived'))
);
GO

CREATE TABLE dbo.service_translations (
    service_id      INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    slug            NVARCHAR(160) NOT NULL,
    title           NVARCHAR(200) NOT NULL,
    eyebrow         NVARCHAR(120) NULL,
    summary         NVARCHAR(600) NULL,
    lead            NVARCHAR(1000) NULL,
    image_alt       NVARCHAR(255) NULL,
    meta_title      NVARCHAR(200) NULL,
    meta_description NVARCHAR(320) NULL,
    CONSTRAINT PK_service_translations PRIMARY KEY (service_id, locale_code),
    CONSTRAINT FK_service_translations_service FOREIGN KEY (service_id) REFERENCES dbo.services (id) ON DELETE CASCADE,
    CONSTRAINT FK_service_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE UNIQUE INDEX UX_service_translations_slug ON dbo.service_translations (locale_code, slug);
GO

CREATE TABLE dbo.service_items (
    id              INT           IDENTITY(1,1) NOT NULL,
    service_id      INT           NOT NULL,
    kind            VARCHAR(20)   NOT NULL,
    number          VARCHAR(10)   NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_service_items_sort_order DEFAULT (0),
    CONSTRAINT PK_service_items PRIMARY KEY (id),
    CONSTRAINT FK_service_items_service FOREIGN KEY (service_id) REFERENCES dbo.services (id) ON DELETE CASCADE,
    CONSTRAINT CK_service_items_kind CHECK (kind IN ('audience', 'offering', 'outcome', 'process'))
);
GO

CREATE INDEX IX_service_items ON dbo.service_items (service_id, kind, sort_order);
GO

CREATE TABLE dbo.service_item_translations (
    item_id         INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    title           NVARCHAR(250) NULL,
    text            NVARCHAR(1000) NULL,
    CONSTRAINT PK_service_item_translations PRIMARY KEY (item_id, locale_code),
    CONSTRAINT FK_service_item_translations_item FOREIGN KEY (item_id) REFERENCES dbo.service_items (id) ON DELETE CASCADE,
    CONSTRAINT FK_service_item_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

/* ---------------------------------------------------------------------------
   6. Team
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.team_members (
    id              INT           IDENTITY(1,1) NOT NULL,
    photo_id        INT           NULL,
    linkedin_url    NVARCHAR(300) NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_team_members_status DEFAULT ('draft'),
    sort_order      INT           NOT NULL CONSTRAINT DF_team_members_sort_order DEFAULT (0),
    published_at    DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_team_members_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_team_members_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_team_members PRIMARY KEY (id),
    CONSTRAINT FK_team_members_photo FOREIGN KEY (photo_id) REFERENCES dbo.media (id) ON DELETE SET NULL,
    CONSTRAINT CK_team_members_status CHECK (status IN ('draft', 'published', 'archived'))
);
GO

CREATE TABLE dbo.team_member_translations (
    member_id       INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    initials        NVARCHAR(6)   NULL,
    name            NVARCHAR(150) NOT NULL,
    role            NVARCHAR(150) NULL,
    bio             NVARCHAR(1200) NULL,
    photo_alt       NVARCHAR(255) NULL,
    CONSTRAINT PK_team_member_translations PRIMARY KEY (member_id, locale_code),
    CONSTRAINT FK_team_member_translations_member FOREIGN KEY (member_id) REFERENCES dbo.team_members (id) ON DELETE CASCADE,
    CONSTRAINT FK_team_member_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE TABLE dbo.team_member_expertise (
    id              INT           IDENTITY(1,1) NOT NULL,
    member_id       INT           NOT NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_team_member_expertise_sort_order DEFAULT (0),
    CONSTRAINT PK_team_member_expertise PRIMARY KEY (id),
    CONSTRAINT FK_team_member_expertise_member FOREIGN KEY (member_id) REFERENCES dbo.team_members (id) ON DELETE CASCADE
);
GO

CREATE INDEX IX_team_member_expertise ON dbo.team_member_expertise (member_id, sort_order);
GO

CREATE TABLE dbo.team_member_expertise_translations (
    expertise_id    INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    text            NVARCHAR(160) NOT NULL,
    CONSTRAINT PK_team_member_expertise_translations PRIMARY KEY (expertise_id, locale_code),
    CONSTRAINT FK_team_member_expertise_translations_expertise FOREIGN KEY (expertise_id) REFERENCES dbo.team_member_expertise (id) ON DELETE CASCADE,
    CONSTRAINT FK_team_member_expertise_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

/* ---------------------------------------------------------------------------
   7. Blog
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.blog_categories (
    id              INT           IDENTITY(1,1) NOT NULL,
    code            VARCHAR(50)   NOT NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_blog_categories_sort_order DEFAULT (0),
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_blog_categories_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_blog_categories_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_blog_categories PRIMARY KEY (id),
    CONSTRAINT UQ_blog_categories_code UNIQUE (code)
);
GO

CREATE TABLE dbo.blog_category_translations (
    category_id     INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    slug            NVARCHAR(160) NOT NULL,
    name            NVARCHAR(100) NOT NULL,
    CONSTRAINT PK_blog_category_translations PRIMARY KEY (category_id, locale_code),
    CONSTRAINT FK_blog_category_translations_category FOREIGN KEY (category_id) REFERENCES dbo.blog_categories (id) ON DELETE CASCADE,
    CONSTRAINT FK_blog_category_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE UNIQUE INDEX UX_blog_category_translations_slug ON dbo.blog_category_translations (locale_code, slug);
GO

CREATE TABLE dbo.blog_posts (
    id              INT           IDENTITY(1,1) NOT NULL,
    category_id     INT           NULL,
    author_id       INT           NULL,
    image_id        INT           NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_blog_posts_status DEFAULT ('draft'),
    is_featured     BIT           NOT NULL CONSTRAINT DF_blog_posts_is_featured DEFAULT (0),
    published_at    DATETIME2(0)  NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_blog_posts_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_blog_posts_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_blog_posts PRIMARY KEY (id),
    CONSTRAINT FK_blog_posts_category FOREIGN KEY (category_id) REFERENCES dbo.blog_categories (id) ON DELETE SET NULL,
    CONSTRAINT FK_blog_posts_author FOREIGN KEY (author_id) REFERENCES dbo.team_members (id) ON DELETE SET NULL,
    CONSTRAINT FK_blog_posts_image FOREIGN KEY (image_id) REFERENCES dbo.media (id) ON DELETE SET NULL,
    CONSTRAINT CK_blog_posts_status CHECK (status IN ('draft', 'published', 'archived'))
);
GO

CREATE INDEX IX_blog_posts_status ON dbo.blog_posts (status, published_at DESC);
CREATE INDEX IX_blog_posts_category ON dbo.blog_posts (category_id);
CREATE INDEX IX_blog_posts_author ON dbo.blog_posts (author_id);
GO

CREATE TABLE dbo.blog_post_translations (
    post_id         INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    slug            NVARCHAR(160) NOT NULL,
    title           NVARCHAR(250) NOT NULL,
    excerpt         NVARCHAR(600) NULL,
    body_html       NVARCHAR(MAX) NULL,
    pull_quote      NVARCHAR(500) NULL,
    image_alt       NVARCHAR(255) NULL,
    meta_title      NVARCHAR(200) NULL,
    meta_description NVARCHAR(320) NULL,
    CONSTRAINT PK_blog_post_translations PRIMARY KEY (post_id, locale_code),
    CONSTRAINT FK_blog_post_translations_post FOREIGN KEY (post_id) REFERENCES dbo.blog_posts (id) ON DELETE CASCADE,
    CONSTRAINT FK_blog_post_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE UNIQUE INDEX UX_blog_post_translations_slug ON dbo.blog_post_translations (locale_code, slug);
GO

/* ---------------------------------------------------------------------------
   8. News and media
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.news_types (
    id              INT           IDENTITY(1,1) NOT NULL,
    code            VARCHAR(30)   NOT NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_news_types_sort_order DEFAULT (0),
    CONSTRAINT PK_news_types PRIMARY KEY (id),
    CONSTRAINT UQ_news_types_code UNIQUE (code)
);
GO

CREATE TABLE dbo.news_type_translations (
    news_type_id    INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    name            NVARCHAR(100) NOT NULL,
    CONSTRAINT PK_news_type_translations PRIMARY KEY (news_type_id, locale_code),
    CONSTRAINT FK_news_type_translations_type FOREIGN KEY (news_type_id) REFERENCES dbo.news_types (id) ON DELETE CASCADE,
    CONSTRAINT FK_news_type_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE TABLE dbo.news_items (
    id              INT           IDENTITY(1,1) NOT NULL,
    news_type_id    INT           NOT NULL,
    image_id        INT           NULL,
    published_on    DATE          NOT NULL,
    video_url       NVARCHAR(500) NULL,
    video_duration  NVARCHAR(20)  NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_news_items_status DEFAULT ('draft'),
    is_featured     BIT           NOT NULL CONSTRAINT DF_news_items_is_featured DEFAULT (0),
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_news_items_created_at DEFAULT SYSUTCDATETIME(),
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_news_items_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_news_items PRIMARY KEY (id),
    CONSTRAINT FK_news_items_type FOREIGN KEY (news_type_id) REFERENCES dbo.news_types (id),
    CONSTRAINT FK_news_items_image FOREIGN KEY (image_id) REFERENCES dbo.media (id) ON DELETE SET NULL,
    CONSTRAINT CK_news_items_status CHECK (status IN ('draft', 'published', 'archived'))
);
GO

CREATE INDEX IX_news_items_status ON dbo.news_items (status, published_on DESC);
CREATE INDEX IX_news_items_type ON dbo.news_items (news_type_id);
GO

CREATE TABLE dbo.news_item_translations (
    news_id         INT           NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    slug            NVARCHAR(160) NOT NULL,
    title           NVARCHAR(250) NOT NULL,
    excerpt         NVARCHAR(700) NULL,
    body_html       NVARCHAR(MAX) NULL,
    image_alt       NVARCHAR(255) NULL,
    meta_title      NVARCHAR(200) NULL,
    meta_description NVARCHAR(320) NULL,
    CONSTRAINT PK_news_item_translations PRIMARY KEY (news_id, locale_code),
    CONSTRAINT FK_news_item_translations_news FOREIGN KEY (news_id) REFERENCES dbo.news_items (id) ON DELETE CASCADE,
    CONSTRAINT FK_news_item_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE UNIQUE INDEX UX_news_item_translations_slug ON dbo.news_item_translations (locale_code, slug);
GO

/* ---------------------------------------------------------------------------
   9. Site settings, contacts and social links
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.site_settings (
    id              INT           IDENTITY(1,1) NOT NULL,
    setting_key     VARCHAR(80)   NOT NULL,
    locale_code     CHAR(2)       NULL,
    setting_value   NVARCHAR(MAX) NOT NULL,
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_site_settings_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_site_settings PRIMARY KEY (id),
    CONSTRAINT FK_site_settings_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code)
);
GO

CREATE UNIQUE INDEX UX_site_settings_key ON dbo.site_settings (setting_key, locale_code);
GO

CREATE TABLE dbo.social_links (
    id              INT           IDENTITY(1,1) NOT NULL,
    platform        VARCHAR(40)   NOT NULL,
    url             NVARCHAR(300) NOT NULL,
    sort_order      INT           NOT NULL CONSTRAINT DF_social_links_sort_order DEFAULT (0),
    is_active       BIT           NOT NULL CONSTRAINT DF_social_links_is_active DEFAULT (1),
    CONSTRAINT PK_social_links PRIMARY KEY (id)
);
GO

/* ---------------------------------------------------------------------------
   10. Consultation requests and contact messages
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.consultation_requests (
    id              BIGINT        IDENTITY(1,1) NOT NULL,
    full_name       NVARCHAR(150) NOT NULL,
    company         NVARCHAR(200) NULL,
    email           NVARCHAR(255) NOT NULL,
    phone           NVARCHAR(40)  NOT NULL,
    service_id      INT           NULL,
    preferred_date  DATE          NOT NULL,
    preferred_time  NVARCHAR(40)  NOT NULL,
    message         NVARCHAR(2000) NULL,
    locale_code     CHAR(2)       NOT NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_consultation_requests_status DEFAULT ('new'),
    internal_note   NVARCHAR(1000) NULL,
    processed_by    INT           NULL,
    processed_at    DATETIME2(0)  NULL,
    source_page     NVARCHAR(200) NULL,
    ip_address      VARCHAR(45)   NULL,
    user_agent      NVARCHAR(400) NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_consultation_requests_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_consultation_requests PRIMARY KEY (id),
    CONSTRAINT FK_consultation_requests_service FOREIGN KEY (service_id) REFERENCES dbo.services (id) ON DELETE SET NULL,
    CONSTRAINT FK_consultation_requests_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code),
    CONSTRAINT FK_consultation_requests_processed_by FOREIGN KEY (processed_by) REFERENCES dbo.users (id) ON DELETE SET NULL,
    CONSTRAINT CK_consultation_requests_status CHECK (status IN ('new', 'confirmed', 'declined', 'completed', 'spam'))
);
GO

CREATE INDEX IX_consultation_requests_status ON dbo.consultation_requests (status, preferred_date);
CREATE INDEX IX_consultation_requests_created ON dbo.consultation_requests (created_at DESC);
CREATE INDEX IX_consultation_requests_email ON dbo.consultation_requests (email);
GO

CREATE TABLE dbo.contact_messages (
    id              BIGINT        IDENTITY(1,1) NOT NULL,
    name            NVARCHAR(150) NOT NULL,
    email           NVARCHAR(255) NOT NULL,
    company         NVARCHAR(200) NULL,
    message         NVARCHAR(2000) NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    status          VARCHAR(20)   NOT NULL CONSTRAINT DF_contact_messages_status DEFAULT ('new'),
    internal_note   NVARCHAR(1000) NULL,
    ip_address      VARCHAR(45)   NULL,
    user_agent      NVARCHAR(400) NULL,
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_contact_messages_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_contact_messages PRIMARY KEY (id),
    CONSTRAINT FK_contact_messages_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code),
    CONSTRAINT CK_contact_messages_status CHECK (status IN ('new', 'read', 'replied', 'archived'))
);
GO

CREATE INDEX IX_contact_messages_status ON dbo.contact_messages (status, created_at DESC);
CREATE INDEX IX_contact_messages_email ON dbo.contact_messages (email);
GO

/* ---------------------------------------------------------------------------
   11. SEO redirects and UI translations
   --------------------------------------------------------------------------- */

CREATE TABLE dbo.redirects (
    id              INT           IDENTITY(1,1) NOT NULL,
    from_path       NVARCHAR(300) NOT NULL,
    to_path         NVARCHAR(300) NOT NULL,
    status_code     SMALLINT      NOT NULL CONSTRAINT DF_redirects_status_code DEFAULT (301),
    is_active       BIT           NOT NULL CONSTRAINT DF_redirects_is_active DEFAULT (1),
    created_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_redirects_created_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_redirects PRIMARY KEY (id),
    CONSTRAINT UQ_redirects_from_path UNIQUE (from_path),
    CONSTRAINT CK_redirects_status_code CHECK (status_code IN (301, 302, 308))
);
GO

CREATE TABLE dbo.ui_translations (
    id              INT           IDENTITY(1,1) NOT NULL,
    scope           VARCHAR(40)   NOT NULL CONSTRAINT DF_ui_translations_scope DEFAULT ('common'),
    translation_key VARCHAR(120)  NOT NULL,
    locale_code     CHAR(2)       NOT NULL,
    value           NVARCHAR(1000) NOT NULL,
    updated_at      DATETIME2(0)  NOT NULL CONSTRAINT DF_ui_translations_updated_at DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_ui_translations PRIMARY KEY (id),
    CONSTRAINT FK_ui_translations_locale FOREIGN KEY (locale_code) REFERENCES dbo.locales (code),
    CONSTRAINT UQ_ui_translations_key UNIQUE (scope, translation_key, locale_code)
);
GO
