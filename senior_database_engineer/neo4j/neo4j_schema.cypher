// Neo4j Schema Definition for Warehouse Layout and Route Optimization

// Create constraints for uniqueness
CREATE CONSTRAINT ON (w:Warehouse) ASSERT w.id IS UNIQUE;
CREATE CONSTRAINT ON (a:Aisle) ASSERT a.id IS UNIQUE;
CREATE CONSTRAINT ON (s:Shelf) ASSERT s.id IS UNIQUE;
CREATE CONSTRAINT ON (i:Item) ASSERT i.id IS UNIQUE;

// Create nodes
// Warehouse node example
MERGE (w:Warehouse {id: 'WH1', name: 'Main Warehouse'})

// Aisles
MERGE (a1:Aisle {id: 'A1', name: 'Aisle 1'})
MERGE (a2:Aisle {id: 'A2', name: 'Aisle 2'})

// Shelves
MERGE (s1:Shelf {id: 'S1', name: 'Shelf 1'})
MERGE (s2:Shelf {id: 'S2', name: 'Shelf 2'})

// Items
MERGE (i1:Item {id: 'I1', sku: 'SKU001', description: 'Item 1'})
MERGE (i2:Item {id: 'I2', sku: 'SKU002', description: 'Item 2'})

// Relationships
// Warehouse contains aisles
MERGE (w)-[:CONTAINS]->(a1)
MERGE (w)-[:CONTAINS]->(a2)

// Aisles contain shelves
MERGE (a1)-[:CONTAINS]->(s1)
MERGE (a2)-[:CONTAINS]->(s2)

// Shelves contain items
MERGE (s1)-[:STORES]->(i1)
MERGE (s2)-[:STORES]->(i2)

// Aisles connected for route optimization
MERGE (a1)-[:CONNECTED_TO {distance: 10}]->(a2)
MERGE (a2)-[:CONNECTED_TO {distance: 10}]->(a1)

// Sample route optimization query using shortest path
// Find shortest path between two aisles
// MATCH p = shortestPath((a1:Aisle {id: 'A1'})-[*]-(a2:Aisle {id: 'A2'})) RETURN p

// To find shortest path with distance weights
// MATCH p = shortestPath((a1:Aisle {id: 'A1'})-[r:CONNECTED_TO*]-(a2:Aisle {id: 'A2'}))
// RETURN p, reduce(totalDistance = 0, rel in relationships(p) | totalDistance + rel.distance) AS totalDistance
