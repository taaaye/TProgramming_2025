function flattenMap(map) {
  const result = {};
  
  function traverse(obj, path = '') {
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        const newPath = path ? `${path}/${key}` : key;
        const value = obj[key];
        
        if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
          traverse(value, newPath);
        } else {
          result[newPath] = value;
        }
      }
    }
  }
  
  traverse(map);
  return result;
}