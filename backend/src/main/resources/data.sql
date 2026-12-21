INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Plain Ecru Tulle','Elegant plain ecru tulle.',150.00,'/types/1.jpg',TRUE,'High quality.',100,'1'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Plain Ecru Tulle');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'French Lace Tulle','Classic french lace design.',175.00,'/types/2.jpg',TRUE,'Intricate lace.',50,'1'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'French Lace Tulle');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Natural Linen Tulle','Organic texture.',200.00,'/types/3.jpg',FALSE,'Linen blend.',30,'1'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Natural Linen Tulle');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'White Roller Blind','Standard white roller.',220.00,'/types/4.jpg',TRUE,'Privacy.',45,'2'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'White Roller Blind');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Pink Roller Blind','Soft pink for kids.',240.00,'/types/5.jpg',FALSE,'Pastel.',20,'2'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Pink Roller Blind');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Black Roller Blind','Total darkness roller.',260.00,'/types/6.jpg',TRUE,'Blackout.',15,'2'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Black Roller Blind');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Black Blackout','Ultimate light blocking.',490.00,'/types/7.jpg',TRUE,'Thick fabric.',60,'3'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Black Blackout');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Grey Blackout','Modern grey tones.',490.00,'/types/8.jpg',FALSE,'Sound reducing.',40,'3'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Grey Blackout');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Beige Blackout','Warm beige blackout.',450.00,'/types/9.jpg',TRUE,'Thermal.',25,'3'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Beige Blackout');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Grey Zebra Blind','Striped light control.',350.00,'/types/10.jpg',TRUE,'Dual layer.',35,'4'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Grey Zebra Blind');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Brown Zebra Blind','Warm earth tones.',375.00,'/types/11.jpg',FALSE,'Wood-look.',10,'4'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Brown Zebra Blind');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'White Zebra Blind','Clean white look.',320.00,'/types/12.jpg',TRUE,'Classic.',50,'4'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'White Zebra Blind');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Grey Drapery','Heavy luxury drapes.',400.00,'/types/13.jpg',TRUE,'Velvet.',12,'5'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Grey Drapery');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Cream Drapery','Soft cream drapes.',425.00,'/types/14.jpg',FALSE,'Brightens the room.',8,'5'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Cream Drapery');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Blue Drapery','Royal blue velvet.',550.00,'/types/15.jpg',TRUE,'Premium.',5,'5'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Blue Drapery');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Plain Vertical','Office standard.',1000.00,'/types/16.jpg',FALSE,'Rotating.',100,'6'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Plain Vertical');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'White Vertical','Home vertical blind.',1100.00,'/types/17.jpg',TRUE,'Washable.',40,'6'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'White Vertical');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'PVC Vertical','Durable PVC strips.',900.00,'/types/18.jpg',FALSE,'Easy clean.',30,'6'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'PVC Vertical');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Orange Plisse','Vibrant folding.',800.00,'/types/19.jpg',FALSE,'Glass frame.',22,'7'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Orange Plisse');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Blue Plisse','Cool blue plisse.',850.00,'/types/20.jpg',TRUE,'Honeycomb.',18,'7'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Blue Plisse');
INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category)
SELECT 'Grey Plisse','Modern anthracite.',820.00,'/types/21.jpg',TRUE,'Slim fit.',14,'7'
WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Grey Plisse');
