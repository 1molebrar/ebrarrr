DROP TABLE IF EXISTS products CASCADE;

CREATE TABLE products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255),
    description VARCHAR(1000),
    price DECIMAL(10,2),
    image_url VARCHAR(255),
    featured BOOLEAN,
    details VARCHAR(1000),
    stock_quantity INT DEFAULT 0,
    category BIGINT
);

INSERT INTO products (name, description, price, image_url, featured, details, stock_quantity, category) VALUES
('Plain Ecru','Elegant plain ecru tulle.',150.00,'/types/1.jpg',TRUE,'High quality.',100,1),
('French Lace Tulle','Classic french lace design.',175.00,'/types/2.jpg',TRUE,'Intricate.',50,1),
('Natural Linen Tulle','Organic texture.',200.00,'/types/3.jpg',FALSE,'Linen blend.',30,1),
('White Roller Blind','Standard white roller.',220.00,'/types/4.jpg',TRUE,'Privacy.',45,2),
('Pink Roller Blind','Soft pink for kids.',240.00,'/types/5.jpg',FALSE,'Pastel.',20,2),
('Black Roller Blind','Total darkness roller.',260.00,'/types/6.jpg',TRUE,'Blackout.',15,2),
('Black Blackout','Ultimate light blocking.',490.00,'/types/7.jpg',TRUE,'Thick.',60,3),
('Grey Blackout','Modern grey tones.',490.00,'/types/8.jpg',FALSE,'Sound reducing.',40,3),
('Beige Blackout','Warm beige blackout.',450.00,'/types/9.jpg',TRUE,'Thermal.',25,3),
('Grey Zebra Blind','Striped light control.',350.00,'/types/10.jpg',TRUE,'Dual layer.',35,4),
('Brown Zebra Blind','Warm earth tones.',375.00,'/types/11.jpg',FALSE,'Wood-look.',10,4),
('White Zebra Blind','Clean white look.',320.00,'/types/12.jpg',TRUE,'Classic.',50,4),
('Grey Drapery','Heavy luxury drapes.',400.00,'/types/13.jpg',TRUE,'Velvet.',12,5),
('Cream Drapery','Soft cream drapes.',425.00,'/types/14.jpg',FALSE,'Brightens.',8,5),
('Blue Drapery','Royal blue velvet.',550.00,'/types/15.jpg',TRUE,'Premium.',5,5),
('Plain Vertical','Office standard.',1000.00,'/types/16.jpg',FALSE,'Rotating.',100,6),
('White Vertical','Home vertical blind.',1100.00,'/types/17.jpg',TRUE,'Washable.',40,6),
('PVC Vertical','Durable PVC strips.',900.00,'/types/18.jpg',FALSE,'Easy clean.',30,6),
('Orange Plisse','Vibrant folding.',800.00,'/types/19.jpg',FALSE,'Glass frame.',22,7),
('Blue Plisse','Cool blue plisse.',850.00,'/types/20.jpg',TRUE,'Honeycomb.',18,7),
('Grey Plisse','Modern anthracite.',820.00,'/types/21.jpg',TRUE,'Slim fit.',14,7);
