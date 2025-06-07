const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

dotenv.config();
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('✅ MongoDB Connected');
}).catch(console.error);

// Recursive route loader function
const loadRoutes = (dirPath, baseRoute = '') => {
  fs.readdirSync(dirPath).forEach(file => {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      loadRoutes(fullPath, baseRoute + '/' + file);
    } else if (file.endsWith('.js')) {
      let routePath = baseRoute + '/' + file.replace('.js', '');

      if (routePath.endsWith('/index')) {
        routePath = routePath.slice(0, -'/index'.length);
      }

      routePath = routePath.replace(/\[(.+?)\]/g, ':$1');

      if (routePath === '') routePath = '/';

      // Normalize multiple slashes to single slash (e.g. '/product//:id' → '/product/:id')
      routePath = routePath.replace(/\/+/g, '/');

      console.log(`Registering route: ${routePath} → ${fullPath}`);
      app.use(routePath, require(fullPath));
    }
  });
};

loadRoutes(path.join(__dirname, 'routes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
