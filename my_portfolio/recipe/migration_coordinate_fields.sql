-- Run once on the x5nn5x_clog database before using the coordinate registration/edit forms.
ALTER TABLE recipes
    ADD COLUMN brands VARCHAR(255) NOT NULL DEFAULT '',
    ADD COLUMN main_color CHAR(7) NOT NULL DEFAULT '#44403C',
    ADD COLUMN sub_color CHAR(7) NOT NULL DEFAULT '#D6D3D1';
