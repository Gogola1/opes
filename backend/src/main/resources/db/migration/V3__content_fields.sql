/* ============================================================================
   OPES — V3 page copy fields
   Columns used by the existing site copy that the V1 section model did not
   yet carry: hero meta line and caption, CTA note, and service tags.
   Additive only; no data changes.
   ============================================================================ */

ALTER TABLE dbo.page_section_translations
    ADD meta_text NVARCHAR(200) NULL,
        caption   NVARCHAR(300) NULL,
        note      NVARCHAR(300) NULL;
GO

ALTER TABLE dbo.page_section_item_translations
    ADD tags NVARCHAR(300) NULL;
GO
