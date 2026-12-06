-- Run once on the x5nn5x_clog database if recipes.wear_date is not already present.
ALTER TABLE recipes
    ADD COLUMN wear_date DATE NULL AFTER recipe_name;
