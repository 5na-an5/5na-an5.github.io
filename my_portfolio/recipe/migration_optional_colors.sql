-- Run once on the x5nn5x_clog database to allow unset color values.
ALTER TABLE recipes
    MODIFY main_color VARCHAR(7) NOT NULL DEFAULT '',
    MODIFY sub_color VARCHAR(7) NOT NULL DEFAULT '';
