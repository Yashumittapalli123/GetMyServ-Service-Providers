import { DatabaseSync } from 'node:sqlite';

export function createDatabase() {
  const db = new DatabaseSync(':memory:');
  db.exec(`
    CREATE TABLE providers (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      city TEXT NOT NULL,
      rating REAL NOT NULL,
      reviews INTEGER NOT NULL,
      price INTEGER NOT NULL,
      services TEXT NOT NULL
    );
    INSERT INTO providers VALUES
      (1,'FlowFix Plumbing','Plumbing','Hyderabad',4.9,128,349,'Leak repairs, tap installation and drain cleaning'),
      (2,'Spark Electric','Electrical','Bengaluru',4.8,96,299,'Switch repairs, wiring and fan installation'),
      (3,'FreshNest','Cleaning','Mumbai',4.9,214,599,'Deep cleaning for kitchens, bathrooms and homes'),
      (4,'Oak & Grain','Carpentry','Pune',4.7,84,499,'Furniture assembly, shelf installation and door repairs'),
      (5,'Hue House','Painting','Chennai',4.8,152,799,'Interior walls, accent colours and touch-ups'),
      (6,'BrightWire','Electrical','Hyderabad',4.6,73,249,'Light fittings, socket repairs and safety checks'),
      (7,'Neat Street','Cleaning','Bengaluru',4.7,106,449,'Sofa shampooing, floor cleaning and dusting'),
      (8,'Pipe Patrol','Plumbing','Mumbai',4.8,91,399,'Pipe replacements, blocked drains and water tanks'),
      (9,'Fine Finish','Painting','Pune',4.9,67,699,'Exterior painting, waterproofing and primers'),
      (10,'Woodworks Studio','Carpentry','Hyderabad',4.8,115,549,'Custom cabinets, hinges and furniture restoration');
  `);
  return db;
}
